import { MetadataRoute } from 'next';
import { getAllPosts } from '@/lib/posts';
import { locales } from '@/lib/i18n';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const siteUrl = process.env.SITE_URL || 'http://localhost:3000';
  const routes: MetadataRoute.Sitemap = [];

  for (const locale of locales) {
    const posts = await getAllPosts(locale);
    
    routes.push({
      url: `${siteUrl}/${locale}`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 1,
    });

    routes.push({
      url: `${siteUrl}/${locale}/about`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.8,
    });

    routes.push({
      url: `${siteUrl}/${locale}/search`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.6,
    });

    posts.forEach((post) => {
      routes.push({
        url: `${siteUrl}/${locale}/posts/${post.slug}`,
        lastModified: new Date(post.updated || post.date),
        changeFrequency: 'monthly',
        priority: 0.7,
      });
    });
  }

  return routes;
}
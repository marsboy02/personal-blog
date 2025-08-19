import { NextRequest, NextResponse } from 'next/server';
import { Feed } from 'feed';
import { getAllPosts } from '@/lib/posts';
import { isValidLocale, type Locale } from '@/lib/i18n';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ locale: string }> }
) {
  const { locale: localeParam } = await params;
  if (!isValidLocale(localeParam)) {
    return new NextResponse('Invalid locale', { status: 404 });
  }

  const locale = localeParam as Locale;
  const posts = await getAllPosts(locale);
  const siteUrl = process.env.SITE_URL || 'http://localhost:3000';

  const feed = new Feed({
    title: 'Tech Blog',
    description: 'A multilingual tech blog',
    id: `${siteUrl}/${locale}`,
    link: `${siteUrl}/${locale}`,
    language: locale,
    image: `${siteUrl}/og-image.png`,
    favicon: `${siteUrl}/favicon.ico`,
    copyright: `All rights reserved ${new Date().getFullYear()}`,
    updated: new Date(),
    feedLinks: {
      json: `${siteUrl}/${locale}/feed.json`,
      atom: `${siteUrl}/${locale}/feed.xml`,
      rss: `${siteUrl}/${locale}/feed.xml`,
    },
  });

  posts.forEach((post) => {
    feed.addItem({
      title: post.title,
      id: `${siteUrl}/${locale}/posts/${post.slug}`,
      link: `${siteUrl}/${locale}/posts/${post.slug}`,
      description: post.desc,
      content: post.content,
      author: [{
        name: 'Blog Author',
        email: 'author@example.com',
      }],
      date: new Date(post.date),
      category: [{ name: post.category }],
    });
  });

  return new NextResponse(feed.rss2(), {
    headers: {
      'Content-Type': 'application/rss+xml; charset=utf-8',
    },
  });
}
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { getPostBySlug, getRelatedPosts, getAllPosts } from '@/lib/posts';
import { TableOfContents } from '@/components/TableOfContents';
import { PostNavigation } from '@/components/PostNavigation';
import { RelatedPosts } from '@/components/RelatedPosts';
import { Comments } from '@/components/Comments';
import { formatDate } from '@/lib/utils';
import type { Locale } from '@/lib/i18n';

interface PostPageProps {
  params: Promise<{ 
    locale: Locale;
    slug: string;
  }>;
}

export async function generateStaticParams({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const posts = await getAllPosts(locale);
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: PostPageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  const post = await getPostBySlug(slug, locale);

  if (!post) {
    return {
      title: 'Post Not Found',
    };
  }

  const siteUrl = process.env.SITE_URL || 'http://localhost:3000';
  const ogImageUrl = `/api/og?title=${encodeURIComponent(post.title)}&date=${post.date}&tags=${post.tags.join(',')}`;

  return {
    title: post.title,
    description: post.desc,
    openGraph: {
      title: post.title,
      description: post.desc,
      url: `${siteUrl}/${locale}/posts/${slug}`,
      siteName: 'Tech Blog',
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: post.title,
        },
      ],
      locale: locale,
      type: 'article',
      publishedTime: post.date,
      modifiedTime: post.updated || post.date,
      tags: post.tags,
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.desc,
      images: [ogImageUrl],
    },
    alternates: {
      canonical: post.canonical || `${siteUrl}/${locale}/posts/${slug}`,
    },
  };
}

export default async function PostPage({ params }: PostPageProps) {
  const { locale, slug } = await params;
  const post = await getPostBySlug(slug, locale);

  if (!post) {
    notFound();
  }

  const relatedPosts = await getRelatedPosts(post, locale);

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 xl:grid-cols-[1fr_280px] gap-8">
          {/* Main Content */}
          <article className="max-w-[740px]">
            <header className="mb-8">
              <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
                <span className="px-2 py-1 bg-primary/10 text-primary rounded-md">
                  {post.category}
                </span>
                <span>•</span>
                <time dateTime={post.date}>
                  {formatDate(post.date, locale)}
                </time>
                {post.updated && (
                  <>
                    <span>•</span>
                    <span>Updated {formatDate(post.updated, locale)}</span>
                  </>
                )}
                <span>•</span>
                <span>{post.readingTime}분 읽기</span>
              </div>
              
              <h1 className="text-4xl font-bold mb-4">{post.title}</h1>
              
              <div className="flex flex-wrap gap-2 mb-6">
                {post.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-sm px-3 py-1 bg-muted rounded-full text-muted-foreground"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </header>

            <div 
              className="prose prose-lg dark:prose-invert max-w-none"
              dangerouslySetInnerHTML={{ __html: post.content }}
            />

            <PostNavigation currentSlug={slug} locale={locale} />
          </article>

          {/* Sidebar - Table of Contents */}
          <aside className="hidden xl:block">
            <div className="sticky top-24">
              <TableOfContents />
            </div>
          </aside>
        </div>

        {/* Related Posts */}
        {relatedPosts.length > 0 && (
          <div className="mt-16 pt-8 border-t border-border">
            <RelatedPosts posts={relatedPosts} locale={locale} />
          </div>
        )}

        {/* Comments */}
        <div className="max-w-[740px] mx-auto">
          <Comments locale={locale} />
        </div>
      </div>
    </div>
  );
}
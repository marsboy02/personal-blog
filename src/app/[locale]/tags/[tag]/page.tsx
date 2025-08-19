import { notFound } from 'next/navigation';
import { getPostsByTag, getAllTags } from '@/lib/posts';
import { PostList } from '@/components/PostList';
import type { Locale } from '@/lib/i18n';

interface TagPageProps {
  params: Promise<{ 
    locale: Locale;
    tag: string;
  }>;
  searchParams: Promise<{ page?: string }>;
}

export async function generateStaticParams({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const tags = await getAllTags(locale);
  return tags.map((tag) => ({
    tag: tag.slug,
  }));
}

export default async function TagPage({ params, searchParams }: TagPageProps) {
  const { locale, tag } = await params;
  const { page: pageParam } = await searchParams;
  const page = parseInt(pageParam || '1', 10);
  const postsPerPage = 10;
  
  const posts = await getPostsByTag(tag, locale);
  
  if (posts.length === 0) {
    notFound();
  }

  const totalPages = Math.ceil(posts.length / postsPerPage);
  const paginatedPosts = posts.slice((page - 1) * postsPerPage, page * postsPerPage);

  return (
    <div className="container mx-auto px-4 py-20">
      <div className="max-w-4xl mx-auto">
        <header className="mb-16">
          <h1 className="text-4xl font-bold mb-4">
            Posts tagged with &quot;#{tag}&quot;
          </h1>
          <p className="text-lg text-muted-foreground">
            {posts.length} {posts.length === 1 ? 'post' : 'posts'} found
          </p>
        </header>
        
        <PostList 
          posts={paginatedPosts} 
          currentPage={page}
          totalPages={totalPages}
          locale={locale}
        />
      </div>
    </div>
  );
}
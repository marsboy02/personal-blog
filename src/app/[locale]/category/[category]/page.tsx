import { notFound } from 'next/navigation';
import { getPostsByCategory, getAllCategories } from '@/lib/posts';
import { PostList } from '@/components/PostList';
import type { Locale } from '@/lib/i18n';

interface CategoryPageProps {
  params: Promise<{ 
    locale: Locale;
    category: string;
  }>;
  searchParams: Promise<{ page?: string }>;
}

export async function generateStaticParams({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const categories = await getAllCategories(locale);
  return categories.map((category) => ({
    category: category.slug,
  }));
}

export default async function CategoryPage({ params, searchParams }: CategoryPageProps) {
  const { locale, category } = await params;
  const { page: pageParam } = await searchParams;
  const page = parseInt(pageParam || '1', 10);
  const postsPerPage = 10;
  
  const posts = await getPostsByCategory(category, locale);
  
  if (posts.length === 0) {
    notFound();
  }

  const totalPages = Math.ceil(posts.length / postsPerPage);
  const paginatedPosts = posts.slice((page - 1) * postsPerPage, page * postsPerPage);

  return (
    <div className="container mx-auto px-4 py-20">
      <div className="max-w-4xl mx-auto">
        <header className="mb-16">
          <h1 className="text-4xl font-bold mb-4 capitalize">
            {category} Posts
          </h1>
          <p className="text-lg text-muted-foreground">
            {posts.length} {posts.length === 1 ? 'post' : 'posts'} in this category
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
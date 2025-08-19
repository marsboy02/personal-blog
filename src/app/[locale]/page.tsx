import { PostList } from "@/components/PostList";
import { getAllPosts } from "@/lib/posts";
import type { Locale } from "@/lib/i18n";

interface HomePageProps {
  params: Promise<{ locale: Locale }>;
  searchParams: Promise<{ page?: string }>;
}

export default async function HomePage({ params, searchParams }: HomePageProps) {
  const { locale } = await params;
  const { page: pageParam } = await searchParams;
  const page = parseInt(pageParam || '1', 10);
  const postsPerPage = 10;
  
  const allPosts = await getAllPosts(locale);
  const totalPages = Math.ceil(allPosts.length / postsPerPage);
  const posts = allPosts.slice((page - 1) * postsPerPage, page * postsPerPage);

  return (
    <div className="container mx-auto px-4 py-20">
      <div className="max-w-4xl mx-auto">
        <header className="mb-16">
          <h1 className="text-4xl font-bold mb-4">Tech Blog</h1>
          <p className="text-lg text-muted-foreground">
            Thoughts on development, technology, and life
          </p>
        </header>
        
        <PostList 
          posts={posts} 
          currentPage={page}
          totalPages={totalPages}
          locale={locale}
        />
      </div>
    </div>
  );
}
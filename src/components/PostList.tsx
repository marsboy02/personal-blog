import Link from 'next/link';
import Image from 'next/image';
import { formatDate } from '@/lib/utils';
import type { Post } from '@/lib/types';
import type { Locale } from '@/lib/i18n';

interface PostListProps {
  posts: Post[];
  currentPage: number;
  totalPages: number;
  locale: Locale;
}

export function PostList({ posts, currentPage, totalPages, locale }: PostListProps) {
  return (
    <div className="space-y-8">
      <div className="grid gap-8">
        {posts.map((post) => (
          <article
            key={post.slug}
            className="group cursor-pointer rounded-2xl bg-white/5 backdrop-blur-sm p-6 transition-all duration-200 hover:bg-white/10 hover:scale-[1.02]"
          >
            <Link href={`/${locale}/posts/${post.slug}`} className="block">
              <div className="flex flex-col md:flex-row gap-6">
                {post.thumbnail && (
                  <div className="md:w-64 md:flex-shrink-0">
                    <Image
                      src={post.thumbnail}
                      alt={post.title}
                      width={256}
                      height={144}
                      className="w-full h-36 object-cover rounded-lg"
                    />
                  </div>
                )}
                
                <div className="flex-1 space-y-3">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <span className="px-2 py-1 bg-primary/10 text-primary rounded-md">
                      {post.category}
                    </span>
                    <span>•</span>
                    <time dateTime={post.date}>
                      {formatDate(post.date, locale)}
                    </time>
                    <span>•</span>
                    <span>{post.readingTime}분 읽기</span>
                  </div>
                  
                  <h2 className="text-xl font-semibold group-hover:text-primary transition-colors">
                    {post.title}
                  </h2>
                  
                  <p className="text-muted-foreground line-clamp-2">
                    {post.desc}
                  </p>
                  
                  <div className="flex flex-wrap gap-2">
                    {post.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs px-2 py-1 bg-muted rounded-md text-muted-foreground"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </Link>
          </article>
        ))}
      </div>

      {totalPages > 1 && (
        <div className="flex justify-center items-center space-x-2 pt-8">
          {currentPage > 1 && (
            <Link
              href={`/${locale}?page=${currentPage - 1}`}
              className="px-3 py-2 rounded-md bg-muted hover:bg-muted/80 transition-colors"
            >
              Previous
            </Link>
          )}
          
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
            <Link
              key={page}
              href={`/${locale}?page=${page}`}
              className={`px-3 py-2 rounded-md transition-colors ${
                page === currentPage
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-muted hover:bg-muted/80'
              }`}
            >
              {page}
            </Link>
          ))}
          
          {currentPage < totalPages && (
            <Link
              href={`/${locale}?page=${currentPage + 1}`}
              className="px-3 py-2 rounded-md bg-muted hover:bg-muted/80 transition-colors"
            >
              Next
            </Link>
          )}
        </div>
      )}
    </div>
  );
}
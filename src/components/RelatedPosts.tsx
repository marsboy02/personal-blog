import Link from 'next/link';
import Image from 'next/image';
import { formatDate } from '@/lib/utils';
import type { Post } from '@/lib/types';
import type { Locale } from '@/lib/i18n';

interface RelatedPostsProps {
  posts: Post[];
  locale: Locale;
}

export function RelatedPosts({ posts, locale }: RelatedPostsProps) {
  if (posts.length === 0) return null;

  return (
    <section>
      <h2 className="text-2xl font-bold mb-8">Related Posts</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {posts.map((post) => (
          <article
            key={post.slug}
            className="group cursor-pointer rounded-xl bg-white/5 backdrop-blur-sm p-4 transition-all duration-200 hover:bg-white/10"
          >
            <Link href={`/${locale}/posts/${post.slug}`} className="block">
              {post.thumbnail && (
                <Image
                  src={post.thumbnail}
                  alt={post.title}
                  width={300}
                  height={160}
                  className="w-full h-32 object-cover rounded-lg mb-4"
                />
              )}
              
              <div className="space-y-2">
                <div className="text-xs text-muted-foreground">
                  <span className="px-2 py-1 bg-primary/10 text-primary rounded">
                    {post.category}
                  </span>
                  <span className="ml-2">
                    {formatDate(post.date, locale)}
                  </span>
                </div>
                
                <h3 className="font-semibold text-sm group-hover:text-primary transition-colors line-clamp-2">
                  {post.title}
                </h3>
                
                <p className="text-xs text-muted-foreground line-clamp-2">
                  {post.desc}
                </p>
              </div>
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}
import Link from 'next/link';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { getAllPosts } from '@/lib/posts';
import type { Locale } from '@/lib/i18n';

interface PostNavigationProps {
  currentSlug: string;
  locale: Locale;
}

export async function PostNavigation({ currentSlug, locale }: PostNavigationProps) {
  const posts = await getAllPosts(locale);
  const currentIndex = posts.findIndex(post => post.slug === currentSlug);
  
  if (currentIndex === -1) return null;
  
  const prevPost = posts[currentIndex + 1];
  const nextPost = posts[currentIndex - 1];

  return (
    <nav className="flex justify-between items-center py-8 mt-12 border-t border-border">
      <div className="flex-1">
        {prevPost && (
          <Link
            href={`/${locale}/posts/${prevPost.slug}`}
            className="group flex items-center space-x-2 text-muted-foreground hover:text-foreground transition-colors"
          >
            <ChevronLeft size={16} />
            <div className="text-left">
              <div className="text-xs uppercase tracking-wide">Previous</div>
              <div className="text-sm font-medium group-hover:text-primary">
                {prevPost.title}
              </div>
            </div>
          </Link>
        )}
      </div>
      
      <div className="flex-1 text-right">
        {nextPost && (
          <Link
            href={`/${locale}/posts/${nextPost.slug}`}
            className="group flex items-center justify-end space-x-2 text-muted-foreground hover:text-foreground transition-colors"
          >
            <div className="text-right">
              <div className="text-xs uppercase tracking-wide">Next</div>
              <div className="text-sm font-medium group-hover:text-primary">
                {nextPost.title}
              </div>
            </div>
            <ChevronRight size={16} />
          </Link>
        )}
      </div>
    </nav>
  );
}
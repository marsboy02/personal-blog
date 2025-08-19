'use client';

import { useState, useEffect, useMemo } from 'react';
import { Search } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { formatDate } from '@/lib/utils';
import type { Post } from '@/lib/types';
import type { Locale } from '@/lib/i18n';

export function SearchPageContent({ locale }: { locale: Locale }) {
  const [query, setQuery] = useState('');
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchPosts() {
      try {
        const response = await fetch(`/api/posts?locale=${locale}`);
        const data = await response.json();
        setPosts(data);
      } catch (error) {
        console.error('Error fetching posts:', error);
      } finally {
        setLoading(false);
      }
    }

    fetchPosts();
  }, [locale]);

  const filteredPosts = useMemo(() => {
    if (!query.trim()) return [];

    const searchTerm = query.toLowerCase();
    return posts.filter(post => 
      post.title.toLowerCase().includes(searchTerm) ||
      post.desc.toLowerCase().includes(searchTerm) ||
      post.tags.some(tag => tag.toLowerCase().includes(searchTerm)) ||
      post.category.toLowerCase().includes(searchTerm)
    );
  }, [posts, query]);

  const highlightText = (text: string, query: string) => {
    if (!query.trim()) return text;
    
    const regex = new RegExp(`(${query})`, 'gi');
    const parts = text.split(regex);
    
    return parts.map((part, index) => 
      regex.test(part) ? (
        <mark key={index} className="bg-primary/20 text-primary">
          {part}
        </mark>
      ) : part
    );
  };

  return (
    <div className="container mx-auto px-4 py-20">
      <div className="max-w-4xl mx-auto">
        <header className="mb-12">
          <h1 className="text-4xl font-bold mb-8">Search Posts</h1>
          
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" size={20} />
            <input
              type="text"
              placeholder="Search posts by title, description, tags, or category..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 rounded-lg bg-muted border border-border focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-colors"
            />
          </div>
        </header>

        {loading ? (
          <div className="text-center py-12">
            <div className="animate-spin w-8 h-8 border-2 border-primary border-t-transparent rounded-full mx-auto"></div>
            <p className="text-muted-foreground mt-4">Loading posts...</p>
          </div>
        ) : (
          <div className="space-y-6">
            {query.trim() && (
              <p className="text-muted-foreground">
                {filteredPosts.length} {filteredPosts.length === 1 ? 'result' : 'results'} for &quot;{query}&quot;
              </p>
            )}

            {filteredPosts.map((post) => (
              <article
                key={post.slug}
                className="group cursor-pointer rounded-xl bg-white/5 backdrop-blur-sm p-6 transition-all duration-200 hover:bg-white/10"
              >
                <Link href={`/${locale}/posts/${post.slug}`} className="block">
                  <div className="flex flex-col md:flex-row gap-4">
                    {post.thumbnail && (
                      <div className="md:w-48 md:flex-shrink-0">
                        <Image
                          src={post.thumbnail}
                          alt={post.title}
                          width={192}
                          height={108}
                          className="w-full h-24 object-cover rounded-lg"
                        />
                      </div>
                    )}
                    
                    <div className="flex-1 space-y-2">
                      <div className="flex items-center gap-2 text-xs text-muted-foreground">
                        <span className="px-2 py-1 bg-primary/10 text-primary rounded">
                          {highlightText(post.category, query)}
                        </span>
                        <span>•</span>
                        <time dateTime={post.date}>
                          {formatDate(post.date, locale)}
                        </time>
                        <span>•</span>
                        <span>{post.readingTime}분 읽기</span>
                      </div>
                      
                      <h2 className="text-lg font-semibold group-hover:text-primary transition-colors">
                        {highlightText(post.title, query)}
                      </h2>
                      
                      <p className="text-sm text-muted-foreground line-clamp-2">
                        {highlightText(post.desc, query)}
                      </p>
                      
                      <div className="flex flex-wrap gap-1">
                        {post.tags.map((tag) => (
                          <span
                            key={tag}
                            className="text-xs px-2 py-1 bg-muted rounded text-muted-foreground"
                          >
                            #{highlightText(tag, query)}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </Link>
              </article>
            ))}

            {query.trim() && filteredPosts.length === 0 && (
              <div className="text-center py-12">
                <p className="text-muted-foreground">
                  No posts found for &quot;{query}&quot;. Try different keywords.
                </p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
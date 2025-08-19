import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import readingTime from 'reading-time';
import { marked } from 'marked';
import type { Post, PostFrontmatter } from './types';
import type { Locale } from './i18n';

const postsDirectory = path.join(process.cwd(), 'posts');

export async function getAllPosts(locale: Locale): Promise<Post[]> {
  try {
    const files = fs.readdirSync(postsDirectory);
    const posts = await Promise.all(
      files
        .filter(file => file.endsWith('.mdx'))
        .map(async file => {
          const filePath = path.join(postsDirectory, file);
          const fileContents = fs.readFileSync(filePath, 'utf8');
          const { data, content } = matter(fileContents);
          const frontmatter = data as PostFrontmatter;
          
          if (frontmatter.lang !== locale || frontmatter.draft) {
            return null;
          }

          const slug = frontmatter.slug || path.parse(file).name;
          const readingTimeResult = readingTime(content);
          const htmlContent = await marked(content);
          
          return {
            ...frontmatter,
            content: htmlContent,
            slug,
            readingTime: frontmatter.readingTime || Math.ceil(readingTimeResult.minutes),
            excerpt: content.substring(0, 200) + '...',
          } as Post;
        })
    );

    const validPosts = posts.filter(Boolean) as Post[];

    return validPosts.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  } catch (error) {
    console.error('Error reading posts:', error);
    return [];
  }
}

export async function getPostBySlug(slug: string, locale: Locale): Promise<Post | null> {
  try {
    const files = fs.readdirSync(postsDirectory);
    
    for (const file of files) {
      const filePath = path.join(postsDirectory, file);
      const fileContents = fs.readFileSync(filePath, 'utf8');
      const { data, content } = matter(fileContents);
      const frontmatter = data as PostFrontmatter;
      
      const postSlug = frontmatter.slug || path.parse(file).name;
      
      if (postSlug === slug && frontmatter.lang === locale && !frontmatter.draft) {
        const readingTimeResult = readingTime(content);
        const htmlContent = await marked(content);
        
        return {
          ...frontmatter,
          content: htmlContent,
          slug: postSlug,
          readingTime: frontmatter.readingTime || Math.ceil(readingTimeResult.minutes),
        } as Post;
      }
    }
    
    return null;
  } catch (error) {
    console.error('Error reading post:', error);
    return null;
  }
}

export async function getPostsByTag(tag: string, locale: Locale): Promise<Post[]> {
  const allPosts = await getAllPosts(locale);
  return allPosts.filter(post => 
    post.tags.some(postTag => 
      postTag.toLowerCase() === tag.toLowerCase()
    )
  );
}

export async function getPostsByCategory(category: string, locale: Locale): Promise<Post[]> {
  const allPosts = await getAllPosts(locale);
  return allPosts.filter(post => 
    post.category.toLowerCase() === category.toLowerCase()
  );
}

export async function getAllTags(locale: Locale) {
  const posts = await getAllPosts(locale);
  const tagCount: Record<string, number> = {};
  
  posts.forEach(post => {
    post.tags.forEach(tag => {
      tagCount[tag] = (tagCount[tag] || 0) + 1;
    });
  });
  
  return Object.entries(tagCount).map(([name, count]) => ({
    name,
    slug: name.toLowerCase(),
    count,
  }));
}

export async function getAllCategories(locale: Locale) {
  const posts = await getAllPosts(locale);
  const categoryCount: Record<string, number> = {};
  
  posts.forEach(post => {
    categoryCount[post.category] = (categoryCount[post.category] || 0) + 1;
  });
  
  return Object.entries(categoryCount).map(([name, count]) => ({
    name,
    slug: name.toLowerCase(),
    count,
  }));
}

export async function getRelatedPosts(post: Post, locale: Locale, limit = 3): Promise<Post[]> {
  const allPosts = await getAllPosts(locale);
  const otherPosts = allPosts.filter(p => p.slug !== post.slug);
  
  const scored = otherPosts.map(otherPost => {
    let score = 0;
    
    if (otherPost.category === post.category) {
      score += 2;
    }
    
    const commonTags = otherPost.tags.filter(tag => post.tags.includes(tag));
    score += commonTags.length;
    
    return { post: otherPost, score };
  });
  
  return scored
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map(item => item.post);
}
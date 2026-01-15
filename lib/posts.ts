import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';

const postsDirectory = path.join(process.cwd(), 'posts');

export interface Post {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  readTime: string;
  category: string;
  image?: string;
  featured?: boolean;
  author?: string;
  slug: string;
  published?: boolean;
}

// 获取所有已发布的文章
export async function getAllPosts(): Promise<Post[]> {
  // 读取 posts 目录下的所有文件
  const fileNames = fs.readdirSync(postsDirectory);
  const allPostsData = fileNames
    .filter(fileName => fileName.endsWith('.md'))
    .map(fileName => {
      // 读取文件内容
      const fullPath = path.join(postsDirectory, fileName);
      const fileContents = fs.readFileSync(fullPath, 'utf8');
      const { data, content } = matter(fileContents);

      // 从文件名生成 slug（去掉 .md）
      const slug = fileName.replace(/\.md$/, '');

      return {
        id: slug,
        slug,
        title: data.title || '',
        excerpt: data.excerpt || '',
        content,
        date: data.date ? new Date(data.date).toISOString().split('T')[0] : '',
        readTime: data.readTime || '',
        category: data.category || '',
        image: data.image || '',
        featured: data.featured || false,
        author: data.author || 'Hugo',
        published: data.published || false,
      } as Post;
    })
    .filter(post => post.published); // 只返回已发布的文章

  // 按日期排序（最新的在前面）
  return allPostsData.sort((a, b) =>
    new Date(b.date).getTime() - new Date(a.date).getTime()
  );
}

// 根据 slug 获取单篇文章（包括草稿）
export async function getPostBySlug(slug: string): Promise<Post | null> {
  try {
    const fullPath = path.join(postsDirectory, `${slug}.md`);
    const fileContents = fs.readFileSync(fullPath, 'utf8');
    const { data, content } = matter(fileContents);

    return {
      id: slug,
      slug,
      title: data.title || '',
      excerpt: data.excerpt || '',
      content,
      date: data.date ? new Date(data.date).toISOString().split('T')[0] : '',
      readTime: data.readTime || '',
      category: data.category || '',
      image: data.image || '',
      featured: data.featured || false,
      author: data.author || 'Hugo',
      published: data.published || false,
    } as Post;
  } catch (error) {
    return null;
  }
}

// 获取精选文章
export async function getFeaturedPosts(): Promise<Post[]> {
  const allPosts = await getAllPosts();
  return allPosts.filter(post => post.featured);
}

// 按分类获取文章
export async function getPostsByCategory(category: string): Promise<Post[]> {
  const allPosts = await getAllPosts();
  return allPosts.filter(post => post.category === category);
}

// 获取所有分类
export async function getCategories(): Promise<string[]> {
  const allPosts = await getAllPosts();
  return Array.from(new Set(allPosts.map(post => post.category)));
}

// 获取所有文章的 slug（用于静态生成）
export async function getAllPostSlugs(): Promise<string[]> {
  const fileNames = fs.readdirSync(postsDirectory);
  return fileNames
    .filter(fileName => fileName.endsWith('.md'))
    .map(fileName => fileName.replace(/\.md$/, ''));
}

// 获取所有草稿（用于管理员）
export async function getAllDrafts(): Promise<Post[]> {
  const fileNames = fs.readdirSync(postsDirectory);
  const allDrafts = fileNames
    .filter(fileName => fileName.endsWith('.md'))
    .map(fileName => {
      const fullPath = path.join(postsDirectory, fileName);
      const fileContents = fs.readFileSync(fullPath, 'utf8');
      const { data, content } = matter(fileContents);
      const slug = fileName.replace(/\.md$/, '');

      return {
        id: slug,
        slug,
        title: data.title || '',
        excerpt: data.excerpt || '',
        content,
        date: data.date ? new Date(data.date).toISOString().split('T')[0] : '',
        readTime: data.readTime || '',
        category: data.category || '',
        image: data.image || '',
        featured: data.featured || false,
        author: data.author || 'Hugo',
        published: data.published || false,
      } as Post;
    })
    .filter(post => !post.published); // 只返回草稿

  return allDrafts.sort((a, b) =>
    new Date(b.date).getTime() - new Date(a.date).getTime()
  );
}

// 获取所有文章（包括草稿，用于管理员）
export async function getAllPostsWithStatus(): Promise<Post[]> {
  const fileNames = fs.readdirSync(postsDirectory);
  const allPosts = fileNames
    .filter(fileName => fileName.endsWith('.md'))
    .map(fileName => {
      const fullPath = path.join(postsDirectory, fileName);
      const fileContents = fs.readFileSync(fullPath, 'utf8');
      const { data, content } = matter(fileContents);
      const slug = fileName.replace(/\.md$/, '');

      return {
        id: slug,
        slug,
        title: data.title || '',
        excerpt: data.excerpt || '',
        content,
        date: data.date ? new Date(data.date).toISOString().split('T')[0] : '',
        readTime: data.readTime || '',
        category: data.category || '',
        image: data.image || '',
        featured: data.featured || false,
        author: data.author || 'Hugo',
        published: data.published || false,
      } as Post;
    });

  return allPosts.sort((a, b) =>
    new Date(b.date).getTime() - new Date(a.date).getTime()
  );
}

// 删除文章
export function deletePost(slug: string): boolean {
  try {
    const fullPath = path.join(postsDirectory, `${slug}.md`);
    fs.unlinkSync(fullPath);
    return true;
  } catch (error) {
    console.error('删除文章失败:', error);
    return false;
  }
}

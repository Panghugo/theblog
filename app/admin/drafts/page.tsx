'use client';

import { useState, useEffect } from 'react';
import Navigation from '@/components/Navigation';
import { useRouter } from 'next/navigation';

interface Post {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  category: string;
  published: boolean;
}

export default function DraftsPage() {
  const router = useRouter();
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<'all' | 'drafts' | 'published'>('all');
  const [deleting, setDeleting] = useState<string | null>(null);

  useEffect(() => {
    loadPosts();
  }, []);

  const loadPosts = async () => {
    try {
      const response = await fetch('/api/posts/all');
      const result = await response.json();

      if (result.posts) {
        setPosts(result.posts);
      }
    } catch (error) {
      console.error('加载文章失败:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (slug: string) => {
    router.push(`/admin/new-post?slug=${slug}`);
  };

  const handleDelete = async (slug: string) => {
    if (!confirm('确定要删除这篇文章吗？此操作不可恢复。')) {
      return;
    }

    setDeleting(slug);

    try {
      const response = await fetch(`/api/posts/${slug}`, {
        method: 'DELETE',
      });

      const result = await response.json();

      if (result.success) {
        setPosts(posts.filter(post => post.slug !== slug));
      } else {
        alert('删除失败：' + result.error);
      }
    } catch (error) {
      alert('删除失败，请重试');
    } finally {
      setDeleting(null);
    }
  };

  const filteredPosts = posts.filter(post => {
    if (filter === 'all') return true;
    if (filter === 'drafts') return !post.published;
    if (filter === 'published') return post.published;
    return true;
  });

  if (loading) {
    return (
      <>
        <Navigation />
        <main className="min-h-screen bg-gray-50 dark:bg-black">
          <div className="h-14 bg-gradient-to-r from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-950 border-b border-gray-200 dark:border-gray-800 flex items-center justify-center">
            <p className="text-sm font-medium bg-gradient-to-r from-yellow-600 via-orange-500 to-orange-600 bg-clip-text text-transparent">
              捕捉商业与时代的转场
            </p>
          </div>
          <div className="max-w-6xl mx-auto px-6 py-16">
            <p className="text-center text-gray-600 dark:text-gray-400">加载中...</p>
          </div>
        </main>
      </>
    );
  }

  return (
    <>
      <Navigation />

      <main className="min-h-screen bg-gray-50 dark:bg-black">
        {/* Slogan Banner */}
        <div className="h-14 bg-gradient-to-r from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-950 border-b border-gray-200 dark:border-gray-800 flex items-center justify-center">
          <p className="text-sm font-medium bg-gradient-to-r from-yellow-600 via-orange-500 to-orange-600 bg-clip-text text-transparent">
            捕捉商业与时代的转场
          </p>
        </div>

        <div className="max-w-6xl mx-auto px-6 py-8">
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
              文章管理
            </h1>
            <div className="flex items-center gap-3">
              <button
                onClick={() => router.push('/admin/new-post')}
                className="px-4 py-2 bg-orange-500 hover:bg-orange-600 text-white rounded-lg text-sm font-medium transition-colors"
              >
                写新文章
              </button>
              <button
                onClick={() => router.push('/')}
                className="px-4 py-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white text-sm font-medium transition-colors"
              >
                返回首页
              </button>
            </div>
          </div>

          {/* 过滤器 */}
          <div className="mb-6 flex items-center gap-2">
            <button
              onClick={() => setFilter('all')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                filter === 'all'
                  ? 'bg-orange-500 text-white'
                  : 'bg-white dark:bg-gray-900 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 border border-gray-200 dark:border-gray-800'
              }`}
            >
              全部 ({posts.length})
            </button>
            <button
              onClick={() => setFilter('drafts')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                filter === 'drafts'
                  ? 'bg-orange-500 text-white'
                  : 'bg-white dark:bg-gray-900 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 border border-gray-200 dark:border-gray-800'
              }`}
            >
              草稿 ({posts.filter(p => !p.published).length})
            </button>
            <button
              onClick={() => setFilter('published')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                filter === 'published'
                  ? 'bg-orange-500 text-white'
                  : 'bg-white dark:bg-gray-900 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 border border-gray-200 dark:border-gray-800'
              }`}
            >
              已发布 ({posts.filter(p => p.published).length})
            </button>
          </div>

          {/* 文章列表 */}
          {filteredPosts.length === 0 ? (
            <div className="bg-white dark:bg-gray-900 rounded-lg p-12 shadow-sm border border-gray-200 dark:border-gray-800 text-center">
              <p className="text-gray-500 dark:text-gray-400">
                {filter === 'drafts' ? '还没有草稿' : filter === 'published' ? '还没有发布的文章' : '还没有文章'}
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredPosts.map((post) => (
                <div
                  key={post.slug}
                  className="bg-white dark:bg-gray-900 rounded-lg p-6 shadow-sm border border-gray-200 dark:border-gray-800 hover:shadow-md transition-shadow"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                          {post.title || '无标题'}
                        </h3>
                        {post.published ? (
                          <span className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                            已发布
                          </span>
                        ) : (
                          <span className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">
                            草稿
                          </span>
                        )}
                      </div>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                        {post.excerpt || '无摘要'}
                      </p>
                      <div className="flex items-center gap-4 text-xs text-gray-500 dark:text-gray-500">
                        <span>{post.date}</span>
                        <span>{post.category}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 ml-4">
                      <button
                        onClick={() => handleEdit(post.slug)}
                        className="p-2 text-gray-600 dark:text-gray-400 hover:text-orange-500 dark:hover:text-orange-400 transition-colors"
                        title="编辑"
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                        </svg>
                      </button>
                      <button
                        onClick={() => handleDelete(post.slug)}
                        disabled={deleting === post.slug}
                        className="p-2 text-gray-600 dark:text-gray-400 hover:text-red-500 dark:hover:text-red-400 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                        title="删除"
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </>
  );
}

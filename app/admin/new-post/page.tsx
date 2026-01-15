'use client';

import { useState, useEffect, Suspense } from 'react';
import Navigation from '@/components/Navigation';
import { useRouter, useSearchParams } from 'next/navigation';

function NewPostContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const editSlug = searchParams.get('slug');

  const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(!!editSlug);
  const [message, setMessage] = useState('');
  const [uploading, setUploading] = useState(false);
  const [isEditMode, setIsEditMode] = useState(!!editSlug);
  const [currentStatus, setCurrentStatus] = useState<'draft' | 'published'>('draft');

  // 表单状态
  const [formData, setFormData] = useState({
    title: '',
    excerpt: '',
    content: '',
    category: '深度分析',
    readTime: '5 分钟',
    image: '',
    featured: false,
    author: 'Hugo',
    published: false,
  });

  const [previewMode, setPreviewMode] = useState(false);

  // 加载文章数据（编辑模式）
  useEffect(() => {
    if (editSlug) {
      loadPost(editSlug);
    }
  }, [editSlug]);

  const loadPost = async (slug: string) => {
    try {
      const response = await fetch(`/api/posts/${slug}`);
      const result = await response.json();

      if (result.slug) {
        setFormData({
          title: result.title || '',
          excerpt: result.excerpt || '',
          content: result.content || '',
          category: result.category || '深度分析',
          readTime: result.readTime || '5 分钟',
          image: result.image || '',
          featured: result.featured || false,
          author: result.author || 'Hugo',
          published: result.published || false,
        });
        setCurrentStatus(result.published ? 'published' : 'draft');
      }
    } catch (error) {
      setMessage('❌ 加载文章失败');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    await fetch('/api/logout', { method: 'POST' });
    router.push('/admin/login');
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    setMessage('');

    const uploadFormData = new FormData();
    uploadFormData.append('file', file);

    try {
      const response = await fetch('/api/upload', {
        method: 'POST',
        body: uploadFormData,
      });

      const result = await response.json();

      if (result.success) {
        setFormData({ ...formData, image: result.url });
        setMessage('✅ 图片上传成功');
        setTimeout(() => setMessage(''), 3000);
      } else {
        setMessage('❌ 图片上传失败：' + result.error);
      }
    } catch (error) {
      setMessage('❌ 图片上传失败，请重试');
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (published: boolean) => {
    setSaving(true);
    setMessage('');

    try {
      const url = isEditMode ? `/api/posts/${editSlug}` : '/api/posts';
      const method = isEditMode ? 'PUT' : 'POST';

      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...formData,
          published,
        }),
      });

      const result = await response.json();

      if (result.success) {
        setMessage(published ? '✅ 文章已发布！' : '✅ 草稿已保存！');
        setCurrentStatus(published ? 'published' : 'draft');
        setTimeout(() => {
          router.push('/admin/drafts');
        }, 1500);
      } else {
        setMessage('❌ 保存失败：' + result.error);
      }
    } catch (error) {
      setMessage('❌ 保存失败，请重试');
    } finally {
      setSaving(false);
    }
  };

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
            <div>
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                {isEditMode ? '编辑文章' : '写新文章'}
              </h1>
              {currentStatus === 'published' && (
                <span className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200 mt-1">
                  已发布
                </span>
              )}
              {currentStatus === 'draft' && isEditMode && (
                <span className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200 mt-1">
                  草稿
                </span>
              )}
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setPreviewMode(!previewMode)}
                className="px-4 py-2 bg-gray-200 dark:bg-gray-800 text-gray-900 dark:text-white rounded-lg text-sm font-medium hover:bg-gray-300 dark:hover:bg-gray-700 transition-colors"
              >
                {previewMode ? '编辑模式' : '预览模式'}
              </button>
              <button
                onClick={handleLogout}
                className="px-4 py-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white text-sm font-medium transition-colors"
              >
                退出登录
              </button>
            </div>
          </div>

          {message && (
            <div className="mb-6 p-4 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg">
              <p className="text-sm text-blue-800 dark:text-blue-300">{message}</p>
            </div>
          )}

          <form className="space-y-6">
            {/* 基本信息 */}
            <div className="bg-white dark:bg-gray-900 rounded-lg p-6 shadow-sm border border-gray-200 dark:border-gray-800">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                基本信息
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    文章标题 <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-black text-gray-900 dark:text-white focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                    placeholder="输入文章标题"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    文章摘要 <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    required
                    value={formData.excerpt}
                    onChange={(e) => setFormData({ ...formData, excerpt: e.target.value })}
                    rows={2}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-black text-gray-900 dark:text-white focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                    placeholder="一句话描述这篇文章"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    分类
                  </label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-black text-gray-900 dark:text-white focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  >
                    <option value="深度分析">深度分析</option>
                    <option value="访谈">访谈</option>
                    <option value="独家消息">独家消息</option>
                  </select>
                </div>

                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    封面图片（可选）
                  </label>

                  {/* 图片预览 */}
                  {formData.image && (
                    <div className="mb-3 relative">
                      <img
                        src={formData.image}
                        alt="封面预览"
                        className="w-full h-48 object-cover rounded-lg border border-gray-200 dark:border-gray-700"
                      />
                      <button
                        type="button"
                        onClick={() => setFormData({ ...formData, image: '' })}
                        className="absolute top-2 right-2 p-1 bg-red-500 text-white rounded-full hover:bg-red-600 transition-colors"
                        title="删除图片"
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                      </button>
                    </div>
                  )}

                  {/* 上传按钮 */}
                  <div className="mb-3">
                    <label className="inline-flex items-center px-4 py-2 bg-orange-500 hover:bg-orange-600 text-white font-medium rounded-lg cursor-pointer transition-colors disabled:opacity-50 disabled:cursor-not-allowed">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                      {uploading ? '上传中...' : '上传图片'}
                      <input
                        type="file"
                        accept="image/jpeg,image/jpg,image/png,image/gif,image/webp"
                        onChange={handleImageUpload}
                        disabled={uploading}
                        className="hidden"
                      />
                    </label>
                    <p className="text-xs text-gray-500 mt-1">支持 JPG、PNG、GIF、WebP 格式，最大 5MB</p>
                  </div>

                  {/* 或者输入图片 URL */}
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-sm text-gray-500">或者</span>
                    <input
                      type="text"
                      value={formData.image}
                      onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                      className="flex-1 px-3 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-black text-gray-900 dark:text-white focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                      placeholder="粘贴图片 URL"
                    />
                  </div>
                </div>

                <div className="flex items-center pt-6">
                  <input
                    type="checkbox"
                    id="featured"
                    checked={formData.featured}
                    onChange={(e) => setFormData({ ...formData, featured: e.target.checked })}
                    className="w-4 h-4 text-orange-500 focus:ring-orange-500 border-gray-300 rounded"
                  />
                  <label htmlFor="featured" className="ml-2 text-sm text-gray-700 dark:text-gray-300">
                    设为精选文章（显示在首页大图区域）
                  </label>
                </div>
              </div>
            </div>

            {/* 内容编辑 */}
            <div className="bg-white dark:bg-gray-900 rounded-lg p-6 shadow-sm border border-gray-200 dark:border-gray-800">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                文章内容（支持 Markdown）
              </h2>

              {!previewMode ? (
                <textarea
                  required
                  value={formData.content}
                  onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                  rows={20}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-black text-gray-900 dark:text-white focus:ring-2 focus:ring-orange-500 focus:border-transparent font-mono text-sm"
                  placeholder="# 开始写作...

支持 Markdown 语法：
## 二级标题
- 列表
**加粗** *斜体*
> 引用
[链接](url)"
                />
              ) : (
                <div className="prose prose-lg dark:prose-invert max-w-none">
                  <div dangerouslySetInnerHTML={{ __html: formData.content.replace(/\n/g, '<br/>') }} />
                </div>
              )}
            </div>

            {/* 操作按钮 */}
            <div className="flex items-center justify-between">
              <button
                type="button"
                onClick={() => router.push('/admin/drafts')}
                className="px-6 py-2 text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors"
              >
                取消
              </button>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => handleSubmit(false)}
                  disabled={saving}
                  className="px-6 py-2 bg-gray-500 hover:bg-gray-600 text-white font-medium rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {saving ? '保存中...' : '保存草稿'}
                </button>

                <button
                  type="button"
                  onClick={() => handleSubmit(true)}
                  disabled={saving}
                  className="px-6 py-2 bg-orange-500 hover:bg-orange-600 text-white font-medium rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {saving ? '发布中...' : currentStatus === 'published' ? '更新发布' : '发表文章'}
                </button>
              </div>
            </div>
          </form>
        </div>
      </main>
    </>
  );
}

export default function NewPostPage() {
  return (
    <Suspense fallback={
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
    }>
      <NewPostContent />
    </Suspense>
  );
}

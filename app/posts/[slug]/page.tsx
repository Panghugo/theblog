import Navigation from '@/components/Navigation';
import Markdown from '@/components/Markdown';
import { getPostBySlug, getAllPostSlugs } from '@/lib/posts';
import Link from 'next/link';
import { notFound } from 'next/navigation';

export async function generateStaticParams() {
  const slugs = await getAllPostSlugs();
  return slugs.map((slug) => ({
    slug,
  }));
}

export default async function PostPage({ params }: { params: { slug: string } }) {
  const post = await getPostBySlug(params.slug);

  if (!post) {
    notFound();
  }

  return (
    <>
      <Navigation />

      <article className="min-h-screen bg-gradient-to-b from-gray-50 to-white dark:from-gray-950 dark:to-black">
        {/* Article Header */}
        <header className="pt-32 pb-8 px-6 sm:px-8">
          <div className="max-w-3xl mx-auto">
            <Link
              href="/"
              className="inline-flex items-center text-sm text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white mb-6 transition-colors"
            >
              <span className="mr-2">←</span>
              返回首页
            </Link>

            <div className="flex items-center gap-3 text-sm text-gray-500 dark:text-gray-400 mb-4">
              <span className="px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-full font-medium">
                {post.category}
              </span>
              <span>·</span>
              <time>{post.date}</time>
              <span>·</span>
              <span>{post.readTime}</span>
            </div>

            <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white leading-tight">
              {post.title}
            </h1>
          </div>
        </header>

        {/* Article Content */}
        <div className="py-8 px-6 sm:px-8">
          <div className="max-w-3xl mx-auto">
            <Markdown content={post.content} />
          </div>
        </div>

        {/* Article Footer */}
        <footer className="py-12 px-6 sm:px-8 border-t border-gray-200 dark:border-gray-800">
          <div className="max-w-3xl mx-auto">
            <div className="flex items-center justify-between mb-6">
              <div className="text-sm text-gray-500 dark:text-gray-400">
                作者：{post.author}
              </div>
              <time className="text-sm text-gray-500 dark:text-gray-400">
                {post.date}
              </time>
            </div>

            <Link
              href="/"
              className="inline-flex items-center justify-center w-full sm:w-auto px-6 py-3 bg-gray-900 dark:bg-white text-white dark:text-gray-900 rounded-full font-medium hover:bg-gray-800 dark:hover:bg-gray-100 transition-colors"
            >
              返回首页
            </Link>
          </div>
        </footer>
      </article>
    </>
  );
}

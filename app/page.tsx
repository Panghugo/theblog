import Navigation from '@/components/Navigation';
import { posts, featuredPosts } from '@/lib/posts';
import Link from 'next/link';
import Image from 'next/image';

export default function Home() {
  const featuredPost = featuredPosts[0];
  const regularPosts = posts.filter(post => post.id !== featuredPost?.id);

  return (
    <>
      <Navigation />

      <main className="min-h-screen bg-white dark:bg-black">
        {/* Slogan Banner */}
        <div className="h-14 bg-gradient-to-r from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-950 border-b border-gray-200 dark:border-gray-800 flex items-center justify-center">
          <p className="text-sm font-medium bg-gradient-to-r from-yellow-600 via-orange-500 to-orange-600 bg-clip-text text-transparent">
            捕捉商业与时代的转场
          </p>
        </div>

        {/* Featured Article - 大图展示 */}
        {featuredPost && (
          <section className="relative h-[60vh] min-h-[500px] overflow-hidden">
            <Link href={`/posts/${featuredPost.id}`} className="block h-full">
              <div className="relative h-full w-full">
                <Image
                  src={featuredPost.image || ''}
                  alt={featuredPost.title}
                  fill
                  className="object-cover"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-br from-black/70 via-black/50 to-orange-950/60" />

                <div className="absolute bottom-0 left-0 right-0 px-6 sm:px-8 pb-12">
                  <div className="max-w-4xl mx-auto">
                    <span className="inline-block px-3 py-1 bg-yellow-500 text-black text-xs font-semibold rounded mb-4">
                      {featuredPost.category}
                    </span>
                    <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4 leading-tight">
                      {featuredPost.title}
                    </h1>
                    <p className="text-lg text-gray-200 mb-4 line-clamp-2">
                      {featuredPost.excerpt}
                    </p>
                    <div className="flex items-center gap-4 text-sm text-gray-300">
                      <span>{featuredPost.author}</span>
                      <span>·</span>
                      <time>{featuredPost.date}</time>
                      <span>·</span>
                      <span>{featuredPost.readTime}</span>
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          </section>
        )}

        {/* Article List - 单列瀑布流 */}
        <section className="py-16 px-6 sm:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-8 pb-4 border-b border-gray-200 dark:border-gray-800">
              最新文章
            </h2>

            <div className="space-y-12">
              {regularPosts.map((post) => (
                <Link
                  key={post.id}
                  href={`/posts/${post.id}`}
                  className="group block"
                >
                  <article className="flex flex-col sm:flex-row gap-6 transition-all duration-300 group-hover:scale-[1.02]">
                    {/* Image - 左侧图片 */}
                    {post.image && (
                      <div className="sm:w-2/5 relative h-48 sm:h-56 overflow-hidden rounded-lg">
                        <Image
                          src={post.image}
                          alt={post.title}
                          fill
                          className="object-cover group-hover:scale-110 transition-transform duration-500"
                        />
                      </div>
                    )}

                    {/* Content - 右侧内容 */}
                    <div className="flex-1 flex flex-col justify-center">
                      <div className="flex items-center gap-3 mb-3">
                        <span className="text-xs font-semibold text-gray-600 dark:text-gray-400">
                          {post.category}
                        </span>
                        <span className="text-gray-300">·</span>
                        <time className="text-xs text-gray-500 dark:text-gray-500">
                          {post.date}
                        </time>
                        <span className="text-gray-300">·</span>
                        <span className="text-xs text-gray-500 dark:text-gray-500">
                          {post.readTime}
                        </span>
                      </div>

                      <h3 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white mb-3 group-hover:text-orange-500 dark:group-hover:text-orange-400 transition-colors leading-tight">
                        {post.title}
                      </h3>

                      <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-3 leading-relaxed">
                        {post.excerpt}
                      </p>

                      {post.author && (
                        <div className="mt-3 text-xs text-gray-500 dark:text-gray-500">
                          {post.author}
                        </div>
                      )}
                    </div>
                  </article>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="py-12 px-6 sm:px-8 border-t border-gray-200 dark:border-gray-800">
          <div className="max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm text-gray-500 dark:text-gray-400">
              © 2025 随时上场. 捕捉商业与时代的转场
            </p>
            <div className="flex items-center gap-6 text-sm text-gray-500 dark:text-gray-400">
              <Link href="/about" className="hover:text-gray-900 dark:hover:text-white transition-colors">
                关于
              </Link>
              <Link href="/rss.xml" className="hover:text-gray-900 dark:hover:text-white transition-colors">
                RSS 订阅
              </Link>
            </div>
          </div>
        </footer>
      </main>
    </>
  );
}

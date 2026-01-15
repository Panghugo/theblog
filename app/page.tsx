import Navigation from '@/components/Navigation';
import { getAllPosts, getFeaturedPosts } from '@/lib/posts';
import Link from 'next/link';
import Image from 'next/image';

export default async function Home() {
  const featuredPosts = await getFeaturedPosts();
  const allPosts = await getAllPosts();
  const featuredPost = featuredPosts[0];
  const regularPosts = allPosts.filter(post => post.id !== featuredPost?.id);

  return (
    <>
      <Navigation />

      <main className="min-h-screen bg-white dark:bg-black">
        {/* Slogan Banner - 更现代的设计 */}
        <div className="pt-16 h-8 bg-gradient-to-r from-orange-50 via-white to-red-50 dark:from-orange-950/20 dark:via-black dark:to-red-950/20 flex items-center justify-center border-b border-gray-200/50 dark:border-gray-800/50">
          <p className="text-xs font-semibold gradient-text">
            捕捉商业与时代的转场
          </p>
        </div>

        {/* Featured Article - 更大胆的设计 */}
        {featuredPost && (
          <section className="relative h-[75vh] min-h-[600px] overflow-hidden group">
            <Link href={`/posts/${featuredPost.slug}`} className="block h-full">
              <div className="relative h-full w-full">
                <Image
                  src={featuredPost.image || ''}
                  alt={featuredPost.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-br from-black/60 via-black/40 to-transparent" />

                <div className="absolute bottom-0 left-0 right-0 px-6 sm:px-8 pb-16 pt-32">
                  <div className="max-w-5xl mx-auto">
                    <span className="inline-block px-4 py-2 bg-gradient-to-r from-orange-500 to-red-500 text-white text-sm font-bold rounded-full mb-6 shadow-lg animate-scale-in">
                      {featuredPost.category}
                    </span>
                    <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight tracking-tight animate-fade-in-up">
                      {featuredPost.title}
                    </h1>
                    <p className="text-xl text-gray-100 mb-6 line-clamp-2 max-w-3xl leading-relaxed">
                      {featuredPost.excerpt}
                    </p>
                    <div className="flex items-center gap-6 text-base text-gray-200">
                      <span className="font-semibold">{featuredPost.author}</span>
                      <span className="text-gray-400">·</span>
                      <time>{featuredPost.date}</time>
                      <span className="text-gray-400">·</span>
                      <span>{featuredPost.readTime}</span>
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          </section>
        )}

        {/* Article List - Bento网格布局 */}
        <section className="py-24 px-6 sm:px-8 bg-gray-50/50 dark:bg-gray-950/50">
          <div className="max-w-7xl mx-auto">
            <div className="mb-12">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4 tracking-tight">
                最新文章
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-400">
                深度分析与独到见解
              </p>
            </div>

            {/* 现代化网格布局 */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {regularPosts.map((post, index) => (
                <Link
                  key={post.id}
                  href={`/posts/${post.slug}`}
                  className="group"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <article className="card-modern h-full flex flex-col animate-fade-in-up">
                    {/* Image */}
                    {post.image && (
                      <div className="relative h-64 overflow-hidden">
                        <Image
                          src={post.image}
                          alt={post.title}
                          fill
                          className="object-cover transition-transform duration-700 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      </div>
                    )}

                    {/* Content */}
                    <div className="flex-1 p-8 flex flex-col">
                      <div className="flex items-center gap-3 mb-4">
                        <span className="text-xs font-bold text-orange-600 dark:text-orange-400 uppercase tracking-wider">
                          {post.category}
                        </span>
                        <span className="text-gray-300">·</span>
                        <time className="text-xs text-gray-500 dark:text-gray-500">
                          {post.date}
                        </time>
                      </div>

                      <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4 group-hover:text-orange-500 dark:group-hover:text-orange-400 transition-colors leading-snug">
                        {post.title}
                      </h3>

                      <p className="text-base text-gray-600 dark:text-gray-400 line-clamp-3 leading-relaxed mb-6 flex-1">
                        {post.excerpt}
                      </p>

                      <div className="flex items-center justify-between pt-4 border-t border-gray-200 dark:border-gray-800">
                        <span className="text-sm text-gray-500 dark:text-gray-500">
                          {post.readTime}
                        </span>
                        <span className="text-sm font-semibold text-orange-500 dark:text-orange-400 group-hover:translate-x-1 transition-transform duration-300">
                          阅读更多 →
                        </span>
                      </div>
                    </div>
                  </article>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="py-16 px-6 sm:px-8 border-t border-gray-200 dark:border-gray-800 bg-white dark:bg-black">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">
                  © 2025 随时上场
                </p>
                <p className="text-xs text-gray-400 dark:text-gray-600">
                  捕捉商业与时代的转场
                </p>
              </div>
              <div className="flex items-center gap-8 text-sm">
                <Link href="/about" className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors">
                  关于
                </Link>
                <Link href="/rss.xml" className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors">
                  RSS
                </Link>
                <Link href="/contact" className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors">
                  联系
                </Link>
              </div>
            </div>
          </div>
        </footer>
      </main>
    </>
  );
}

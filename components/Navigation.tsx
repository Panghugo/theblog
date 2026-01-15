'use client';

import Link from 'next/link';

export default function Navigation() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-gray-200/50 dark:border-gray-800/50">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <div className="flex items-center justify-between h-16">
          <Link
            href="/"
            className="text-xl font-bold text-gray-900 dark:text-white hover:opacity-70 transition-all duration-300"
          >
            随时上场
          </Link>

          <div className="flex items-center gap-8">
            <Link
              href="/admin/new-post"
              className="text-sm font-semibold gradient-text hover:opacity-80 transition-all duration-300"
            >
              写文章
            </Link>
            <Link
              href="/about"
              className="text-sm text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-all duration-300"
            >
              关于
            </Link>
            <Link
              href="/rss.xml"
              className="text-sm text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-all duration-300"
            >
              订阅
            </Link>
            <Link
              href="/contact"
              className="text-sm text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-all duration-300"
            >
              联系
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}

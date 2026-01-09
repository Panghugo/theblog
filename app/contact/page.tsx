import Navigation from '@/components/Navigation';

export default function ContactPage() {
  return (
    <>
      <Navigation />

      <main className="min-h-screen bg-white dark:bg-black">
        <div className="pt-32 pb-16 px-6 sm:px-8">
          <div className="max-w-2xl mx-auto">
            <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-8">
              联系我
            </h1>

            <div className="prose prose-lg dark:prose-invert max-w-none">
              <p className="text-xl text-gray-600 dark:text-gray-400 leading-relaxed mb-8">
                欢迎与我交流商业分析、投资见解或合作机会。
              </p>

              <div className="space-y-6 mb-12">
                <div>
                  <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                    邮箱
                  </h2>
                  <a
                    href="mailto:hugo@example.com"
                    className="text-blue-600 dark:text-blue-400 hover:underline text-lg"
                  >
                    hugo@example.com
                  </a>
                </div>

                <div>
                  <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                    社交媒体
                  </h2>
                  <div className="flex flex-wrap gap-4">
                    <a
                      href="https://twitter.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2 bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
                    >
                      Twitter
                    </a>
                    <a
                      href="https://linkedin.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2 bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
                    >
                      LinkedIn
                    </a>
                    <a
                      href="https://github.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2 bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
                    >
                      GitHub
                    </a>
                  </div>
                </div>

                <div>
                  <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                    订阅更新
                  </h2>
                  <p className="text-gray-600 dark:text-gray-400 mb-4">
                    通过 RSS 订阅我的最新文章
                  </p>
                  <a
                    href="/rss.xml"
                    className="inline-flex items-center px-4 py-2 bg-yellow-500 text-black font-semibold rounded-lg hover:bg-yellow-400 transition-colors"
                  >
                    RSS 订阅
                  </a>
                </div>
              </div>

              <div className="p-6 bg-gray-50 dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-800">
                <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                  <strong>商务合作：</strong>如有商业合作、演讲邀请或咨询需求，请直接发送邮件，我会在 24-48 小时内回复。
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}

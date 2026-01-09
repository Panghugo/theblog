import Navigation from '@/components/Navigation';

export default function AboutPage() {
  return (
    <>
      <Navigation />

      <main className="min-h-screen bg-gradient-to-b from-gray-50 to-white dark:from-gray-950 dark:to-black">
        <div className="pt-32 pb-16 px-6 sm:px-8">
          <div className="max-w-3xl mx-auto">
            <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-8">
              关于我
            </h1>

            <div className="prose prose-lg dark:prose-invert max-w-none">
              <p className="text-xl text-gray-600 dark:text-gray-400 leading-relaxed mb-6">
                你好！我是 Hugo，一名热爱技术的开发者。
              </p>

              <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-6">
                我热衷于探索新技术，并将其应用到实际项目中。通过这个博客，我希望分享我的学习经验、项目心得以及对技术的思考。
              </p>

              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mt-8 mb-4">
                技术栈
              </h2>

              <ul className="list-disc list-inside text-gray-700 dark:text-gray-300 space-y-2 mb-6">
                <li>Next.js & React</li>
                <li>TypeScript</li>
                <li>Node.js</li>
                <li>Python</li>
                <li>Tailwind CSS</li>
              </ul>

              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mt-8 mb-4">
                联系方式
              </h2>

              <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                如果你想与我交流，可以通过以下方式联系我：
              </p>

              <div className="flex flex-wrap gap-4 mt-4">
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 bg-gray-900 dark:bg-white text-white dark:text-gray-900 rounded-full font-medium hover:bg-gray-800 dark:hover:bg-gray-100 transition-colors"
                >
                  GitHub
                </a>
                <a
                  href="https://twitter.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 bg-gray-900 dark:bg-white text-white dark:text-gray-900 rounded-full font-medium hover:bg-gray-800 dark:hover:bg-gray-100 transition-colors"
                >
                  Twitter
                </a>
                <a
                  href="mailto:your@email.com"
                  className="px-4 py-2 bg-gray-900 dark:bg-white text-white dark:text-gray-900 rounded-full font-medium hover:bg-gray-800 dark:hover:bg-gray-100 transition-colors"
                >
                  Email
                </a>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}

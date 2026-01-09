import Navigation from '@/components/Navigation';

export default function AboutPage() {
  return (
    <>
      <Navigation />

      <main className="min-h-screen bg-white dark:bg-black">
        <div className="pt-32 pb-16 px-6 sm:px-8">
          <div className="max-w-2xl mx-auto">
            {/* Hero */}
            <div className="mb-12">
              <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-4">
                为什么是"随时上场"？
              </h1>
              <p className="text-xl text-gray-600 dark:text-gray-400 leading-relaxed">
                捕捉商业与时代的转场
              </p>
            </div>

            {/* Content */}
            <div className="prose prose-lg dark:prose-invert max-w-none space-y-8">
              <section>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                  时代不等人
                </h2>
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                  我们生活在一个加速变化的时代。技术在迭代，市场在重构，规则在重写。
                  等到"完全准备好"再上场，机会早已溜走。
                </p>
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                  真正的创造者，都是在行动中学习，在实践中调整。他们不等风来，他们造船。
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                  关注创造者
                </h2>
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                  我关注的不是大公司的静态故事，而是<strong>创造者的动态决策</strong>。
                </p>
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                  他们如何在不确定性中做决定？如何在资源有限时寻找突破口？
                  如何在失败后重新站起来？这些才是与我们有关的商业真相。
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                  我是谁
                </h2>
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                  我是 Hugo，一名商业观察者和实践者。
                </p>
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                  我相信，好的商业分析不应该只是事后诸葛亮，而应该帮助读者在关键时刻做出更好的决策。
                </p>
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                  我的关注领域包括：
                </p>
                <ul className="list-disc list-inside text-gray-700 dark:text-gray-300 space-y-2 ml-4">
                  <li>新商业模式的诞生与演化</li>
                  <li>技术创新对传统行业的重塑</li>
                  <li>消费趋势的变迁与机会</li>
                  <li>创业公司的成长与困境</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                  这个博客写什么
                </h2>
                <div className="space-y-4">
                  <div className="p-4 bg-gray-50 dark:bg-gray-900 rounded-lg">
                    <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                      深度分析
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      解读商业现象背后的逻辑，帮助你理解"为什么"
                    </p>
                  </div>

                  <div className="p-4 bg-gray-50 dark:bg-gray-900 rounded-lg">
                    <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                      创造者对话
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      与创业者和决策者的对话，分享他们的思考与行动
                    </p>
                  </div>

                  <div className="p-4 bg-gray-50 dark:bg-gray-900 rounded-lg">
                    <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                      商业观察
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      及时捕捉商业世界的转场时刻，发现机会
                    </p>
                  </div>

                  <div className="p-4 bg-gray-50 dark:bg-gray-900 rounded-lg border-2 border-dashed border-gray-300 dark:border-gray-700">
                    <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                      播客 · 即将上线
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      与创造者的音频对话，随时收听
                    </p>
                  </div>
                </div>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                  写给你的
                </h2>
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                  这个博客写给那些不想等待"准备好"的人。
                </p>
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                  无论你是创业者、投资者，还是对商业世界充满好奇的观察者，我希望这里的分享能帮助你：
                </p>
                <ul className="list-disc list-inside text-gray-700 dark:text-gray-300 space-y-2 ml-4">
                  <li>理解商业世界的底层逻辑</li>
                  <li>从创造者的经验中学习</li>
                  <li>在关键时刻敢于上场</li>
                </ul>
                <blockquote className="border-l-4 border-yellow-500 pl-4 my-6 italic text-gray-700 dark:text-gray-300">
                  "时代不等人，随时上场。"
                </blockquote>
              </section>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}

export interface Post {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  readTime: string;
  category: string;
}

export const posts: Post[] = [
  {
    id: '1',
    title: '欢迎来到我的博客',
    excerpt: '这是我的第一篇博客文章。在这里，我将分享我的技术经验、学习心得和对生活的思考。希望我的分享能对你有所帮助。',
    content: `# 欢迎来到我的博客

这是我的第一篇博客文章。在这里，我将分享我的技术经验、学习心得和对生活的思考。

## 关于这个博客

这个博客使用 **Next.js 14** 构建，采用了苹果风格的设计理念，追求简洁、优雅的用户体验。

### 主要特点

- 🎨 **苹果风格设计** - 简洁、优雅、现代
- ⚡ **Next.js 14** - 最新的 React 框架
- 🌙 **深色模式** - 完美支持明暗主题
- 📱 **响应式布局** - 在所有设备上都有良好的体验
- ✍️ **Markdown 支持** - 使用 Markdown 撰写文章

## 未来计划

> "学习是一个持续的过程，技术之路永无止境。"

我计划在博客中分享以下内容：

1. 前端开发技术（React、Next.js、TypeScript）
2. 后端开发经验（Node.js、Python）
3. 项目实战经验
4. 学习心得与思考

## 结语

感谢你的阅读！如果你有任何问题或建议，欢迎通过"关于"页面联系我。

让我们一起在技术的道路上不断前进！🚀`,
    date: '2025-01-09',
    readTime: '3 分钟',
    category: '生活',
  },
  {
    id: '2',
    title: 'Next.js 14 新特性探索',
    excerpt: 'Next.js 14 带来了许多令人兴奋的新特性，包括改进的 App Router、Server Actions 和部分预渲染等。让我们一起探索这些新功能。',
    content: `# Next.js 14 新特性探索

Next.js 14 带来了许多令人兴奋的新特性和改进，让我们一起来探索这些强大的功能。

## 🎯 主要新特性

### 1. Server Actions 稳定版

Server Actions 现在已经稳定，允许你直接在服务器上运行异步函数：

\`\`\`typescript
async function createPost(formData: FormData) {
  'use server';
  const post = await db.posts.create({ ... });
  revalidatePath('/posts');
}
\`\`\`

### 2. 部分预渲染 (Partial Prerendering)

这是一个革命性的功能，结合了静态和渲染的优势：

- **静态 Shell** - 立即加载的静态部分
- **动态内容** - 按需流式传输的动态部分

### 3. Turbopack 改进

Turbopack 性能进一步提升：

- 本地开发速度提升 **5000 倍**
- 更快的生产构建
- 更好的错误提示

## 🚀 性能优化

### 图像优化

\`\`\`jsx
import Image from 'next/image';

<Image
  src="/photo.jpg"
  width={800}
  height={600}
  alt="照片"
  priority
/>
\`\`\`

### 字体优化

\`\`\`typescript
import { Inter } from 'next/font/google';

const inter = Inter({ subsets: ['latin'] });
\`\`\`

## 📚 总结

Next.js 14 是一次重要的更新，带来了：

| 特性 | 状态 | 影响 |
|------|------|------|
| Server Actions | ✅ 稳定 | 简化数据流 |
| Partial Prerendering | 🧪 实验性 | 性能提升 |
| Turbopack | 🚀 改进 | 开发体验 |

> "Next.js 让 Web 开发变得更快、更简单。"

## 参考资源

- [Next.js 官方文档](https://nextjs.org/docs)
- [Next.js GitHub](https://github.com/vercel/next.js)`,
    date: '2025-01-08',
    readTime: '5 分钟',
    category: '技术',
  },
  {
    id: '3',
    title: '构建苹果风格的设计',
    excerpt: '苹果的设计理念以简洁、优雅著称。本文将分享如何运用现代 Web 技术来打造苹果风格的用户界面。',
    content: `# 构建苹果风格的设计

苹果的设计理念以简洁、优雅著称。本文将分享如何运用现代 Web 技术来打造苹果风格的用户界面。

## 🎨 苹果设计原则

### 1. 简洁至上

Apple 的设计哲学强调：

> "设计不仅是它看起来是什么，感觉和如何工作是同样重要的。"

关键要素：
- **留白** - 给内容呼吸的空间
- **清晰的层次** - 明确的视觉层级
- **聚焦内容** - 减少干扰元素

### 2. 一致性

在颜色、字体、间距等方面保持一致性：

\`\`\`css
/* 设计系统示例 */
:root {
  --spacing-unit: 8px;
  --radius-sm: 8px;
  --radius-md: 12px;
  --radius-lg: 16px;
}
\`\`\`

## 🛠️ 实现技巧

### 毛玻璃效果 (Backdrop Blur)

\`\`\`css
.navbar {
  backdrop-filter: blur(20px);
  background: rgba(255, 255, 255, 0.7);
}
\`\`\`

### 平滑动画

\`\`\`css
.transition {
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}
\`\`\`

### 阴影层次

\`\`\`css
.shadow-sm { box-shadow: 0 1px 2px rgba(0, 0, 0, 0.05); }
.shadow-md { box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1); }
.shadow-lg { box-shadow: 0 10px 15px rgba(0, 0, 0, 0.15); }
\`\`\`

## 📐 布局示例

### 卡片设计

- 圆角: \`12px - 16px\`
- 内边距: \`24px - 32px\`
- 微妙的边框和阴影

### 排版

- **标题**: 大胆、清晰
- **正文**: 良好的行高 (1.6 - 1.8)
- **颜色对比**: 符合 WCAG 标准

## 🎯 最佳实践

1. **使用系统字体** - San Francisco (苹果系统字体)
2. **深色模式** - 完美支持明暗主题
3. **响应式设计** - 移动优先
4. **性能优化** - 快速加载、流畅动画

## 📚 总结

苹果风格设计的核心：

1. ✨ 简洁而不简单
2. 🎯 内容至上
3. 🔄 细节打磨
4. 🚀 性能优先

> "优秀的设计是显而易见的。伟大的设计是透明的。"

希望这些技巧能帮助你创建出优雅的苹果风格界面！`,
    date: '2025-01-07',
    readTime: '4 分钟',
    category: '设计',
  },
];

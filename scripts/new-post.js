#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const readline = require('readline');

const postsDirectory = path.join(__dirname, '../posts');
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// 默认值
const defaults = {
  category: '深度分析',
  readTime: '5 分钟',
  author: 'Hugo',
  featured: false,
};

const question = (prompt) => new Promise((resolve) => rl.question(prompt, resolve));

async function createPost() {
  console.log('\n✨ 创建新文章\n');

  // 获取用户输入
  const title = await question('文章标题: ');
  if (!title) {
    console.log('❌ 标题不能为空');
    rl.close();
    return;
  }

  const excerpt = await question('文章摘要（一行，简短描述）: ');

  const categoryInput = await question(`分类 (回车默认"${defaults.category}"): `);
  const category = categoryInput || defaults.category;

  const readTimeInput = await question(`阅读时长 (回车默认"${defaults.readTime}"): `);
  const readTime = readTimeInput || defaults.readTime;

  const featuredInput = await question('设为精选文章? (y/N, 回车默认N): ');
  const featured = featuredInput.toLowerCase() === 'y';

  const imageInput = await question('封面图片URL (可选，回车跳过): ');

  // 生成文件名（英文，用连字符）
  const slug = await question('文件名 (英文，如: shein-analysis): ');

  // 生成日期
  const today = new Date();
  const date = today.toISOString().split('T')[0];

  // 生成 frontmatter
  const frontmatter = `---
title: ${title}
excerpt: ${excerpt}
date: ${date}
readTime: ${readTime}
category: ${category}
${imageInput ? `image: ${imageInput}` : ''}
featured: ${featured}
author: ${defaults.author}
---

# ${title}

> 在这里开始写作...

`;

  // 写入文件
  const filename = `${slug}.md`;
  const filepath = path.join(postsDirectory, filename);

  fs.writeFileSync(filepath, frontmatter, 'utf8');

  console.log(`\n✅ 文章创建成功！`);
  console.log(`📄 文件: ${filename}`);
  console.log(`📍 路径: ${filepath}`);
  console.log(`\n💡 下一步：`);
  console.log(`   1. 用编辑器打开文件开始写作`);
  console.log(`   2. 保存后运行: npm run dev`);
  console.log(`   3. 部署: vercel --prod\n`);

  rl.close();
}

createPost().catch(console.error);

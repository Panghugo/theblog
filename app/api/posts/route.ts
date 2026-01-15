import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { getRandomDefaultImage } from '@/lib/default-images';

// 生成文件名的辅助函数
function generateSlug(title: string): string {
  const date = new Date();
  const dateStr = date.toISOString().split('T')[0].replace(/-/g, '');
  const timeStr = Date.now().toString().slice(-4);
  return `${dateStr}-${timeStr}`;
}

// 计算阅读时长
function calculateReadTime(content: string): string {
  // 移除 Markdown 标记
  const plainText = content
    .replace(/#{1,6}\s/g, '') // 标题
    .replace(/\*\*/g, '') // 加粗
    .replace(/\*/g, '') // 斜体
    .replace(/\[.*\]\(.*\)/g, '') // 链接
    .replace(/`{1,3}/g, '') // 代码
    .replace(/>/g, '') // 引用
    .replace(/\n/g, ''); // 换行

  // 中文字符数
  const chineseChars = (plainText.match(/[\u4e00-\u9fa5]/g) || []).length;
  // 英文单词数
  const englishWords = plainText
    .replace(/[\u4e00-\u9fa5]/g, ' ')
    .split(/\s+/)
    .filter(word => word.length > 0).length;

  // 计算阅读时间（中文：400字/分钟，英文：200词/分钟）
  const readTimeMinutes = Math.ceil((chineseChars / 400) + (englishWords / 200));

  // 如果少于1分钟，显示"1分钟"，否则显示"X分钟"
  if (readTimeMinutes < 1) {
    return '1 分钟';
  }

  return `${readTimeMinutes} 分钟`;
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      title,
      excerpt,
      content,
      category,
      image,
      featured,
      slug,
      author,
    } = body;

    // 验证必填字段
    if (!title || !excerpt) {
      return NextResponse.json(
        { error: '标题和摘要不能为空' },
        { status: 400 }
      );
    }

    // 生成日期
    const today = new Date();
    const date = today.toISOString().split('T')[0];

    // 自动计算阅读时长
    const readTime = calculateReadTime(content);

    // 如果没有提供图片，随机选择默认图片
    const finalImage = image || getRandomDefaultImage();

    // 如果没有提供 slug，自动生成
    const finalSlug = slug || generateSlug(title);

    // 生成 frontmatter
    const frontmatter = matter.stringify(content, {
      title,
      excerpt,
      date,
      readTime,
      category: category || '深度分析',
      image: finalImage,
      featured: featured || false,
      author: author || 'Hugo',
      published: false, // 默认为草稿
    });

    // 保存文件
    const postsDirectory = path.join(process.cwd(), 'posts');
    const filepath = path.join(postsDirectory, `${finalSlug}.md`);

    // 确保目录存在
    if (!fs.existsSync(postsDirectory)) {
      fs.mkdirSync(postsDirectory, { recursive: true });
    }

    // 写入文件
    fs.writeFileSync(filepath, frontmatter, 'utf8');

    return NextResponse.json({
      success: true,
      message: '文章保存成功',
      file: `${finalSlug}.md`,
      slug: finalSlug,
    });
  } catch (error) {
    console.error('保存文章失败:', error);
    return NextResponse.json(
      { error: '保存失败，请重试' },
      { status: 500 }
    );
  }
}

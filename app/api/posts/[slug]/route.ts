import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { getRandomDefaultImage } from '@/lib/default-images';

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

// 获取单篇文章
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await params;
    const postsDirectory = path.join(process.cwd(), 'posts');
    const filepath = path.join(postsDirectory, `${slug}.md`);

    if (!fs.existsSync(filepath)) {
      return NextResponse.json(
        { error: '文章不存在' },
        { status: 404 }
      );
    }

    const fileContents = fs.readFileSync(filepath, 'utf8');
    const { data, content } = matter(fileContents);

    return NextResponse.json({
      slug: slug,
      title: data.title || '',
      excerpt: data.excerpt || '',
      content,
      date: data.date || '',
      readTime: data.readTime || '',
      category: data.category || '',
      image: data.image || '',
      featured: data.featured || false,
      author: data.author || 'Hugo',
      published: data.published || false,
    });
  } catch (error) {
    console.error('获取文章失败:', error);
    return NextResponse.json(
      { error: '获取文章失败' },
      { status: 500 }
    );
  }
}

// 更新文章
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await params;
    const body = await request.json();
    const {
      title,
      excerpt,
      content,
      category,
      image,
      featured,
      author,
      published,
    } = body;

    const postsDirectory = path.join(process.cwd(), 'posts');
    const filepath = path.join(postsDirectory, `${slug}.md`);

    if (!fs.existsSync(filepath)) {
      return NextResponse.json(
        { error: '文章不存在' },
        { status: 404 }
      );
    }

    // 读取现有文章获取日期
    const fileContents = fs.readFileSync(filepath, 'utf8');
    const { data: existingData } = matter(fileContents);

    // 自动计算阅读时长
    const readTime = calculateReadTime(content);

    // 如果没有提供图片，随机选择默认图片
    const finalImage = image || getRandomDefaultImage();

    // 生成 frontmatter
    const frontmatter = matter.stringify(content, {
      title,
      excerpt,
      date: existingData.date, // 保持原有日期
      readTime,
      category: category || '深度分析',
      image: finalImage,
      featured: featured || false,
      author: author || 'Hugo',
      published: published || false,
    });

    // 写入文件
    fs.writeFileSync(filepath, frontmatter, 'utf8');

    return NextResponse.json({
      success: true,
      message: published ? '文章已发布' : '草稿已保存',
      slug: slug,
    });
  } catch (error) {
    console.error('更新文章失败:', error);
    return NextResponse.json(
      { error: '更新失败，请重试' },
      { status: 500 }
    );
  }
}

// 删除文章
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await params;
    const postsDirectory = path.join(process.cwd(), 'posts');
    const filepath = path.join(postsDirectory, `${slug}.md`);

    if (!fs.existsSync(filepath)) {
      return NextResponse.json(
        { error: '文章不存在' },
        { status: 404 }
      );
    }

    fs.unlinkSync(filepath);

    return NextResponse.json({
      success: true,
      message: '文章已删除',
    });
  } catch (error) {
    console.error('删除文章失败:', error);
    return NextResponse.json(
      { error: '删除失败，请重试' },
      { status: 500 }
    );
  }
}

import { NextResponse } from 'next/server';
import { getAllPostsWithStatus } from '@/lib/posts';

export async function GET() {
  try {
    const posts = await getAllPostsWithStatus();

    return NextResponse.json({
      posts,
    });
  } catch (error) {
    console.error('获取文章失败:', error);
    return NextResponse.json(
      { error: '获取文章失败' },
      { status: 500 }
    );
  }
}

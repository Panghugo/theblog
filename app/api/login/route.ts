import { NextRequest, NextResponse } from 'next/server';

// 简单的密码验证（生产环境应该使用更安全的方式）
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'SvUiUhIh@0131';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { password } = body;

    if (password === ADMIN_PASSWORD) {
      // 创建响应并设置 cookie
      const response = NextResponse.json({
        success: true,
        message: '登录成功',
      });

      response.cookies.set('admin_auth', 'true', {
        httpOnly: true,
        sameSite: 'lax',
        maxAge: 60 * 60 * 24 * 7, // 7 天
        path: '/',
      });

      return response;
    }

    return NextResponse.json(
      {
        success: false,
        error: '密码错误',
      },
      { status: 401 }
    );
  } catch (error) {
    console.error('登录失败:', error);
    return NextResponse.json(
      { error: '登录失败，请重试' },
      { status: 500 }
    );
  }
}

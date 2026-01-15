import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  // 检查是否是 admin 路由
  if (request.nextUrl.pathname.startsWith('/admin')) {
    // 登录页面不需要认证
    if (request.nextUrl.pathname === '/admin/login') {
      return NextResponse.next();
    }

    // 检查认证 cookie
    const authToken = request.cookies.get('admin_auth');

    if (!authToken || authToken.value !== 'true') {
      // 未认证，重定向到登录页面
      return NextResponse.redirect(new URL('/admin/login', request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: '/admin/:path*',
};

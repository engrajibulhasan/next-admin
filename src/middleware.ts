// middleware.ts
import type { NextRequest } from 'next/server';
import { NextResponse } from 'next/server';

export async function middleware(request: NextRequest) {
  // const accessToken = request.cookies.get('access_token');
  // const refreshToken = request.cookies.get('refresh_token');

  // if (request.nextUrl.pathname === '/') {
  //   if (accessToken || refreshToken) {
  //     return NextResponse.redirect(new URL('/dashboard', request.url));
  //   }
  // } else {
  //   if (!accessToken && !refreshToken) {
  //     return NextResponse.redirect(new URL('/', request.url));
  //   }
  // }

  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
};

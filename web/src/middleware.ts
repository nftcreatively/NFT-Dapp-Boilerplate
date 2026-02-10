import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const token = request.cookies.get('token')?.value;
  const { pathname } = request.nextUrl;

  // Korunması gereken dashboard yolu
  const isDashboardPath = pathname.startsWith('/dashboard');

  // Giriş/kayıt yolları
  const isAuthPath = pathname.startsWith('/login');

  // Eğer token yoksa ve korumalı bir sayfaya erişmeye çalışıyorsa
  if (!token && isDashboardPath) {
    // Login sayfasına yönlendir
    return NextResponse.redirect(new URL('/login', request.url));
  }

  // Eğer token varsa ve login/register sayfasına gitmeye çalışıyorsa
  if (token && isAuthPath) {
    // Dashboard'a yönlendir
    return NextResponse.redirect(new URL('/dashboard', request.url));
  }

  // Eğer ana sayfaya gelinirse ve token varsa dashboard'a, yoksa login'e yönlendir.
  if (pathname === '/') {
    if (token) {
        return NextResponse.redirect(new URL('/dashboard', request.url));
    }
    return NextResponse.redirect(new URL('/login', request.url));
  }


  return NextResponse.next();
}

// Middleware'in hangi yollarda çalışacağını belirtir
export const config = {
  matcher: ['/', '/dashboard/:path*', '/login'],
};

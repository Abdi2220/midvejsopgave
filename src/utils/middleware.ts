import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(req: NextRequest) {
  const token = req.cookies.get('supabase-auth-token'); // Replace with your actual auth token key

  // Allow access to the login page and public assets
  if (req.nextUrl.pathname.startsWith('/login') || req.nextUrl.pathname.startsWith('/_next') || req.nextUrl.pathname.startsWith('/assets')) {
    return NextResponse.next();
  }

  // Redirect to login if no token is found
  if (!token) {
    return NextResponse.redirect(new URL('/login', req.url));
  }

  // Allow access if token exists
  return NextResponse.next();
}

// Apply middleware to all routes
export const config = {
  matcher: '/:path*', // Apply middleware to all routes
};
// middleware.ts
import "server-only";

import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
// Import auth admin instance (ensure it can run in the Edge runtime)
// You may need to use a library like 'next-firebase-auth-edge' for full Edge compatibility.
import admin from "@/lib/firebaseAdmin";

export async function proxy(request: NextRequest) {
  const sessionCookie = request.cookies.get('session')?.value;
  const { pathname } = request.nextUrl;

  // Define public paths that don't require auth
  const publicPaths = ['/', '/_next/', '/favicon.ico', '/404', '/_not-found'];

  // return NextResponse.next();

  if (publicPaths.includes(pathname)) {
    return NextResponse.next();
  } 

  // Define auths paths that redirect users.
  const authPaths = ['/sign-up', '/sign-in'];
  if (authPaths.includes(pathname)) {
    if(!sessionCookie){
      return NextResponse.next();
    }
    else {
      return NextResponse.redirect(new URL('/', request.url));
    }
  }  
  
  // Verify the session cookie
  if (!sessionCookie) {
    // Redirect to login page if no session cookie
    return NextResponse.redirect(new URL('/sign-in', request.url));
  }

  try {
    // Use Firebase Admin SDK to verify the cookie (pseudo-code)
    const decodedClaims = await admin.auth().verifySessionCookie(sessionCookie, true);
    // Logic to refresh token if expired
    return NextResponse.next();
  } catch (error) {
    // Redirect to login page if verification fails
    return NextResponse.redirect(new URL('/sign-in', request.url));
  }
}

// Configure paths where middleware should run
export const config = {
  matcher: '/((?!api|_next/static|_next/image|favicon.ico|imgs).*)', // Protect all routes except static files etc.
};

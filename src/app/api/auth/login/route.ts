import "server-only";

// app/api/login/route.ts (Server-side API Route)
import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
// import { authAdmin } from '@/utils/firebase-admin'; // Your admin-side firebase config
import admin from "@/lib/firebaseAdmin";


export async function POST(request: Request) {
  const authorization = request.headers.get('Authorization');
  const idToken = authorization?.split('Bearer ')[1];
  const cookieStore = await cookies();


  if (!idToken) {
    return new NextResponse('Unauthorized', { status: 401 });
  }

  try {
    // Verify the ID token using the Firebase Admin SDK
    await admin.auth().verifyIdToken(idToken);

    // Create a session cookie with a short expiration (e.g., 5 days)
    const expiresIn = 60 * 60 * 24 * 5 * 1000; // 5 days
    const sessionCookie = await admin.auth().createSessionCookie(idToken, { expiresIn });

    // Set the session cookie as an httpOnly cookie
    cookieStore.set('session', sessionCookie, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production', // Use secure in production
      maxAge: expiresIn / 1000, // maxAge in seconds
      path: '/',
    });

    return NextResponse.json({ message: 'Logged in successfully' });
  } catch (error) {
    console.error(error);
    return new NextResponse('Invalid token', { status: 401 });
  }
}

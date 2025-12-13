import "server-only";

import admin from "@/lib/firebaseAdmin";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  // Example: Verify an ID token
  const idToken = req.headers.get("Authorization")?.split("Bearer ")[1];

  if (!idToken) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const decodedToken = await admin.auth().verifyIdToken(idToken);
    // Use the decoded token for further logic
    return NextResponse.json({ status: "Success", uid: decodedToken.uid });
  } catch (error) {
    return NextResponse.json({ error: "Invalid token" }, { status: 401 });
  }
}

export async function GET() {
  return NextResponse.json({
    message: "Hello from Next.js API server!",
    timestamp: new Date().toISOString(),
  });
}
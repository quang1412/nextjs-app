import "server-only";

import { cookies } from "next/headers";
import { NextResponse } from "next/server";

export async function POST() {
  const cookieStore = await cookies();
  // Delete the specific session cookies
  cookieStore.delete("session"); // Replace "sessionCookieName" with your actual cookie name

  // Return a success response
  return NextResponse.json({ success: true, message: "Logged out successfully" });
}

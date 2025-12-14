"use server"

import { ReadonlyHeaders } from "next/dist/server/web/spec-extension/adapters/headers"
import { ReadonlyRequestCookies } from "next/dist/server/web/spec-extension/adapters/request-cookies"
import { cookies, headers } from "next/headers"
import admin from "./firebaseAdmin"

export async function getAuthUser() {
  const cookieStore: ReadonlyRequestCookies = await cookies()

  // 1️⃣ Cookie first
  const session = cookieStore.get("session")?.value
  if (session) {
    return admin.auth().verifySessionCookie(session)
  }

  // 2️⃣ Bearer fallback
  const reqHeaders: ReadonlyHeaders = await headers();
  const authHeader = reqHeaders.get("authorization")
  if (authHeader?.startsWith("Bearer ")) {
    const token = authHeader.substring(7)
    return admin.auth().verifyIdToken(token)
  }

  throw new Error("Unauthorized")
}

"use server"

import { cookies } from "next/headers"
import admin from "./firebaseAdmin"
import { cache } from "react"


export const getAuthUser = cache(async () => {
  const cookieStore = await cookies();
  const cookie = cookieStore.get("session")?.value
  let user = null
  if (cookie) {
    const decoded = await admin.auth().verifySessionCookie(cookie);
    user = decoded;
  }
  return user;
})

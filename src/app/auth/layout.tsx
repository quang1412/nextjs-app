'use server';

import { ReactNode } from "react"
import { AuthProvider } from "@/contexts/AuthContext"
import { getAuthUser } from "@/lib/auth-server"
import { redirect } from 'next/navigation';

export default async function AppLayout({ children }: {children:ReactNode}) {
  const user = await getAuthUser();

  if(user) return redirect('/');

  return (
    <AuthProvider>
      {children}
    </AuthProvider>
  )
}
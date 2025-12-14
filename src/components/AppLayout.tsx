'use server';

import { getAuthUser } from '@/lib/auth-server';

import { ConfirmationProvider } from '@/contexts/ConfirmationContext';
// import { OTPProvider } from "@/contexts/OtpVerifyContext";
import Navbar from "./navbar"
import { UserProvider } from '@/contexts/UserContext';
// import { Spinner } from "@/components/ui/spinner"
// import { useState } from 'react';
// import { usePathname } from 'next/navigation';

interface AppLayoutProps {
  children: React.ReactNode;
}

export default async function AppLayout({ children }: AppLayoutProps) {
  const user = await getAuthUser();

  return (<>
    <UserProvider initialUser={user}>

    <ConfirmationProvider>
      <Navbar/>
        <main className="container bg-gray-100 dark:bg-gray-900 min-h-screen min-w-screen">
          {children}
        </main>
    </ConfirmationProvider>

    </UserProvider>
  </>);
}
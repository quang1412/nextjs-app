'use client';

// import { useAuth } from "@/contexts/AuthContext";
import { AuthProvider } from "@/contexts/AuthContext";

import { ConfirmationProvider } from '@/contexts/ConfirmationContext';
import { OTPProvider } from "@/contexts/OtpVerifyContext";
import { ThemeProvider } from "@/contexts/ThemeProvider"
import { usePathname } from 'next/navigation';
import Navbar from "./navbar"
// import { Spinner } from "@/components/ui/spinner"


interface AppLayoutProps {
  children: React.ReactNode;
}

export default function AppLayout({ children }: AppLayoutProps) {
  const pathname = usePathname();
  // const { loading} = useAuth()
  
  // Ẩn navbar trên trang login
  const hideNavBar = pathname === '/sign-in';

  return (
    <AuthProvider>
      <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
        <ConfirmationProvider>
          <OTPProvider>
            {!hideNavBar && <Navbar />}
            <main className={(hideNavBar ? '' : ' pt-25 ') + "container bg-gray-100 dark:bg-gray-900 min-h-screen min-w-screen"}>
              {children}
            </main>
          </OTPProvider>
        </ConfirmationProvider>
      </ThemeProvider>
    </AuthProvider> 
  );
}

// container mx-auto px-4 py-6 md:px-6 max-w-(--breakpoint-xl)
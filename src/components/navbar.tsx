"use client"

// import { useAuth } from '@/contexts/AuthContext';
import { useAccount } from "@/contexts/UserContext";

import { Button } from "@/components/ui/button";
import { Logo } from "@/components/logo";
import { NavMenu } from "@/components/nav-menu";
import { Spinner } from "@/components/ui/spinner"
import { NavigationSheet } from "@/components/navigation-sheet";
import Link from "next/link";

import { ThemeSwitcher } from "@/components/theme-switcher";
import NavAvatar from "@/components/NavAvatar";

const Navbar = () => {
  const { loading, user } = useAccount();
  // const { setTheme } = useTheme()

  return (
    <>
    <div className='fixed top-0 min-w-screen h-30 bg-gray z-0' style={{
      backdropFilter: 'blur(8px)', 
      WebkitBackdropFilter: 'blur(8px)',
      maskImage: 'linear-gradient( to bottom, black 70%, transparent 100% )',
      WebkitMaskImage: 'linear-gradient( to bottom, black 70%, transparent 100% )',
      }}>&nbsp;</div>
    <nav className="fixed top-6 inset-x-4 h-16 bg-background border max-w-(--breakpoint-xl) mx-auto rounded-full">
      <div className="h-full flex items-center justify-between mx-auto px-4  z-10">
        <Link href="/">
          <Logo />
        </Link>

        {/* Desktop Menu */}
        <NavMenu className="hidden md:block" />

        <div className="flex items-center gap-3">
          {loading ? <Spinner/> : !user ? <Link href="/sign-in">
            <Button
              variant="outline"
              className="hidden inline-flex rounded-full cursor-pointer"
              role="button"
            >
              Đăng nhập
            </Button>
          </Link> : <NavAvatar/>}
          <div className='hidden sm:inline-flex'>
            <ThemeSwitcher/>
          </div>
            
          {/* <Button className="rounded-full">Get Started</Button> */}

          {/* Mobile Menu */}
          <div className="md:hidden">
            <NavigationSheet />
          </div>
        </div>
      </div>
    </nav>
    </>
  );
};

export default Navbar;

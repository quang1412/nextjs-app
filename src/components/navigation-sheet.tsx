'use client'

import { useState, } from "react";

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { VisuallyHidden } from "@radix-ui/react-visually-hidden";
import { Menu } from "lucide-react";
import { Logo } from "./logo";
import { NavMenu } from "@/components/nav-menu";
import Link from "next/link";
import { ThemeSwitcher } from "@/components/theme-switcher";


export const NavigationSheet = () => {
  const [isOpen, setIsOpen ] = useState<boolean>(false);

  return (
    <Sheet open={isOpen} onOpenChange={open => setIsOpen(open)} >
      <VisuallyHidden>
        <SheetTitle>Navigation Menu</SheetTitle>
      </VisuallyHidden>

      <SheetTrigger asChild>
        <Button variant="outline" size="icon" className="rounded-full">
          <Menu />
        </Button>
      </SheetTrigger>
      <SheetContent className="px-6 py-3">
        <Link href="/" onClick={() => setIsOpen(false)}>
            <Logo />
        </Link>
        <NavMenu orientation="vertical" className="mt-6 [&>div]:h-full" onSelect={() => setIsOpen(false)}/>
        <ThemeSwitcher/>
      </SheetContent>
    </Sheet>
  );
};

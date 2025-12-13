"use client";

import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import Link from "next/link";
import { ComponentProps } from "react";

const listItems = [
  {
    href: "/",
    property: 'Home',
    active: true,
  }, 
  {
    href: "#",
    property: 'Blog',
    active: false,
  }, 
  {
    href: "#",
    property: 'About',
    active: false,
  },  
];
  
export const NavMenu = (props: ComponentProps<typeof NavigationMenu>) => {
  const { onSelect } = props;

  return (<NavigationMenu {...props}>
    <NavigationMenuList className="space-x-0 data-[orientation=vertical]:flex-col data-[orientation=vertical]:items-start data-[orientation=vertical]:justify-start">
      {listItems.map((item) => (
        <NavigationMenuItem value={item.property} key={item.property} >
          <NavigationMenuLink asChild className={navigationMenuTriggerStyle()} onClick={onSelect} active={item.active}>
            <Link href={item.href}>{item.property}</Link>
          </NavigationMenuLink>
        </NavigationMenuItem>
      ))}
    </NavigationMenuList>
  </NavigationMenu>
)};

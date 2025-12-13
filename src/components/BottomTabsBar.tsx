'use client';

// import Link from 'next/link';
// import { usePathname } from 'next/navigation';
// import { Home, User, Settings, FileText } from 'lucide-react';
// import { cn } from '@/lib/utils';

// interface TabItem {
//   label: string;
//   icon: React.ReactNode;
//   href: string;
// }

// const tabs: TabItem[] = [
//   {
//     label: 'Home',
//     icon: <Home className="w-5 h-5" />,
//     href: '/',
//   },
//   {
//     label: 'About',
//     icon: <FileText className="w-5 h-5" />,
//     href: '/about',
//   },
//   {
//     label: 'Profile',
//     icon: <User className="w-5 h-5" />,
//     href: '/profile',
//   },
//   {
//     label: 'Settings',
//     icon: <Settings className="w-5 h-5" />,
//     href: '/settings',
//   },
// ];

// export default function BottomTabsBar() {
//   const pathname = usePathname();

//   return (
//     <div className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-gray-200 shadow-lg backdrop-blur-lg bg-opacity-90">
//       <div className="max-w-screen-xl mx-auto">
//         <div className="flex justify-around items-center h-16 px-2">
//           {tabs.map((tab) => {
//             const isActive = pathname === tab.href;
            
//             return (
//               <Link
//                 key={tab.href}
//                 href={tab.href}
//                 className={cn(
//                   "relative flex flex-col items-center justify-center flex-1 h-full transition-all duration-300 rounded-xl",
//                   isActive
//                     ? "text-blue-600"
//                     : "text-gray-500 hover:text-gray-700 hover:bg-gray-50"
//                 )}
//               >
//                 <div className={cn(
//                   "transition-all duration-300",
//                   isActive && "scale-110 -translate-y-0.5"
//                 )}>
//                   {tab.icon}
//                 </div>
//                 <span className={cn(
//                   "text-xs mt-1 transition-all duration-300",
//                   isActive ? "font-semibold opacity-100" : "font-medium opacity-70"
//                 )}>
//                   {tab.label}
//                 </span>
//                 {isActive && (
//                   <div className="absolute -bottom-px w-12 h-1 bg-blue-600 rounded-t-full transition-all duration-300" />
//                 )}
//               </Link>
//             );
//           })}
//         </div>
//       </div>
//     </div>
//   );
// }

import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import { cn } from "@/lib/utils";
import { BookOpen, Home, Rss, Settings, User } from "lucide-react";
import Link from "next/link";

const navigationMenuItems = [
  { title: "Home", href: "/", icon: Home, isActive: true },
  // { title: "Blog", href: "#blog", icon: Rss },
  { title: "Docs", href: "#docs", icon: BookOpen },
  { title: "Profile", href: "/profile", icon: Settings },
  { title: "Settings", href: "/settings", icon: User },
];

export default function NavigationMenuMobile() {
  return (
        // <div className="fixed bottom-0 left-0 right-0 z-50 bg-white py-2">
        <div className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-gray-200 shadow-lg backdrop-blur-lg bg-opacity-90 py-2">
      <div className="max-w-screen-xl mx-auto">
        <div className="flex justify-around items-center h-18 px-2">
    <NavigationMenu>
      <NavigationMenuList>
        {navigationMenuItems.map((item) => (
          <NavigationMenuItem key={item.title}>
            <NavigationMenuLink
              className={cn(
                navigationMenuTriggerStyle(),
                "flex flex-col h-auto items-center px-5 py-2.5"
              )}
              active={item.isActive}
              asChild
            >
              <Link href={item.href}>
                <item.icon className="mb-1.5 h-5 w-5" />
                {item.title}
              </Link>
            </NavigationMenuLink>
          </NavigationMenuItem>
        ))}
      </NavigationMenuList>
    </NavigationMenu>
    </div>
    </div>
 </div>
  );
}

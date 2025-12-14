// 'use client';
'use server'

// import { cookies } from "next/headers"
// import admin from "@/lib/firebaseAdmin"

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
// import { useAuth } from '@/contexts/AuthContext';
// import { useAccount } from "@/contexts/UserContext";
// import { useConfirm } from '@/contexts/ConfirmationContext';

import { useUser } from "@/contexts/UserContext";
import { getAuthUser } from "@/lib/auth-server";

export default async function Home() {
  let user = (typeof window !== "undefined") ? useUser().user : await getAuthUser();

  return (
    <div className='container mx-auto px-4 py-6 md:px-6 max-w-(--breakpoint-xl)'>
    <div className="min-h-screen flex items-center justify-center pt-25">
      <div className="w-full mx-auto grid lg:grid-cols-2 gap-12 py-12">
        <div>
          <Badge
            variant="secondary"
            className="rounded-full py-1 border-border"
            asChild
          >
            <Link href="#" >
              Just released v1.0.0 <ArrowUpRight className="ml-1 size-4" />
            </Link>
          </Badge>
          <h1 className="mt-6 max-w-[17ch] text-4xl md:text-5xl lg:text-[2.75rem] xl:text-[3.25rem] font-semibold leading-[1.2]! tracking-[-0.035em]">
            Customized Shadcn UI Blocks & Components
          </h1>
          <p className="mt-6 max-w-[60ch] sm:text-lg text-foreground/80">
            Explore a collection of Shadcn UI blocks and components, ready to
            preview and copy. Streamline your development workflow with
            easy-to-implement examples.
          </p>
          <div className="mt-12 flex items-center gap-4">
            {/* {JSON.stringify(user)} */}
            {!user && <Link href="/sign-in"><Button size="lg" className="rounded-full text-base">
              Đăng nhập <ArrowUpRight className="h-5! w-5!" />
            </Button></Link>}
          </div>
        </div>
        <div className="w-full aspect-video bg-gray-200 rounded-xl" />
      </div>
    </div>

    </div>
  );
}

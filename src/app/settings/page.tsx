"use client";

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
// import { auth } from '@/lib/firebase';


// import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Bell, Lock, Moon, Globe, Shield } from 'lucide-react';
// import { useOtpVerify } from "@/contexts/OtpVerifyContext";
import { Spinner } from '@/components/ui/spinner';

export default function SettingsPage() {
  const { loading, user, logout } = useAuth();
  const router = useRouter();

  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
  const [twoFactor, setTwoFactor] = useState(false);
  
  // const { showOtpInput } = useOtpVerify();

  // useEffect(() => {
  //   if (!user) {
  //     router.replace('/sign-in'); // Redirect to login if not authenticated
  //   }
  // }, [user, router]);
 

  if(loading){
    return <Spinner/>
  }

  if(!user){
    return <></>
  }
  
  return (
    <div className='max-w-(--breakpoint-xl) mx-auto px-4 py-6 md:px-6'>

      <div className="max-w-3xl mx-auto space-y-4">
        <div className='mb-8 flex flex-col items-start justify-between gap-4 sm:flex-row'>
          <div>
            <h1 className='text-2xl font-semibold'>Welcome, John!</h1>
            <p className='text-muted-foreground mt-1 text-sm'>Let's get your account set up</p>
          </div>
          <span data-slot="badge" className="inline-flex items-center justify-center border text-xs font-medium w-fit whitespace-nowrap shrink-0 [&amp;>svg]:size-3 gap-1 [&amp;>svg]:pointer-events-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive transition-[color,box-shadow] overflow-hidden border-transparent bg-secondary text-secondary-foreground [a&amp;]:hover:bg-secondary/90 rounded-md px-4 py-1">33% Complete</span>
        </div>
        <Card>
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <Bell className="w-5 h-5" />
              Thông báo
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label htmlFor="push-notifications">Thông báo đẩy</Label>
                <p className="text-sm text-gray-500">
                  Nhận thông báo về hoạt động mới
                </p>
              </div>
              <Switch
                id="push-notifications"
                checked={notifications}
                onCheckedChange={setNotifications}
              />
            </div>
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label htmlFor="email-notifications">Thông báo Email</Label>
                <p className="text-sm text-gray-500">
                  Nhận email về cập nhật quan trọng
                </p>
              </div>
              <Switch id="email-notifications" />
            </div>
          </CardContent>
        </Card>

        {/* Appearance */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <Moon className="w-5 h-5" />
              Giao diện
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label htmlFor="dark-mode">Chế độ tối</Label>
                <p className="text-sm text-gray-500">
                  Chuyển sang giao diện tối
                </p>
              </div>
              <Switch
                id="dark-mode"
                checked={darkMode}
                onCheckedChange={setDarkMode}
              />
            </div>
          </CardContent>
        </Card>

        {/* Security */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <Shield className="w-5 h-5" />
              Bảo mật
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label htmlFor="two-factor">Xác thực 2 yếu tố</Label>
                <p className="text-sm text-gray-500">
                  Thêm lớp bảo mật với OTP
                </p>
              </div>
              <Switch
                id="two-factor"
                checked={twoFactor}
                onCheckedChange={setTwoFactor}
              />
            </div>
            <Button variant="outline" className="w-full">
              <Lock className="w-4 h-4 mr-2" />
              Đổi mật khẩu
            </Button>
          </CardContent>
        </Card>

        {/* Language */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <Globe className="w-5 h-5" />
              Ngôn ngữ và khu vực
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Button variant="outline" className="w-full justify-start">
              Tiếng Việt (Vietnamese)
            </Button>
          </CardContent>
        </Card>

        {/* Danger Zone */}
        <Card className="border-red-200">
          <CardHeader>
            <CardTitle className="text-lg text-red-600">Vùng nguy hiểm</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3"> 
            <Button variant="outline" className="w-full text-red-600 border-red-200 hover:bg-red-50">
              Xóa tất cả dữ liệu
            </Button>
            <Button variant="destructive" className="w-full">
              Xóa tài khoản
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
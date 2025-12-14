// 'use client';

// import { useAuth } from '@/contexts/AuthContext';
// import { useAccount } from '@/contexts/UserContext';
// import { useRouter } from 'next/navigation';

import { getAuthUser } from "@/lib/auth-server";
// import { redirect } from "next/navigation"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Mail, Phone, Calendar } from 'lucide-react';

export default async function ProfilePage() {
  // const router = useRouter();
  const user = await getAuthUser();

  const handleLogout = async function(){
    try{
      await fetch('/api/auth/session-logout');
      // redirect('/');
    } catch (error:any){
      alert("can't logout: " + error.message);
    }
  };

  if (!user) { return <></> }

  return (
    <div className="max-w-(--breakpoint-xl) mx-auto px-4 py-6 md:px-6">
      <div className="max-w-2xl mx-auto space-y-4">
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl">Thông tin cá nhân</CardTitle>
            <CardDescription>
              Xem và quản lý thông tin tài khoản của bạn
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Avatar */}
            <div className="flex justify-center">
              <div className="w-24 h-24 rounded-full bg-blue-500 flex items-center justify-center text-white text-3xl font-bold">
                {user.email?.[0].toUpperCase() || user.phoneNumber?.[0] || 'U'}
              </div>
            </div>

            {/* User Info */}
            <div className="space-y-4">
              {user.email && (
                <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                  <Mail className="w-5 h-5 text-gray-500" />
                  <div>
                    <p className="text-sm text-gray-500">Email</p>
                    <p className="font-medium">{user.email}</p>
                  </div>
                </div>
              )}

              {user.phoneNumber && (
                <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                  <Phone className="w-5 h-5 text-gray-500" />
                  <div>
                    <p className="text-sm text-gray-500">Số điện thoại</p>
                    <p className="font-medium">{user.phoneNumber}</p>
                  </div>
                </div>
              )}

              <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                <Calendar className="w-5 h-5 text-gray-500" />
                <div>
                  <p className="text-sm text-gray-500">Ngày tạo tài khoản</p>
                  <p className="font-medium">
                    {user?.metadata?.creationTime
                      ? new Date(user?.metadata?.creationTime).toLocaleDateString('vi-VN')
                      : 'N/A'}
                  </p>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="space-y-3 pt-4">
              <Button variant="outline" className="w-full">
                Chỉnh sửa thông tin
              </Button>
              <Button variant="outline" className="w-full">
                Đổi mật khẩu
              </Button>
              <Button 
                variant="destructive" 
                className="w-full"
              >
                Đăng xuất
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Stats Card */}
        <Card>
          <CardHeader>
            <CardTitle>Thống kê</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center p-4 bg-blue-50 rounded-lg">
                <p className="text-3xl font-bold text-blue-600">0</p>
                <p className="text-sm text-gray-600 mt-1">Todos hoàn thành</p>
              </div>
              <div className="text-center p-4 bg-green-50 rounded-lg">
                <p className="text-3xl font-bold text-green-600">0</p>
                <p className="text-sm text-gray-600 mt-1">Ngày hoạt động</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
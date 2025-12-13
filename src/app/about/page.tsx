'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-4xl mx-auto space-y-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-3xl">Về chúng tôi</CardTitle>
            <CardDescription>
              Tìm hiểu thêm về ứng dụng của chúng tôi
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <section>
              <h2 className="text-xl font-semibold mb-2">Giới thiệu</h2>
              <p className="text-gray-700">
                Đây là một ứng dụng demo được xây dựng với Next.js, Firebase, và Shadcn UI.
                Ứng dụng cung cấp các tính năng đăng nhập đa phương thức bao gồm Email/Password,
                Google Sign-in, và SMS OTP.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold mb-2">Tính năng</h2>
              <ul className="list-disc list-inside space-y-2 text-gray-700">
                <li>Đăng nhập bằng Email và Password</li>
                <li>Đăng nhập bằng Google</li>
                <li>Đăng nhập bằng SMS OTP</li>
                <li>Quản lý Todo với Firestore</li>
                <li>Bottom Navigation Bar</li>
                <li>Responsive Design</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-semibold mb-2">Công nghệ sử dụng</h2>
              <div className="grid grid-cols-2 gap-4">
                <Card>
                  <CardContent className="pt-6">
                    <h3 className="font-semibold">Frontend</h3>
                    <ul className="text-sm text-gray-600 mt-2 space-y-1">
                      <li>• Next.js 14</li>
                      <li>• React 18</li>
                      <li>• TypeScript</li>
                      <li>• Tailwind CSS</li>
                      <li>• Shadcn UI</li>
                    </ul>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="pt-6">
                    <h3 className="font-semibold">Backend</h3>
                    <ul className="text-sm text-gray-600 mt-2 space-y-1">
                      <li>• Firebase Auth</li>
                      <li>• Cloud Firestore</li>
                      <li>• Firebase Hosting</li>
                    </ul>
                  </CardContent>
                </Card>
              </div>
            </section>

            <section>
              <h2 className="text-xl font-semibold mb-2">Liên hệ</h2>
              <p className="text-gray-700">
                Email: support@example.com
                <br />
                Website: www.example.com
              </p>
            </section>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
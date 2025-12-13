'use client';

import { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import OtpConfirmation from '@/components/OtpConfirmation';
import { ConfirmationResult } from 'firebase/auth';

export default function VerifyActionPage() {
  const [showOtp, setShowOtp] = useState(false);
  const [phoneNumber] = useState('+84901234567'); // Lấy từ user profile
  const [confirmationResult, setConfirmationResult] = useState<ConfirmationResult | null>(null);
  const { setupRecaptcha, signInWithPhone, verifyOtp } = useAuth();

  const handleSendOtp = async () => {
    try {
      const recaptcha = setupRecaptcha('recaptcha-verify');
      const confirmation = await signInWithPhone(phoneNumber, recaptcha);
      setConfirmationResult(confirmation);
      setShowOtp(true);
    } catch (error) {
      console.error(error);
    }
  };

  const handleVerifyOtp = async (otp: string) => {
    if (!confirmationResult) throw new Error('Không có confirmation result');
    await verifyOtp(confirmationResult, otp);
    alert('Xác thực thành công! Hành động đã được thực hiện.');
    setShowOtp(false);
  };

  const handleResendOtp = async () => {
    const recaptcha = setupRecaptcha('recaptcha-verify');
    const confirmation = await signInWithPhone(phoneNumber, recaptcha);
    setConfirmationResult(confirmation);
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      {!showOtp ? (
        <Card className="w-[400px]">
          <CardHeader>
            <CardTitle>Xác thực hành động quan trọng</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm text-gray-600">
              Hành động này yêu cầu xác thực OTP để đảm bảo an toàn.
            </p>
            <Button onClick={handleSendOtp} className="w-full">
              Gửi mã OTP
            </Button>
            <div id="recaptcha-verify"></div>
          </CardContent>
        </Card>
      ) : (
        <OtpConfirmation
          phoneNumber={phoneNumber}
          onVerify={handleVerifyOtp}
          onResend={handleResendOtp}
          title="Xác thực hành động"
          description="Nhập mã OTP để xác nhận hành động"
        />
      )}
    </div>
  );
}
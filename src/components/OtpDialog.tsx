"use client"

// components/AlertDialog.jsx
import React, { useState, FormEvent } from 'react';
import { PhoneAuthProvider } from 'firebase/auth';
// import { useAccount } from "@/contexts/UserContext";

import { Button } from "@/components/ui/button" 

import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog" 

import {
  Field,
  FieldDescription,
  FieldGroup,
  // FieldLabel,
  FieldSet,
  FieldError,
} from "@/components/ui/field"

import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp";
import { Spinner } from "@/components/ui/spinner"; 

import { type OtpDialogProps } from "@/lib/definitions";

// import { useAuth } from "@/contexts/AuthContext"; 



// export type OtpDialogProps = {
//   isOpen?: any;
//   phoneNumber?: any;
//   confirmationResult?: ConfirmationResult;
//   onSubmit?: any;
//   onSuccess?: any;
//   onCancel?: any;
// }

const main = (props: OtpDialogProps) => {
  const { isOpen, phoneNumber, confirmationResult, onSuccess, onCancel } = props;
  const [error, setError] = useState<string | null>(null);
  const [otp, setOtp] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(false);

  const onInputChange = (value: string) => {
    setError(null);
    setOtp(value);
  }

  const handleSubmit = async (e:FormEvent) => {
    e.preventDefault();
    // alert(otp);
    setLoading(true);

    try{
      if(!otp || !(/^\d{6}$/g).test(otp)) throw new Error('OTP invalid');
      if(!confirmationResult) throw new Error('ko co phien xac thuc!');

      // const userCredential = await confirmationResult?.confirm(otp);
      const phoneAuthCredential = PhoneAuthProvider.credential(confirmationResult.verificationId, otp);  
      onSuccess(phoneAuthCredential);
    } catch (error:any){
      switch(error.message){
        case 'Firebase: Error (auth/invalid-verification-code).':
          setError('Mã OTP không chính xác');
          break;
        default:
          setError(error.message);
      }
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <Dialog open={isOpen} onOpenChange={(o) => !o && onCancel}>
      <DialogContent className="max-w-[350px] sm:max-w-[350px]">
        <DialogHeader>
          <DialogTitle>
            Nhập mã xác minh
          </DialogTitle>
          <DialogDescription>
            Mã OTP gồm 6 số đã gửi tới sdt {phoneNumber}
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit}>
          <FieldSet>
            <FieldGroup>
              <Field>
                <InputOTP maxLength={6} id="otp" required onChange={onInputChange} disabled={loading}>
                  <InputOTPGroup className="gap-2.5 *:data-[slot=input-otp-slot]:rounded-md *:data-[slot=input-otp-slot]:border">
                    <InputOTPSlot index={0} />
                    <InputOTPSlot index={1} />
                    <InputOTPSlot index={2} />
                    <InputOTPSlot index={3} />
                    <InputOTPSlot index={4} />
                    <InputOTPSlot index={5} />
                  </InputOTPGroup>
                </InputOTP> 
                {error && <FieldError>{error}</FieldError>}
              </Field>
            </FieldGroup>
            <FieldGroup>
              <Button type="submit" className="cursor-pointer" disabled={loading}>
                Xác nhận 
                {loading && <Spinner />}
              </Button>
              <FieldDescription className="text-center">
                Chưa nhận được mã? <a href="#">Gửi lại</a>
              </FieldDescription>
            </FieldGroup>
          </FieldSet>
        </form>
      </DialogContent>
    </Dialog>
  );
};
export default main;
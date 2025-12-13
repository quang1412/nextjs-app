"use client";

import { createContext, useContext, useState, ReactNode, FormEvent } from "react";
import { type UserCredential } from 'firebase/auth';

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
} from "@/components/ui/input-otp"

import { Spinner } from "@/components/ui/spinner"; 
import { useAuth } from "@/contexts/AuthContext";

type OtpOptions = {
  // title: string;
  // description?: string;
  // confirmText?: string;
  // cancelText?: string;
  // confirmationResult: ConfirmationResult;
  // onConfirm?: () => void;

  phoneNumber: string;
  onSuccess: (userCredential: UserCredential) => void;
  onCancel?: () => void;
};

type OTPtContextType = {
  showOtpVerify: (options: OtpOptions) => void;
}; 

const OTPContext = createContext<OTPtContextType | null>(null);

export function useOtpVerify() {
  const ctx = useContext(OTPContext);
  if (!ctx) throw new Error("useOTP must be used inside OTPProvider");
  return ctx;
}

export function OTPProvider({ children }: { children: ReactNode }) {
  const { verifyOtp } = useAuth();
  const [open, setOpen] = useState<boolean>(false);
  const [opts, setOpts] = useState<OtpOptions>();
  const [otp, setOtp] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  // const [invalid, setInvalid] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const showOtpVerify = (options: OtpOptions) => {
    setOpts(options);
    setOpen(true);
    setOtp(null);
    setError(null);
  };
  
  const onInputChange = (value: string) => {
    setError(null);
    setOtp(value);
  }

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    try{
      
      if(!otp) throw new Error('ko otp');

      if(!(/^\d{6}$/g).test(otp)) throw new Error('otp ko dung');

      // await new Promise((resolve, reject) => {
      //   setTimeout(() => {
      //     if(otp != '141291' ) reject(new Error('otp invalid'));
      //     else { resolve(true); }
      //   }, 3000);
      // });

      const userCredential = await verifyOtp(otp);

      setOpen(false);
      opts?.onSuccess(userCredential);
    } catch (err: any){
      switch(err.message){
        case 'Firebase: Error (auth/invalid-verification-code).':
          setError('Mã OTP không chính xác');
          break;
        default:
          setError(err.message);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <OTPContext.Provider value={{ showOtpVerify }}>
      {children}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-[350px] sm:max-w-[350px]">
          <DialogHeader>
            <DialogTitle>
              Nhập mã xác minh
            </DialogTitle>
            <DialogDescription>
              Mã OTP gồm 6 số đã gửi tới sdt của bạn.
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
    </OTPContext.Provider>
  )
}

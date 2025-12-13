'use client';

import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import { type RecaptchaVerifier } from 'firebase/auth';

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Spinner } from "@/components/ui/spinner"

import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldSeparator,
  FieldError, 
} from "@/components/ui/field"

import { Input } from "@/components/ui/input" 
import { useOtpVerify } from "@/contexts/OtpVerifyContext";

const formSchema = z.object({
  phonenumber: z.string()
  .length(10, "Sđt bao gồm 10 số 0-9")
  .startsWith('0', "Sđt không đúng")
  .regex(/(03|05|07|08|09|01[2|6|8|9])+([0-9]{8})\b/, 'Sđt không đúng'),
}); 

export function LoginForm({ className, ...props }: React.ComponentProps<"div">) {
  const { showOtpVerify } = useOtpVerify();
  const recaptchaVerifierRef = useRef<RecaptchaVerifier | null>(null)
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { setupRecaptcha, signInWithPhone } = useAuth();
  const router = useRouter();

  useEffect(() => {
    // Khởi tạo reCAPTCHA verifier
    if (!recaptchaVerifierRef.current) {
      recaptchaVerifierRef.current = setupRecaptcha("recaptcha-container");
    }
    return () => {
      if (recaptchaVerifierRef.current) {
        recaptchaVerifierRef.current.clear();
        recaptchaVerifierRef.current = null;
      }
    };
  }, []);

  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(formSchema),
  });

  const onSubmit = async (values:any) => {
    try{
      const phoneNumberFixed84 = values.phonenumber.replace(/^0/g, "+84");
      setLoading(true);

      if(recaptchaVerifierRef.current){
        const result = await signInWithPhone(phoneNumberFixed84, recaptchaVerifierRef.current);
        
        showOtpVerify({
          phoneNumber: values.phonenumber,
          onCancel: () => {},
          onSuccess: async (userCredential) => {
            const user = userCredential.user;
            const idToken = await user.getIdToken();

            await fetch('/api/auth/login', {
              method: 'POST', 
              headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${idToken}`, // Example of a custom header
              },
              body: JSON.stringify({ idToken }),
            });

            router.push('/');
          },
        })
      }
    } catch (error: any){
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };
 
  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
        <FieldGroup> 
          <div className="flex flex-col items-center gap-1 text-center">
          <h1 className="text-2xl font-bold">Chào mừng!</h1>
          <p className="text-muted-foreground text-sm text-balance">
            Nhập số điện thoại để đăng nhập / đăng ký
          </p>
        </div>
          <Field>
            <FieldLabel htmlFor="phone_num">Số điện thoại</FieldLabel>
            <Input
              id="phone_num"
              type="phone_num"
              placeholder="0912345678"
              required
              aria-invalid={!!errors.phonenumber}
              disabled={loading}
              {...register("phonenumber")}
            />
              {errors.phonenumber ?
              <FieldError>{errors.phonenumber.message}</FieldError>
              :
              <FieldDescription> Sđt sẽ dùng để liên lạc với bạn. </FieldDescription>}
          </Field>
          <Field>
            <Button type="submit" disabled={ loading }>
              Tiếp tục
              {loading && <Spinner />}
            </Button>
          </Field>
          <FieldSeparator>Hoặc</FieldSeparator>
          <Field className="grid gap-4 sm:grid-cols-2">
            <Button variant="outline" type="button" disabled>
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                <path
                  d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701"
                  fill="currentColor"
                />
              </svg>
              Tiếp tục với Ap
            </Button>
            <Button variant="outline" type="button" disabled>
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                <path
                  d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z"
                  fill="currentColor"
                />
              </svg>
              Tiếp tục với GG
            </Button>
          </Field>
        </FieldGroup>
      </form>
      <FieldDescription className="px-6 text-center">
        Bằng cách đăng nhập / đăng ký, bạn đồng ý với Điều khoản dịch vụ và Chính sách bảo mật của chúng tôi
      </FieldDescription>
  </div>
)}

"use client"

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
// import { FormEvent} from "react";
import { useRouter } from 'next/navigation';
import { type RecaptchaVerifier } from 'firebase/auth';
import { cn } from "@/lib/utils"
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldError,
} from "@/components/ui/field"

import { useAuth } from "@/contexts/AuthContext";

const formSchema = z.object({
  displayName: z.string(),
  phoneNumber: z.string(),
  // phoneNumber: z.string()
  // .length(10, "Sđt bao gồm 10 số 0-9")
  // .startsWith('0', "Sđt không đúng")
  // .regex(/(03|05|07|08|09|01[2|6|8|9])+([0-9]{8})\b/, 'Sđt không đúng').default('0794014600'),
  facebook: z.string(),
  password: z.string().min(8, { message: 'Password must be at least 8 characters long' }),
  confirmPassword: z.string().min(8, { message: 'Please confirm your password' }),
  })
  // Add a refinement to check if the passwords match
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'], // Set the error message on the confirmPassword field
}); 

export function SignupForm({
  className,
  ...props
}: React.ComponentProps<"div">) {
  const { fetchSignInMethods, setupRecaptcha, signInWithPhone ,submitOtp,
     signUp, linkWithCredential, updateProfile, signInApi } = useAuth();
  // const searchParams = useSearchParams();
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string|null>(null);
  const recaptchaVerifierRef = useRef<RecaptchaVerifier|null>(null);
  // const phoneQuery = searchParams.get('phone');
  const router = useRouter();


  useEffect(() => {
    // Khởi tạo reCAPTCHA verifier
    if (!recaptchaVerifierRef.current) {
      recaptchaVerifierRef.current = setupRecaptcha("recaptcha-container-1");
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
    defaultValues: {
      displayName: '',
      phoneNumber: '',
      facebook: '',
      password: '',
    },
  });

  const onSubmit = async (values:any) => {
    console.log(values);

    try {
      setLoading(true);

      const { displayName, facebook, phoneNumber, password } = values;

      const fakeEmail = phoneNumber + '@bumm.kids';

      const signinMethods = await fetchSignInMethods(fakeEmail);

      if(signinMethods?.length) throw new Error('sdt da dang ky');

      if(recaptchaVerifierRef.current){
        console.log('verify phoneNumber:', phoneNumber);
        const result = await signInWithPhone(phoneNumber, recaptchaVerifierRef.current);
        const phoneAuthCredential = await submitOtp(result, phoneNumber);
        if(phoneAuthCredential){
          console.log('Phone user:', phoneAuthCredential.user);

          const userCredential = await signUp(fakeEmail, password);
          const user = userCredential.user;
          console.log('Email user:', user);

          const linkedUser = await linkWithCredential(user, phoneAuthCredential);
          console.log('linkedUser', linkedUser.user);

          const idToken = await linkedUser.user.getIdToken();

          await signInApi(idToken);

          // await fetch('/api/auth/login', {
          //   method: 'POST', 
          //   headers: {
          //     'Content-Type': 'application/json',
          //     'Authorization': `Bearer ${idToken}`, // Example of a custom header
          //   },
          //   body: JSON.stringify({ idToken }),
          // });

          return (typeof window != 'undefined') ? window.location.reload() : router.push('/');
          
          await updateProfile(user, { displayName, photoURL: facebook});

          router.push('/');
        }
      }

    } catch (error: any) {
      alert(error.message);
      setError(error.message);
    } finally {
      setLoading(false);
    } 
  }
  
  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <Card>
        <CardHeader className="text-center">
          <CardTitle className="text-xl">Create your account</CardTitle>
          <CardDescription>
            Enter your email below to create your account
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} >
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="name">Họ tên</FieldLabel>
                <Input
                id="name"
                type="text"
                placeholder="John Doe" 
                required 
                {...register("displayName")}
                />
                {errors.displayName && <FieldError>{errors.displayName.message}</FieldError>}
              </Field>
              <Field>
                <FieldLabel htmlFor="tel">Số điện thoại</FieldLabel>
                <Input
                  id="tel"
                  type="tel"
                  placeholder="0987654321"
                  required
                  {...register("phoneNumber")}
                />
                {errors.phoneNumber && <FieldError>{errors.phoneNumber.message}</FieldError>}
              </Field>
              <Field>
                <FieldLabel htmlFor="facebookLink">Link FB</FieldLabel>
                <Input
                  id="facebookLink"
                  type="text"
                  placeholder="https://www.facebook.com/xxxxxx"
                  required
                  {...register("facebook")}
                />
                {errors.facebook && <FieldError>{errors.facebook.message}</FieldError>}
              </Field>
              <Field>
                <Field className="grid grid-cols-2 gap-4">
                  <Field>
                    <FieldLabel htmlFor="password">Password</FieldLabel>
                    <Input
                    id="password"
                    type="password"
                    required
                    {...register("password")}
                    />
                  </Field>
                  <Field>
                    <FieldLabel htmlFor="confirm-password">
                      Confirm Password
                    </FieldLabel>
                    <Input
                      id="confirm-password"
                      type="password"
                      required
                      {...register('confirmPassword')}
                    />
                  </Field>
                </Field>
                { (errors.password || errors.confirmPassword) 
                ? <FieldError className='w-'>{errors.password?.message || errors.confirmPassword?.message}</FieldError>
                : <FieldDescription>Must be at least 8 characters long. </FieldDescription> }
              </Field>
              <Field>
                <Button
                  type="submit"
                  disabled={loading}
                >Create Account</Button>
                <FieldDescription className="text-center">
                  Already have an account? <Link href="/auth/sign-in">Sign in</Link>
                </FieldDescription>
              </Field>
            </FieldGroup>
          </form>
        </CardContent>
      </Card>
      <FieldDescription className="px-6 text-center">
        By clicking continue, you agree to our <a href="#">Terms of Service</a>{" "}
        and <a href="#">Privacy Policy</a>.
      </FieldDescription>
    </div>
  )
}

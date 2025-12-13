"use client"

import React, { useEffect, createContext, useContext, useState, ReactNode } from 'react';
import { auth } from '@/lib/firebase';
import { 
  type User,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  GoogleAuthProvider,
  signInWithPopup,
  fetchSignInMethodsForEmail,
  RecaptchaVerifier,
  signInWithPhoneNumber,
  linkWithCredential,
  updateProfile,
  // PhoneAuthProvider,
  type ConfirmationResult,
  type UserCredential,
  // signInWithCredential,
} from 'firebase/auth';

import OtpDialog from '@/components/OtpDialog';
import { type OtpDialogProps } from "@/lib/definitions"

type CreateUserProps = {
  fullName: string;
  phoneNumber: string;
  email: string;
  password: string;
}

type UserContextType = {
  user: User | null;
  loading: boolean;
  setupRecaptcha: (elementId: string) => RecaptchaVerifier;
  fetchSignInMethods: (email: string) => Promise<any>;
  signInWithPhone: (phoneNumber: string, recaptchaVerifier: RecaptchaVerifier) => Promise<ConfirmationResult>;
  signUp: (email: string, password: string) => Promise<UserCredential>;
  signIn: (email:string, password:string) => Promise<UserCredential>;
  logout: () => Promise<void>;
  submitOtp: (confirmationResult: ConfirmationResult, phoneNumber?:string) => Promise<any>;
  linkWithCredential: typeof linkWithCredential;
  updateProfile: typeof updateProfile;
  signInApi: (token:string) => Promise<any>;
};

const UserContext = createContext<UserContextType | null>(null);

export function useAccount() {
  const ctx = useContext(UserContext);
  if (!ctx) throw new Error("useAccount must be used inside AlertDialogProvider");
  return ctx;
}


// export type OtpDialogProps = {
//   isOpen?: any;
//   phoneNumber?: any;
//   onSubmit?: any;
// onSuccess
//   onCancel?: any;
// }


export const UserProvider = ({ children }: { children: ReactNode }) => {
  const [loading, setLoading] = useState<boolean>(false);
  const [user, setUser] = useState<User|null>(null);
  const [confirmationResult, setConfirmationResult] = useState<ConfirmationResult | null>(null);
  const [submitOtpState, setSubmitOtpState] = useState<OtpDialogProps | null>(null);

    useEffect(() => {
      const unsubscribe = onAuthStateChanged(auth, (user) => {
        setUser(user);
        setLoading(false);
      });
      return unsubscribe;
    }, []);

  const setupRecaptcha = (elementId: string = 'recaptcha-container-1') => {
    const recaptchaVerifier = new RecaptchaVerifier(auth, elementId, {
      size: 'invisible',
      callback: () => {
        console.log('reCAPTCHA solved')
      },
      'expired-callback': () => {
        console.log('Response expired')
      }
    });
    return recaptchaVerifier;
  };

  const fetchSignInMethods = async (email:string) => {
    const methods = await fetchSignInMethodsForEmail(auth, email)
    return methods;
  }

  const signInApi = async (idToken:string) => {
    const resp = await fetch('/api/auth/login', {
      method: 'POST', 
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${idToken}`, // Example of a custom header
      },
      body: JSON.stringify({ idToken }),
    });
    return resp;
  }

  const signInWithPhone = async (phoneNumber: string, recaptchaVerifier: RecaptchaVerifier) => {
    const phoneNumberFixed = phoneNumber.replace(/^0/g, '+84');
    const result = await signInWithPhoneNumber(auth, phoneNumberFixed, recaptchaVerifier);
    setConfirmationResult(result)
    return result;
  };

  const submitOtp = (result:ConfirmationResult, phoneNumber?:string) => {
    return new Promise((resolve, reject) => {
      // if(!confirmationResult) throw new Error('ko co phien xac thuc');
      setSubmitOtpState({
        phoneNumber,
        confirmationResult: result,
        onSuccess: (userCredential:UserCredential) => {
          resolve(userCredential);
          setSubmitOtpState(null);
        },
        onCancel: () => {
          resolve(false); // Resolve to false if canceled
          setSubmitOtpState(null);
        },
      });
    });
  };

  const signUp = async (email: string, password: string) => {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    return userCredential;
  };

  const signIn = async (email:string, password:string) => {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    return userCredential;
  }

  const logout = async () => {
    await signOut(auth);
  };

  return (
    <UserContext.Provider value={{
      user,
      loading,
      setupRecaptcha,
      fetchSignInMethods,
      signInWithPhone,
      submitOtp,
      signUp,
      signIn,
      logout,
      linkWithCredential,
      updateProfile,
      signInApi,
    }}>
      {children}
      <OtpDialog
        isOpen={!!submitOtpState}
        phoneNumber={submitOtpState?.phoneNumber}
        confirmationResult={submitOtpState?.confirmationResult}
        onSuccess={submitOtpState?.onSuccess}
        onCancel={submitOtpState?.onCancel}
      />

      <div id="recaptcha-container-1"/>
    </UserContext.Provider>
  );
};


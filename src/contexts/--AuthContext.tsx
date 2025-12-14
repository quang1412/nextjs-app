// 'use client';

// import { createContext, useContext, useEffect, useState } from 'react';
// import { 
//   User,
//   onAuthStateChanged,
//   signInWithEmailAndPassword,
//   createUserWithEmailAndPassword,
//   signOut,
//   GoogleAuthProvider,
//   signInWithPopup,
//   RecaptchaVerifier,
//   signInWithPhoneNumber,
//   ConfirmationResult,
//   // PhoneAuthProvider,
//   // signInWithCredential,
//   UserCredential,
// } from 'firebase/auth';
// import { auth } from '@/lib/firebase';

// interface AuthContextType {
//   user: User | null;
//   loading: boolean;
//   signIn: (email: string, password: string) => Promise<void>;
//   signUp: (email: string, password: string) => Promise<void>;
//   signInWithGoogle: () => Promise<void>;
//   logout: () => Promise<void>;
//   setupRecaptcha: (elementId: string) => RecaptchaVerifier;
//   signInWithPhone: (phoneNumber: string, recaptchaVerifier: RecaptchaVerifier) => Promise<ConfirmationResult>;
//   verifyOtp: ( otp: string) => Promise<UserCredential>;
// }

// const AuthContext = createContext<AuthContextType>({} as AuthContextType);

// export const useAuth = () => useContext(AuthContext);

// export function AuthProvider({ children }: { children: React.ReactNode }) {
//   const [user, setUser] = useState<User | null>(null);
//   const [loading, setLoading] = useState(true);
//   const [confirmationResult, setConfirmationResult] = useState<ConfirmationResult | null>(null);

//   useEffect(() => {
//     const unsubscribe = onAuthStateChanged(auth, (user) => {
//       setUser(user);
//       setLoading(false);
//     });
//     return unsubscribe;
//   }, []);

//   const signIn = async (email: string, password: string) => {
//     await signInWithEmailAndPassword(auth, email, password);
//   };

//   const signUp = async (email: string, password: string) => {
//     await createUserWithEmailAndPassword(auth, email, password);
//   };

//   const signInWithGoogle = async () => {
//     const provider = new GoogleAuthProvider();
//     await signInWithPopup(auth, provider);
//   };

//   const logout = async () => {
//     await signOut(auth);
//   };

//   const setupRecaptcha = (elementId: string = 'recaptcha-container') => {
//     const recaptchaVerifier = new RecaptchaVerifier(auth, elementId, {
//       size: 'invisible',
//       callback: () => {
//         console.log('reCAPTCHA solved')
//       },
//       'expired-callback': () => {
//         console.log('Response expired')
//       }
//     });
//     return recaptchaVerifier;
//   };

//   const signInWithPhone = async (phoneNumber: string, recaptchaVerifier: RecaptchaVerifier) => {
//     const result = await signInWithPhoneNumber(auth, phoneNumber, recaptchaVerifier);
//     setConfirmationResult(result)
//     return result;
//   };

//   const verifyOtp = async (otp: string) => {
//     if(!confirmationResult){
//       throw new Error('khong tim thay phien xac thuc');
//     }
//     const result = await confirmationResult.confirm(otp);
//     return result;
//   };

//   return (
//     <AuthContext.Provider value={{
//       user, 
//       loading, 
//       signIn, 
//       signUp, 
//       signInWithGoogle, 
//       logout,
//       setupRecaptcha,
//       signInWithPhone,
//       verifyOtp,
//     }}>
//       {children}

//       <div id="recaptcha-container"/>
//     </AuthContext.Provider>
//   );
// }

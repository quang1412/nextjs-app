'use client';

import React, { createContext, useContext, useState, ReactNode } from 'react';
// import { getAuthUser } from '@/lib/auth-client';

type UserContextType = {
  user: any;
  setUser: (u: any) => void
}

const UserContext = createContext<UserContextType | null>(null);

export function useUser() {
  const ctx = useContext(UserContext);
  if (!ctx) throw new Error("useUser must be used inside AlertDialogProvider");
  return ctx;
}

export const UserProvider = ({ initialUser, children }: { initialUser:any, children: ReactNode }) => {
  const [user, setUser] = useState<any>(initialUser);

  return (
    <UserContext.Provider value={{ user, setUser, }} >
      {children}
    </UserContext.Provider>
  )
};
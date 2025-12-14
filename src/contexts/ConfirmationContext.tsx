"use client"

// contexts/ConfirmationContext.jsx
import React, { createContext, useContext, useState, ReactNode } from 'react';
import AlertDialog from '../components/AlertDialog';

type AlertDialogProps = {
  isOpen?: any;
  title?: any;
  message?: any;
  onConfirm?: any;
  onCancel?: any;
}

type ConfirmationContextType = {
  confirm: (message: string, title: string) => Promise<any>;
};

const ConfirmationContext = createContext<ConfirmationContextType | null>(null);

export function useConfirm() {
  const ctx = useContext(ConfirmationContext);
  if (!ctx) throw new Error("useAlert must be used inside AlertDialogProvider");
  return ctx;
}

export const ConfirmationProvider = ({ children }: { children: ReactNode }) => {
  const [confirmationState, setConfirmationState] = useState<AlertDialogProps | null>(null);

  const confirm = (message: string, title: string) => {
    return new Promise((resolve, reject) => {
      setConfirmationState({
        message,
        title,
        onConfirm: () => {
          resolve(true);
          setConfirmationState(null);
        },
        onCancel: () => {
          resolve(false); // Resolve to false if canceled
          setConfirmationState(null);
        },
      });
    });
  };

  return (
    <ConfirmationContext.Provider value={{ confirm }}>
      {children}
      <AlertDialog
        isOpen={!!confirmationState}
        title={confirmationState?.title}
        message={confirmationState?.message}
        onConfirm={confirmationState?.onConfirm}
        onCancel={confirmationState?.onCancel}
      />
    </ConfirmationContext.Provider>
  );
};


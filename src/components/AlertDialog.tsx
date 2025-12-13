// components/AlertDialog.jsx
import React from 'react';

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  // AlertDialogTrigger,
} from "@/components/ui/alert-dialog"

type AlertDialogProps = {
  isOpen?: any;
  title?: any;
  message?: any;
  onConfirm?: any;
  onCancel?: any;
}

const main = (props: AlertDialogProps) => {
  const { isOpen, title, message, onConfirm, onCancel } = props;

  if (!isOpen) return null;

  return (
    <AlertDialog open={isOpen}> 
      <AlertDialogContent className="max-w-[350px] sm:max-w-[425px]">
        <AlertDialogHeader>
          <AlertDialogTitle>{title}</AlertDialogTitle>
          <AlertDialogDescription>{message}</AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel onClick={onCancel}>Huỷ</AlertDialogCancel>
          <AlertDialogAction onClick={onConfirm}>Xác nhận</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};
export default main;
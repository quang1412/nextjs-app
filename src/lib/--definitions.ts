// Use 'export type' for clarity and better tree-shaking
// export type Post = {
//   id: string;
//   title: string;
//   content: string;
// };

// export interface UserInfo {
//   username: string;
//   email: string;
//   // ... other fields
// }


export type AlertDialogOpts = {
  open: boolean;
  title: string;
  description?: string;
  confirmText?: string;
  cancelText?: string;
  onConfirm?: () => void;
  onCancel?: () => void;
};
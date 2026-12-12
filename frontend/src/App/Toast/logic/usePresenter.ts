import { useEffect } from 'react';
import type { ToastMessage } from '../../../types/toast';

const AUTO_CLOSE_MS = 4000;

interface ToastProps {
  toast: ToastMessage | null;
  onClose: () => void;
}

export const usePresenter = ({ toast, onClose }: ToastProps) => {
  useEffect(() => {
    if (!toast) return;
    const timeoutId = setTimeout(onClose, AUTO_CLOSE_MS);
    return () => clearTimeout(timeoutId);
  }, [toast, onClose]);

  return {
    toast,
    onClose,
    role: toast?.type === 'error' ? 'alert' : 'status',
    className: toast?.type === 'error' ? 'error' : 'success',
  };
};

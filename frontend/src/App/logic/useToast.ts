import { useCallback, useRef, useState } from 'react';
import type { ToastMessage, ToastType } from '../../types/toast';

export const useToast = () => {
  const [toast, setToast] = useState<ToastMessage | null>(null);
  const nextId = useRef(1);

  const notify = useCallback((text: string, type: ToastType = 'success') => {
    setToast({ id: nextId.current++, text, type });
  }, []);

  const closeToast = useCallback(() => setToast(null), []);

  return { toast, notify, closeToast };
};

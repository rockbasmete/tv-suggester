import { AlertCircle, CheckCircle2, X } from 'lucide-react';
import { usePresenter } from './logic/usePresenter';
import styles from './Toast.module.scss';

type ToastProps = Parameters<typeof usePresenter>[0];

export const Toast = (props: ToastProps) => {
  const { toast, role, onClose } = usePresenter(props);

  if (!toast) return null;

  return (
    <div
      className={toast.type === 'error' ? `${styles.toast} ${styles.error}` : styles.toast}
      role={role}
    >
      {toast.type === 'error' ? <AlertCircle size={20} /> : <CheckCircle2 size={20} />}
      <p>{toast.text}</p>
      <button type="button" className={styles.close} onClick={onClose} aria-label="Закрыть уведомление">
        <X size={18} />
      </button>
    </div>
  );
};

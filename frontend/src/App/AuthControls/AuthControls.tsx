import { usePresenter } from './logic/usePresenter';
import styles from './AuthControls.module.scss';

type AuthControlsProps = Parameters<typeof usePresenter>[0];

export const AuthControls = (props: AuthControlsProps) => {
  const {
    email, isLoading, isLogoutLoading, logoutLabel, onLoginClick, onLogoutClick,
  } = usePresenter(props);

  if (isLoading) return <span className={styles.status}>Проверка входа…</span>;

  if (!email) {
    return <button className={styles.button} type="button" onClick={onLoginClick}>Войти</button>;
  }

  return (
    <div className={styles.user}>
      <span className={styles.email} title={email}>{email}</span>
      <button
        className={styles.button}
        type="button"
        disabled={isLogoutLoading}
        onClick={onLogoutClick}
      >
        {logoutLabel}
      </button>
    </div>
  );
};

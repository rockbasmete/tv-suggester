import { usePresenter } from './logic/usePresenter';
import styles from './LoginPage.module.scss';

type LoginPageProps = Parameters<typeof usePresenter>[0];

export const LoginPage = (props: LoginPageProps) => {
  const {
    email, error, isLoading, onEmailChange, onSubmit, onCancel,
  } = usePresenter(props);

  return (
    <section className={styles.root} aria-labelledby="login-title">
      <h2 id="login-title" className={styles.title}>Вход по email</h2>
      <p className={styles.subtitle}>Войдите, чтобы сохранять личное избранное.</p>
      <form className={styles.form} onSubmit={onSubmit}>
        <label className={styles.label} htmlFor="login-email">Email</label>
        <input
          id="login-email"
          className={styles.input}
          type="email"
          name="email"
          autoComplete="email"
          placeholder="you@example.com"
          value={email}
          disabled={isLoading}
          onChange={(event) => onEmailChange(event.target.value)}
          required
        />
        {error && <p className={styles.error} role="alert">{error}</p>}
        <button className={styles.submit} type="submit" disabled={isLoading}>
          {isLoading ? 'Вход…' : 'Войти'}
        </button>
      </form>
      <button className={styles.back} type="button" onClick={onCancel}>
        Вернуться к поиску
      </button>
    </section>
  );
};

import { useState } from 'react';
import type { FormEvent } from 'react';
import { trackEvent } from '../../../logic/tasks/trackEvent';
import { login } from './tasks/login';

interface LoginPageProps {
  onSuccess: () => void;
  onCancel: () => void;
}

export interface LoginPresenterResult {
  email: string;
  error: string | null;
  isLoading: boolean;
  onEmailChange: (value: string) => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => Promise<void>;
  onCancel: () => void;
}

export const usePresenter = ({
  onSuccess,
  onCancel,
}: LoginPageProps): LoginPresenterResult => {
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setLoading] = useState(false);

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);

    if (!email.trim()) {
      setError('Введите email.');
      return;
    }

    setLoading(true);

    try {
      await login(email);
      onSuccess();
    } catch (loginError) {
      void trackEvent('login_failed');
      setError(loginError instanceof Error ? loginError.message : 'Не удалось войти.');
    } finally {
      setLoading(false);
    }
  };

  return {
    email,
    error,
    isLoading,
    onEmailChange: setEmail,
    onSubmit,
    onCancel,
  };
};

interface AuthControlsProps {
  email: string | null;
  isLoading: boolean;
  isLogoutLoading: boolean;
  onLoginClick: () => void;
  onLogoutClick: () => void;
}

export interface AuthControlsPresenterResult extends AuthControlsProps {
  logoutLabel: string;
}

export const usePresenter = (
  props: AuthControlsProps,
): AuthControlsPresenterResult => ({
  ...props,
  logoutLabel: props.isLogoutLoading ? 'Выход…' : 'Выйти',
});

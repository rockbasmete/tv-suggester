interface FavoritesButtonProps {
  count: number;
  isActive: boolean;
  onClick: () => void;
}

export const usePresenter = ({ count, isActive, onClick }: FavoritesButtonProps) => ({
  count,
  isActive,
  onClick,
  label: isActive ? 'К поиску' : 'Избранное',
  className: isActive ? 'active' : '',
  starFill: isActive ? 'currentColor' : 'none',
});

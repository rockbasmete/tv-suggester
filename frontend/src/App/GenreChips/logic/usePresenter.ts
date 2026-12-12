interface GenreChipsProps {
  genres: string[];
  selected: string | null;
  onSelect: (genre: string | null) => void;
}

export const usePresenter = ({ genres, selected, onSelect }: GenreChipsProps) => {
  const chips = genres.map((genre) => ({
    genre,
    isActive: genre === selected,
    className: genre === selected ? 'active' : '',
  }));

  return {
    isVisible: genres.length > 0,
    chips,
    selected,
    onChipClick: (genre: string) => onSelect(genre === selected ? null : genre),
    onReset: () => onSelect(null),
  };
};

import { usePresenter } from './logic/usePresenter';
import styles from './SearchBar.module.scss';

interface SearchBarProps {
  value: string;
  onChange: (query: string) => void;
}

export const SearchBar = (props: SearchBarProps) => {
  const { input, onInputChange, onSubmit, onClear } = usePresenter(props);

  return (
    <form className={styles.form} onSubmit={onSubmit}>
      <input
        className={styles.input}
        type="search"
        placeholder="Название сериала, например: murder"
        value={input}
        onChange={onInputChange}
        aria-label="Поиск сериала"
      />
      {input && (
        <button type="button" className={styles.clearButton} onClick={onClear}>
          Очистить
        </button>
      )}
    </form>
  );
};

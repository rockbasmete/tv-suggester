import { useEffect, useState } from 'react';
import type { ChangeEvent, FormEvent } from 'react';
import { useDebouncedValue } from './useDebouncedValue';

const DEBOUNCE_MS = 400;

interface SearchBarProps {
  value: string;
  onChange: (query: string) => void;
}

export const usePresenter = ({ value, onChange }: SearchBarProps) => {
  const [input, setInput] = useState(value);
  const debouncedInput = useDebouncedValue(input, DEBOUNCE_MS);

  useEffect(() => {
    onChange(debouncedInput);
  }, [debouncedInput, onChange]);

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    onChange(input);
  };

  const onInputChange = (event: ChangeEvent<HTMLInputElement>) => {
    setInput(event.target.value);
  };

  const onClear = () => {
    setInput('');
    onChange('');
  };

  return { input, onInputChange, onSubmit, onClear };
};

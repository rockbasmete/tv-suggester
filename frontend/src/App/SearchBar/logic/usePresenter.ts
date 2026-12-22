import { useEffect, useRef, useState } from 'react';
import type { ChangeEvent, FormEvent } from 'react';
import { trackEvent } from '../../../logic/tasks/trackEvent';
import { useDebouncedValue } from './useDebouncedValue';

const DEBOUNCE_MS = 400;

interface SearchBarProps {
  value: string;
  onChange: (query: string) => void;
}

export const usePresenter = ({ value, onChange }: SearchBarProps) => {
  const [input, setInput] = useState(value);
  const isFirstChange = useRef(true);
  const debouncedInput = useDebouncedValue(input, DEBOUNCE_MS);

  useEffect(() => {
    onChange(debouncedInput);
    if (isFirstChange.current) {
      isFirstChange.current = false;
    } else if (debouncedInput.trim()) {
      void trackEvent('search_input_changed', { query: debouncedInput.trim() });
    }
  }, [debouncedInput, onChange]);

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    onChange(input);
    if (input.trim()) void trackEvent('search_submitted', { query: input.trim() });
  };

  const onInputChange = (event: ChangeEvent<HTMLInputElement>) => {
    setInput(event.target.value);
  };

  const onClear = () => {
    setInput('');
    onChange('');
    void trackEvent('search_cleared');
  };

  return { input, onInputChange, onSubmit, onClear };
};

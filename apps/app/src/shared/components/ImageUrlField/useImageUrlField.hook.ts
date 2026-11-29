import { useState } from 'react';

/** Holds the typed URL, checks it looks like an http(s) link, then hands it to `onAdd` and clears. */
export function useImageUrlField(onAdd: (url: string) => void) {
  const [text, setText] = useState('');
  const [error, setError] = useState<string | null>(null);

  return {
    text,
    error,
    setText: (value: string) => {
      setText(value);
      setError(null);
    },
    submit: () => {
      const url = text.trim();
      if (!url) return;
      if (!/^https?:\/\/\S+$/i.test(url)) {
        setError('Enter a full link starting with http:// or https://');
        return;
      }
      onAdd(url);
      setText('');
    },
  };
}

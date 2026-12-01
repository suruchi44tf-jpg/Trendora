import { useCallback, useEffect, useState } from 'react';
import { readStorage, writeStorage } from '../utils/storage.js';

const identity = (value) => value;

export default function useLocalStorage(key, initialValue, validate = identity) {
  const [value, setValue] = useState(() => validate(readStorage(key, initialValue)));

  useEffect(() => {
    writeStorage(key, value);
  }, [key, value]);

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    const onStorage = (event) => {
      if (event.key !== key) return;
      try {
        setValue(validate(event.newValue === null ? initialValue : JSON.parse(event.newValue)));
      } catch {
        setValue(initialValue);
      }
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, [key, initialValue, validate]);

  const updateValue = useCallback((next) => setValue((current) => {
    const resolved = typeof next === 'function' ? next(current) : next;
    return validate(resolved);
  }), [validate]);

  return [value, updateValue];
}

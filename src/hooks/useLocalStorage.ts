import { useState, useCallback, useEffect } from 'react';

/**
 * A typed hook for reading/writing to localStorage.
 *
 * @param key - The localStorage key (without app prefix)
 * @param defaultValue - The default value if the key doesn't exist
 * @returns A tuple of [value, setValue, removeValue]
 */
export function useLocalStorage<T>(
  key: string,
  defaultValue: T
): [T, (value: T | ((prev: T) => T)) => void, () => void, string | null] {
  const [error, setError] = useState<string | null>(null);
  const [storedValue, setStoredValue] = useState<T>(() => {
    try {
      const item = window.localStorage.getItem(`linguaread_${key}`);
      return item ? (JSON.parse(item) as T) : defaultValue;
    } catch (err) {
      console.error(`[useLocalStorage] Could not read "${key}":`, err);
      return defaultValue;
    }
  });

  const setValue = useCallback(
    (value: T | ((prev: T) => T)) => {
      try {
        setStoredValue((prev) => {
          const newValue = value instanceof Function ? value(prev) : value;
          window.localStorage.setItem(`linguaread_${key}`, JSON.stringify(newValue));
          return newValue;
        });
      } catch (err) {
        console.error(`Error setting localStorage key "${key}":`, err);
        setError(`保存 "${key}" 失败`);
      }
    },
    [key]
  );

  const removeValue = useCallback(() => {
    try {
      window.localStorage.removeItem(`linguaread_${key}`);
      setStoredValue(defaultValue);
    } catch (err) {
      console.error(`Error removing localStorage key "${key}":`, err);
      setError(`删除 "${key}" 失败`);
    }
  }, [key, defaultValue]);

  // Sync across tabs/windows
  useEffect(() => {
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === `linguaread_${key}` && e.newValue !== null) {
        try {
          setStoredValue(JSON.parse(e.newValue) as T);
        } catch (err) {
          console.error(`[useLocalStorage] Could not parse cross-tab update for "${key}":`, err);
          setError(`同步 "${key}" 失败`);
        }
      }
    };
    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, [key]);

  return [storedValue, setValue, removeValue, error];
}

export default useLocalStorage;

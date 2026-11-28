// useTheme.js — portfolio is intentionally dark-only
import { useEffect } from 'react';

export function useTheme() {
  useEffect(() => {
    document.documentElement.classList.add('dark');
  }, []);

  return { theme: 'dark' };
}

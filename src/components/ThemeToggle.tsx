'use client';

import { useState, useEffect } from 'react';
import { Sun, Moon } from 'lucide-react';

export default function ThemeToggle() {
  const [theme, setTheme] = useState<'beige' | 'white'>('beige');

  useEffect(() => {
    const saved = localStorage.getItem('aika-theme') as 'beige' | 'white' | null;
    if (saved) {
      setTheme(saved);
      document.documentElement.setAttribute('data-theme', saved);
    }
  }, []);

  const toggle = () => {
    const next = theme === 'beige' ? 'white' : 'beige';
    setTheme(next);
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('aika-theme', next);
  };

  return (
    <button
      className="theme-toggle"
      onClick={toggle}
      aria-label={`Switch to ${theme === 'beige' ? 'white' : 'beige'} theme`}
      title="Toggle theme"
    >
      {theme === 'beige' ? <Sun size={16} /> : <Moon size={16} />}
    </button>
  );
}

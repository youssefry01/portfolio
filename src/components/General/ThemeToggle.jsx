import React from 'react';
import { flushSync } from 'react-dom';
import { HiOutlineSun, HiOutlineMoon } from 'react-icons/hi';
import useTheme from '@hooks/useTheme';
import { prefersReducedMotion } from '../../utils/scroll';

const ThemeToggle = ({ className = '' }) => {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';

  const handleToggle = (e) => {
    if (!document.startViewTransition || prefersReducedMotion()) {
      toggleTheme();
      return;
    }

    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    const x = left + width / 2;
    const y = top + height / 2;
    const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
    const root = document.documentElement;

    root.style.setProperty('--theme-x', `${x}px`);
    root.style.setProperty('--theme-y', `${y}px`);
    root.style.setProperty('--theme-r', `${radius}px`);
    root.classList.add('theme-switching');

    document
      .startViewTransition(() => flushSync(toggleTheme))
      .finished.finally(() => root.classList.remove('theme-switching'));
  };

  return (
    <button
      type="button"
      onClick={handleToggle}
      aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
      title={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
      className={`flex items-center justify-center size-9 rounded-full border border-border text-text-muted hover:text-text hover:border-accent transition-colors cursor-pointer ${className}`}
    >
      {isDark ? <HiOutlineSun className="size-4.5" /> : <HiOutlineMoon className="size-4.5" />}
    </button>
  );
};

export default ThemeToggle;

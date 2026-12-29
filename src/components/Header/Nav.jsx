import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { NAV_LINKS } from '../../data/navLinks';
import { scrollToSection } from '../../utils/scroll';

const Nav = ({ activeId }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const handleClick = (e, id) => {
    e.preventDefault();
    if (location.pathname !== '/') {
      navigate(`/#${id}`);
      return;
    }
    scrollToSection(id);
  };

  return (
    <nav aria-label="Primary" className="hidden lg:block">
      <ul className="flex items-center gap-1 text-sm">
        {NAV_LINKS.map(({ id, label }) => {
          const isActive = activeId === id;
          return (
            <li key={id}>
              <a
                href={`#${id}`}
                onClick={(e) => handleClick(e, id)}
                aria-current={isActive ? 'true' : undefined}
                className={`relative block px-3 py-2 rounded-md font-medium tracking-wide transition-colors after:absolute after:inset-x-3 after:bottom-1 after:h-0.5 after:rounded-full after:bg-link after:origin-left after:transition-transform after:duration-300 ${
                  isActive
                    ? 'text-(--color-accent) after:scale-x-100'
                    : 'text-(--color-text-muted) hover:text-(--color-text) after:scale-x-0'
                }`}
              >
                {label}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
};

export default Nav;

import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import logoDarkInk from '@assets/yr-logo-dark-ink.svg';
import logoLightInk from '@assets/yr-logo-light-ink.svg';
import Nav from './Nav';
import { NAV_LINKS } from '@data/navLinks';
import { HiMenu } from 'react-icons/hi';
import Sidebar from './Sidebar';
import ThemeToggle from '../General/ThemeToggle';
import useActiveSection from '@/hooks/useActiveSection';
import useTheme from '@/hooks/useTheme';
import { scrollToSection } from '@/utils/scroll';

const SECTION_IDS = NAV_LINKS.map((link) => link.id);

const Header = () => {
  const navigate = useNavigate();
  const { isDark } = useTheme();
  const location = useLocation();
  const [isSidebarVisible, setIsSidebarVisible] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const sidebarRef = useRef(null);
  const activeId = useActiveSection(SECTION_IDS);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 8);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleSidebarVisibility = () => setIsSidebarVisible((prev) => !prev);

  const scrollToTop = () => {
    if (location.pathname === '/') {
      scrollToSection('home');
    } else {
      navigate('/');
    }
  };

  return (
    <>
      <header
        ref={sidebarRef}
        className={`fixed top-0 inset-x-0 z-40 flex items-center bg-(--color-bg)/80 backdrop-blur-md transition-all duration-300 ${
          isScrolled ? 'h-16 shadow-sm border-b border-border' : 'h-20 border-b border-transparent'
        }`}
      >
        <div className="w-full max-w-6xl mx-auto flex items-center px-6">
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Go to top of page"
            className="cursor-pointer shrink-0 transition-opacity hover:opacity-70"
          >
            <img className="h-11 lg:h-12 w-auto" width="1006" height="743" src={isDark ? logoLightInk : logoDarkInk} alt="Youssef Ramadan logo" />
          </button>

          <div className="ml-6">
            <Nav activeId={activeId} />
          </div>

          <div className="ml-auto flex items-center gap-3">
            <ThemeToggle className="hidden lg:flex" />
            <button
              type="button"
              className="lg:hidden flex items-center justify-center size-9 rounded-full text-text hover:bg-bg-subtle cursor-pointer"
              onClick={toggleSidebarVisibility}
              aria-label="Open menu"
              aria-expanded={isSidebarVisible}
            >
              <HiMenu className="size-6" />
            </button>
          </div>
        </div>

        <span className="scroll-progress absolute inset-x-0 -bottom-px h-0.5 bg-text" aria-hidden="true" />
      </header>

      <Sidebar
        isSidebarVisible={isSidebarVisible}
        setIsSidebarVisible={setIsSidebarVisible}
        activeId={activeId}
      />
    </>
  );
};

export default Header;

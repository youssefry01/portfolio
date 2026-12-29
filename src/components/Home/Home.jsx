import React from 'react';
import { HiArrowDown } from 'react-icons/hi';
import Certificates from './Certificates';
import SectionGlow from '../General/SectionGlow';
import { socials } from '@data/socials';
import { scrollToSection } from '../../utils/scroll';

const RESUME_URL = 'https://raw.githubusercontent.com/youssefry01/youssefry01/main/Resume.pdf';

const rise = (delay) => ({ '--rise-delay': `${delay}ms` });

const Home = () => {
  return (
    <section
      id="home"
      className="relative overflow-clip flex flex-col justify-center items-center w-full min-h-[calc(100svh-5rem)] px-6 lg:px-10 py-16 lg:py-20 bg-(--color-bg)"
    >
      <SectionGlow />

      <div className="relative flex flex-col lg:flex-row items-center lg:items-start gap-12 lg:gap-16 max-w-5xl w-full">
        {/* Left column: photo + buttons, stacked */}
        <div className="flex flex-col items-center gap-9 shrink-0">
          <div className="rise">
            <img
              className="size-55 lg:size-76 rounded-full object-cover ring-1 ring-border ring-offset-6 ring-offset-bg transition-all duration-500 ease-out hover:ring-2 hover:ring-text hover:scale-[1.02]"
              src="https://github.com/youssefry01.png"
              width="460"
              height="460"
              fetchPriority="high"
              alt="Youssef Ramadan"
            />
          </div>

          <div className="rise flex flex-wrap justify-center items-center gap-3" style={rise(120)}>
            <a
              href={RESUME_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-text bg-text text-bg font-semibold text-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg"
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" height="18" width="18" aria-hidden="true">
                <path strokeLinejoin="round" strokeLinecap="round" strokeWidth="2" stroke="currentColor" d="M6 21H18M12 3V17M12 17L17 12M12 17L7 12" />
              </svg>
              Download Resume
            </a>

            <button
              type="button"
              onClick={() => scrollToSection('contact')}
              className="inline-flex items-center px-6 py-3 rounded-full border border-border text-text font-semibold text-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-text hover:shadow-[0_0_20px_-4px_var(--color-text)] cursor-pointer"
            >
              Contact me
            </button>
          </div>
        </div>

        {/* Right column: name, title, bio */}
        <div className="flex flex-col items-center lg:items-start text-center lg:text-left">
          <h1 className="rise text-4xl sm:text-5xl lg:text-7xl font-bold text-text tracking-tighter" style={rise(80)}>
            Youssef Ramadan
          </h1>
          <p className="rise text-text text-xl lg:text-2xl font-bold tracking-wide mt-3" style={rise(160)}>
            Computer Engineering Student <span className="font-normal">based in</span> Egypt
          </p>

          <p className="rise text-text-muted text-lg leading-relaxed mt-6 max-w-2xl" style={rise(240)}>
            Computer Engineering student passionate about full-stack web development, with
            hands-on experience building complete applications — from secure, well-structured
            backend systems to clean, responsive interfaces people actually enjoy using.
          </p>

          <p className="rise text-text-muted text-lg leading-relaxed mt-5 max-w-2xl" style={rise(320)}>
            I put that foundation into practice by building complete projects end to end —
            designing the database, writing the backend logic, and shipping a polished interface
            on top. I'm currently focused on growing that skill set further and looking for
            opportunities to contribute as a software engineer.
          </p>

          <div className="rise" style={rise(400)}>
            <Certificates />
          </div>
        </div>
      </div>

      <ul className="rise relative flex flex-wrap justify-center gap-1.5 sm:gap-3 mt-14" style={rise(480)}>
        {socials.map(({ name, url, icon }) => {
          const Icon = icon;
          return (
            <li key={name}>
              <a
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={name}
                title={name}
                className="flex items-center justify-center size-10 sm:size-11 rounded-full border border-border text-text-muted transition-all duration-300 hover:-translate-y-1 hover:border-text hover:text-text"
              >
                <Icon className="size-5" />
              </a>
            </li>
          );
        })}
      </ul>

      <button
        type="button"
        onClick={() => scrollToSection('projects')}
        aria-label="Scroll to projects"
        className="rise relative hidden lg:flex items-center justify-center size-10 mt-10 text-text-muted hover:text-text transition-colors cursor-pointer"
        style={rise(560)}
      >
        <HiArrowDown className="size-5 motion-safe:animate-bounce" />
      </button>
    </section>
  );
};

export default Home;

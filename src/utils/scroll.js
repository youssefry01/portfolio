export const prefersReducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Smooth scroll to a section, or straight to it for people who prefer less motion.
export const scrollToSection = (id) => {
  const behavior = prefersReducedMotion() ? 'instant' : 'smooth';

  if (id === 'home') {
    window.scrollTo({ top: 0, behavior });
    return;
  }
  document.getElementById(id)?.scrollIntoView({ behavior, block: 'start' });
};

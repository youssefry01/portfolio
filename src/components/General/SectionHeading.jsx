import React from 'react';
import Reveal from './Reveal';

const SectionHeading = ({ label, title, className = 'mb-12' }) => (
  <Reveal className={className}>
    <p className="text-sm font-semibold tracking-[0.2em] text-accent uppercase mb-3">{label}</p>
    <h2 className="text-3xl lg:text-4xl font-bold tracking-tight text-text">{title}</h2>
  </Reveal>
);

export default SectionHeading;

import React from 'react';
import useReveal from '@hooks/useReveal';

// Fades and lifts its content into place the first time it scrolls into view.
const Reveal = ({ as = 'div', delay = 0, className = '', children, ...rest }) => {
  const Tag = as;
  const ref = useReveal();

  return (
    <Tag
      ref={ref}
      className={`reveal ${className}`}
      style={{ '--reveal-delay': `${delay}ms` }}
      {...rest}
    >
      {children}
    </Tag>
  );
};

export default Reveal;

import React from 'react';
import { signatureStrokes, SIGNATURE_VIEWBOX } from '@data/signature';

// Drawn stroke by stroke once the surrounding <Reveal> becomes visible.
const Signature = ({ className = '' }) => (
  <svg viewBox={SIGNATURE_VIEWBOX} className={`signature ${className}`} fill="currentColor" aria-hidden="true">
    <defs>
      {signatureStrokes.map(({ line, width, delay, duration, ease }, index) => (
        <mask key={line} id={`signature-stroke-${index}`} maskUnits="userSpaceOnUse" x="40" y="50" width="1060" height="790">
          <path
            className="signature-ink"
            d={line}
            pathLength="1"
            fill="none"
            stroke="#fff"
            strokeWidth={width}
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{
              animationDelay: `${delay}s`,
              animationDuration: `${duration}s`,
              animationTimingFunction: ease,
            }}
          />
        </mask>
      ))}
    </defs>
    {signatureStrokes.map(({ shape }, index) => (
      <path key={shape} d={shape} mask={`url(#signature-stroke-${index})`} />
    ))}
  </svg>
);

export default Signature;

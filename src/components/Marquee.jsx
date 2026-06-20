import React from 'react';

export default function Marquee({ items, speed = 25 }) {
  // We duplicate items to ensure a seamless looping effect
  const marqueeItems = [...items, ...items, ...items, ...items];

  return (
    <div className="marquee-wrapper" style={{ padding: '1.5rem 0', background: 'var(--accent)', color: 'var(--darkAccent)' }}>
      <div 
        className="marquee-content" 
        style={{ 
          animationDuration: `${speed}s`,
          display: 'flex',
          gap: '4rem',
          alignItems: 'center'
        }}
      >
        {marqueeItems.map((item, idx) => (
          <span 
            key={idx} 
            style={{ 
              fontFamily: 'var(--heading-font)', 
              fontWeight: 'var(--font-weight-bold)', 
              fontSize: 'clamp(1.2rem, 2vw, 2rem)',
              textTransform: 'uppercase',
              letterSpacing: '0.02em',
              display: 'inline-flex',
              alignItems: 'center',
              whiteSpace: 'nowrap'
            }}
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

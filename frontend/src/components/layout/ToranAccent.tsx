import React from 'react';

interface ToranAccentProps {
  className?: string;
  variant?: 'light' | 'subtle' | 'warm';
  showBars?: boolean;
}

/**
 * 5-segment colour bar + delicate mango-leaf, marigold, turmeric & kumkum toran
 * matching the uploaded AiMarkVent dark-navy festive template.
 */
export const ToranAccent: React.FC<ToranAccentProps> = ({
  className = '',
  variant = 'subtle',
  showBars = false,
}) => {
  const stringColor = variant === 'light' ? 'rgba(255,253,248,0.48)' : '#D2C3AB';
  const leafColor = variant === 'light' ? '#6EE7B7' : '#1F6B45';
  const marigoldColor = '#F28C0F';
  const turmericColor = '#F6C21C';
  const kumkumColor = '#DC2626';

  return (
    <div className={className}>
      {showBars && (
        <div className="grid grid-cols-5 gap-1.5 mb-3" aria-hidden="true">
          <span className="h-1 rounded-full bg-[#2563EB]" />
          <span className="h-1 rounded-full bg-[#22C55E]" />
          <span className="h-1 rounded-full bg-[#F6C21C]" />
          <span className="h-1 rounded-full bg-[#F28C0F]" />
          <span className="h-1 rounded-full bg-[#DC2626]" />
        </div>
      )}
      <svg
        aria-hidden="true"
        viewBox="0 0 320 28"
        fill="none"
        className="w-full h-auto block"
        preserveAspectRatio="xMidYMin meet"
      >
        <path
          d="M6 4 Q160 22 314 4"
          stroke={stringColor}
          strokeWidth="1.35"
          strokeLinecap="round"
        />
        {[40, 82, 124, 196, 238, 280].map((x) => {
          const y = x === 82 || x === 238 ? 10.5 : x === 124 || x === 196 ? 12.5 : 8;
          return (
            <g key={x}>
              <path
                d={`M${x} ${y} C${x - 4} ${y + 4.5} ${x - 2.8} ${y + 9.5} ${x} ${y + 13.5} C${x + 2.8} ${y + 9.5} ${x + 4} ${y + 4.5} ${x} ${y} Z`}
                fill={leafColor}
                fillOpacity="0.9"
              />
            </g>
          );
        })}
        {/* Alternating turmeric & marigold beads along the arc */}
        <circle cx="61" cy="9.5" r="3" fill={turmericColor} />
        <circle cx="103" cy="12" r="3" fill={marigoldColor} />
        <circle cx="217" cy="12" r="3" fill={marigoldColor} />
        <circle cx="259" cy="9.5" r="3" fill={turmericColor} />
        <circle cx="26" cy="6" r="2.6" fill={marigoldColor} />
        <circle cx="294" cy="6" r="2.6" fill={turmericColor} />
        {/* Outer kumkum anchor dots */}
        <circle cx="6" cy="4" r="2.6" fill={kumkumColor} />
        <circle cx="314" cy="4" r="2.6" fill={kumkumColor} />
        {/* Center glowing marigold blossom */}
        <g transform="translate(160, 13)">
          <circle cx="0" cy="0" r="6.8" fill={marigoldColor} stroke={kumkumColor} strokeWidth="0.8" />
          <circle cx="0" cy="0" r="4" fill={turmericColor} />
          <circle cx="0" cy="0" r="1.9" fill={kumkumColor} />
        </g>
      </svg>
    </div>
  );
};

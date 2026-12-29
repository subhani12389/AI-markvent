import React from 'react';
import { Check, Circle, Clock } from 'lucide-react';
import { useLang } from '../../i18n/LangContext';
import type { EventStatus } from '../../types';

interface GarlandTimelineProps {
  status: EventStatus;
  compact?: boolean;
}

const STAGES: Array<{
  key: 'submitted' | 'quotes_received' | 'confirmed' | 'completed';
  x: number;
  y: number;
}> = [
  { key: 'submitted', x: 110, y: 56 },
  { key: 'quotes_received', x: 270, y: 76 },
  { key: 'confirmed', x: 430, y: 76 },
  { key: 'completed', x: 590, y: 56 },
];

function getStageIndex(status: EventStatus): number {
  switch (status) {
    case 'draft':
    case 'cancelled':
      return -1;
    case 'submitted':
      return 0;
    case 'quotes_received':
      return 1;
    case 'confirmed':
      return 2;
    case 'completed':
      return 3;
  }
}

/**
 * Multi-petal marigold SVG flower node.
 * Finished/active stages bloom in marigold orange (#F28C0F) & turmeric (#F6C21C).
 * Future stages render as calm, crisp outlines.
 */
const MarigoldBlossom: React.FC<{
  x: number;
  y: number;
  state: 'done' | 'current' | 'upcoming';
}> = ({ x, y, state }) => {
  const petalAngles = [0, 45, 90, 135, 180, 225, 270, 315];

  if (state === 'upcoming') {
    return (
      <g transform={`translate(${x}, ${y})`}>
        <circle r="19" fill="#FFFDF8" />
        {petalAngles.map((deg) => (
          <ellipse
            key={deg}
            cx="0"
            cy="-10.5"
            rx="5"
            ry="6.5"
            transform={`rotate(${deg})`}
            fill="#FFFDF8"
            stroke="#C9B79B"
            strokeWidth="1.25"
          />
        ))}
        <circle r="6" fill="#FFFDF8" stroke="#C9B79B" strokeWidth="1.25" />
      </g>
    );
  }

  return (
    <g transform={`translate(${x}, ${y})`}>
      {state === 'current' && (
        <circle
          r="27"
          fill="#F6C21C"
          fillOpacity="0.4"
          className="marigold-current-halo"
        />
      )}
      <circle r="19.5" fill="#FFFDF8" />
      {/* Outer marigold petals */}
      {petalAngles.map((deg) => (
        <ellipse
          key={`outer-${deg}`}
          cx="0"
          cy="-11"
          rx="5.4"
          ry="7"
          transform={`rotate(${deg})`}
          fill="#F28C0F"
          stroke="#DC2626"
          strokeWidth="0.65"
        />
      ))}
      {/* Inner sunlit turmeric petals */}
      {petalAngles.map((deg) => (
        <ellipse
          key={`inner-${deg}`}
          cx="0"
          cy="-6.2"
          rx="3.4"
          ry="4.5"
          transform={`rotate(${deg + 22.5})`}
          fill="#F6C21C"
        />
      ))}
      {/* Center bud / check */}
      <circle r="7.2" fill={state === 'done' ? '#1F6B45' : '#142B59'} />
      {state === 'done' ? (
        <path
          d="M-3.2 0.2 L-1 2.4 L3.4 -2.2"
          stroke="#FFFDF8"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
      ) : (
        <circle r="2.8" fill="#F6C21C" />
      )}
    </g>
  );
};

export const GarlandTimeline: React.FC<GarlandTimelineProps> = ({ status, compact = false }) => {
  const { t, lang } = useLang();
  const activeIdx = getStageIndex(status);
  const completedCount =
    status === 'completed' ? 4 : activeIdx < 0 ? 0 : activeIdx + 1;

  return (
    <section
      aria-label={t.timeline.heading}
      className={compact ? 'py-2' : 'py-5'}
    >
      {!compact && (
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="font-heading text-lg font-semibold text-ink">
              {t.timeline.heading}
            </h2>
            <p className="text-sm text-ink-muted">{t.timeline.subheading}</p>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-canvas/85 border border-marigold/50 px-3 py-1 text-xs font-bold text-ink tabular-nums">
            <span className="w-2 h-2 rounded-full bg-marigold ring-2 ring-kumkum/40" aria-hidden="true" />
            {lang === 'te'
              ? `${completedCount} / 4 దశలు`
              : `${completedCount} of 4 stages`}
          </span>
        </div>
      )}

      {/* Curved Garland SVG */}
      <div className="w-full overflow-hidden">
        <svg
          viewBox="0 0 700 108"
          className="w-full h-auto block"
          role="img"
          aria-label={
            activeIdx >= 0
              ? `${t.timeline.heading}: ${t.timeline.stages[STAGES[activeIdx].key]}`
              : t.timeline.draftNote
          }
        >
          {/* Base catenary string */}
          <path
            d="M28 24 Q350 116 672 24"
            fill="none"
            stroke="#D2C3AB"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeDasharray="6 5"
          />

          {/* Bloomed solid string along progressed portion */}
          {activeIdx >= 0 && (
            <path
              d={
                activeIdx === 0
                  ? 'M28 24 Q68 41 110 56'
                  : activeIdx === 1
                    ? 'M28 24 Q150 66 270 76'
                    : activeIdx === 2
                      ? 'M28 24 Q230 88 430 76'
                      : 'M28 24 Q350 116 672 24'
              }
              fill="none"
              stroke="#1F6B45"
              strokeWidth="2.75"
              strokeLinecap="round"
            />
          )}

          {/* Flanking mango leaf pairs at both anchor ends */}
          <g transform="translate(30, 24) rotate(24)">
            <path d="M0 0 C-7 10 -6 22 0 30 C6 22 7 10 0 0 Z" fill="#1F6B45" />
            <path d="M0 3 L0 26" stroke="#36895E" strokeWidth="1" />
          </g>
          <g transform="translate(670, 24) rotate(-24)">
            <path d="M0 0 C-7 10 -6 22 0 30 C6 22 7 10 0 0 Z" fill="#1F6B45" />
            <path d="M0 3 L0 26" stroke="#36895E" strokeWidth="1" />
          </g>

          {/* Subtle small mango leaf sprigs between marigolds */}
          {[190, 350, 510].map((lx, i) => {
            const ly = i === 1 ? 82 : 70;
            const completedSeg = activeIdx > i;
            return (
              <path
                key={lx}
                d={`M${lx} ${ly - 2} C${lx - 4} ${ly + 5} ${lx - 3} ${ly + 11} ${lx} ${ly + 16} C${lx + 3} ${ly + 11} ${lx + 4} ${ly + 5} ${lx} ${ly - 2} Z`}
                fill={completedSeg ? '#1F6B45' : '#E6DCCB'}
              />
            );
          })}

          {/* End brass pin dots */}
          <circle cx="28" cy="24" r="4.5" fill="#DC2626" />
          <circle cx="672" cy="24" r="4.5" fill="#DC2626" />

          {/* Marigold flower nodes */}
          {STAGES.map((stage, idx) => {
            const state: 'done' | 'current' | 'upcoming' =
              activeIdx < 0
                ? 'upcoming'
                : idx < activeIdx || status === 'completed'
                  ? 'done'
                  : idx === activeIdx
                    ? 'current'
                    : 'upcoming';

            return (
              <MarigoldBlossom
                key={stage.key}
                x={stage.x}
                y={stage.y}
                state={state}
              />
            );
          })}
        </svg>
      </div>

      {/* Stage labels underneath (responsive grid — crisp readability on mobile & Telugu) */}
      <ol className="mt-1 grid grid-cols-2 sm:grid-cols-4 gap-3 text-left sm:text-center">
        {STAGES.map((stage, idx) => {
          const isDone = activeIdx >= 0 && (idx < activeIdx || status === 'completed');
          const isCurrent = activeIdx >= 0 && idx === activeIdx && status !== 'completed';

          return (
            <li
              key={stage.key}
              className={`rounded-md px-2.5 py-2 border-t-2 transition-colors ${
                isDone
                  ? 'border-mango bg-mango-soft/45'
                  : isCurrent
                    ? 'border-marigold bg-marigold-soft/75'
                    : 'border-hairline bg-transparent'
              }`}
            >
              <div className="flex sm:justify-center items-center gap-1.5">
                {isDone ? (
                  <Check className="w-3.5 h-3.5 text-mango shrink-0" aria-hidden="true" />
                ) : isCurrent ? (
                  <Clock className="w-3.5 h-3.5 text-ink shrink-0" aria-hidden="true" />
                ) : (
                  <Circle className="w-3.5 h-3.5 text-ink-subtle shrink-0" aria-hidden="true" />
                )}
                <span
                  className={`font-heading text-sm font-semibold ${
                    isDone || isCurrent ? 'text-ink' : 'text-ink-subtle'
                  }`}
                >
                  {t.timeline.stages[stage.key]}
                </span>
              </div>
              <p
                className={`mt-0.5 text-xs ${
                  isDone
                    ? 'text-mango font-medium'
                    : isCurrent
                      ? 'text-ink font-medium'
                      : 'text-ink-subtle'
                }`}
              >
                {isDone
                  ? t.timeline.stateDone
                  : isCurrent
                    ? t.timeline.stateCurrent
                    : t.timeline.stateUpcoming}
              </p>
            </li>
          );
        })}
      </ol>

      {status === 'draft' && (
        <p className="mt-3 text-sm text-ink-muted bg-turmeric-soft border-l-4 border-turmeric px-3.5 py-2">
          {t.timeline.draftNote}
        </p>
      )}
      {status === 'cancelled' && (
        <p className="mt-3 text-sm text-kumkum bg-kumkum-soft border-l-4 border-kumkum px-3.5 py-2">
          {t.timeline.cancelledNote}
        </p>
      )}
    </section>
  );
};

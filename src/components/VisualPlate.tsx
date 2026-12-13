import React, { useState } from 'react';
import { motion } from 'motion/react';
import { VisualPlateSpec } from '../types/simulator';
import {
  CINEMATIC_EASE,
  useAdaptiveMotion,
  useSimulatorScrollContext,
} from './CinematicMotion';

interface VisualPlateProps {
  spec: VisualPlateSpec;
  className?: string | undefined;
  aspectClassName?: string | undefined;
  priority?: boolean | undefined;
  companyName?: string | undefined;
}

function renderArtworkPattern(spec: VisualPlateSpec, companyName?: string) {
  const { kind, accentHex, secondaryHex, surfaceHex, tone, variant = 1 } = spec;
  const ink = tone === 'dark' ? '#F8FAFC' : '#0F172A';
  const softInk = tone === 'dark' ? 'rgba(248,250,252,0.22)' : 'rgba(15,23,42,0.16)';
  const gridLine = tone === 'dark' ? 'rgba(255,255,255,0.06)' : 'rgba(15,23,42,0.06)';

  return (
    <div
      className="relative w-full h-full overflow-hidden select-none"
      style={{
        background: `radial-gradient(circle at ${variant === 2 ? '82% 22%' : variant === 3 ? '20% 80%' : '70% 30%'}, ${accentHex}28 0%, transparent 56%), linear-gradient(135deg, ${surfaceHex} 0%, ${secondaryHex}30 100%)`,
      }}
    >
      <svg
        viewBox="0 0 800 560"
        preserveAspectRatio="xMidYMid slice"
        className="w-full h-full block"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={`grad-${kind}-${variant}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={accentHex} stopOpacity="0.85" />
            <stop offset="100%" stopColor={secondaryHex} stopOpacity="0.35" />
          </linearGradient>
          <radialGradient id={`glow-${kind}-${variant}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={accentHex} stopOpacity="0.35" />
            <stop offset="100%" stopColor={accentHex} stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Subtle architectural grid */}
        <g stroke={gridLine} strokeWidth="1">
          <line x1="0" y1="140" x2="800" y2="140" />
          <line x1="0" y1="280" x2="800" y2="280" />
          <line x1="0" y1="420" x2="800" y2="420" />
          <line x1="200" y1="0" x2="200" y2="560" />
          <line x1="400" y1="0" x2="400" y2="560" />
          <line x1="600" y1="0" x2="600" y2="560" />
        </g>

        {/* Category-specific bespoke vector illustration */}
        {(kind === 'fisio-biomechanics' || kind === 'fisio-studio' || kind === 'fisio-recovery') && (
          <g>
            <circle cx="460" cy="280" r="190" fill={`url(#glow-${kind}-${variant})`} />
            <path
              d={
                kind === 'fisio-biomechanics'
                  ? 'M120 420 C240 200, 380 380, 520 170 C590 70, 670 150, 720 110'
                  : kind === 'fisio-studio'
                  ? 'M140 380 Q280 120 440 290 T700 160'
                  : 'M100 320 C220 320, 260 150, 400 150 C540 150, 580 390, 700 240'
              }
              fill="none"
              stroke={accentHex}
              strokeWidth="4"
              strokeLinecap="round"
            />
            <path
              d="M120 450 C250 250, 390 410, 540 210 C610 120, 680 185, 720 145"
              fill="none"
              stroke={softInk}
              strokeWidth="1.5"
              strokeDasharray="6 8"
            />
            <circle cx="280" cy="272" r="9" fill={surfaceHex} stroke={accentHex} strokeWidth="3" />
            <circle cx="440" cy="290" r="12" fill={accentHex} opacity="0.9" />
            <circle cx="560" cy="185" r="7" fill={surfaceHex} stroke={accentHex} strokeWidth="2.5" />
            <rect x="92" y="88" width="160" height="220" rx="80" fill="none" stroke={softInk} strokeWidth="1.2" />
            <rect x="540" y="250" width="170" height="220" rx="85" fill={accentHex} fillOpacity="0.08" stroke={accentHex} strokeOpacity="0.3" />
          </g>
        )}

        {(kind === 'psico-sanctuary' || kind === 'psico-horizon' || kind === 'psico-balance') && (
          <g>
            <circle cx="400" cy="280" r="210" fill={`url(#glow-${kind}-${variant})`} />
            <path
              d="M0 390 Q210 310 420 375 T800 330 L800 560 L0 560 Z"
              fill={accentHex}
              fillOpacity="0.16"
            />
            <path
              d="M0 440 Q260 370 500 430 T800 390 L800 560 L0 560 Z"
              fill={secondaryHex}
              fillOpacity="0.22"
            />
            <circle
              cx={variant === 2 ? 520 : 380}
              cy="220"
              r="96"
              fill="none"
              stroke={accentHex}
              strokeWidth="1.75"
              strokeOpacity="0.7"
            />
            <circle
              cx={variant === 2 ? 480 : 420}
              cy="220"
              r="96"
              fill={accentHex}
              fillOpacity="0.09"
              stroke={softInk}
              strokeWidth="1.25"
            />
            <path
              d="M320 220 C350 170, 450 170, 480 220"
              fill="none"
              stroke={ink}
              strokeOpacity="0.35"
              strokeWidth="1.5"
            />
          </g>
        )}

        {(kind === 'nutri-botanical' || kind === 'nutri-plan') && (
          <g>
            <circle cx="420" cy="270" r="200" fill={`url(#glow-${kind}-${variant})`} />
            <circle cx="400" cy="280" r="158" fill="none" stroke={accentHex} strokeWidth="2" strokeOpacity="0.65" />
            <circle cx="400" cy="280" r="126" fill={accentHex} fillOpacity="0.08" stroke={softInk} strokeWidth="1" />
            <path
              d="M400 130 C465 180, 465 290, 400 350 C335 290, 335 180, 400 130 Z"
              fill={accentHex}
              fillOpacity="0.24"
              stroke={accentHex}
              strokeWidth="1.8"
            />
            <path
              d="M310 210 C375 220, 425 275, 430 345 C360 340, 315 280, 310 210 Z"
              fill={secondaryHex}
              fillOpacity="0.24"
              stroke={softInk}
              strokeWidth="1.4"
            />
            <line x1="400" y1="145" x2="400" y2="415" stroke={ink} strokeOpacity="0.3" strokeWidth="1.5" />
          </g>
        )}

        {(kind === 'tattoo-flash' || kind === 'tattoo-geometry') && (
          <g>
            <circle cx="400" cy="280" r="185" fill="none" stroke={accentHex} strokeWidth="1.5" strokeOpacity="0.55" />
            <polygon
              points="400,85 570,380 230,380"
              fill="none"
              stroke={accentHex}
              strokeWidth="2"
              strokeOpacity="0.8"
            />
            <polygon
              points="400,475 570,180 230,180"
              fill="none"
              stroke={softInk}
              strokeWidth="1.2"
            />
            <circle cx="400" cy="280" r="52" fill={accentHex} fillOpacity="0.16" stroke={accentHex} strokeWidth="1.6" />
            <line x1="400" y1="55" x2="400" y2="505" stroke={softInk} strokeWidth="1" />
            <line x1="170" y1="280" x2="630" y2="280" stroke={softInk} strokeWidth="1" />
          </g>
        )}

        {(kind === 'fono-acoustics' || kind === 'fono-dialogue') && (
          <g>
            <circle cx="400" cy="280" r="190" fill={`url(#glow-${kind}-${variant})`} />
            {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => {
              const x = 180 + i * 55;
              const h = ([60, 120, 190, 145, 240, 165, 200, 110, 70][i] ?? 60);
              return (
                <rect
                  key={i}
                  x={x}
                  y={280 - h / 2}
                  width="20"
                  height={h}
                  rx="10"
                  fill={i % 2 === 0 ? accentHex : secondaryHex}
                  fillOpacity={i === 4 ? 0.85 : 0.45}
                />
              );
            })}
            <path
              d="M90 280 Q245 140 400 280 T710 280"
              fill="none"
              stroke={ink}
              strokeOpacity="0.25"
              strokeWidth="1.5"
            />
          </g>
        )}

        {(kind === 'adv-columns' || kind === 'adv-lex') && (
          <g>
            <rect x="130" y="100" width="540" height="360" fill="none" stroke={accentHex} strokeOpacity="0.35" strokeWidth="1.2" />
            {kind === 'adv-columns' ? (
              <g stroke={accentHex} strokeWidth="2" fill="none" opacity="0.82">
                <line x1="210" y1="130" x2="590" y2="130" />
                <line x1="190" y1="420" x2="610" y2="420" />
                {[235, 315, 395, 475, 555].map((x) => (
                  <g key={x}>
                    <rect x={x - 16} y="145" width="32" height="260" strokeOpacity="0.55" fill={accentHex} fillOpacity="0.06" />
                    <line x1={x} y1="155" x2={x} y2="395" strokeOpacity="0.35" />
                  </g>
                ))}
              </g>
            ) : (
              <g stroke={accentHex} strokeWidth="2.2" fill="none">
                <line x1="400" y1="130" x2="400" y2="410" />
                <line x1="250" y1="195" x2="550" y2="195" />
                <line x1="320" y1="410" x2="480" y2="410" />
                <path d="M250 195 L205 300 L295 300 Z" fill={accentHex} fillOpacity="0.12" />
                <path d="M550 195 L505 300 L595 300 Z" fill={accentHex} fillOpacity="0.12" />
              </g>
            )}
          </g>
        )}

        {(kind === 'hotel-suite' || kind === 'hotel-terrace') && (
          <g>
            <rect x="110" y="95" width="580" height="370" fill="none" stroke={softInk} strokeWidth="1.2" />
            <path d="M220 465 L220 220 C220 130, 380 130, 380 220 L380 465" fill={accentHex} fillOpacity="0.14" stroke={accentHex} strokeWidth="2" />
            <path d="M420 465 L420 250 C420 175, 560 175, 560 250 L560 465" fill={secondaryHex} fillOpacity="0.16" stroke={softInk} strokeWidth="1.5" />
            <circle cx="520" cy="150" r="32" fill={accentHex} fillOpacity="0.3" />
          </g>
        )}

        {(kind === 'turismo-compass' || kind === 'turismo-archipelago') && (
          <g>
            <circle cx="400" cy="280" r="170" fill="none" stroke={accentHex} strokeWidth="1.5" strokeDasharray="5 6" />
            <circle cx="400" cy="280" r="115" fill={accentHex} fillOpacity="0.09" stroke={softInk} strokeWidth="1.2" />
            <polygon points="400,115 430,255 565,280 430,305 400,445 370,305 235,280 370,255" fill={accentHex} fillOpacity="0.22" stroke={accentHex} strokeWidth="1.6" />
            <path d="M120 390 Q290 315 420 365 T690 270" fill="none" stroke={secondaryHex} strokeWidth="2.5" strokeDasharray="8 6" />
          </g>
        )}

        {(kind === 'odonto-align' || kind === 'odonto-smile') && (
          <g>
            <circle cx="400" cy="280" r="185" fill={`url(#glow-${kind}-${variant})`} />
            <path
              d="M210 245 C265 360, 535 360, 590 245"
              fill="none"
              stroke={accentHex}
              strokeWidth="4"
              strokeLinecap="round"
            />
            <path
              d="M240 220 C295 315, 505 315, 560 220"
              fill="none"
              stroke={softInk}
              strokeWidth="1.5"
            />
            {[265, 315, 370, 430, 485, 535].map((x, idx) => (
              <rect
                key={x}
                x={x - 16}
                y={220 + Math.abs(idx - 2.5) * 8}
                width="32"
                height="48"
                rx="14"
                fill={surfaceHex}
                stroke={accentHex}
                strokeWidth="1.6"
              />
            ))}
          </g>
        )}

        {(kind === 'nail-palette' || kind === 'nail-sculpt') && (
          <g>
            <circle cx="430" cy="250" r="195" fill={`url(#glow-${kind}-${variant})`} />
            {[-2, -1, 0, 1, 2].map((offset) => {
              const x = 400 + offset * 72;
              const h = 210 - Math.abs(offset) * 28;
              return (
                <rect
                  key={offset}
                  x={x - 24}
                  y={350 - h}
                  width="48"
                  height={h}
                  rx="24"
                  fill={offset === 0 ? accentHex : secondaryHex}
                  fillOpacity={offset === 0 ? 0.35 : 0.18}
                  stroke={accentHex}
                  strokeOpacity="0.65"
                  strokeWidth="1.5"
                />
              );
            })}
            <circle cx="400" cy="180" r="6" fill={accentHex} />
          </g>
        )}
      </svg>

      {/* Optional architectural frame label */}
      <div className="absolute inset-x-4 bottom-3 flex items-center justify-between text-[11px] tracking-wide pointer-events-none">
        <span
          className="font-medium truncate max-w-[70%]"
          style={{ color: tone === 'dark' ? 'rgba(241,245,249,0.72)' : 'rgba(15,23,42,0.65)' }}
        >
          {spec.caption || spec.alt}
        </span>
        {companyName && (
          <span
            className="font-mono text-[10px] uppercase tracking-wider shrink-0"
            style={{ color: tone === 'dark' ? 'rgba(241,245,249,0.45)' : 'rgba(15,23,42,0.42)' }}
          >
            {companyName}
          </span>
        )}
      </div>
    </div>
  );
}

export const VisualPlate: React.FC<VisualPlateProps> = ({
  spec,
  className = '',
  aspectClassName = 'aspect-[4/3]',
  priority = false,
  companyName,
}) => {
  const [imgFailed, setImgFailed] = useState(false);
  const { isStaticThumbnail } = useSimulatorScrollContext();
  const { prefersReduced } = useAdaptiveMotion();
  const showPhoto = spec.kind === 'photo' && Boolean(spec.src) && !imgFailed;
  const shouldAnimateReveal = showPhoto && !isStaticThumbnail && !prefersReduced;

  return (
    <div
      className={`relative overflow-hidden ${aspectClassName} ${className}`}
      style={{ backgroundColor: spec.surfaceHex }}
    >
      {showPhoto ? (
        <motion.div
          data-cinematic-photo="true"
          className="relative w-full h-full"
          initial={
            shouldAnimateReveal
              ? { clipPath: 'inset(7% 0% 7% 0%)', scale: 1.06, opacity: 0.7 }
              : false
          }
          {...(shouldAnimateReveal ? { whileInView: { clipPath: 'inset(0% 0% 0% 0%)', scale: 1, opacity: 1 } } : {})}
          viewport={{ once: true, amount: 0.08 }}
          transition={{ duration: 0.78, ease: CINEMATIC_EASE }}
          style={{ willChange: shouldAnimateReveal ? 'transform, clip-path, opacity' : undefined }}
        >
          <img
            src={spec.src}
            alt={spec.alt}
            referrerPolicy="no-referrer"
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
            fetchPriority={priority ? "high" : "auto"}
            width={1200}
            height={900}
            onError={() => setImgFailed(true)}
            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.045] will-change-transform"
            style={{ objectPosition: spec.objectPosition || 'center' }}
          />
          {spec.tone === 'dark' ? (
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  'linear-gradient(180deg, rgba(8,12,22,0.10) 0%, rgba(8,12,22,0.52) 100%)',
              }}
            />
          ) : (
            <div
              className="absolute inset-0 pointer-events-none opacity-75"
              style={{
                background:
                  'linear-gradient(135deg, rgba(255,255,255,0.08) 0%, transparent 45%, rgba(0,0,0,0.08) 100%)',
              }}
            />
          )}
        </motion.div>
      ) : (
        renderArtworkPattern(spec, companyName)
      )}
    </div>
  );
};



import React, { createContext, useContext, useEffect, useRef, useState } from 'react';
import { useHydrated } from '@tanstack/react-router';
import {
  motion,
  MotionValue,
  type MotionStyle,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';

export const CINEMATIC_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

interface ScrollContextValue {
  containerRef?: React.RefObject<HTMLDivElement | null> | undefined;
  isStaticThumbnail?: boolean | undefined;
}

const ScrollContainerContext = createContext<ScrollContextValue>({});

export const ScrollContainerProvider: React.FC<{
  containerRef?: React.RefObject<HTMLDivElement | null> | undefined;
  isStaticThumbnail?: boolean | undefined;
  children: React.ReactNode;
}> = ({ containerRef, isStaticThumbnail = false, children }) => (
  <ScrollContainerContext.Provider value={{ containerRef, isStaticThumbnail }}>
    {children}
  </ScrollContainerContext.Provider>
);

export function useSimulatorScrollContext() {
  return useContext(ScrollContainerContext);
}

/**
 * Adaptive motion capability: skips heavy 3D mouse-tracking and dense particles
 * on coarse-pointer (touch) or narrow viewports while keeping scroll parallax active.
 */
export function useAdaptiveMotion() {
  const hydrated = useHydrated();
  const reducedMotion = useReducedMotion();
  const prefersReduced = hydrated && Boolean(reducedMotion);
  const [isFinePointer, setIsFinePointer] = useState(true);
  const [isCompactViewport, setIsCompactViewport] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const pointerQuery = window.matchMedia('(pointer: fine)');
    setIsFinePointer(pointerQuery.matches);
    setIsCompactViewport(window.innerWidth < 640);
    const onPointerChange = (e: MediaQueryListEvent) => setIsFinePointer(e.matches);
    const onResize = () => setIsCompactViewport(window.innerWidth < 640);

    pointerQuery.addEventListener?.('change', onPointerChange);
    window.addEventListener('resize', onResize, { passive: true });
    return () => {
      pointerQuery.removeEventListener?.('change', onPointerChange);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return {
    prefersReduced: Boolean(prefersReduced),
    enable3DPointer: !prefersReduced && isFinePointer && !isCompactViewport,
    isCompactViewport,
  };
}

/**
 * Cursor-coupled Hero Depth Context: provides smooth normalized XY offsets (-0.5..0.5)
 * for multi-plane desktop camera parallax without affecting mobile scroll performance.
 */
interface CursorDepthContextValue {
  smoothCursorX?: MotionValue<number> | undefined;
  smoothCursorY?: MotionValue<number> | undefined;
  enabled: boolean;
}

const CursorDepthContext = createContext<CursorDepthContextValue>({ enabled: false });

export const HeroDepthStage: React.FC<{
  children: React.ReactNode;
  className?: string | undefined;
  style?: React.CSSProperties | undefined;
  id?: string | undefined;
  stageRef?: React.RefObject<HTMLElement | null> | undefined;
}> = ({ children, className = '', style, id, stageRef }) => {
  const { isStaticThumbnail } = useSimulatorScrollContext();
  const { enable3DPointer } = useAdaptiveMotion();
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const smoothCursorX = useSpring(rawX, { stiffness: 110, damping: 24, mass: 0.4 });
  const smoothCursorY = useSpring(rawY, { stiffness: 110, damping: 24, mass: 0.4 });

  const enabled = !isStaticThumbnail && enable3DPointer;

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!enabled) return;
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    rawX.set((e.clientX - rect.left) / rect.width - 0.5);
    rawY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    if (!enabled) return;
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <CursorDepthContext.Provider value={{ smoothCursorX, smoothCursorY, enabled }}>
      <section
        id={id}
        ref={stageRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className={className}
        style={style}
      >
        {children}
      </section>
    </CursorDepthContext.Provider>
  );
};

/**
 * Sleek metallic scroll progress luminescence bar.
 */
export const ScrollProgressHorizon: React.FC<{
  accentGradient?: string | undefined;
}> = ({
  accentGradient = 'linear-gradient(90deg, rgba(59,130,246,0.85), #E5C76B, #D4AF37)',
}) => {
  const { containerRef, isStaticThumbnail } = useSimulatorScrollContext();
  const { prefersReduced } = useAdaptiveMotion();
  const { scrollYProgress } = useScroll(
    isStaticThumbnail ? undefined : containerRef ? { container: containerRef } : undefined
  );
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  if (isStaticThumbnail || prefersReduced) return null;

  return (
    <motion.div
      className="pointer-events-none fixed top-0 left-0 right-0 h-[2px] z-50 origin-left"
      style={{
        scaleX,
        background: accentGradient,
        willChange: 'transform',
      }}
      aria-hidden="true"
    />
  );
};

interface CinematicRevealProps {
  children: React.ReactNode;
  className?: string | undefined;
  style?: React.CSSProperties | undefined;
  delay?: number | undefined;
  yOffset?: number | undefined;
  xOffset?: number | undefined;
  mode?: 'fade-up' | 'clip' | 'slide-x' | 'scale-unfold' | undefined;
  id?: string | undefined;
}

/**
 * Section-specific motion language reveal (fade-up, clip mask wipe, horizontal slide, or scale unfold).
 */
export const CinematicReveal: React.FC<CinematicRevealProps> = ({
  children,
  className = '',
  style,
  delay = 0,
  yOffset = 22,
  xOffset = 24,
  mode = 'fade-up',
  id,
}) => {
  const { isStaticThumbnail } = useSimulatorScrollContext();
  const { prefersReduced, isCompactViewport } = useAdaptiveMotion();

  if (isStaticThumbnail || prefersReduced) {
    return (
      <div id={id} className={className} style={style}>
        {children}
      </div>
    );
  }

  const variants = {
    'fade-up': {
      initial: { opacity: 0, y: yOffset, scale: 0.985 },
      visible: { opacity: 1, y: 0, scale: 1 },
    },
    clip: {
      initial: {
        opacity: 0.25,
        clipPath: 'inset(0% 0% 14% 0%)',
        y: isCompactViewport ? 10 : 18,
      },
      visible: {
        opacity: 1,
        clipPath: 'inset(0% 0% 0% 0%)',
        y: 0,
      },
    },
    'slide-x': {
      initial: { opacity: 0, x: isCompactViewport ? 0 : xOffset, y: isCompactViewport ? 14 : 0 },
      visible: { opacity: 1, x: 0, y: 0 },
    },
    'scale-unfold': {
      initial: { opacity: 0, scale: 0.94, y: 14 },
      visible: { opacity: 1, scale: 1, y: 0 },
    },
  }[mode];

  return (
    <motion.div
      id={id}
      className={className}
      style={(style ?? {}) as MotionStyle}
      initial={variants.initial}
      whileInView={variants.visible}
      viewport={{ once: true, amount: 0.1 }}
      transition={{
        duration: 0.62,
        delay,
        ease: CINEMATIC_EASE,
      }}
    >
      {children}
    </motion.div>
  );
};

interface KineticHeadlineProps {
  text: string;
  as?: 'h1' | 'h2' | 'h3' | undefined;
  className?: string | undefined;
  style?: React.CSSProperties | undefined;
  delay?: number | undefined;
  trigger?: 'mount' | 'inView' | undefined;
}

/**
 * Word Stagger + Mask Reveal kinetic typography for headlines and editorial titles.
 */
export const KineticHeadline: React.FC<KineticHeadlineProps> = ({
  text,
  as = 'h1',
  className = '',
  style,
  delay = 0.08,
  trigger = 'mount',
}) => {
  const { isStaticThumbnail } = useSimulatorScrollContext();
  const { prefersReduced, isCompactViewport } = useAdaptiveMotion();
  const Tag = as;

  if (isStaticThumbnail || prefersReduced) {
    return (
      <Tag className={className} style={style}>
        {text}
      </Tag>
    );
  }

  const words = text.trim().split(/\s+/);
  const MotionTag = as === 'h1' ? motion.h1 : as === 'h2' ? motion.h2 : motion.h3;

  return (
    <MotionTag
      className={className}
      style={(style ?? {}) as MotionStyle}
      initial="hidden"
      {...(trigger === 'mount'
        ? { animate: 'visible' }
        : { whileInView: 'visible', viewport: { once: true, amount: 0.25 } })}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: isCompactViewport ? 0.025 : 0.038,
            delayChildren: delay,
          },
        },
      }}
    >
      {words.map((word, idx) => (
        <span
          key={`${word}-${idx}`}
          className="inline-block overflow-hidden align-bottom"
        >
          <motion.span
            className="inline-block"
            variants={{
              hidden: {
                y: '105%',
                opacity: 0,
                filter: isCompactViewport ? 'blur(0px)' : 'blur(4px)',
              },
              visible: {
                y: '0%',
                opacity: 1,
                filter: 'blur(0px)',
                transition: {
                  duration: 0.56,
                  ease: CINEMATIC_EASE,
                },
              },
            }}
          >
            {word}
          </motion.span>
          {idx < words.length - 1 ? '\u00A0' : ''}
        </span>
      ))}
    </MotionTag>
  );
};

interface HeroEntranceProps {
  children: React.ReactNode;
  className?: string | undefined;
  delay?: number | undefined;
  withBlur?: boolean | undefined;
}

export const HeroEntrance: React.FC<HeroEntranceProps> = ({
  children,
  className = '',
  delay = 0,
  withBlur = true,
}) => {
  const { isStaticThumbnail } = useSimulatorScrollContext();
  const { prefersReduced, isCompactViewport } = useAdaptiveMotion();

  if (isStaticThumbnail || prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  const useBlur = withBlur && !isCompactViewport;

  return (
    <motion.div
      className={className}
      initial={{
        opacity: 0,
        y: 20,
        scale: 0.985,
        filter: useBlur ? 'blur(7px)' : 'blur(0px)',
      }}
      animate={{
        opacity: 1,
        y: 0,
        scale: 1,
        filter: 'blur(0px)',
      }}
      transition={{
        duration: 0.68,
        delay,
        ease: CINEMATIC_EASE,
      }}
    >
      {children}
    </motion.div>
  );
};

interface ParallaxLayerProps {
  children: React.ReactNode;
  className?: string | undefined;
  style?: React.CSSProperties | undefined;
  range?: [number, number] | undefined;
  xRange?: [number, number] | undefined;
  scaleRange?: [number, number] | undefined;
}

export const ParallaxLayer: React.FC<ParallaxLayerProps> = ({
  children,
  className = '',
  style,
  range = [-24, 24],
  xRange,
  scaleRange,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const { containerRef, isStaticThumbnail } = useSimulatorScrollContext();
  const { prefersReduced, isCompactViewport } = useAdaptiveMotion();

  const { scrollYProgress } = useScroll(
    isStaticThumbnail
      ? undefined
      : {
          target: ref,
          ...(containerRef ? { container: containerRef } : {}),
          offset: ['start end', 'end start'],
        }
  );

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 150,
    damping: 26,
    mass: 0.35,
  });

  const factor = isCompactViewport ? 0.55 : 1;
  const y = useTransform(smoothProgress, [0, 1], [range[0] * factor, range[1] * factor]);
  const x = useTransform(
    smoothProgress,
    [0, 1],
    xRange ? [xRange[0] * factor, xRange[1] * factor] : [0, 0]
  );
  const scale = useTransform(smoothProgress, [0, 1], scaleRange ?? [1, 1]);

  if (isStaticThumbnail || prefersReduced || isCompactViewport) {
    return (
      <div ref={ref} className={className} style={style}>
        {children}
      </div>
    );
  }

  return (
    <motion.div
      ref={ref}
      className={className}
      style={{
        ...(style as MotionStyle),
        y,
        ...(xRange ? { x } : {}),
        ...(scaleRange ? { scale } : {}),
        willChange: 'transform',
      }}
    >
      {children}
    </motion.div>
  );
};

interface HeroMultiLayerParallaxProps {
  heroRef: React.RefObject<HTMLElement | null>;
  depthSpeed: number;
  xDepth?: number | undefined;
  cursorFactor?: number | undefined;
  scaleTo?: number | undefined;
  opacityTo?: number | undefined;
  className?: string | undefined;
  style?: React.CSSProperties | undefined;
  children?: React.ReactNode | undefined;
}

/**
 * Multi-Plane Hero Layer: combines scroll-driven depth (Y, X, Scale, Opacity)
 * with smooth desktop cursor XY camera parallax when nested inside HeroDepthStage.
 */
export const HeroParallaxLayer: React.FC<HeroMultiLayerParallaxProps> = ({
  heroRef,
  depthSpeed,
  xDepth = 0,
  cursorFactor = 0,
  scaleTo,
  opacityTo,
  className = '',
  style,
  children,
}) => {
  const { containerRef, isStaticThumbnail } = useSimulatorScrollContext();
  const { prefersReduced, isCompactViewport } = useAdaptiveMotion();
  const cursorCtx = useContext(CursorDepthContext);

  const fallbackZero = useMotionValue(0);
  const cxSource = cursorCtx.smoothCursorX ?? fallbackZero;
  const cySource = cursorCtx.smoothCursorY ?? fallbackZero;

  const { scrollYProgress } = useScroll(
    isStaticThumbnail
      ? undefined
      : {
          target: heroRef,
          ...(containerRef ? { container: containerRef } : {}),
          offset: ['start start', 'end start'],
        }
  );

  const smooth = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 24,
    mass: 0.3,
  });

  const factor = isCompactViewport ? 0.45 : 1;
  const scrollY = useTransform(smooth, [0, 1], [0, depthSpeed * factor]);
  const scrollX = useTransform(smooth, [0, 1], [0, xDepth * factor]);
  const scale = useTransform(smooth, [0, 1], [1, scaleTo ?? 1]);
  const opacity = useTransform(smooth, [0, 1], [1, opacityTo ?? 1]);

  const activeCursor = cursorCtx.enabled && cursorFactor !== 0 ? cursorFactor : 0;
  const cursorX = useTransform(cxSource, [-0.5, 0.5], [-activeCursor, activeCursor]);
  const cursorY = useTransform(cySource, [-0.5, 0.5], [-activeCursor * 0.65, activeCursor * 0.65]);

  const combinedY = useTransform([scrollY, cursorY], ([sy, cy]: number[]) => (sy ?? 0) + (cy ?? 0));
  const combinedX = useTransform([scrollX, cursorX], ([sx, cx]: number[]) => (sx ?? 0) + (cx ?? 0));

  if (isStaticThumbnail || prefersReduced || isCompactViewport) {
    return (
      <div className={className} style={style}>
        {children}
      </div>
    );
  }

  return (
    <motion.div
      className={className}
      style={{
        ...(style as MotionStyle),
        y: combinedY,
        x: combinedX,
        ...(scaleTo !== undefined ? { scale } : {}),
        ...(opacityTo !== undefined ? { opacity } : {}),
        willChange: 'transform',
      }}
    >
      {children}
    </motion.div>
  );
};

interface Interactive3DStageProps {
  children: React.ReactNode;
  className?: string | undefined;
  style?: React.CSSProperties | undefined;
  intensity?: number | undefined;
  glowColor?: string | undefined;
}

export const Interactive3DStage: React.FC<Interactive3DStageProps> = ({
  children,
  className = '',
  style,
  intensity = 4,
  glowColor = 'rgba(212, 175, 55, 0.16)',
}) => {
  const { isStaticThumbnail } = useSimulatorScrollContext();
  const { enable3DPointer } = useAdaptiveMotion();
  const stageRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);

  const pointerX = useMotionValue(0.5);
  const pointerY = useMotionValue(0.5);

  const smoothX = useSpring(pointerX, { stiffness: 180, damping: 22 });
  const smoothY = useSpring(pointerY, { stiffness: 180, damping: 22 });

  const rotateX = useTransform(smoothY, [0, 1], [intensity, -intensity]);
  const rotateY = useTransform(smoothX, [0, 1], [-intensity, intensity]);
  const glowX = useTransform(smoothX, [0, 1], ['0%', '100%']);
  const glowY = useTransform(smoothY, [0, 1], ['0%', '100%']);
  const sheen = useMotionTemplate`radial-gradient(380px circle at ${glowX} ${glowY}, ${glowColor}, transparent 70%)`;

  if (isStaticThumbnail || !enable3DPointer) {
    return (
      <div className={className} style={style}>
        {children}
      </div>
    );
  }

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;
    pointerX.set((e.clientX - rect.left) / rect.width);
    pointerY.set((e.clientY - rect.top) / rect.height);
  };

  const handleMouseLeave = () => {
    setHovered(false);
    pointerX.set(0.5);
    pointerY.set(0.5);
  };

  return (
    <div className="krya-perspective">
      <motion.div
        ref={stageRef}
        onMouseEnter={() => setHovered(true)}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className={`relative ${className}`}
        style={{
          ...(style as MotionStyle),
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
          willChange: 'transform',
        }}
      >
        {children}
        <motion.div
          className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300"
          style={{
            background: sheen,
            opacity: hovered ? 1 : 0,
          }}
          aria-hidden="true"
        />
      </motion.div>
    </div>
  );
};

const PARTICLE_POSITIONS = [
  { left: '8%', top: '18%', size: 2, delay: '0s', duration: '9s' },
  { left: '19%', top: '62%', size: 3, delay: '1.2s', duration: '11s' },
  { left: '31%', top: '26%', size: 2, delay: '2.4s', duration: '10s' },
  { left: '46%', top: '14%', size: 2.5, delay: '0.7s', duration: '12s' },
  { left: '58%', top: '72%', size: 2, delay: '3.1s', duration: '9.5s' },
  { left: '72%', top: '22%', size: 3, delay: '1.8s', duration: '10.5s' },
  { left: '84%', top: '54%', size: 2, delay: '0.4s', duration: '11.5s' },
  { left: '92%', top: '32%', size: 2.5, delay: '2.9s', duration: '8.8s' },
];

export const AtmosphericBackdrop: React.FC<{
  primaryGlow?: string | undefined;
  secondaryGlow?: string | undefined;
  showParticles?: boolean | undefined;
}> = ({
  primaryGlow = 'rgba(29, 78, 216, 0.28)',
  secondaryGlow = 'rgba(212, 175, 55, 0.16)',
  showParticles = true,
}) => {
  const { prefersReduced, isCompactViewport } = useAdaptiveMotion();

  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden z-0" aria-hidden="true">
      {/* Deep radial volumetric illumination */}
      <div
        className="absolute -top-36 left-1/2 -translate-x-1/2 w-[140vw] max-w-[1760px] h-[660px] krya-ambient-drift"
        style={{
          background: `radial-gradient(ellipse 68% 54% at 50% 24%, ${primaryGlow}, transparent 72%)`,
        }}
      />
      <div
        className="absolute top-12 right-[-10%] w-[70vw] max-w-[980px] h-[520px] opacity-80"
        style={{
          background: `radial-gradient(ellipse 58% 50% at 65% 32%, ${secondaryGlow}, transparent 72%)`,
        }}
      />

      {/* Precision subtle moving perspective horizon grid */}
      <div
        className="absolute -inset-[72px] opacity-[0.06] krya-grid-pan"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.35) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.35) 1px, transparent 1px)',
          backgroundSize: '72px 72px',
          maskImage: 'radial-gradient(ellipse 85% 65% at 50% 18%, black 20%, transparent 82%)',
        }}
      />

      {/* Subtle architectural concentric horizon arcs */}
      <div className="hidden md:block absolute -top-[420px] left-1/2 -translate-x-1/2 w-[1100px] h-[1100px] rounded-full border border-white/[0.045]" />
      <div className="hidden lg:block absolute -top-[520px] left-1/2 -translate-x-1/2 w-[1460px] h-[1460px] rounded-full border border-[#E5C76B]/[0.05]" />

      {/* Subtle gold/blue ambient dust motes (reduced on tiny screens for mobile performance) */}
      {showParticles &&
        !prefersReduced &&
        (isCompactViewport ? PARTICLE_POSITIONS.slice(0, 3) : PARTICLE_POSITIONS).map((p, idx) => (
          <span
            key={idx}
            className="krya-particle absolute rounded-full"
            style={{
              left: p.left,
              top: p.top,
              width: `${p.size}px`,
              height: `${p.size}px`,
              backgroundColor: idx % 2 === 0 ? '#E5C76B' : '#93C5FD',
              boxShadow:
                idx % 2 === 0
                  ? '0 0 10px rgba(229, 199, 107, 0.55)'
                  : '0 0 10px rgba(147, 197, 253, 0.45)',
              animationDelay: p.delay,
              animationDuration: p.duration,
            }}
          />
        ))}
    </div>
  );
};

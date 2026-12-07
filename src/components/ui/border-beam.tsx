// Built using Hyperiux Vault: https://vault.hyperiux.com
// @ts-nocheck -- styles.ts below is an untyped CSS-generation utility module (ported verbatim); merged into one file for 21st.dev single-file publish constraints.
'use client';

import {
  forwardRef,
  useId,
  useEffect,
  useLayoutEffect,
  useState,
  useCallback,
  useMemo,
  useRef,
  type AnimationEvent,
  type ComponentPropsWithoutRef,
  type CSSProperties,
  type ReactNode,
} from 'react';

export interface PulseOscillator {
  prop: string;
  a: number;
  b: number;
  period: number;
  delay: number;
  unit: string;
}

export interface PulseDriverConfig {
  oscillators: PulseOscillator[];
  hue: { prop: string; range: number; period: number; continuous: boolean } | null;
}

interface PulseEntry {
  el: HTMLElement;
  config: PulseDriverConfig;
}

const activeSet = new Set<PulseEntry>();
let frameHandle: number | null = null;
let lastTick = 0;

const MIN_TICK_GAP = 1000 / 30 - 2;
const TAU = Math.PI * 2;

function easeCycle(phase: number): number {
  return (1 - Math.cos(TAU * phase)) / 2;
}

function tick(ts: number) {
  frameHandle = requestAnimationFrame(tick);
  if (ts - lastTick < MIN_TICK_GAP) return;
  lastTick = ts;

  const tSec = ts / 1000;

  activeSet.forEach(({ el, config }) => {
    for (const osc of config.oscillators) {
      const phase = (tSec - osc.delay) / osc.period;
      const value = osc.a + (osc.b - osc.a) * easeCycle(phase);
      el.style.setProperty(
        osc.prop,
        osc.unit === 'px' ? `${value.toFixed(2)}px` : value.toFixed(4)
      );
    }

    if (config.hue) {
      const { prop, range, period, continuous } = config.hue;
      const value = continuous
        ? ((tSec / period) % 1) * range
        : -range + 2 * range * easeCycle(tSec / period);
      el.style.setProperty(prop, `${value.toFixed(2)}deg`);
    }
  });
}

function ensureLoop() {
  if (frameHandle == null) {
    lastTick = 0;
    frameHandle = requestAnimationFrame(tick);
  }
}

function haltIfEmpty() {
  if (activeSet.size === 0 && frameHandle != null) {
    cancelAnimationFrame(frameHandle);
    frameHandle = null;
  }
}

export function attachPulse(el: HTMLElement, config: PulseDriverConfig): () => void {
  const entry = { el, config };
  activeSet.add(entry);
  ensureLoop();
  return () => {
    activeSet.delete(entry);
    haltIfEmpty();
  };
}

export const dimensionPresets = {
  sm: { borderRadius: 32, borderWidth: 1, width: 70, height: 36 },
  md: { borderRadius: 16, borderWidth: 1 },
  line: { borderRadius: 16, borderWidth: 1 },
  'pulse-outside': { borderRadius: 16, borderWidth: 1 },
  'pulse-inner': { borderRadius: 16, borderWidth: 1 },
};

export const themePresets = {
  sm: {
    dark: { strokeOpacity: 0.46, innerOpacity: 0.24, bloomOpacity: 0.38, innerShadow: 'rgba(255, 255, 255, 0.3)', saturation: 1.2 },
    light: { strokeOpacity: 0.12, innerOpacity: 0.3, bloomOpacity: 0.16, innerShadow: 'rgba(0, 0, 0, 0.14)', saturation: 1.8 },
  },
  md: {
    dark: { strokeOpacity: 0.26, innerOpacity: 0.42, bloomOpacity: 0.24, innerShadow: 'rgba(255, 255, 255, 0.27)', saturation: 1.2 },
    light: { strokeOpacity: 0.8, innerOpacity: 0.85, bloomOpacity: 0.95, innerShadow: 'rgba(0, 0, 0, 0.18)', saturation: 2.0, brightness: 1.6 },
  },
  line: {
    dark: { strokeOpacity: 1.14, innerOpacity: 0.7, bloomOpacity: 0.8, innerShadow: 'rgba(255, 255, 255, 0.1)', saturation: 1.2 },
    light: { strokeOpacity: 0.16, innerOpacity: 0.32, bloomOpacity: 0.3, innerShadow: 'rgba(0, 0, 0, 0.14)', saturation: 1.95 },
  },
  'pulse-outside': {
    dark: { strokeOpacity: 0.94, innerOpacity: 0.34, bloomOpacity: 0.3, innerShadow: 'transparent', saturation: 1.2, brightness: 1.9, hairlineOpacity: 0 },
    light: { strokeOpacity: 1.96, innerOpacity: 1.04, bloomOpacity: 0.42, innerShadow: 'transparent', saturation: 0.6, brightness: 1.7, hairlineOpacity: 0 },
  },
  'pulse-inner': {
    dark: { strokeOpacity: 1.54, innerOpacity: 0.44, bloomOpacity: 0.66, innerShadow: 'transparent', saturation: 1.2, brightness: 0.75 },
    light: { strokeOpacity: 0.32, innerOpacity: 0.4, bloomOpacity: 0.8, innerShadow: 'transparent', saturation: 0.75, brightness: 1.3 },
  },
};

const hueSets = {
  colorful: {
    border: [
      { color: 'rgb(40, 140, 255)', pos: '12% 1%', size: '130px 65px' },
      { color: 'rgb(255, 50, 100)', pos: '33% 0%', size: '150px 75px' },
      { color: 'rgb(50, 200, 80)', pos: '2.1% 68.3%', size: '46px 130px' },
      { color: 'rgb(30, 185, 170)', pos: '2.1% 68.3%', size: '24px 68px' },
      { color: 'rgb(100, 70, 255)', pos: '74.4% 100%', size: '280px 56px' },
      { color: 'rgb(40, 140, 255)', pos: '55% 100%', size: '150px 50px' },
      { color: 'rgb(255, 120, 40)', pos: '93.9% 1%', size: '150px 82px' },
      { color: 'rgb(240, 50, 180)', pos: '100% 27.1%', size: '30px 80px' },
      { color: 'rgb(180, 40, 240)', pos: '100% 27.1%', size: '56px 92px' },
    ],
    spike: { primary: 'rgb(255, 60, 80)', secondary: 'rgba(40, 190, 180, 0.98)' },
    spikeLt: { primary: 'rgb(200, 30, 60)', secondary: 'rgb(20, 150, 140)' },
  },
  mono: {
    border: [
      { color: 'rgb(180, 180, 180)', pos: '33% -7.4%', size: '70px 40px' },
      { color: 'rgb(140, 140, 140)', pos: '12% -5%', size: '60px 35px' },
      { color: 'rgb(160, 160, 160)', pos: '2.1% 68.3%', size: '40px 70px' },
      { color: 'rgb(130, 130, 130)', pos: '2.1% 68.3%', size: '20px 35px' },
      { color: 'rgb(170, 170, 170)', pos: '74.4% 100%', size: '180px 32px' },
      { color: 'rgb(150, 150, 150)', pos: '55% 100%', size: '85px 26px' },
      { color: 'rgb(190, 190, 190)', pos: '93.9% 0%', size: '74px 32px' },
      { color: 'rgb(145, 145, 145)', pos: '100% 27.1%', size: '26px 42px' },
      { color: 'rgb(165, 165, 165)', pos: '100% 27.1%', size: '52px 48px' },
    ],
    spike: { primary: 'rgb(200, 200, 200)', secondary: 'rgb(170, 170, 170)' },
    spikeLt: { primary: 'rgb(80, 80, 80)', secondary: 'rgb(120, 120, 120)' },
  },
  ocean: {
    border: [
      { color: 'rgb(100, 80, 220)', pos: '33% -7.4%', size: '70px 40px' },
      { color: 'rgb(60, 120, 255)', pos: '12% -5%', size: '60px 35px' },
      { color: 'rgb(80, 100, 200)', pos: '2.1% 68.3%', size: '40px 70px' },
      { color: 'rgb(50, 140, 220)', pos: '2.1% 68.3%', size: '20px 35px' },
      { color: 'rgb(120, 80, 255)', pos: '74.4% 100%', size: '180px 32px' },
      { color: 'rgb(70, 130, 255)', pos: '55% 100%', size: '85px 26px' },
      { color: 'rgb(140, 100, 240)', pos: '93.9% 0%', size: '74px 32px' },
      { color: 'rgb(90, 110, 230)', pos: '100% 27.1%', size: '26px 42px' },
      { color: 'rgb(130, 70, 255)', pos: '100% 27.1%', size: '52px 48px' },
    ],
    spike: { primary: 'rgb(100, 120, 255)', secondary: 'rgba(130, 100, 220, 0.98)' },
    spikeLt: { primary: 'rgb(60, 60, 180)', secondary: 'rgb(80, 100, 200)' },
  },
  sunset: {
    border: [
      { color: 'rgb(255, 80, 50)', pos: '33% -7.4%', size: '70px 40px' },
      { color: 'rgb(255, 160, 40)', pos: '12% -5%', size: '60px 35px' },
      { color: 'rgb(255, 120, 60)', pos: '2.1% 68.3%', size: '40px 70px' },
      { color: 'rgb(255, 200, 50)', pos: '2.1% 68.3%', size: '20px 35px' },
      { color: 'rgb(255, 100, 80)', pos: '74.4% 100%', size: '180px 32px' },
      { color: 'rgb(255, 180, 60)', pos: '55% 100%', size: '85px 26px' },
      { color: 'rgb(255, 60, 60)', pos: '93.9% 0%', size: '74px 32px' },
      { color: 'rgb(255, 140, 50)', pos: '100% 27.1%', size: '26px 42px' },
      { color: 'rgb(255, 90, 70)', pos: '100% 27.1%', size: '52px 48px' },
    ],
    spike: { primary: 'rgb(255, 140, 80)', secondary: 'rgba(255, 100, 60, 0.98)' },
    spikeLt: { primary: 'rgb(200, 80, 40)', secondary: 'rgb(220, 120, 30)' },
  },
};

function edgeLayer(colorVariant) {
  const palette = hueSets[colorVariant];
  return palette.border
    .map((c) => `radial-gradient(ellipse ${c.size} at ${c.pos}, ${c.color}, transparent)`)
    .join(', ');
}

function coreLayer(colorVariant) {
  const palette = hueSets[colorVariant];
  const baseOpacity = colorVariant === 'mono' ? 0.225 : 0.45;
  return palette.border
    .map((c) => {
      const rgba = c.color.replace('rgb(', 'rgba(').replace(')', `, ${baseOpacity})`);
      const smallerSize = c.size
        .split(' ')
        .map((s) => `${Math.round(parseInt(s, 10) * 0.9)}px`)
        .join(' ');
      return `radial-gradient(ellipse ${smallerSize} at ${c.pos}, ${rgba}, transparent)`;
    })
    .join(', ');
}

export const REDUCED_MOTION_SCALE = 3;

function frozenAnimRule(id) {
  return `
[data-rim="${id}"][data-paused],
[data-rim="${id}"][data-paused]::after,
[data-rim="${id}"][data-paused]::before,
[data-rim="${id}"][data-paused] [data-rim-glow] {
  animation-play-state: paused !important;
}`;
}

function reducedMotionRule(id) {
  return `
@media (prefers-reduced-motion: reduce) {
  [data-rim="${id}"] {
    --rim-motion-scale: ${REDUCED_MOTION_SCALE};
  }
}`;
}

function motionDur(seconds) {
  return `calc(${seconds}s * var(--rim-motion-scale, 1))`;
}

export function buildPulseConfig() {
  return null;
}

export function buildRimCSS(options) {
  const {
    id,
    borderRadius,
    borderWidth,
    duration,
    strokeOpacity,
    innerOpacity,
    bloomOpacity,
    colorVariant,
    staticColors,
    brightness,
    saturation,
    hueRange,
    theme,
  } = options;

  const innerRadius = Math.max(0, borderRadius - borderWidth);
  const monoOpacityMultiplier = colorVariant === 'mono' ? 0.5 : 1.0;
  const finalStrokeOpacity = strokeOpacity * monoOpacityMultiplier;
  const finalInnerOpacity = innerOpacity * monoOpacityMultiplier;
  const finalBloomOpacity = bloomOpacity * monoOpacityMultiplier;

  const hueShiftAnimation = staticColors
    ? ''
    : `animation: rim-hue-shift-${id} ${motionDur(12)} ease-in-out infinite;`;

  const hueShiftKeyframes = staticColors
    ? ''
    : `
@keyframes rim-hue-shift-${id} {
  0% { filter: blur(9px) hue-rotate(calc(var(--rim-hue-base, 0deg) - ${hueRange}deg)) brightness(${brightness.toFixed(2)}) saturate(${saturation.toFixed(2)}); }
  50% { filter: blur(9px) hue-rotate(calc(var(--rim-hue-base, 0deg) + ${hueRange}deg)) brightness(${brightness.toFixed(2)}) saturate(${saturation.toFixed(2)}); }
  100% { filter: blur(9px) hue-rotate(calc(var(--rim-hue-base, 0deg) - ${hueRange}deg)) brightness(${brightness.toFixed(2)}) saturate(${saturation.toFixed(2)}); }
}`;

  const isDark = theme === 'dark';
  const whiteGradient = isDark
    ? `conic-gradient(from var(--rim-angle-${id}), transparent 0%, transparent 54%, rgba(255, 255, 255, 0.1) 57%, rgba(255, 255, 255, 0.3) 60%, rgba(255, 255, 255, 0.6) 63%, rgba(255, 255, 255, 0.75) 66%, rgba(255, 255, 255, 0.6) 69%, rgba(255, 255, 255, 0.3) 72%, rgba(255, 255, 255, 0.1) 75%, transparent 78%, transparent 100%)`
    : `conic-gradient(from var(--rim-angle-${id}), transparent 0%, transparent 54%, rgba(0, 102, 204, 0.08) 57%, rgba(0, 102, 204, 0.2) 60%, rgba(0, 102, 204, 0.4) 63%, rgba(0, 102, 204, 0.55) 66%, rgba(0, 102, 204, 0.4) 69%, rgba(0, 102, 204, 0.2) 72%, rgba(0, 102, 204, 0.08) 75%, transparent 78%, transparent 100%)`;

  const colorGradients = edgeLayer(colorVariant);
  const innerGradients = coreLayer(colorVariant);

  const bloomGradient = isDark
    ? `conic-gradient(from var(--rim-angle-${id}), transparent 0%, transparent 58%, rgba(255, 255, 255, 0.03) 62%, rgba(255, 255, 255, 0.2) 67%, rgba(255, 255, 255, 0.85) 70%, rgba(255, 255, 255, 0.2) 73%, transparent 82%)`
    : `conic-gradient(from var(--rim-angle-${id}), transparent 0%, transparent 55%, rgba(0, 102, 204, 0.15) 65%, rgba(0, 102, 204, 0.45) 70%, rgba(0, 102, 204, 0.15) 75%, transparent 88%)`;

  return `
@property --rim-angle-${id} {
  syntax: "<angle>";
  initial-value: 0deg;
  inherits: true;
}
@property --rim-opacity-${id} {
  syntax: "<number>";
  initial-value: 0;
  inherits: true;
}
[data-rim="${id}"] {
  position: relative;
  border-radius: ${borderRadius}px;
  overflow: hidden;
}
[data-rim="${id}"][data-active] {
  animation: rim-spin-${id} ${motionDur(duration)} linear infinite, rim-fade-in-${id} ${motionDur(0.6)} ease forwards;
}
[data-rim="${id}"][data-fading] {
  animation: rim-spin-${id} ${motionDur(duration)} linear infinite, rim-fade-out-${id} ${motionDur(0.5)} ease forwards;
}
[data-rim="${id}"][data-active]::after,
[data-rim="${id}"][data-fading]::after {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: ${innerRadius}px;
  padding: ${borderWidth}px;
  clip-path: inset(0 round ${borderRadius}px);
  background: ${whiteGradient}, ${colorGradients};
  -webkit-mask: conic-gradient(from var(--rim-angle-${id}), transparent 0%, transparent 30%, rgba(255,255,255,0.1) 36%, white 52%, white 80%, rgba(255,255,255,0.1) 92%, transparent 95%, transparent 100%), linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  -webkit-mask-composite: source-in, xor;
  mask: conic-gradient(from var(--rim-angle-${id}), transparent 0%, transparent 30%, rgba(255,255,255,0.1) 36%, white 52%, white 80%, rgba(255,255,255,0.1) 92%, transparent 95%, transparent 100%), linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  mask-composite: intersect, exclude;
  pointer-events: none;
  z-index: 2;
  opacity: calc(var(--rim-opacity-${id}) * ${finalStrokeOpacity.toFixed(2)} * var(--rim-stroke-opacity, 1) * var(--rim-strength, 1));
  ${hueShiftAnimation}
}
[data-rim="${id}"][data-active]::before,
[data-rim="${id}"][data-fading]::before {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: ${borderRadius}px;
  background: ${innerGradients};
  -webkit-mask-image: conic-gradient(from var(--rim-angle-${id}), transparent 0%, transparent 30%, rgba(255,255,255,0.1) 36%, white 52%, white 80%, rgba(255,255,255,0.1) 92%, transparent 95%, transparent 100%), linear-gradient(white, transparent 420px, transparent calc(100% - 420px), white), linear-gradient(to right, white, transparent 420px, transparent calc(100% - 420px), white);
  -webkit-mask-composite: source-in, source-over;
  mask-image: conic-gradient(from var(--rim-angle-${id}), transparent 0%, transparent 30%, rgba(255,255,255,0.1) 36%, white 52%, white 80%, rgba(255,255,255,0.1) 92%, transparent 95%, transparent 100%), linear-gradient(white, transparent 420px, transparent calc(100% - 420px), white), linear-gradient(to right, white, transparent 420px, transparent calc(100% - 420px), white);
  mask-composite: intersect, add;
  pointer-events: none;
  z-index: 1;
  opacity: calc(var(--rim-opacity-${id}) * ${finalInnerOpacity.toFixed(2)} * var(--rim-inner-opacity, 1) * var(--rim-strength, 1));
  clip-path: inset(0 round ${borderRadius}px);
  ${hueShiftAnimation}
}
[data-rim="${id}"] [data-rim-glow] {
  display: none;
  position: absolute;
  inset: 0;
  border-radius: ${innerRadius}px;
  clip-path: inset(0 round ${borderRadius}px);
  background: ${bloomGradient};
  -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  -webkit-mask-composite: xor;
  mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  mask-composite: exclude;
  padding: ${borderWidth}px;
  filter: blur(20px) brightness(${brightness.toFixed(2)}) saturate(${saturation.toFixed(2)});
  pointer-events: none;
  z-index: 3;
  opacity: 0;
}
[data-rim="${id}"][data-active] [data-rim-glow],
[data-rim="${id}"][data-fading] [data-rim-glow] {
  display: block;
  opacity: calc(var(--rim-opacity-${id}) * ${finalBloomOpacity.toFixed(2)} * var(--rim-bloom-opacity, 1) * var(--rim-strength, 1));
}
@keyframes rim-spin-${id} { to { --rim-angle-${id}: 360deg; } }
@keyframes rim-fade-in-${id} { to { --rim-opacity-${id}: 1; } }
@keyframes rim-fade-out-${id} { from { --rim-opacity-${id}: 1; } to { --rim-opacity-${id}: 0; } }
${hueShiftKeyframes}
${frozenAnimRule(id)}
${reducedMotionRule(id)}
`;
}

const useBrowserLayoutEffect = typeof document !== 'undefined' ? useLayoutEffect : useEffect;

function usePreferredScheme(): 'dark' | 'light' {
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    if (typeof window === 'undefined') return 'light';
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  });

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const handler = (e: MediaQueryListEvent) => setTheme(e.matches ? 'dark' : 'light');
    mediaQuery.addEventListener('change', handler);
    return () => mediaQuery.removeEventListener('change', handler);
  }, []);

  return theme;
}

function pickTheme(theme: 'dark' | 'light' | 'auto', schemeName: 'dark' | 'light'): 'dark' | 'light' {
  return theme === 'auto' ? schemeName : theme;
}

export type BeamBorderProps = {
  children?: ReactNode;
  size?: 'sm' | 'md' | 'line' | 'pulse-outside' | 'pulse-inner';
  colorVariant?: 'colorful' | 'mono' | 'ocean' | 'sunset';
  theme?: 'dark' | 'light' | 'auto';
  staticColors?: boolean;
  duration?: number;
  active?: boolean;
  borderRadius?: number;
  brightness?: number;
  saturation?: number;
  hueRange?: number;
  strength?: number;
  beamWidth?: number;
  className?: string;
  style?: CSSProperties;
  onActivate?: () => void;
  onDeactivate?: () => void;
  onAnimationEnd?: (e: AnimationEvent<HTMLDivElement>) => void;
} & Omit<ComponentPropsWithoutRef<'div'>, 'children' | 'style' | 'className' | 'onAnimationEnd'>;

export const BeamBorder = forwardRef<HTMLDivElement, BeamBorderProps>(function BeamBorder(
  {
    children,
    size = 'md',
    colorVariant = 'ocean',
    theme = 'light',
    duration,
    active = true,
    borderRadius: customBorderRadius,
    brightness: brightnessProp,
    saturation,
    strength = 1,
    beamWidth,
    className,
    style,
    onActivate,
    onDeactivate,
    onAnimationEnd: consumerOnAnimationEnd,
    ...props
  },
  ref
) {
  const rawId = useId();
  const id = rawId.replace(/:/g, '-');
  const schemeName = usePreferredScheme();
  const hostRef = useRef<HTMLDivElement | null>(null);

  const [isOn, setIsOn] = useState(active);
  const [isClosing, setIsClosing] = useState(false);
  const [onScreen, setOnScreen] = useState(true);
  const [autoRadius, setAutoRadius] = useState<number | null>(null);

  useBrowserLayoutEffect(() => {
    if (customBorderRadius != null) return;
    const el = hostRef.current;
    if (!el) return;
    const detect = () => {
      const child = el.firstElementChild;
      if (!child) return;
      const computed = getComputedStyle(child);
      const raw = parseFloat(computed.borderTopLeftRadius);
      if (!isNaN(raw) && raw > 0) setAutoRadius(raw);
    };
    detect();
    const observer = new MutationObserver(detect);
    observer.observe(el, { childList: true, subtree: false });
    return () => observer.disconnect();
  }, [customBorderRadius, children]);

  if (active && !isOn && !isClosing) {
    setIsOn(true);
  } else if (!active && isOn && !isClosing) {
    setIsClosing(true);
  }

  useEffect(() => {
    const el = hostRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) setOnScreen(entry.isIntersecting);
      },
      { rootMargin: '256px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const onAnimEnd = useCallback(
    (e: AnimationEvent<HTMLDivElement>) => {
      const animationName = e.animationName;
      if (animationName.includes('fade-out')) {
        setIsOn(false);
        setIsClosing(false);
        onDeactivate?.();
      } else if (animationName.includes('fade-in')) {
        onActivate?.();
      }
      consumerOnAnimationEnd?.(e);
    },
    [onActivate, onDeactivate, consumerOnAnimationEnd]
  );

  const activeTheme = pickTheme(theme, schemeName);
  const finish = themePresets[size][activeTheme] as Record<string, number | string | undefined>;
  const dims = dimensionPresets[size];

  const radius = customBorderRadius ?? autoRadius ?? 24;
  const cycle = duration ?? 3.6;
  const finalBorderWidth = beamWidth ?? dims.borderWidth;
  const sat = saturation ?? (finish.saturation as number);
  const bright = brightnessProp ?? (finish.brightness as number) ?? 1.3;
  const hueSpan = 20;
  const frozen = colorVariant === 'mono';

  const instanceCSS = useMemo(
    () =>
      buildRimCSS({
        id,
        borderRadius: radius,
        borderWidth: finalBorderWidth,
        duration: cycle,
        strokeOpacity: finish.strokeOpacity,
        innerOpacity: finish.innerOpacity,
        bloomOpacity: finish.bloomOpacity,
        innerShadow: finish.innerShadow,
        size,
        colorVariant,
        staticColors: frozen,
        brightness: bright,
        saturation: sat,
        hueRange: hueSpan,
        theme: activeTheme,
      }),
    [id, radius, finalBorderWidth, cycle, finish, size, colorVariant, frozen, bright, sat, hueSpan, activeTheme]
  );

  const assignRef = useCallback(
    (node: HTMLDivElement | null) => {
      hostRef.current = node;
      if (typeof ref === 'function') ref(node);
      else if (ref) ref.current = node;
    },
    [ref]
  );

  const rootStyle = {
    ...(style ?? {}),
    '--rim-strength': Math.max(0, Math.min(1, strength)),
  } as CSSProperties & Record<string, string | number>;

  return (
    <>
      <style>{instanceCSS}</style>
      <div
        {...props}
        ref={assignRef}
        data-rim={id}
        data-active={isOn && !isClosing ? '' : undefined}
        data-fading={isClosing ? '' : undefined}
        data-paused={isOn && !isClosing && !onScreen ? '' : undefined}
        className={['relative overflow-hidden', className].filter(Boolean).join(' ')}
        style={rootStyle}
        onAnimationEnd={onAnimEnd}
      >
        {children}
        <div data-rim-glow className="pointer-events-none" />
      </div>
    </>
  );
});

export default BeamBorder;

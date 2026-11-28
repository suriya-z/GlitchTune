declare global {
  interface Window {
    __MOTION__?: boolean;
  }
}

/** True when the visitor's system asks for reduced motion (and the `?motion=on` preview switch is not set). */
export const prefersReducedMotion = () => !window.__MOTION__ && matchMedia('(prefers-reduced-motion: reduce)').matches;
export const isTouch = () => matchMedia('(hover: none), (pointer: coarse)').matches;

// One easing family for the whole site: things arrive fast and lock in place, like a tuner finding a station.
export const ease = {
  out: 'expo.out', // default entrance
  inOut: 'expo.inOut', // page transition
  soft: 'power3.out', // small UI
} as const;

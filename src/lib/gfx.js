// Client-only helpers for adaptive 3D rendering.

export function hasWebGL() {
  if (typeof window === "undefined") return false;
  try {
    if (new URLSearchParams(window.location.search).has("nowebgl")) return false; // test hook
    const canvas = document.createElement("canvas");
    return Boolean(window.WebGLRenderingContext && (canvas.getContext("webgl2") || canvas.getContext("webgl")));
  } catch {
    return false;
  }
}

export function prefersReducedMotion() {
  if (typeof window === "undefined") return false;
  if (new URLSearchParams(window.location.search).get("motion") === "reduce") return true; // test hook
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

// high: powerful desktops · balanced: ordinary laptops/tablets · low: phones and weak devices
export function qualityTier() {
  if (typeof window === "undefined") return "low";
  const forced = new URLSearchParams(window.location.search).get("quality");
  if (forced === "high" || forced === "balanced" || forced === "low") return forced;
  const w = window.innerWidth;
  const coarse = window.matchMedia("(pointer: coarse)").matches;
  const cores = navigator.hardwareConcurrency || 4;
  const memory = navigator.deviceMemory || 4;
  if (w < 768 || (coarse && w < 1024) || cores <= 4 || memory <= 2) return "low";
  if (w >= 1440 && cores >= 8 && memory >= 8) return "high";
  return "balanced";
}

export const TIERS = {
  high: { nodes: 150, particles: 1400, pulses: 36, dpr: 2, antialias: true, env: true },
  balanced: { nodes: 110, particles: 800, pulses: 24, dpr: 1.5, antialias: true, env: true },
  low: { nodes: 64, particles: 260, pulses: 12, dpr: 1, antialias: false, env: false },
};

// Runs `cb(visible)` when the element enters/leaves the viewport or the tab is hidden.
export function watchVisibility(el, cb) {
  let inView = false;
  const emit = () => cb(inView && document.visibilityState === "visible");
  const io = new IntersectionObserver(([entry]) => { inView = entry.isIntersecting; emit(); }, { rootMargin: "100px" });
  io.observe(el);
  document.addEventListener("visibilitychange", emit);
  return () => { io.disconnect(); document.removeEventListener("visibilitychange", emit); };
}

/**
 * What the page tells the 3D scene. Kept free of three.js so the page can
 * import it without pulling the library into the main bundle.
 */
export const sceneState = {
  product: null, // product shown on the device in the Work section
  layer: -1, // layer of the device picked out in the Stack section
  draft: { name: '', email: '', message: '' }, // contact form, mirrored on the device
};

const listeners = new Set();

export function setScene(patch) {
  Object.assign(sceneState, patch);
  listeners.forEach((fn) => fn(patch));
}

export function onScene(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

/** three.js needs WebGL 2. Probe for it, then hand the context straight back. */
export function hasWebGL2() {
  try {
    const gl = document.createElement('canvas').getContext('webgl2');
    if (!gl) return false;
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return true;
  } catch {
    return false;
  }
}

/** ?debug in the URL turns off the automatic slow-device fallbacks. */
export const DEBUG = typeof window !== 'undefined' && window.location.search.includes('debug');

/**
 * Watches frame times. Feed it each frame's length in seconds; every 45 frames
 * or 2.5 seconds it returns the typical (median) length, otherwise 0. A single
 * stall does not move a median, and very slow frames still count.
 */
export function paceMeter() {
  let times = [];
  let sum = 0;
  return (dt) => {
    if (DEBUG || !dt) return 0;
    times.push(dt);
    sum += dt;
    if (times.length < 45 && (sum < 2.5 || times.length < 4)) return 0;
    const median = times.sort((a, b) => a - b)[times.length >> 1];
    times = [];
    sum = 0;
    return median;
  };
}

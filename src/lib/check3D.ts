/** Checks for WebGL, and frees the test drawing area right away. */
function canDraw(options?: WebGLContextAttributes): boolean {
  try {
    const context = document.createElement("canvas").getContext("webgl2", options);
    context?.getExtension("WEBGL_lose_context")?.loseContext();
    return context !== null;
  } catch {
    return false;
  }
}

/**
 * How well this browser can show the 3D story: not at all, only slowly because it draws
 * without a graphics card, or well.
 */
export function check3D(): "none" | "slow" | "good" {
  if (canDraw({ failIfMajorPerformanceCaveat: true })) return "good";
  return canDraw() ? "slow" : "none";
}

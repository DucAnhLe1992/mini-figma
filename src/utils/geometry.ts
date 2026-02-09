// Convert degrees to radians
export const toRadians = (degrees: number) => (degrees * Math.PI) / 180;

// Convert radians to degrees
export const toDegrees = (radians: number) => (radians * 180) / Math.PI;

/**
 * Transform mouse delta from screen space to element's local space
 * When element is rotated, "right" in screen space isn't "increase width" in local space
 */
export const transformDeltaToLocal = (
  deltaX: number,
  deltaY: number,
  rotationDegrees: number,
): { x: number; y: number } => {
  const rad = toRadians(-rotationDegrees); // Inverse rotation
  const cos = Math.cos(rad);
  const sin = Math.sin(rad);

  return {
    x: deltaX * cos - deltaY * sin,
    y: deltaX * sin + deltaY * cos,
  };
};

// Get cursor style based on handle and rotation
export const getHandleCursor = (handle: string, rotation: number): string => {
  // Base cursors
  const cursors: Record<string, string> = {
    nw: "nw-resize",
    n: "n-resize",
    ne: "ne-resize",
    e: "e-resize",
    se: "se-resize",
    s: "s-resize",
    sw: "sw-resize",
    w: "w-resize",
  };

  // For now, return base cursor.
  // Advanced: Could calculate exact cursor based on rotation
  return cursors[handle] || "default";
};

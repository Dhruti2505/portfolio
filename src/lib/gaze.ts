// Units of the penguin drawing. The iris stays inside the eyeball up to this distance.
export const MAX_GAZE = 2.4;
const FULL_GAZE_PX = 140;

/** Iris offset for a target dx, dy screen pixels from the eye. Facing is -1 when the drawing is mirrored. */
export function gazeOffset(dx: number, dy: number, facing: number) {
  const distance = Math.hypot(dx, dy);
  if (distance === 0) return { x: 0, y: 0 };
  const reach = (MAX_GAZE * Math.min(distance / FULL_GAZE_PX, 1)) / distance;
  return { x: dx * reach * facing, y: dy * reach };
}

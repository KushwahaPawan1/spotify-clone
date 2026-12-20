// no cover images in the backend yet, so each song/album gets a stable gradient from its id/title
export function gradient(seed = "") {
  let h = 0;
  for (const c of String(seed)) h = (h * 31 + c.charCodeAt(0)) % 360;
  return `linear-gradient(135deg, hsl(${h} 65% 48%), hsl(${(h + 50) % 360} 65% 24%))`;
}

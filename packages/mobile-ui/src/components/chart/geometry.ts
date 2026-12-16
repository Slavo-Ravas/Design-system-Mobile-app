export type Point = { x: number; y: number };

/** Round numbers for the grid that cover all values and zero. */
export function niceScale(values: number[], lines = 4) {
  const low = Math.min(0, ...values);
  // With zeros only, the axis still needs some height.
  const high = Math.max(0, ...values) || (low === 0 ? 1 : 0);
  const rough = (high - low) / lines;
  const power = 10 ** Math.floor(Math.log10(rough));
  const step = ([1, 2, 2.5, 5, 10].find((n) => n * power >= rough) ?? 10) * power;
  const min = Math.floor(low / step) * step;
  const max = Math.ceil(high / step) * step;
  const ticks = Array.from({ length: Math.round((max - min) / step) + 1 }, (_, i) => Number((min + i * step).toPrecision(12)));
  return { min, max, ticks };
}

export type Curve = 'smooth' | 'linear' | 'step';

const n = (value: number) => Number(value.toFixed(2));

/** A line through the points. The smooth one never goes higher or lower than the data. */
export function linePath(points: Point[], curve: Curve) {
  const [first] = points;
  if (!first) return '';
  let path = `M${n(first.x)} ${n(first.y)}`;
  if (curve === 'smooth' && points.length > 2) {
    const slope = points.slice(1).map((p, i) => (p.y - (points[i] as Point).y) / (p.x - (points[i] as Point).x));
    const tangent = points.map((_, i) => {
      const before = slope[i - 1];
      const after = slope[i];
      if (before === undefined) return after ?? 0;
      if (after === undefined) return before;
      return before * after <= 0 ? 0 : (2 * before * after) / (before + after);
    });
    for (let i = 1; i < points.length; i += 1) {
      const a = points[i - 1] as Point;
      const b = points[i] as Point;
      const third = (b.x - a.x) / 3;
      path += `C${n(a.x + third)} ${n(a.y + third * (tangent[i - 1] ?? 0))} ${n(b.x - third)} ${n(b.y - third * (tangent[i] ?? 0))} ${n(b.x)} ${n(b.y)}`;
    }
    return path;
  }
  for (let i = 1; i < points.length; i += 1) {
    const a = points[i - 1] as Point;
    const b = points[i] as Point;
    path += curve === 'step' ? `H${n((a.x + b.x) / 2)}V${n(b.y)}H${n(b.x)}` : `L${n(b.x)} ${n(b.y)}`;
  }
  return path;
}

/** The shape between an upper and a lower line. */
export function areaPath(upper: Point[], lower: Point[], curve: Curve) {
  return `${linePath(upper, curve)}${linePath([...lower].reverse(), curve).replace('M', 'L')}Z`;
}

/** A point on a circle. 0 is at the top, then clockwise, in degrees. */
export function polar(center: number, radius: number, angle: number): Point {
  const radians = ((angle - 90) * Math.PI) / 180;
  return { x: n(center + radius * Math.cos(radians)), y: n(center + radius * Math.sin(radians)) };
}

/** Angles of a share of a whole. Pies and rings go against the clock, by default from the right, as in Figma. */
export const sector = (from: number, to: number, first = 90) => ({ start: first - to * 360, end: first - from * 360 });

/** A line along a circle from one angle to a smaller one, against the clock. */
export function arcPath(center: number, radius: number, from: number, to: number) {
  const [a, b] = [polar(center, radius, from), polar(center, radius, to)];
  return `M${a.x} ${a.y}A${radius} ${radius} 0 ${from - to > 180 ? 1 : 0} 0 ${b.x} ${b.y}`;
}

/** A slice of a ring. With `inner` 0 it is a slice of a pie. */
export function ringPath(center: number, outer: number, inner: number, start: number, end: number) {
  // A full circle has no start and end to draw an arc between.
  const stop = Math.min(end, start + 359.9);
  const large = stop - start > 180 ? 1 : 0;
  const [a, b, c, d] = [polar(center, outer, start), polar(center, outer, stop), polar(center, inner, stop), polar(center, inner, start)];
  const inside = inner > 0 ? `L${c.x} ${c.y}A${inner} ${inner} 0 ${large} 0 ${d.x} ${d.y}` : `L${center} ${center}`;
  return `M${a.x} ${a.y}A${outer} ${outer} 0 ${large} 1 ${b.x} ${b.y}${inside}Z`;
}

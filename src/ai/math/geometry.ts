export type Point = {
  x: number;
  y: number;
};

export function distance(a: Point, b: Point) {
  return Math.sqrt(
    (a.x - b.x) ** 2 +
    (a.y - b.y) ** 2
  );
}

export function midpoint(a: Point, b: Point) {
  return {
    x: (a.x + b.x) / 2,
    y: (a.y + b.y) / 2,
  };
}

export function angle(a: Point, b: Point) {
  return (
    Math.atan2(
      b.y - a.y,
      b.x - a.x
    ) *
    180 /
    Math.PI
  );
}

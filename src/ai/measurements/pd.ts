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

export function calculatePD(landmarks: any[]) {
  const leftEye = midpoint(
    landmarks[33],
    landmarks[133]
  );

  const rightEye = midpoint(
    landmarks[362],
    landmarks[263]
  );

  const pdPixels = distance(
    leftEye,
    rightEye
  );

  return {
    leftEye,
    rightEye,
    pdPixels,
  };
}

import { distance } from "../math/geometry";

export function detectFaceShape(
  landmarks: any[]
) {
  const leftCheek = landmarks[234];

  const rightCheek = landmarks[454];

  const forehead = landmarks[10];

  const chin = landmarks[152];

  const width = distance(
    leftCheek,
    rightCheek
  );

  const height = distance(
    forehead,
    chin
  );

  const r = height / width;

  if (r > 1.55) {
    return "Rectangle";
  }

  if (r > 1.42) {
    return "Oval";
  }

  if (r > 1.25) {
    return "Round";
  }

  return "Square";
}

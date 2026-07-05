export type FrameProfile = {
  id: number;
  name: string;

  min_face_width: number | null;
  max_face_width: number | null;

  recommended_face_shapes: string[] | null;

  frame_style: string | null;

  flexibility: number | null;
};

export type FaceAnalysis = {
  faceWidth: number;
  faceShape: string;
};

export function calculateFrameScore(
  frame: FrameProfile,
  face: FaceAnalysis
) {
  let score = 0;

  if (
    frame.min_face_width != null &&
    frame.max_face_width != null
  ) {
    if (
      face.faceWidth >= frame.min_face_width &&
      face.faceWidth <= frame.max_face_width
    ) {
      score += 60;
    }
  }

  if (
    frame.recommended_face_shapes?.includes(
      face.faceShape
    )
  ) {
    score += 40;
  }

  return score;
}

export function sortRecommendations(
  frames: FrameProfile[],
  face: FaceAnalysis
) {
  return frames
    .map((frame) => ({
      ...frame,
      score: calculateFrameScore(frame, face),
    }))
    .sort((a, b) => b.score - a.score);
}

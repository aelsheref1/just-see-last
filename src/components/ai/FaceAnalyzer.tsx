"use client";

import { useRef, useState } from "react";
import Image from "next/image";

import { getFaceLandmarker } from "@/src/ai/core/vision";

import { calculatePD } from "@/src/ai/measurements/pd";

import {
  midpoint,
  angle,
} from "@/src/ai/math/geometry";

export default function FaceAnalyzer() {

  const canvasRef =
    useRef<HTMLCanvasElement>(null);

  const [preview, setPreview] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  const [pdPixels, setPdPixels] =
    useState<number | null>(null);

  const [headAngle, setHeadAngle] =
    useState<number | null>(null);

  async function analyze(file: File) {

    setLoading(true);

    const url =
      URL.createObjectURL(file);

    setPreview(url);

    const image =
      new window.Image();

    image.src = url;

    image.onload = async () => {

      const canvas =
        canvasRef.current;

      if (!canvas) return;

      canvas.width =
        image.width;

      canvas.height =
        image.height;

      const ctx =
        canvas.getContext("2d");

      if (!ctx) return;

      ctx.clearRect(
        0,
        0,
        canvas.width,
        canvas.height
      );

      ctx.drawImage(
        image,
        0,
        0
      );

      try {

        const landmarker =
          await getFaceLandmarker();

        const result =
          landmarker.detect(image);

        if (
          result.faceLandmarks.length === 0
        ) {

          alert(
            "No face detected"
          );

          setLoading(false);

          return;

        }

        const landmarks =
          result.faceLandmarks[0];

        const pd =
          calculatePD(landmarks);

        setPdPixels(
          Number(
            pd.pdPixels.toFixed(2)
          )
        );

        const leftEye =
          midpoint(
            landmarks[33],
            landmarks[133]
          );

        const rightEye =
          midpoint(
            landmarks[362],
            landmarks[263]
          );

        const rotation =
          angle(
            leftEye,
            rightEye
          );

        setHeadAngle(
          Number(
            rotation.toFixed(2)
          )
        );

        ctx.fillStyle = "#00ff00";

        landmarks.forEach((point) => {

          ctx.beginPath();

          ctx.arc(
            point.x * canvas.width,
            point.y * canvas.height,
            2,
            0,
            Math.PI * 2
          );

          ctx.fill();

        });

        ctx.fillStyle = "#ff0000";

        ctx.beginPath();

        ctx.arc(
          leftEye.x * canvas.width,
          leftEye.y * canvas.height,
          6,
          0,
          Math.PI * 2
        );

        ctx.fill();

        ctx.beginPath();

        ctx.arc(
          rightEye.x * canvas.width,
          rightEye.y * canvas.height,
          6,
          0,
          Math.PI * 2
        );

        ctx.fill();

        ctx.strokeStyle = "#00ffff";

        ctx.lineWidth = 3;

        ctx.beginPath();

        ctx.moveTo(
          leftEye.x * canvas.width,
          leftEye.y * canvas.height
        );

        ctx.lineTo(
          rightEye.x * canvas.width,
          rightEye.y * canvas.height
        );

        ctx.stroke();

      } catch (error) {

        console.error(error);

        if (error instanceof Error) {

          alert(error.message);

        } else {

          alert("Unknown Error");

        }

      }

      setLoading(false);

    };

  }
  return (
    <div className="rounded-3xl bg-white p-8 shadow">

      <h2 className="mb-6 text-3xl font-bold">
        Face Analyzer
      </h2>

      <input
        type="file"
        accept="image/*"
        onChange={(e) => {
          const file = e.target.files?.[0];

          if (file) {
            analyze(file);
          }
        }}
        className="mb-6 w-full rounded-xl border p-4"
      />

      {loading && (
        <p className="mb-4 text-lg font-semibold">
          Detecting face...
        </p>
      )}

      {}

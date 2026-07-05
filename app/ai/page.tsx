"use client";

import FaceAnalyzer from "@/src/components/ai/FaceAnalyzer";

export default function AIPage() {
  return (
    <main className="min-h-screen bg-[#F8F5EF] p-8">
      <div className="mx-auto max-w-6xl">

        <h1 className="mb-8 text-5xl font-black text-[#264653]">
          Just See AI
        </h1>

        <FaceAnalyzer />

      </div>
    </main>
  );
}

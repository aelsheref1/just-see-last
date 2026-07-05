"use client";

import { useState } from "react";
import { supabase } from "@/src/lib/supabase";

type Props = {
  onUploaded: (url: string) => void;
};

export default function ImageUploader({
  onUploaded,
}: Props) {
  const [uploading, setUploading] =
    useState(false);

  const [preview, setPreview] =
    useState("");

  async function upload(
    e: React.ChangeEvent<HTMLInputElement>
  ) {
    const file = e.target.files?.[0];

    if (!file) return;

    setUploading(true);

    const fileName =
      Date.now() +
      "-" +
      file.name.replace(/\s/g, "-");

    const { data: uploadData, error } = await supabase.storage
      .from("products")
      .upload(fileName, file);
    
    alert(JSON.stringify(uploadData));
    alert(JSON.stringify(error));
    if (error) {
      alert(error.message);
      setUploading(false);
      return;
    }

    const { data } = supabase.storage
      .from("products")
      .getPublicUrl(fileName);

    setPreview(data.publicUrl);

    onUploaded(data.publicUrl);

    setUploading(false);
  }

  return (
    <div className="space-y-4">

      <input
        type="file"
        accept="image/*"
        onChange={upload}
        className="w-full rounded-xl border p-4"
      />

      {uploading && (
        <p className="text-blue-600">
          Uploading...
        </p>
      )}

      {preview && (
        <img
          src={preview}
          alt="Preview"
          className="h-60 rounded-xl border object-contain"
        />
      )}

    </div>
  );
}

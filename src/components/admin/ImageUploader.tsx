"use client";

import { useState } from "react";
import { supabase } from "@/src/lib/supabase";

type Props = {
  onUploaded: (urls: string[]) => void;
};

export default function ImageUploader({
  onUploaded,
}: Props) {
  const [uploading, setUploading] = useState(false);
  const [previews, setPreviews] = useState<string[]>([]);

const [mainImage, setMainImage] = useState(0);
  async function upload(
    e: React.ChangeEvent<HTMLInputElement>
  ) {
    const files = Array.from(e.target.files || []);

    if (!files.length) return;

    setUploading(true);

    const urls: string[] = [];

    for (const file of files) {
      const ext = file.name.split(".").pop();

      const fileName = `${Date.now()}-${Math.random()
        .toString(36)
        .substring(2)}.${ext}`;

      const { error } = await supabase.storage
        .from("products")
        .upload(fileName, file);

      if (error) {
        alert(error.message);
        continue;
      }

      const { data } = supabase.storage
        .from("products")
        .getPublicUrl(fileName);

      urls.push(data.publicUrl);
    }

    setPreviews(urls);
    onUploaded(urls);

    setUploading(false);
  }

  return (
    <div className="space-y-4">

      <input
        type="file"
        multiple
        accept="image/*"
        onChange={upload}
        className="w-full rounded-xl border p-4"
      />

      {uploading && (
        <p className="text-blue-600">
          Uploading...
        </p>
      )}

      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">{previews.map((image, index) => (
        <div
          className={`overflow-hidden rounded-xl border-2 ${
            mainImage === index
              ? "border-green-500"
              : "border-gray-200"
          }`}
        >
         <img
           src={image}
           alt={`Preview ${index + 1}`}
           className="h-40 w-full cursor-pointer object-cover"
           onClick={() => setMainImage(index)}
         />
         {mainImage === index && (
           <div className="bg-green-600 p-2 text-center text-sm font-bold text-white">
             Main Image
           </div>
         )}
        </div>
      ))}
      </div>

    </div>
  );
}

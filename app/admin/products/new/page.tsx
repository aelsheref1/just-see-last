"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/src/lib/supabase";

import ProductForm from "@/src/components/admin/ProductForm";
import ImageUploader from "@/src/components/admin/ImageUploader";

export default function NewProductPage() {
  const router = useRouter();

  const [images, setImages] = useState<string[]>([]);

  async function saveProduct(data: {
    name: string;
    price: number;
    description: string;
    brand: string;
    stock: number;
    category: string;
    featured: boolean;
  }) {
    const { data: product, error } = await supabase
      .from("products")
      .insert([
        {
          ...data,
          image: images[0] || "",
        },
      ])
      .select()
      .single();

    if (error) {
      alert(error.message);
      return;
    }

    if (images.length > 0) {
      const gallery = images.map((url, index) => ({
        product_id: product.id,
        image_url: url,
        sort_order: index,
        is_main: index === 0,
        is_360: false,
      }));

      const { error: galleryError } = await supabase
        .from("product_images")
        .insert(gallery);

      if (galleryError) {
        alert(galleryError.message);
        return;
      }
    }

    alert("Product Added Successfully");

    router.push("/admin/products");
  }

  return (
    <main className="min-h-screen bg-[#F8F5EF] p-6">

      <div className="mx-auto max-w-3xl rounded-3xl bg-white p-8 shadow">

        <h1 className="mb-8 text-4xl font-black text-[#264653]">
          Add Product
        </h1>

        <ImageUploader
          onUploaded={setImages}
        />

        <div className="mt-8">
          <ProductForm
            onSubmit={saveProduct}
          />
        </div>

      </div>

    </main>
  );
}

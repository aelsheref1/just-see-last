"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/src/lib/supabase";

import ProductForm from "@/src/components/admin/ProductForm";
import ImageUploader from "@/src/components/admin/ImageUploader";

export default function NewProductPage() {
  const router = useRouter();

  const [image, setImage] = useState("");

  async function saveProduct(data: {
    name: string;
    price: number;
    description: string;
    brand: string;
    stock: number;
    category: string;
    featured: boolean;
  }) {
    const { error } = await supabase
      .from("products")
      .insert([
        {
          ...data,
          image,
        },
      ]);

    if (error) {
      alert(error.message);
      return;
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
          onUploaded={setImage}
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

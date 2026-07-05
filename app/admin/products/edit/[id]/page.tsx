"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { supabase } from "@/src/lib/supabase";
export default function EditProductPage() {
  const { id } = useParams();
  const router = useRouter();

  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [image, setImage] = useState("");
  const [category, setCategory] = useState("Sunglasses");
  const [stock, setStock] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadProduct() {
      const { data } = await supabase
        .from("products")
        .select("*")
        .eq("id", id)
        .single();

      if (data) {
        setName(data.name);
        setPrice(String(data.price));
        setImage(data.image);
        setCategory(data.category);
        setStock(String(data.stock));
      }

      setLoading(false);
    }

    loadProduct();
  }, [id]);

  async function updateProduct() {
    const { error } = await supabase
      .from("products")
      .update({
        name,
        price: Number(price),
        image,
        category,
        stock: Number(stock),
})
      .eq("id", id);

    if (error) {
      alert(error.message);
      return;
    }

    router.push("/admin/products");
  }

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center">
        Loading...
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#F8F5EF] p-6">

      <div className="mx-auto max-w-xl rounded-3xl bg-white p-8 shadow">

        <h1 className="mb-8 text-4xl font-black text-[#264653]">
          Edit Product
        </h1>

        <div className="space-y-5">

          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full rounded-xl border p-4"
          />

          <input
            type="number"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            className="w-full rounded-xl border p-4"
          />
          <input
            type="number"
            placeholder="Stock"
            value={stock}
            onChange={(e) => setStock(e.target.value)}
            className="w-full rounded-xl border p-4"
          />

          <input
            value={image}
            onChange={(e) => setImage(e.target.value)}
            className="w-full rounded-xl border p-4"
          />

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full rounded-xl border p-4"
          >
            <option>Sunglasses</option>
            <option>Optical</option>
          </select>
          <div className="space-y-2">
          
            <label className="font-semibold">
              Stock
            </label>
          
            <div className="flex items-center gap-3">
          
              <button
                type="button"
                onClick={() => setStock(String(Math.max(0, Number(stock) - 1)))}
                className="h-12 w-12 rounded-xl bg-red-500 text-2xl text-white"
              >
                -
              </button>
          
              <input
                type="number"
                value={stock}
                onChange={(e) => setStock(e.target.value)}
                className="flex-1 rounded-xl border p-4 text-center text-xl font-bold"
              />
          
              <button
                type="button"
                onClick={() => setStock(String(Number(stock) + 1))}
                className="h-12 w-12 rounded-xl bg-green-600 text-2xl text-white"
              >
                +
              </button>
          
            </div>
          
          </div>

          <button
            onClick={updateProduct}
            className="w-full rounded-full bg-[#264653] py-4 text-white"
          >
            Save Changes
          </button>

        </div>

      </div>

    </main>
  );
}

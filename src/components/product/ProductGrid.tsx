"use client";

import { useEffect, useState } from "react";
import ProductCard from "./ProductCard";
import { supabase } from "@/src/lib/supabase";

type Product = {
  id: number;
  name: string;
  price: number;
  image: string;
  stock: number;
  brand: string;
};

export default function ProductGrid() {
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    loadProducts();
  }, []);

  async function loadProducts() {
    const { data, error } = await supabase
      .from("products")
      .select("*")
      .order("id");

    if (error) {
      console.error(error);
      return;
    }

    setProducts((data as Product[]) || []);
  }

  return (
    <section className="px-4 py-12">
      <div className="mx-auto max-w-7xl">

        <h2 className="mb-8 text-3xl font-bold text-[#264653]">
          Featured Collection
        </h2>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
            />
          ))}
        </div>

      </div>
    </section>
  );
}

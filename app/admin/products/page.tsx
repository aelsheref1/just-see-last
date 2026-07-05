"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { supabase } from "@/src/lib/supabase";
import RoleGuard from "@/src/components/auth/RoleGuard";

type Product = {
  id: number;
  name: string;
  price: number;
  image: string;
  category: string;
  stock: number;
};

export default function AdminProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);

  async function loadProducts() {
    const { data, error } = await supabase
      .from("products")
      .select("*")
      .order("id", { ascending: false });

    if (error) {
      alert(error.message);
      return;
    }

    setProducts(data || []);
  }

  async function deleteProduct(id: number) {
    if (!confirm("Delete this product?")) return;

    const { error } = await supabase
      .from("products")
      .delete()
      .eq("id", id);

    if (error) {
      alert(error.message);
      return;
    }

    loadProducts();
  }

  useEffect(() => {
    loadProducts();
  }, []);

  return (
    <RoleGuard roles={["admin", "manager"]}>
    <main className="min-h-screen bg-[#F8F5EF] p-6">
      <div className="mx-auto max-w-7xl">

        <div className="mb-8 flex items-center justify-between">
          <h1 className="text-4xl font-black text-[#264653]">
            Products
          </h1>

          <Link
            href="/admin/products/new"
            className="rounded-full bg-[#264653] px-6 py-3 text-white"
          >
            + Add Product
          </Link>
        </div>
        <div className="overflow-x-auto rounded-3xl bg-white shadow">

          <table className="min-w-full">

            <thead className="bg-[#264653] text-white">

              <tr>
                <th className="p-4">Image</th>
                <th>Name</th>
                <th>Category</th>
                <th>Stock</th>
                <th>Price</th>
                <th>Actions</th>
              </tr>

            </thead>

            <tbody>

              {products.map((product) => (

                <tr
                  key={product.id}
                  className="border-b hover:bg-gray-50"
                >

                  <td className="p-4">

                    {product.image ? (

                      <Image
                        src={product.image}
                        alt={product.name}
                        width={60}
                        height={60}
                        className="rounded-lg object-cover"
                      />

                    ) : (

                      <div className="flex h-[60px] w-[60px] items-center justify-center rounded-lg bg-gray-200 text-xs text-gray-500">
                        No Image
                      </div>

                    )}

                  </td>

                  <td className="font-semibold">
                    {product.name}
                  </td>

                  <td className="text-center">
                    {product.category}
                  </td>

                  <td className="text-center font-bold">
                    {product.stock}
                  </td>

                  <td className="text-center text-[#2A9D8F] font-bold">
                    EGP {product.price}
                  </td>

                  <td>
                    <div className="flex justify-center gap-2">

                      <Link
                        href={`/admin/products/edit/${product.id}`}
                        className="rounded-lg bg-blue-500 px-4 py-2 text-white"
                      >
                        Edit
                      </Link>

                      <button
                        onClick={() => deleteProduct(product.id)}
                        className="rounded-lg bg-red-500 px-4 py-2 text-white"
                      >
                        Delete
                      </button>

                    </div>
                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      </div>

    </main>
      </RoleGuard>
    );
}

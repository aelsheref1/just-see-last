"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { supabase } from "@/src/lib/supabase";
import { generateSerial } from "@/src/lib/serial";
import RoleGuard from "@/src/components/auth/RoleGuard";

type Product = {
  id: number;
  name: string;
  brand: string;
  stock: number;
  price: number;
};

export default function InventoryPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadProducts();
  }, []);

  async function loadProducts() {
    const { data } = await supabase
      .from("products")
      .select("id,name,brand,stock,price")
      .order("id");

    setProducts((data as Product[]) || []);
    setLoading(false);
  }
async function addStock(
  id: number,
  currentStock: number
) {
  const qty = prompt("How many pieces to add?");

  if (!qty) return;

  const amount = Number(qty);

  if (isNaN(amount) || amount <= 0) {
    alert("Invalid quantity");
    return;
  }

  const { error } = await supabase
    .from("products")
    .update({
      stock: currentStock + amount,
    })
    .eq("id", id);

  if (error) {
    alert(error.message);
    return;
  }
const serials = Array.from({ length: amount }).map(() => ({
  product_id: id,
  serial_number: generateSerial(),
  status: "Available",
}));

const { error: serialError } = await supabase
  .from("inventory_serials")
  .insert(serials);

if (serialError) {
  alert(serialError.message);
  return;
}
  loadProducts();
}
async function removeStock(
  id: number,
  currentStock: number
) {
  const qty = prompt("How many pieces to remove?");

  if (!qty) return;

  const amount = Number(qty);

  if (isNaN(amount) || amount <= 0) {
    alert("Invalid quantity");
    return;
  }

  if (amount > currentStock) {
    alert("Not enough stock.");
    return;
  }

  const { error } = await supabase
    .from("products")
    .update({
      stock: currentStock - amount,
    })
    .eq("id", id);

  if (error) {
    alert(error.message);
    return;
  }

  loadProducts();
}
  return (
    <RoleGuard roles={["admin", "inventory"]}>
    <main className="min-h-screen bg-[#F8F5EF] p-8">

      <div className="mx-auto max-w-7xl">

        <div className="mb-8 flex items-center justify-between">

          <h1 className="text-4xl font-black text-[#264653]">
            Inventory
          </h1>

          <Link
            href="/admin/products/new"
            className="rounded-xl bg-[#264653] px-5 py-3 font-semibold text-white"
          >
            + Add Product
          </Link>

        </div>
<input
  type="text"
  placeholder="Search product..."
  value={search}
  onChange={(e) => setSearch(e.target.value)}
  className="mb-6 w-full rounded-xl border p-4"
/>
        {loading ? (
          <p>Loading...</p>
        ) : (

          <div className="overflow-hidden rounded-3xl bg-white shadow">

            <table className="min-w-full">

              <thead className="bg-[#264653] text-white">

                <tr>
                  <th className="p-4">ID</th>
                  <th>Name</th>
                  <th>Brand</th>
                  <th>Price</th>
                  <th>Stock</th>
                  <th>Actions</th>
                  
                </tr>

              </thead>

              <tbody>

                {products
                  .filter((product) =>
                    product.name
                      .toLowerCase()
                      .includes(search.toLowerCase())
                  )
                  .map((product) => (

                  <tr
                    key={product.id}
                    className="border-b text-center"
                  >

                    <td className="p-4">
                      {product.id}
                    </td>
                    <td>
                    
                      <button
                        onClick={() => addStock(product.id, product.stock)}
                        className="rounded-lg bg-green-600 px-4 py-2 text-white"
                      >
                        + Stock
                      </button>
                      
                      <button
                        onClick={() => removeStock(product.id, product.stock)}
                        className="ml-2 rounded-lg bg-red-600 px-4 py-2 text-white"
                      >
                        - Stock
                      </button>
                      
                      <Link
                        href={`/admin/inventory/${product.id}`}
                        className="ml-2 rounded-lg bg-[#264653] px-4 py-2 text-white"
                      >
                        View Serials
                      </Link>
                    </td>

                    <td>
                      {product.name}
                    </td>

                    <td>
                      {product.brand}
                    </td>

                    <td>
                      EGP {product.price}
                    </td>

                    <td
                      className={
                        product.stock <= 5
                          ? "font-bold text-red-500"
                          : "font-bold text-green-600"
                      }
                    >
                      {product.stock}
                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>

        )}

      </div>

   </main>
   </RoleGuard>
   );
}

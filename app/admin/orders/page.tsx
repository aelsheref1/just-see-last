"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { supabase } from "@/src/lib/supabase";
import { exportOrdersToExcel } from "@/src/lib/exportOrders";
import RoleGuard from "@/src/components/auth/RoleGuard";
type Order = {
  id: number;
  customer_name: string;
  customer_phone: string;
  customer_address: string;
  total: number;
  status: string;
  created_at: string;
};

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
const [search, setSearch] = useState("");
  async function loadOrders() {
    const { data, error } = await supabase
      .from("orders")
      .select("*")
      .order("id", { ascending: false });

    if (error) {
      alert(error.message);
      return;
    }

    setOrders(data || []);
  }

  useEffect(() => {
    loadOrders();
  }, []);

  async function updateStatus(
    id: number,
    status: string
  ) {
    const { error } = await supabase
      .from("orders")
      .update({ status })
      .eq("id", id);

    if (error) {
      alert(error.message);
      return;
    }

    loadOrders();
  }

  return (
    <RoleGuard roles={["admin", "manager", "seller"]}>
    <main className="min-h-screen bg-[#F8F5EF] p-6">

      <div className="mx-auto max-w-7xl">

        <div className="mb-8 flex items-center justify-between">
        
          <h1 className="text-4xl font-black text-[#264653]">
            Orders
          </h1>
        
          <button
            onClick={() => exportOrdersToExcel(orders)}
            className="rounded-xl bg-[#264653] px-5 py-3 font-semibold text-white hover:bg-[#1f3d42]"
          >
            📥 Export Excel
          </button>
        
        </div>
        <input
          type="text"
          placeholder="Search by Order ID or Phone..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="mb-6 w-full rounded-xl border p-3"
        />
<input
  type="text"
  placeholder="Search by Order ID or Phone..."
  value={search}
  onChange={(e) => setSearch(e.target.value)}
  className="mb-6 w-full rounded-xl border p-3"
/>
        <div className="overflow-x-auto rounded-3xl bg-white shadow">

          <table className="min-w-full">

            <thead className="bg-[#264653] text-white">

              <tr>
                <th className="p-4">ID</th>
                <th>Name</th>
                <th>Phone</th>
                <th>Address</th>
                <th>Total</th>
                <th>Status</th>
                <th>Date</th>
                <th>View</th>
              </tr>

            </thead>

            <tbody>

              {orders
                .filter((order) => {
                  if (search.trim() === "") return true;
              
                  return (
                    order.id.toString().includes(search) ||
                    order.customer_phone.includes(search) ||
                    order.customer_name
                      .toLowerCase()
                      .includes(search.toLowerCase())
                  );
                })
                .map((order) => (

                <tr
                  key={order.id}
                  className="border-b hover:bg-gray-50"
                >

                  <td className="p-4 text-center">
                    {order.id}
                  </td>

                  <td className="text-center">
                   {order.customer_name}
                  </td>

                  <td className="text-center">
                    {order.customer_phone}
                  </td>

                  <td className="text-center">
                    {order.customer_address}
                  </td>

                  <td className="text-center font-bold text-[#2A9D8F]">
                    EGP {order.total}
                  </td>

                  <td className="text-center">

                    <select
                      value={order.status}
                      onChange={(e) =>
                        updateStatus(
                          order.id,
                          e.target.value
                        )
                      }
                      
                      className={`rounded-lg border p-2 font-semibold ${
                        order.status === "Pending"
                          ? "bg-yellow-100 text-yellow-700"
                          : order.status === "Processing"
                          ? "bg-blue-100 text-blue-700"
                          : order.status === "Shipped"
                          ? "bg-purple-100 text-purple-700"
                          : order.status === "Delivered"
                          ? "bg-green-100 text-green-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      <option>Pending</option>
                      <option>Processing</option>
                      <option>Shipped</option>
                      <option>Delivered</option>
                      <option>Cancelled</option>
                    </select>

                  </td>

                  <td className="text-center">
                    {new Date(order.created_at).toLocaleDateString()}
                  </td>

                  <td className="text-center">

                    <Link
                      href={`/admin/orders/${order.id}`}
                      className="rounded-lg bg-[#264653] px-4 py-2 text-white"
                    >
                      View
                    </Link>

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

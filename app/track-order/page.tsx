"use client";

import { useState } from "react";
import { supabase } from "@/src/lib/supabase";
import Link from "next/link";
type Order = {
  id: number;
  customer_name: string;
  customer_phone: string;
  status: string;
  total: number;
};

export default function TrackOrderPage() {
  const [phone, setPhone] = useState("");
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(false);

  async function searchOrders() {
    if (!phone.trim()) {
      alert("Please enter your phone number.");
      return;
    }

    setLoading(true);

    const { data, error } = await supabase
      .from("orders")
      .select("*")
      .eq("customer_phone", phone)
      .order("id", { ascending: false });

    setLoading(false);

    if (error) {
      alert(error.message);
      return;
    }

    setOrders((data as Order[]) || []);
  }

  return (
    <main className="min-h-screen bg-[#F8F5EF] p-8">
      <div className="mx-auto max-w-xl rounded-3xl bg-white p-8 shadow">

        <h1 className="mb-6 text-center text-4xl font-black text-[#264653]">
          Track Your Order
        </h1>

        <input
          type="text"
          placeholder="Enter Your Phone Number"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          className="w-full rounded-xl border p-4"
        />

        <button
          onClick={searchOrders}
          className="mt-5 w-full rounded-xl bg-[#264653] py-4 font-semibold text-white"
        >
          {loading ? "Searching..." : "Track Order"}
        </button>

        <div className="mt-8 space-y-4">

          {orders.length === 0 && !loading && (
            <p className="text-center text-gray-500">
              No orders found.
            </p>
          )}

          {orders.map((order) => (
            <div
              key={order.id}
              className="rounded-2xl border p-4"
            >
              <h3 className="text-xl font-bold">
                Order #{order.id}
              </h3>

              <p className="mt-2">
                Customer: {order.customer_name}
              </p>

              <p>
                Phone: {order.customer_phone}
              </p>

              <p>
                Status: <strong>{order.status}</strong>
              </p>

              <p className="font-bold text-[#2A9D8F]">
                Total: EGP {order.total}
              </p>
              <Link
                href={`/track-order/${order.id}`}
                className="mt-4 inline-block rounded-xl bg-[#264653] px-5 py-2 text-white"
              >
                View Details
              </Link>
            </div>
          ))}

        </div>

      </div>
    </main>
  );
}

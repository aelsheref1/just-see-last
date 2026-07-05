"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { supabase } from "@/src/lib/supabase";

type Order = {
  id: number;
  customer_name: string;
  customer_phone: string;
  customer_address: string;
  status: string;
  total: number;
};

type OrderItem = {
  id: number;
  product_name: string;
  quantity: number;
  product_price: number;
  image: string;
};

export default function TrackOrderDetailsPage() {
  const params = useParams();
  const id = Number(params.id);

  const [order, setOrder] = useState<Order | null>(null);
  const [items, setItems] = useState<OrderItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadOrder();
  }, []);

  async function loadOrder() {
    const { data: orderData } = await supabase
      .from("orders")
      .select("*")
      .eq("id", id)
      .single();

    const { data: itemsData } = await supabase
      .from("order_items")
      .select("*")
      .eq("order_id", id);

    if (orderData) setOrder(orderData as Order);
    if (itemsData) setItems(itemsData as OrderItem[]);

    setLoading(false);
  }

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center">
        Loading...
      </main>
    );
  }

  if (!order) {
    return (
      <main className="flex min-h-screen items-center justify-center">
        Order not found.
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#F8F5EF] p-8">
      <div className="mx-auto max-w-5xl">

        <h1 className="mb-8 text-4xl font-black text-[#264653]">
          Order #{order.id}
        </h1>

        <div className="rounded-3xl bg-white p-6 shadow">

          <p><strong>Name:</strong> {order.customer_name}</p>

          <p><strong>Phone:</strong> {order.customer_phone}</p>

          <p><strong>Address:</strong> {order.customer_address}</p>

          <p><strong>Status:</strong> {order.status}</p>

          <p className="mt-3 text-2xl font-bold text-[#2A9D8F]">
            Total: EGP {order.total}
          </p>

        </div>

        <div className="mt-8 rounded-3xl bg-white p-6 shadow">

          <h2 className="mb-6 text-2xl font-bold">
            Products
          </h2>

          <div className="space-y-4">

            {items.map((item) => (

              <div
                key={item.id}
                className="flex items-center justify-between border-b pb-4"
              >

                <div className="flex items-center gap-4">

                  <img
                    src={item.image}
                    alt={item.product_name}
                    className="h-20 w-20 rounded-xl object-cover"
                  />

                  <div>

                    <h3 className="font-bold">
                      {item.product_name}
                    </h3>

                    <p>
                      Qty: {item.quantity}
                    </p>

                  </div>

                </div>

                <p className="font-bold">
                  EGP {item.product_price * item.quantity}
                </p>

              </div>

            ))}

          </div>

        </div>

      </div>
    </main>
  );
}

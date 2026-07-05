"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { supabase } from "@/src/lib/supabase";
import { deductOrderStock } from "@/src/lib/stock";
import { printInvoice } from "@/src/lib/invoice";
import { assignSerials } from "@/src/lib/assignSerials";
type Order = {
  id: number;
  customer_name: string;
  customer_phone: string;
  customer_address: string;
  subtotal: number;
  discount: number;
  coupon_code: string | null;
  total: number;
  status: string;
  stock_deducted: boolean;
};

type OrderItem = {
  id: number;
  product_name: string;
  product_price: number;
  quantity: number;
  image: string;
};

export default function OrderDetailsPage() {
  const { id } = useParams();

  const [order, setOrder] = useState<Order | null>(null);
  const [items, setItems] = useState<OrderItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadOrder();
  }, [id]);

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

    if (orderData) {
      setOrder(orderData as Order);
    }

    if (itemsData) {
      setItems(itemsData as OrderItem[]);
    }

    setLoading(false);
  }if (loading) {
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

      <div className="mx-auto max-w-6xl">

        <h1 className="mb-8 text-4xl font-black text-[#264653]">
          Order #{order.id}
        </h1>

        <div className="mb-8 rounded-3xl bg-white p-6 shadow">

          <h2 className="mb-4 text-2xl font-bold">
            Customer Information
          </h2>

          <div className="space-y-2">

            <p>
              <strong>Name:</strong> {order.customer_name}
            </p>

            <p>
              <strong>Phone:</strong> {order.customer_phone}
            </p>

            <p>
              <strong>Address:</strong> {order.customer_address}
            </p>

            <p>
              <strong>Status:</strong> {order.status}
            </p>

          </div>

        </div>

        <div className="rounded-3xl bg-white p-6 shadow">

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
            
                    <p>Qty: {item.quantity}</p>
                  </div>
                </div>
            
                <p className="font-bold">
                  EGP {item.product_price * item.quantity}
                </p>
              </div>
            ))}
                
        </div>

        <div className="mt-8 rounded-3xl bg-white p-6 shadow">

                <h2 className="mb-6 text-2xl font-bold">
                  Order Summary
                </h2>
                <div className="mb-6">
                  <button
                    onClick={printInvoice}
                    className="rounded-xl bg-[#264653] px-5 py-3 text-white font-semibold hover:bg-[#1f3a3f]"
                  >
                    🖨 Print Invoice
                  </button>
                </div>

                <div className="space-y-4">

                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span>EGP {order.subtotal}</span>
                  </div>

                  <div className="flex justify-between">
                    <span>Coupon</span>
                    <span>
                      {order.coupon_code || "No Coupon"}
                    </span>
                  </div>

                  <div className="flex justify-between text-green-600">
                    <span>Discount</span>
                    <span>
                      EGP {order.discount}
                    </span>
                  </div>

                  <div className="border-t pt-4 flex justify-between text-2xl font-black">

                    <span>Total</span>

                    <span className="text-[#2A9D8F]">
                      EGP {order.total}
                    </span>

                  </div>

                </div>

        </div><div className="mt-8 rounded-3xl bg-white p-6 shadow">

          <h2 className="mb-6 text-2xl font-bold">
            Update Order Status
          </h2>

          <select
            value={order.status}
onChange={async (e) => {
  const status = e.target.value;

  const { error } = await supabase
    .from("orders")
    .update({
      status,
    })
    .eq("id", order.id);

  if (error) {
    alert(error.message);
    return;
  }

  setOrder({
    ...order,
    status,
  });
if (
  status === "Processing" &&
  !order.stock_deducted
) {
  try {
    await deductOrderStock(order.id);
    await assignSerials(order.id);

    setOrder({
      ...order,
      status,
      stock_deducted: true,
    });
  } catch (err) {
    console.error(err);
    alert("Failed to deduct stock.");
  }
}

}}
            
            className="w-full rounded-xl border p-4"
          >
            <option>Pending</option>
            <option>Processing</option>
            <option>Shipped</option>
            <option>Delivered</option>
            <option>Cancelled</option>
          </select>

                  </div>

        </div>

      </div>

    </main>
  );
}

"use client";
import Link from "next/link";
import Image from "next/image";
import {
  Minus,
  Plus,
  Trash2,
  ArrowLeft,
} from "lucide-react";

import { useCart } from "@/src/context/CartContext";

export default function CartPage() {
  const {
    cart,
    increaseQty,
    decreaseQty,
    removeFromCart,
  } = useCart();

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  if (cart.length === 0) {
    return (
      <section className="mx-auto max-w-5xl px-5 py-20">

        <h1 className="text-4xl font-bold text-[#264653]">
          Shopping Cart
        </h1>

        <div className="mt-16 rounded-3xl bg-white p-12 text-center shadow">

          <h2 className="text-3xl font-bold">
            Your cart is empty
          </h2>

          <p className="mt-4 text-gray-500">
            Start shopping and discover our premium eyewear.
          </p>

          <Link
            href="/"
            className="mx-auto mt-8 inline-flex items-center gap-2 rounded-full bg-[#264653] px-8 py-4 text-white"
          >
            <ArrowLeft size={20} />
            Continue Shopping
          </Link>

        </div>

      </section>
    );
  }

  return (
    <section className="mx-auto max-w-7xl px-5 py-10">

      <h1 className="mb-10 text-4xl font-black text-[#264653]">
        Shopping Cart
      </h1>

      <div className="grid gap-10 lg:grid-cols-[2fr_1fr]">

        <div className="space-y-6">

          {cart.map((item) => (

            <div
              key={item.id}
              className="flex items-center gap-4 rounded-3xl bg-white p-5 shadow"
            >

              <div className="relative h-28 w-28">

                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  className="object-contain"
                />

              </div>

              <div className="flex-1">

                <h3 className="text-xl font-bold">
                  {item.name}
                </h3>

                <p className="mt-2 text-2xl font-bold text-[#2A9D8F]">
                  EGP {item.price}
                </p>

                <div className="mt-4 flex items-center gap-3">

                  <button
                    onClick={() => decreaseQty(item.id)}
                    className="rounded-full border p-2"
                  >
                    <Minus size={18} />
                  </button>

                  <span className="w-8 text-center font-bold">
                    {item.quantity}
                  </span>

                  <button
                    onClick={() => increaseQty(item.id)}
                    className="rounded-full border p-2"
                  >
                    <Plus size={18} />
                  </button>

                </div>

              </div>

              <button
                onClick={() => removeFromCart(item.id)}
                className="text-red-500"
              >
                <Trash2 size={22} />
              </button>

            </div>

          ))}

        </div>

        <div className="rounded-3xl bg-white p-8 shadow h-fit">

          <h2 className="text-2xl font-bold">
            Order Summary
          </h2>

          <div className="mt-8 flex justify-between">

            <span>Total</span>

            <span className="text-3xl font-black text-[#2A9D8F]">
              EGP {total}
            </span>

          </div>
          <Link
            href="/checkout"
            className="mt-6 block w-full rounded-full bg-[#264653] py-4 text-center text-lg font-semibold text-white transition hover:bg-[#1d3a3f]"
          >
            Checkout
          </Link>
         
        </div>

      </div>

    </section>
  );
}

"use client";

import { Suspense } from "react";
import Link from "next/link";
import { CheckCircle } from "lucide-react";
import { useSearchParams } from "next/navigation";

function OrderSuccessContent() {
  const searchParams = useSearchParams();
  const orderNumber = searchParams.get("id") ?? "";

  return (
    <main className="min-h-screen bg-[#F8F5EF] flex items-center justify-center px-5">
      <div className="w-full max-w-xl rounded-3xl bg-white p-10 text-center shadow-xl">

        <CheckCircle
          size={90}
          className="mx-auto text-green-500"
        />

        <h1 className="mt-6 text-4xl font-black text-[#264653]">
          Order Confirmed
        </h1>

        <p className="mt-4 text-gray-600">
          Thank you for shopping with JUST SEE.
        </p>

        <div className="mt-8 rounded-2xl bg-[#F8F5EF] p-5">
          <p className="text-gray-500">
            Order Number
          </p>

          <h2 className="mt-2 text-3xl font-black text-[#264653]">
            #{orderNumber}
          </h2>
        </div>

        <div className="mt-8 flex flex-col gap-4 sm:flex-row">

          <Link
            href={`/track-order/${orderNumber}`}
            className="flex-1 rounded-full border border-[#264653] py-4 text-center font-semibold text-[#264653]"
          >
            Track Order
          </Link>

          <Link
            href="/shop"
            className="flex-1 rounded-full bg-[#264653] py-4 text-center font-semibold text-white"
          >
            Continue Shopping
          </Link>

        </div>

      </div>
    </main>
  );
}

export default function OrderSuccessPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <OrderSuccessContent />
    </Suspense>
  );
}

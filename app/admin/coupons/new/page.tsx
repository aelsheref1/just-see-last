"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/src/lib/supabase";

export default function NewCouponPage() {
  const router = useRouter();

  const [code, setCode] = useState("");
  const [discount, setDiscount] = useState("");
  const [loading, setLoading] = useState(false);

  async function saveCoupon() {
    setLoading(true);

    const { error } = await supabase
      .from("coupons")
      .insert([
        {
          code: code.toUpperCase(),
          discount: Number(discount),
          active: true,
        },
      ]);

    setLoading(false);

    if (error) {
      alert(error.message);
      return;
    }

    alert("Coupon Added Successfully");

    router.push("/admin/coupons");
  }return (
    <main className="min-h-screen bg-[#F8F5EF] p-6">

      <div className="mx-auto max-w-xl rounded-3xl bg-white p-8 shadow">

        <h1 className="mb-8 text-4xl font-black text-[#264653]">
          Add Coupon
        </h1>

        <div className="space-y-5">

          <input
            type="text"
            placeholder="Coupon Code"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            className="w-full rounded-xl border p-4"
          />

          <input
            type="number"
            placeholder="Discount %"
            value={discount}
            onChange={(e) => setDiscount(e.target.value)}
            className="w-full rounded-xl border p-4"
          />

          <button
            onClick={saveCoupon}
            disabled={loading}
            className="w-full rounded-full bg-[#264653] py-4 text-white font-semibold"
          >
            {loading ? "Saving..." : "Save Coupon"}
          </button>

        </div>

      </div>

    </main>
  );
}

"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { supabase } from "@/src/lib/supabase";

type Coupon = {
  id: number;
  code: string;
  discount: number;
  active: boolean;
};

export default function CouponsPage() {
  const [coupons, setCoupons] = useState<Coupon[]>([]);

  useEffect(() => {
    loadCoupons();
  }, []);
  async function toggleCoupon(id: number, active: boolean) {
    const { error } = await supabase
      .from("coupons")
      .update({
        active: !active,
      })
      .eq("id", id);
  
    if (error) {
      alert(error.message);
      return;
    }
  
    loadCoupons();
  }
async function deleteCoupon(id: number) {
  const ok = confirm("Delete this coupon?");

  if (!ok) return;

  const { error } = await supabase
    .from("coupons")
    .delete()
    .eq("id", id);

  if (error) {
    alert(error.message);
    return;
  }

  loadCoupons();
}
  async function loadCoupons() {
    const { data, error } = await supabase
      .from("coupons")
      .select("*")
      .order("id", { ascending: false });

    if (error) {
      alert(error.message);
      return;
    }

    setCoupons(data || []);
  }

  return (
    <main className="min-h-screen bg-[#F8F5EF] p-8">
      <div className="mx-auto max-w-6xl">

        <div className="mb-8 flex items-center justify-between">
          <h1 className="text-4xl font-black text-[#264653]">
            Coupons
          </h1>

          <Link
            href="/admin/coupons/new"
            className="rounded-full bg-[#264653] px-6 py-3 font-semibold text-white"
          >
            Add Coupon
          </Link>
        </div>

        <div className="overflow-x-auto rounded-3xl bg-white shadow">

          <table className="min-w-full">

            <thead className="bg-[#264653] text-white">
              <tr>
                <th className="p-4">Code</th>
                <th>Discount</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {coupons.map((coupon) => (
                <tr
                  key={coupon.id}
                  className="border-b hover:bg-gray-50"
                >
                  <td className="p-4 text-center font-bold">
                    {coupon.code}
                  </td>

                  <td className="text-center">
                    {coupon.discount}%
                  </td>

                  <td className="text-center">
                    {coupon.active ? (
                      <span className="font-bold text-green-600">
                        Active
                      </span>
                    ) : (
                      <span className="font-bold text-red-500">
                        Disabled
                      </span>
                    )}
                  </td>

                  <td className="text-center">
                  
                    <div className="flex items-center justify-center gap-2">
                  
                      <button
                        onClick={() => toggleCoupon(coupon.id, coupon.active)}
                        className={`rounded-lg px-4 py-2 text-white ${
                          coupon.active
                            ? "bg-orange-500 hover:bg-orange-600"
                            : "bg-green-600 hover:bg-green-700"
                        }`}
                      >
                        {coupon.active ? "Disable" : "Enable"}
                      </button>
                  
                      <button
                        onClick={() => deleteCoupon(coupon.id)}
                        className="rounded-lg bg-red-500 px-4 py-2 text-white hover:bg-red-600"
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
);
}

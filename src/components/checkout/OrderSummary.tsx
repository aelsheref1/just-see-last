"use client";

import { CartItem } from "@/src/context/CartContext";

type Props = {
  cart: CartItem[];
  subtotal: number;
  discount: number;
  total: number;
  couponCode: string;
  setCouponCode: (value: string) => void;
  onApplyCoupon: () => void;
  loadingCoupon: boolean;
  onPlaceOrder: () => void;
};

export default function OrderSummary({
  cart,
  subtotal,
  discount,
  total,
  couponCode,
  setCouponCode,
  onApplyCoupon,
  loadingCoupon,
  onPlaceOrder,
}: Props) {
  return (
    <div className="rounded-3xl bg-white p-8 shadow">

      <h2 className="mb-6 text-2xl font-bold">
        Order Summary
      </h2>

      <div className="space-y-4">

        {cart.map((item) => (
          <div
            key={item.id}
            className="flex justify-between border-b pb-3"
          >
            <span>
              {item.name} × {item.quantity}
            </span>

            <span>
              EGP {item.price * item.quantity}
            </span>
          </div>
        ))}

      </div>

      <div className="mt-6">

        <input
          type="text"
          placeholder="Coupon Code"
          value={couponCode}
          onChange={(e) => setCouponCode(e.target.value)}
          className="w-full rounded-xl border p-3"
        />

        <button
          onClick={onApplyCoupon}
          disabled={loadingCoupon}
          className="mt-3 w-full rounded-xl bg-[#264653] py-3 text-white"
        >
          {loadingCoupon ? "Checking..." : "Apply Coupon"}
        </button>

      </div>

      <div className="mt-8 space-y-3">

        <div className="flex justify-between">
          <span>Subtotal</span>
          <span>EGP {subtotal}</span>
        </div>

        <div className="flex justify-between text-green-600">
          <span>Discount</span>
          <span>{discount}%</span>
        </div>

        <div className="flex justify-between text-2xl font-bold">
          <span>Total</span>
          <span className="text-[#2A9D8F]">
            EGP {total}
          </span>
        </div>

      </div>

      <button
        onClick={onPlaceOrder}
        className="mt-8 w-full rounded-full bg-[#264653] py-4 text-lg font-semibold text-white"
      >
        Place Order
      </button>

    </div>
  );
}

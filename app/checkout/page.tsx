"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import { supabase } from "@/src/lib/supabase";
import { useCart } from "@/src/context/CartContext";

import CheckoutForm from "@/src/components/checkout/CheckoutForm";
import OrderSummary from "@/src/components/checkout/OrderSummary";

export default function CheckoutPage() {
  const router = useRouter();

  const { cart, clearCart } = useCart();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [notes, setNotes] = useState("");
  const [couponCode, setCouponCode] = useState("");
  const [discount, setDiscount] = useState(0);
  const [loadingCoupon, setLoadingCoupon] = useState(false);

  const subtotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  
  const discountAmount =
    (subtotal * discount) / 100;
  
  const total = subtotal - discountAmount;
async function applyCoupon() {
  if (!couponCode.trim()) {
    alert("Please enter a coupon code.");
    return;
  }

  setLoadingCoupon(true);
if (cart.length === 0) {
  alert("Your cart is empty.");
  return;
}

if (
  !fullName ||
  !phone ||
  !address ||
  !city
) {
  alert("Please fill all required fields.");
  return;
}
  const { data, error } = await supabase
    .from("coupons")
    .select("*")
    .eq("code", couponCode.toUpperCase())
    .eq("active", true)
    .single();

  setLoadingCoupon(false);

  if (error || !data) {
    alert("Invalid or inactive coupon.");
    setDiscount(0);
    return;
  }

  setDiscount(data.discount);

  alert(`Coupon applied successfully (${data.discount}% OFF)`);
}
  async function placeOrder() {
    const { data, error } = await supabase
      .from("orders")
      .insert([
        {
          customer_name: fullName,
          customer_phone: phone,
          customer_address: `${address}, ${city}`,
          subtotal,
          discount: discountAmount,
          coupon_code: couponCode || null,
          total,
        },
      ])
      .select()
      .single();

    if (error) {
      alert(error.message);
      return;
    }const items = cart.map((item) => ({
      order_id: data.id,
      product_id: item.id,
      product_name: item.name,
      product_price: item.price,
      quantity: item.quantity,
      image: item.image,
    }));

    const { error: itemsError } = await supabase
      .from("order_items")
      .insert(items);

    if (itemsError) {
      alert(itemsError.message);
      return;
    }
for (const item of cart) {
  const { data: product } = await supabase
    .from("products")
    .select("stock")
    .eq("id", item.id)
    .single();

  if (product) {
    await supabase
      .from("products")
      .update({
        stock: product.stock - item.quantity,
      })
      .eq("id", item.id);
  }
}
    clearCart();

    router.push(`/order-success?id=${data.id}`);
  }

  return (
    <main className="min-h-screen bg-[#F8F5EF] p-6">

      <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-2">

        <CheckoutForm
          fullName={fullName}
          setFullName={setFullName}
          email={email}
          setEmail={setEmail}
          phone={phone}
          setPhone={setPhone}
          address={address}
          setAddress={setAddress}
          city={city}
          setCity={setCity}
          notes={notes}
          setNotes={setNotes}
        /><OrderSummary
          cart={cart}
          subtotal={subtotal}
          discount={discount}
          total={total}
          couponCode={couponCode}
          setCouponCode={setCouponCode}
          onApplyCoupon={applyCoupon}
          loadingCoupon={loadingCoupon}
          onPlaceOrder={placeOrder}
        />

      </div>

    </main>
  );
}

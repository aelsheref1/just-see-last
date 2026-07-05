"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import { supabase } from "@/src/lib/supabase";
import { useCart } from "@/src/context/CartContext";

import CheckoutForm from "@/src/components/checkout/CheckoutForm";
import OrderSummary from "@/src/components/checkout/OrderSummary";

import LensConfigurator from "@/src/components/lenses/LensConfigurator";
import PrescriptionForm from "@/src/components/prescription/PrescriptionForm";
import {
  uploadPrescription,
  savePrescription,
} from "@/src/services/prescriptions";
export default function CheckoutPage() {
  const router = useRouter();

  const { cart, clearCart } = useCart();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [notes, setNotes] = useState("");
  const [prescription, setPrescription] = useState<any>(null);

  const [lensPrice, setLensPrice] = useState(0);
  const [lensData, setLensData] = useState<any>(null);
  const [couponCode, setCouponCode] = useState("");
  const [discount, setDiscount] = useState(0);
  const [loadingCoupon, setLoadingCoupon] = useState(false);

  const subtotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  
  const discountAmount =
    (subtotal * discount) / 100;
  
  const total = subtotal + lensPrice - discountAmount;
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

    lens_price: lensPrice,

    total,

    coupon_code: couponCode || null,
  },
])
      
      .select()
      .single();

    if (error) {
      alert(error.message);
      return;
    }if (prescription) {
      let uploadUrl: string | null = null;
    
      if (prescription.mode === "upload" && prescription.file) {
        uploadUrl = await uploadPrescription(
          prescription.file
        );
      }
    
      await savePrescription({
        order_id: data.id,
    
        upload_url: uploadUrl,
    
        od_sph: prescription.od_sph,
        od_cyl: prescription.od_cyl,
        od_axis: prescription.od_axis,
        od_add: prescription.od_add,
    
        os_sph: prescription.os_sph,
        os_cyl: prescription.os_cyl,
        os_axis: prescription.os_axis,
        os_add: prescription.os_add,
    
        pd: prescription.pd,
    
        prism: prescription.prism,
        base_direction: prescription.base_direction,
    
        notes: prescription.notes,
      });
    }
    if (lensData) {
      const { error: lensError } = await supabase
        .from("order_lenses")
        .insert([
          {
            order_id: data.id,
            lens_type_id: lensData.typeId,
            lens_index_id: lensData.indexId,
            coatings: lensData.coatings,
            price: lensPrice,
          },
        ]);
    
      if (lensError) {
        alert(lensError.message);
        return;
      }
    }
    const items = cart.map((item) => ({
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
        /
       >
<LensConfigurator
  onChange={(price, data) => {
    setLensPrice(price);
    setLensData(data);
  }}
/>
       
<PrescriptionForm
  onSubmit={async (data) => {
    setPrescription(data);
  }}
/>
       
       <OrderSummary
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

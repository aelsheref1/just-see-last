import { supabase } from "@/src/lib/supabase";

export async function getCoupons() {
  const { data, error } = await supabase
    .from("coupons")
    .select("*")
    .order("id", { ascending: false });

  if (error) throw error;

  return data || [];
}

export async function getCoupon(code: string) {
  const { data, error } = await supabase
    .from("coupons")
    .select("*")
    .eq("code", code.toUpperCase())
    .eq("active", true)
    .single();

  if (error) return null;

  return data;
}

export async function createCoupon(coupon: {
  code: string;
  discount: number;
}) {
  const { error } = await supabase
    .from("coupons")
    .insert([
      {
        code: coupon.code.toUpperCase(),
        discount: coupon.discount,
        active: true,
      },
    ]);

  if (error) throw error;
}

export async function toggleCoupon(
  id: number,
  active: boolean
) {
  const { error } = await supabase
    .from("coupons")
    .update({
      active: !active,
    })
    .eq("id", id);

  if (error) throw error;
}

export async function deleteCoupon(id: number) {
  const { error } = await supabase
    .from("coupons")
    .delete()
    .eq("id", id);

  if (error) throw error;
}

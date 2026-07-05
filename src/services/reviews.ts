import { supabase } from "@/src/lib/supabase";

export async function getReviews(productId: number) {
  const { data, error } = await supabase
    .from("reviews")
    .select("*")
    .eq("product_id", productId)
    .order("created_at", { ascending: false });

  if (error) throw error;

  return data || [];
}

export async function addReview(review: {
  product_id: number;
  customer_name: string;
  customer_phone: string;
  rating: number;
  comment: string;
}) {
  const { error } = await supabase
    .from("reviews")
    .insert([review]);

  if (error) throw error;
}

export async function deleteReview(id: number) {
  const { error } = await supabase
    .from("reviews")
    .delete()
    .eq("id", id);

  if (error) throw error;
}

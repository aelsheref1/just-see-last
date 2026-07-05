import { supabase } from "@/src/lib/supabase";

export type ProductVariant = {
  id?: number;
  product_id: number;
  color: string;
  size: string;
  lens_index: string;
  sku: string;
  barcode: string;
  price: number;
  stock: number;
};

export async function getVariants(productId: number) {
  const { data, error } = await supabase
    .from("product_variants")
    .select("*")
    .eq("product_id", productId)
    .order("id", { ascending: true });

  if (error) throw error;

  return data || [];
}

export async function addVariant(
  variant: ProductVariant
) {
  const { error } = await supabase
    .from("product_variants")
    .insert([variant]);

  if (error) throw error;
}

export async function updateVariant(
  id: number,
  variant: Partial<ProductVariant>
) {
  const { error } = await supabase
    .from("product_variants")
    .update(variant)
    .eq("id", id);

  if (error) throw error;
}

export async function deleteVariant(id: number) {
  const { error } = await supabase
    .from("product_variants")
    .delete()
    .eq("id", id);

  if (error) throw error;
}

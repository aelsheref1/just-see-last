import { supabase } from "@/src/lib/supabase";

export async function getVariantImages(variantId: number) {
  const { data, error } = await supabase
    .from("variant_images")
    .select("*")
    .eq("variant_id", variantId)
    .order("sort_order");

  if (error) throw error;

  return data || [];
}

export async function addVariantImage(
  variantId: number,
  imageUrl: string
) {
  const { error } = await supabase
    .from("variant_images")
    .insert([
      {
        variant_id: variantId,
        image_url: imageUrl,
      },
    ]);

  if (error) throw error;
}

export async function deleteVariantImage(id: number) {
  const { error } = await supabase
    .from("variant_images")
    .delete()
    .eq("id", id);

  if (error) throw error;
}

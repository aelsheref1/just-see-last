import { supabase } from "@/src/lib/supabase";

export async function uploadProductImage(
  file: File,
  productId: number,
  isMain = false,
  is360 = false,
  sortOrder = 0
) {
  const ext = file.name.split(".").pop();

  const fileName = `${productId}/${Date.now()}-${Math.random()
    .toString(36)
    .substring(2)}.${ext}`;

  const { error: uploadError } = await supabase.storage
    .from("products")
    .upload(fileName, file);

  if (uploadError) throw uploadError;

  const { data } = supabase.storage
    .from("products")
    .getPublicUrl(fileName);

  const { error } = await supabase
    .from("product_images")
    .insert({
      product_id: productId,
      image_url: data.publicUrl,
      is_main: isMain,
      is_360: is360,
      sort_order: sortOrder,
    });

  if (error) throw error;

  return data.publicUrl;
}

export async function getProductImages(productId: number) {
  const { data, error } = await supabase
    .from("product_images")
    .select("*")
    .eq("product_id", productId)
    .order("sort_order", { ascending: true });

  if (error) throw error;

  return data || [];
}

export async function deleteProductImage(id: number) {
  const { data, error } = await supabase
    .from("product_images")
    .select("image_url")
    .eq("id", id)
    .single();

  if (error) throw error;

  const imageUrl = data.image_url as string;

  const path = imageUrl.split("/products/")[1];

  if (path) {
    await supabase.storage
      .from("products")
      .remove([path]);
  }

  const { error: deleteError } = await supabase
    .from("product_images")
    .delete()
    .eq("id", id);

  if (deleteError) throw deleteError;
}

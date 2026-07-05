import { supabase } from "@/src/lib/supabase";

export async function getFrameMetadata(productId: number) {
  const { data, error } = await supabase
    .from("frame_metadata")
    .select("*")
    .eq("product_id", productId)
    .single();

  if (error) throw error;

  return data;
}

export async function saveFrameMetadata(data: any) {
  const { error } = await supabase
    .from("frame_metadata")
    .upsert(data, {
      onConflict: "product_id",
    });

  if (error) throw error;
}

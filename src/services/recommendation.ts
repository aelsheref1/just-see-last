import { supabase } from "@/src/lib/supabase";

export async function getAllFrames() {
  const { data, error } = await supabase
    .from("products")
    .select("*");

  if (error) throw error;

  return data || [];
}

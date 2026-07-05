import { supabase } from "@/src/lib/supabase";

export async function getLenses(category: string) {
  const { data, error } = await supabase
    .from("lenses")
    .select("*")
    .eq("category", category)
    .eq("active", true)
    .order("price");

  if (error) throw error;

  return data || [];
}

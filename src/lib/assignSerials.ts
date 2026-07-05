import { supabase } from "./supabase";

export async function assignSerials(orderId: number) {
  const { data: items } = await supabase
    .from("order_items")
    .select("*")
    .eq("order_id", orderId);

  if (!items) return;

  for (const item of items) {
    for (let i = 0; i < item.quantity; i++) {
      const { data: serial } = await supabase
        .from("inventory_serials")
        .select("*")
        .eq("product_id", item.product_id)
        .eq("status", "Available")
        .limit(1)
        .single();

      if (!serial) continue;

      await supabase
        .from("inventory_serials")
        .update({
          status: "Sold",
          order_id: orderId,
        })
        .eq("id", serial.id);

      await supabase
        .from("order_items")
        .update({
          serial_number: serial.serial_number,
        })
        .eq("id", item.id);
    }
  }
}

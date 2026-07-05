import { supabase } from "@/src/lib/supabase";

export async function deductOrderStock(orderId: number) {
  const { data: items, error: itemsError } = await supabase
    .from("order_items")
    .select("product_id, quantity")
    .eq("order_id", orderId);

  if (itemsError) throw itemsError;

  if (!items) return;

  for (const item of items) {
    const { data: product, error: productError } = await supabase
      .from("products")
      .select("stock")
      .eq("id", item.product_id)
      .single();

    if (productError) throw productError;

    const newStock = Math.max(0, product.stock - item.quantity);

    const { error: updateError } = await supabase
      .from("products")
      .update({
        stock: newStock,
      })
      .eq("id", item.product_id);

    if (updateError) throw updateError;
  }

  const { error: orderError } = await supabase
    .from("orders")
    .update({
      stock_deducted: true,
    })
    .eq("id", orderId);

  if (orderError) throw orderError;
}

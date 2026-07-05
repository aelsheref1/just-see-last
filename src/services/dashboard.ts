import { supabase } from "@/src/lib/supabase";

export async function getDashboardStats() {
  const { count: products } = await supabase
    .from("products")
    .select("*", {
      count: "exact",
      head: true,
    });

  const { count: orders } = await supabase
    .from("orders")
    .select("*", {
      count: "exact",
      head: true,
    });

  const { data: salesData } = await supabase
    .from("orders")
    .select("total,status");

  const { data: lowStock } = await supabase
    .from("products")
    .select("id,name,stock")
    .lte("stock", 5)
    .order("stock");

  let totalSales = 0;
  let pending = 0;

  salesData?.forEach((order) => {
    totalSales += order.total;

    if (order.status === "Pending") {
      pending++;
    }
  });

  return {
    products: products || 0,
    orders: orders || 0,
    sales: totalSales,
    pending,
    lowStock: lowStock || [],
  };
}

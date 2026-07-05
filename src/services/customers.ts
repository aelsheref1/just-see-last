import { supabase } from "@/src/lib/supabase";

export async function getCustomers() {
  const { data, error } = await supabase
    .from("orders")
    .select("*")
    .order("customer_name");

  if (error) throw error;

  return data || [];
}

export async function getCustomerOrders(
  phone: string
) {
  const { data, error } = await supabase
    .from("orders")
    .select("*")
    .eq("customer_phone", phone)
    .order("id", { ascending: false });

  if (error) throw error;

  return data || [];
}

export async function getCustomerStats(
  phone: string
) {
  const orders = await getCustomerOrders(phone);

  const totalOrders = orders.length;

  const totalSpent = orders.reduce(
    (sum: number, order: any) => sum + order.total,
    0
  );

  return {
    totalOrders,
    totalSpent,
  };
}

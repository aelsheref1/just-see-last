"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

import { supabase } from "@/src/lib/supabase";

import RoleGuard from "@/src/components/auth/RoleGuard";
import DashboardHeader from "@/src/components/admin/dashboard/DashboardHeader";
import QuickActions from "@/src/components/admin/dashboard/QuickActions";
import StatsCards from "@/src/components/admin/dashboard/StatsCards";
import SalesChart from "@/src/components/admin/dashboard/SalesChart";
import LatestOrders from "@/src/components/admin/dashboard/LatestOrders";
import LowStock from "@/src/components/admin/dashboard/LowStock";

type Product = {
  id: number;
  name: string;
  stock: number;
};

type Order = {
  id: number;
  customer_name: string;
  total: number;
  status: string;
};

export default function AdminPage() {
  const router = useRouter();

  const [products, setProducts] = useState(0);
  const [orders, setOrders] = useState(0);
  const [sales, setSales] = useState(0);

  const [pending, setPending] = useState(0);
  const [delivered, setDelivered] = useState(0);
  const [shipped, setShipped] = useState(0);

  const [todaySales, setTodaySales] = useState(0);
  const [todayOrdersCount, setTodayOrdersCount] = useState(0);

  const [averageOrder, setAverageOrder] = useState(0);

  const [lowStock, setLowStock] = useState<Product[]>([]);
  const [recentOrders, setRecentOrders] = useState<Order[]>([]);

  async function logout() {
    await supabase.auth.signOut();
    router.push("/login");
  }useEffect(() => {
    loadDashboard();
  }, []);

  async function loadDashboard() {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const todayISO = today.toISOString();

    const { count: productsCount } = await supabase
      .from("products")
      .select("*", {
        count: "exact",
        head: true,
      });

    const {
      data: ordersData,
      count: ordersCount,
    } = await supabase
      .from("orders")
      .select("*", {
        count: "exact",
      });

    const { data: todayOrders } = await supabase
      .from("orders")
      .select("total,status")
      .gte("created_at", todayISO);

    setProducts(productsCount || 0);
    setOrders(ordersCount || 0);

    let totalSales = 0;
    let pendingOrders = 0;
    let deliveredOrders = 0;
    let shippedOrders = 0;

    if (ordersData) {
      (ordersData as Order[]).forEach((order) => {
        totalSales += order.total;

        if (order.status === "Pending") {
          pendingOrders++;
        }

        if (order.status === "Delivered") {
          deliveredOrders++;
        }

        if (order.status === "Shipped") {
          shippedOrders++;
        }
      });
    }

    setSales(totalSales);
    setPending(pendingOrders);
    setDelivered(deliveredOrders);
    setShipped(shippedOrders);

    let todayTotal = 0;

    todayOrders?.forEach((order) => {
      todayTotal += order.total;
    });

    setTodaySales(todayTotal);
    setTodayOrdersCount(todayOrders?.length || 0);

    if (ordersCount && ordersCount > 0) {
      setAverageOrder(
        Math.round(totalSales / ordersCount)
      );
    }

    const { data: lowStockProducts } = await supabase
      .from("products")
      .select("id,name,stock")
      .lte("stock", 5)
      .order("stock", {
        ascending: true,
      });

    setLowStock(
      (lowStockProducts as Product[]) || []
    );

    const { data: recent } = await supabase
      .from("orders")
      .select("id,customer_name,total,status")
      .order("id", {
        ascending: false,
      })
      .limit(5);

    setRecentOrders(
      (recent as Order[]) || []
    );
  }return (
    <RoleGuard roles={["admin", "manager"]}>
      <main className="min-h-screen bg-[#F8F5EF] p-8">

        <div className="mx-auto max-w-7xl">

          <DashboardHeader onLogout={logout} />

          <QuickActions />

          <StatsCards
            products={products}
            orders={orders}
            sales={sales}
            pending={pending}
            todayOrders={todayOrdersCount}
            todaySales={todaySales}
            delivered={delivered}
            shipped={shipped}
            averageOrder={averageOrder}
          />

          <div className="mb-10 rounded-3xl bg-white p-6 shadow">

            <SalesChart
              data={[
                1200,
                1800,
                1500,
                2600,
                3200,
                2800,
                sales,
              ]}
            />

          </div>

          <LatestOrders
            orders={recentOrders}
          />

          <LowStock
            products={lowStock}
          /><div className="grid gap-6 md:grid-cols-2">

            <Link
              href="/admin/products"
              className="rounded-3xl bg-white p-8 shadow transition hover:shadow-xl"
            >
              <h2 className="text-2xl font-bold">
                Products
              </h2>

              <p className="mt-3 text-gray-500">
                Manage Products
              </p>
            </Link>

            <Link
              href="/admin/orders"
              className="rounded-3xl bg-white p-8 shadow transition hover:shadow-xl"
            >
              <h2 className="text-2xl font-bold">
                Orders
              </h2>

              <p className="mt-3 text-gray-500">
                View Orders
              </p>
            </Link>

          </div>

        </div>

      </main>
    </RoleGuard>
  );
}

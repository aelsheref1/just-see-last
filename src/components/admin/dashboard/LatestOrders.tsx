"use client";

import Link from "next/link";

type Order = {
  id: number;
  customer_name: string;
  total: number;
  status: string;
};

type Props = {
  orders: Order[];
};

export default function LatestOrders({
  orders,
}: Props) {
  return (
    <div className="mb-10 rounded-3xl bg-white p-6 shadow">

      <h2 className="mb-6 text-2xl font-bold text-[#264653]">
        Latest Orders
      </h2>

      <div className="space-y-3">

        {orders.map((order) => (

          <div
            key={order.id}
            className="flex items-center justify-between rounded-xl border p-4"
          >

            <div>

              <p className="font-bold">
                #{order.id} - {order.customer_name}
              </p>

              <p className="text-sm text-gray-500">
                {order.status}
              </p>

            </div>

            <div className="text-right">

              <p className="font-bold text-[#2A9D8F]">
                EGP {order.total}
              </p>

              <Link
                href={`/admin/orders/${order.id}`}
                className="text-sm font-semibold text-blue-600 hover:underline"
              >
                View →
              </Link>

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}

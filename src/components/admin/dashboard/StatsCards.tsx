type Props = {
  products: number;
  orders: number;
  sales: number;
  pending: number;
  todayOrders: number;
  todaySales: number;
  delivered: number;
  shipped: number;
  averageOrder: number;
};

export default function StatsCards({
  products,
  orders,
  sales,
  pending,
  todayOrders,
  todaySales,
  delivered,
  shipped,
  averageOrder,
}: Props) {
  return (
    <div className="mb-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">

      <Card title="Products" value={products} color="text-[#264653]" />

      <Card title="Orders" value={orders} color="text-[#264653]" />

      <Card title="Total Sales" value={`EGP ${sales}`} color="text-[#2A9D8F]" />

      <Card title="Pending Orders" value={pending} color="text-orange-500" />

      <Card title="Today's Orders" value={todayOrders} color="text-blue-600" />

      <Card title="Today's Sales" value={`EGP ${todaySales}`} color="text-green-600" />

      <Card title="Delivered Orders" value={delivered} color="text-green-600" />

      <Card title="Shipped Orders" value={shipped} color="text-blue-600" />

      <Card title="Average Order" value={`EGP ${averageOrder}`} color="text-purple-600" />

    </div>
  );
}

function Card({
  title,
  value,
  color,
}: {
  title: string;
  value: string | number;
  color: string;
}) {
  return (
    <div className="rounded-3xl bg-white p-6 shadow">

      <p className="text-gray-500">
        {title}
      </p>

      <h2 className={`mt-2 text-4xl font-black ${color}`}>
        {value}
      </h2>

    </div>
  );
}

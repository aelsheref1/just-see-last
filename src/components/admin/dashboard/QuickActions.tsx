import Link from "next/link";

export default function QuickActions() {
  return (
    <div className="mb-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">

      <Link
        href="/admin/products/new"
        className="rounded-xl bg-[#2A9D8F] p-5 text-center font-bold text-white"
      >
        Add Product
      </Link>

      <Link
        href="/admin/inventory"
        className="rounded-xl bg-[#264653] p-5 text-center font-bold text-white"
      >
        Add Stock
      </Link>

      <Link
        href="/admin/orders"
        className="rounded-xl bg-orange-500 p-5 text-center font-bold text-white"
      >
        Orders
      </Link>

      <Link
        href="/admin/users"
        className="rounded-xl bg-purple-600 p-5 text-center font-bold text-white"
      >
        Users
      </Link>

    </div>
  );
}

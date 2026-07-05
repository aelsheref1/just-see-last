"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function AdminSidebar() {
  const pathname = usePathname();

  const role =
    typeof window !== "undefined"
      ? localStorage.getItem("userRole")
      : null;

  const links = [
    {
      href: "/admin",
      title: "Dashboard",
      roles: ["admin", "manager"],
    },
    {
      href: "/admin/products",
      title: "Products",
      roles: ["admin", "manager"],
    },
    {
      href: "/admin/orders",
      title: "Orders",
      roles: ["admin", "manager", "seller"],
    },
    {
      href: "/admin/inventory",
      title: "Inventory",
      roles: ["admin", "inventory"],
    },
    {
      href: "/admin/users",
      title: "Users",
      roles: ["admin"],
    },
  ];

  return (
    <aside className="w-64 min-h-screen bg-[#264653] text-white p-6">

      <h1 className="mb-10 text-3xl font-black">
        JUST SEE
      </h1>

      <nav className="space-y-3">

        {links
          .filter((link) =>
            role ? link.roles.includes(role) : false
          )
          .map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`block rounded-xl px-4 py-3 transition ${
                pathname === link.href
                  ? "bg-[#2A9D8F]"
                  : "hover:bg-[#355d63]"
              }`}
            >
              {link.title}
            </Link>
          ))}

      </nav>

    </aside>
  );
}

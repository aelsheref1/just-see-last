"use client";

import { useState } from "react";
import Link from "next/link";
import { Search, ShoppingBag, Heart, Menu, X } from "lucide-react";
import MobileMenu from "./MobileMenu";
import { useCart } from "@/src/context/CartContext";

export default function Header() {
  const [open, setOpen] = useState(false);

  const { cart } = useCart();

  const cartCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <>
      <header className="sticky top-0 z-50 bg-white/90 backdrop-blur border-b">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-5 py-4">

          <Link
            href="/"
            className="text-2xl font-black tracking-wider text-[#284B52]"
          >
            JUST SEE
          </Link>

          <nav className="hidden md:flex gap-8 font-medium">
            <Link href="/">Home</Link>
            <Link href="/shop">Shop</Link>
            <Link href="#">Collections</Link>
            <Link href="#">About</Link>
            <Link href="#">Contact</Link>
          </nav>

          <div className="flex items-center gap-4">

            <button>
              <Search size={22} />
            </button>

            <button>
              <Heart size={22} />
            </button>

            <Link href="/cart" className="relative">
              <ShoppingBag size={22} />

              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-xs text-white">
                  {cartCount}
                </span>
              )}
            </Link>

            <button
              className="md:hidden"
              onClick={() => setOpen(!open)}
            >
              {open ? <X size={24} /> : <Menu size={24} />}
            </button>

          </div>

        </div>
      </header>

      <MobileMenu open={open} />
    </>
  );
}

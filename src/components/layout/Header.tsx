"use client";

import Link from "next/link";
import { useState } from "react";
import {
  Search,
  ShoppingBag,
  Heart,
  Menu,
  X,
} from "lucide-react";

import { useCart } from "@/src/context/CartContext";
import { useWishlist } from "@/src/context/WishlistContext";
import MobileMenu from "./MobileMenu";

export default function Header() {
  const [open, setOpen] = useState(false);

  const { cart } = useCart();
  const { wishlist } = useWishlist();

  return (
    <>
      <header className="sticky top-0 z-50 border-b bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">

          <Link href="/" className="text-2xl font-black tracking-wider text-[#264653]">
            JUST SEE
          </Link>

          <nav className="hidden gap-8 font-medium md:flex">
            <Link href="/">Home</Link>
          
            <Link href="/shop">Shop</Link>
           <Link href="/about">About</Link>
            <Link href="/track-order">Track Order</Link>
          
            <Link href="/wishlist">Wishlist</Link>
          
            <Link href="/cart">Cart</Link>
          </nav>

          <div className="flex items-center gap-4">

            <Link href="/shop">
              <Search size={22} />
            </Link>

            <Link href="/wishlist" className="relative">
              <Heart size={22} />

              {wishlist.length > 0 && (
                <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-xs text-white">
                  {wishlist.length}
                </span>
              )}
            </Link>

            <Link href="/cart" className="relative">
              <ShoppingBag size={22} />

              {cart.length > 0 && (
                <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-xs text-white">
                  {cart.length}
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

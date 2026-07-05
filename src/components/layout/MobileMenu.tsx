"use client";

import Link from "next/link";

type Props = {
  open: boolean;
};

export default function MobileMenu({ open }: Props) {
  if (!open) return null;

  return (
    <div className="border-t bg-white md:hidden">

      <nav className="flex flex-col gap-5 p-5 text-lg font-medium">

        <Link href="/" className="hover:text-[#284B52]">
          Home
        </Link>

        <Link href="/shop" className="hover:text-[#284B52]">
          Shop
        </Link>

        <Link href="/track-order" className="hover:text-[#284B52]">
          Track Order
        </Link>

        <Link href="/wishlist" className="hover:text-[#284B52]">
          Wishlist
        </Link>

        <Link href="/contact" className="hover:text-[#284B52]">
          Contact
        </Link>

      </nav>

    </div>
  );
}

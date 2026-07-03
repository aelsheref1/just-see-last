"use client";

import Link from "next/link";

type Props = {
  open: boolean;
  onClose: () => void;
};

export default function MobileMenu({ open, onClose }: Props) {
  return (
    <div
      className={`fixed inset-0 z-50 transition ${
        open ? "visible" : "invisible"
      }`}
    >
      <div
        className={`absolute inset-0 bg-black/40 transition ${
          open ? "opacity-100" : "opacity-0"
        }`}
        onClick={onClose}
      />

      <aside
        className={`absolute left-0 top-0 h-full w-72 bg-[#F8F5F0] p-6 shadow-xl transition-transform ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <h2 className="mb-8 text-3xl font-bold text-[#2A4C51]">
          JUST SEE
        </h2>

        <nav className="flex flex-col gap-6 text-lg">
          <Link href="/" onClick={onClose}>Home</Link>
          <Link href="/shop" onClick={onClose}>Shop</Link>
          <Link href="/collections" onClick={onClose}>Collections</Link>
          <Link href="/about" onClick={onClose}>About</Link>
          <Link href="/contact" onClick={onClose}>Contact</Link>
        </nav>
      </aside>
    </div>
  );
}

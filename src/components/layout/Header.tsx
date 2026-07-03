"use client";

import Link from "next/link";
import { Menu, Search, ShoppingBag, User } from "lucide-react";
import { useState } from "react";
import Container from "./Container";
import MobileMenu from "./MobileMenu";

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-neutral-200 bg-[#F8F5F0]/90 backdrop-blur">
        <Container>
          <div className="flex h-16 items-center justify-between">

            {/* Mobile Menu */}
            <button
              className="md:hidden"
              onClick={() => setOpen(true)}
            >
              <Menu size={26} />
            </button>

            {/* Logo */}
            <Link
              href="/"
              className="text-3xl font-bold tracking-widest text-[#2A4C51]"
            >
              JS
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden items-center gap-8 md:flex">
              <Link href="/">Home</Link>
              <Link href="/shop">Shop</Link>
              <Link href="/collections">Collections</Link>
              <Link href="/about">About</Link>
              <Link href="/contact">Contact</Link>
            </nav>

            {/* Right Icons */}
            <div className="flex items-center gap-4">
              <button>
                <Search size={22} />
              </button>

              <button>
                <ShoppingBag size={22} />
              </button>

              <button className="hidden md:block">
                <User size={22} />
              </button>
            </div>
          </div>
        </Container>
      </header>

      <MobileMenu
        open={open}
        onClose={() => setOpen(false)}
      />
    </>
  );
}

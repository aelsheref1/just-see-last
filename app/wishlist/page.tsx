"use client";

import Image from "next/image";
import Link from "next/link";
import { useWishlist } from "@/src/context/WishlistContext";

export default function WishlistPage() {
  const { wishlist, removeFromWishlist } = useWishlist();

  return (
    <main className="min-h-screen bg-[#F8F5EF] px-5 py-10">
      <div className="mx-auto max-w-7xl">
        <h1 className="mb-8 text-4xl font-black text-[#264653]">
          My Wishlist
        </h1>

        {wishlist.length === 0 ? (
          <div className="rounded-3xl bg-white p-12 text-center shadow">
            <h2 className="text-2xl font-bold">
              Wishlist is empty
            </h2>

            <Link
              href="/shop"
              className="mt-6 inline-block rounded-full bg-[#264653] px-8 py-3 text-white"
            >
              Go Shopping
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-4">
            {wishlist.map((item) => (
              <div
                key={item.id}
                className="rounded-3xl bg-white p-5 shadow"
              >
                <div className="relative h-56">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    className="object-contain"
                  />
                </div>

                <h2 className="mt-4 text-xl font-bold">
                  {item.name}
                </h2>

                <p className="mt-2 text-2xl font-bold text-[#2A9D8F]">
                  EGP {item.price}
                </p>

                <button
                  onClick={() => removeFromWishlist(item.id)}
                  className="mt-5 w-full rounded-full bg-red-500 py-3 text-white"
                >
                  Remove
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}

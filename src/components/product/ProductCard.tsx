"use client";

import Image from "next/image";
import Link from "next/link";
import { ShoppingCart } from "lucide-react";
import { useCart } from "@/src/context/CartContext";

type Product = {
  id: number;
  name: string;
  price: number;
  image: string;
  stock: number;
};

export default function ProductCard({
  product,
}: {
  product: Product;
}) {
  const { addToCart } = useCart();

  function handleAdd(e: React.MouseEvent<HTMLButtonElement>) {
    e.preventDefault();
    e.stopPropagation();

    console.log("ADD", product);

    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      stock: product.stock,
    });
  }

  return (
    <Link href={`/product/${product.id}`}>
      <div className="group overflow-hidden rounded-3xl bg-white shadow-md hover:shadow-xl transition">

        <div className="relative h-56 bg-white">
          <Image
            src={product.image || "/placeholder.png"}
            alt={product.name}
            fill
            className="object-contain transition duration-300 group-hover:scale-105"
          />
            
        </div>

        <div className="p-5">
          <h3 className="text-xl font-bold">{product.name}</h3>

          <p className="mt-2 text-2xl font-bold text-[#2A9D8F]">
            EGP {product.price}
          </p>

          <button
            onClick={handleAdd}
            className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-[#264653] py-3 text-white"
          >
            <ShoppingCart size={18} />
            Add To Cart
          </button>
        </div>
      </div>
    </Link>
  );
}

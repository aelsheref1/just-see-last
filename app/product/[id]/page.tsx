"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useParams } from "next/navigation";

import { Heart } from "lucide-react";

import { supabase } from "@/src/lib/supabase";
import { useCart } from "@/src/context/CartContext";
import { useWishlist } from "@/src/context/WishlistContext";

import ReviewForm from "@/src/components/reviews/ReviewForm";
import ReviewsList from "@/src/components/reviews/ReviewsList";

type Product = {
  id: number;
  name: string;
  description: string;
  brand: string;
  category: string;
  image: string;
  price: number;
  stock: number;
};

type ProductImage = {
  id: number;
  image_url: string;
  is_main: boolean;
  sort_order: number;
};

export default function ProductPage() {
  const params = useParams();
  const id = Number(params.id);

  const { addToCart } = useCart();

  const {
    addToWishlist,
    removeFromWishlist,
    isInWishlist,
  } = useWishlist();

  const [product, setProduct] = useState<Product | null>(null);
  const [images, setImages] = useState<ProductImage[]>([]);
  const [selectedImage, setSelectedImage] = useState("");
  const [loading, setLoading] = useState(true);
useEffect(() => {
  loadProduct();
}, []);

 async function loadProduct() {
   const { data, error } = await supabase
     .from("products")
     .select("*")
     .eq("id", id)
     .single();
 
   if (error) {
     console.error(error);
     setLoading(false);
     return;
   }
 
   if (data) {
     setProduct(data as Product);
 
     const { data: gallery } = await supabase
       .from("product_images")
       .select("*")
       .eq("product_id", id)
       .order("sort_order");
 
     if (gallery && gallery.length > 0) {
       setImages(gallery as ProductImage[]);
       setSelectedImage(gallery[0].image_url);
     } else {
       setSelectedImage(data.image);
     }
   }
 
   setLoading(false);
 }

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center">
        Loading...
      </main>
    );
  }

  if (!product) {
    return (
      <main className="flex min-h-screen items-center justify-center">
        Product not found.
      </main>
    );
  }

  const liked = isInWishlist(product.id);
  return (
    <main className="min-h-screen bg-[#F8F5EF] px-5 py-10">

      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-2">

        <div className="rounded-3xl bg-white p-8 shadow">

          <div>
          
            <div className="relative h-[500px] overflow-hidden rounded-2xl">
          
       {selectedImage ? (
         <Image
           src={selectedImage}
           alt={product.name}
           fill
           className="object-contain"
         />
       ) : (
         <div className="flex h-full items-center justify-center">
           No Image
         </div>
       )}
          
            </div>
          
            {images.length > 0 && (
              <div className="mt-6 flex flex-wrap gap-3">
          
                {images.map((img) => (
                  <button
                    key={img.id}
                    onClick={() => setSelectedImage(img.image_url)}
                    className={`overflow-hidden rounded-xl border-2 ${
                      selectedImage === img.image_url
                        ? "border-[#2A9D8F]"
                        : "border-gray-200"
                    }`}
                  >
                    <Image
                      src={img.image_url}
                      alt=""
                      width={90}
                      height={90}
                      className="h-20 w-20 object-cover"
                    />
                  </button>
                ))}
          
              </div>
            )}
          
          </div>

        </div>

        <div className="rounded-3xl bg-white p-10 shadow">

          <p className="text-sm uppercase tracking-widest text-[#2A9D8F]">
            {product.brand}
          </p>

          <h1 className="mt-3 text-5xl font-black text-[#264653]">
            {product.name}
          </h1>

          <p className="mt-6 text-lg leading-8 text-gray-600">
            {product.description}
          </p>

          <p className="mt-6">
            <strong>Category:</strong> {product.category}
          </p><p className="mt-8 text-5xl font-black text-[#2A9D8F]">
            EGP {product.price}
          </p>

          <p
            className={`mt-4 font-bold ${
              product.stock > 0
                ? "text-green-600"
                : "text-red-500"
            }`}
          >
            {product.stock > 0
              ? `In Stock (${product.stock})`
              : "Out Of Stock"}
          </p>

          {product.stock > 0 ? (
            <div className="mt-10 flex gap-4">

              <button
                onClick={() =>
                  addToCart({
                    id: product.id,
                    name: product.name,
                    price: product.price,
                    image: selectedImage || product.image,
                    stock: product.stock,
                  })
                }
                className="flex-1 rounded-full bg-[#264653] py-4 text-lg font-semibold text-white transition hover:bg-[#1f3d47]"
              >
                Add To Cart
              </button>

              <button
                onClick={() =>
                  liked
                    ? removeFromWishlist(product.id)
                    : addToWishlist({
                        id: product.id,
                        name: product.name,
                        price: product.price,
                        image: selectedImage || product.image,
                      })
                }
                className="flex h-14 w-14 items-center justify-center rounded-full border"
              >
                <Heart
                  size={22}
                  fill={liked ? "#ef4444" : "none"}
                  color={liked ? "#ef4444" : "#111"}
                />
              </button>

            </div>
          ) : (
            <button
              disabled
              className="mt-10 w-full rounded-full bg-gray-400 py-4 text-lg font-semibold text-white"
            >
              Out Of Stock
            </button>
          )}

        </div>

      </div><div className="mx-auto mt-12 max-w-7xl">

        <ReviewForm
          productId={product.id}
          onAdded={loadProduct}
        />

        <div className="mt-10">
          <ReviewsList
            productId={product.id}
          />
        </div>

      </div>

    </main>
  );
}

"use client";

import { useEffect, useState } from "react";

import { supabase } from "@/src/lib/supabase";

import ProductCard from "@/src/components/product/ProductCard";
import SearchBar from "@/src/components/product/SearchBar";
import CategoryFilter from "@/src/components/product/CategoryFilter";
import SortSelect from "@/src/components/product/SortSelect";

type Product = {
  id: number;
  name: string;
  price: number;
  image: string;
  category: string;
  stock: number;
};

export default function ShopPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("default");

  useEffect(() => {
    async function loadProducts() {
      const { data, error } = await supabase
        .from("products")
        .select("*");

      if (!error && data) {
        setProducts(data as Product[]);
      }

      setLoading(false);
    }

    loadProducts();
  }, []);

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === "All" ||
      product.category === category;

    return matchesSearch && matchesCategory;
  });

  const sortedProducts = [...filteredProducts];

  switch (sort) {
    case "low":
      sortedProducts.sort((a, b) => a.price - b.price);
      break;

    case "high":
      sortedProducts.sort((a, b) => b.price - a.price);
      break;

    case "name":
      sortedProducts.sort((a, b) =>
        a.name.localeCompare(b.name)
      );
      break;

    default:
      break;
  }

  return (
    <main className="min-h-screen bg-[#F8F5EF]">
      <section className="mx-auto max-w-7xl px-5 py-12">

        <div className="mb-10 text-center">
          <h1 className="text-5xl font-black text-[#264653]">
            Shop
          </h1>

          <p className="mt-4 text-lg text-gray-600">
            Discover our premium eyewear collection.
          </p>
        </div>

        <SearchBar
          search={search}
          setSearch={setSearch}
        />

        <CategoryFilter
          category={category}
          setCategory={setCategory}
        />

        <SortSelect
          sort={sort}
          setSort={setSort}
        />

        {loading ? (
          <p className="py-20 text-center text-xl">
            Loading...
          </p>
        ) : sortedProducts.length === 0 ? (
          <div className="rounded-3xl bg-white p-10 text-center shadow">
            <h2 className="text-2xl font-bold text-[#264653]">
              No products found
            </h2>

            <p className="mt-3 text-gray-500">
              Try another search or category.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {sortedProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
              />
            ))}
          </div>
        )}

      </section>
    </main>
  );
}

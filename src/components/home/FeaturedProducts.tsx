import ProductGrid from "@/src/components/product/ProductGrid";

export default function FeaturedProducts() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-10">
          Featured Collection
        </h2>

        <ProductGrid />
      </div>
    </section>
  );
}

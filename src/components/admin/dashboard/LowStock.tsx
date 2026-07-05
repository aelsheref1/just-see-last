type Product = {
  id: number;
  name: string;
  stock: number;
};

type Props = {
  products: Product[];
};

export default function LowStock({ products }: Props) {
  return (
    <div className="mb-10 rounded-3xl bg-white p-6 shadow">

      <h2 className="mb-5 text-2xl font-bold text-[#264653]">
        Low Stock Alert
      </h2>

      {products.length === 0 ? (

        <p className="text-green-600">
          All products have good stock.
        </p>

      ) : (

        <div className="space-y-3">

          {products.map((product) => (

            <div
              key={product.id}
              className="flex justify-between rounded-xl border p-4"
            >

              <span>{product.name}</span>

              <span className="font-bold text-red-500">
                {product.stock} Left
              </span>

            </div>

          ))}

        </div>

      )}

    </div>
  );
}

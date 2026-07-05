"use client";

import { useEffect, useState } from "react";

import {
  addVariant,
  deleteVariant,
  getVariants,
  ProductVariant,
} from "@/src/services/productVariants";

type Props = {
  productId: number;
};

export default function VariantManager({
  productId,
}: Props) {
  const [variants, setVariants] = useState<ProductVariant[]>([]);

  const [color, setColor] = useState("");
  const [colorHex, setColorHex] = useState("#000000");
  const [size, setSize] = useState("");
  const [lens, setLens] = useState("");
  const [price, setPrice] = useState("");
  const [stock, setStock] = useState("");

  useEffect(() => {
    loadVariants();
  }, []);

  async function loadVariants() {
    const data = await getVariants(productId);
    setVariants(data as ProductVariant[]);
  }

  async function save() {
    await addVariant({
      product_id: productId,
      color,
      size,
      lens_index: lens,
      sku: "",
      barcode: "",
      price: Number(price),
      stock: Number(stock),
      color_hex: colorHex,
      image_url: "",
      is_default: false,
    });

    setColor("");
    setSize("");
    setLens("");
    setPrice("");
    setStock("");

    loadVariants();
  }

  async function remove(id: number) {
    await deleteVariant(id);
    loadVariants();
  }

  return (
    <div className="mt-10 rounded-2xl border p-6">

      <h2 className="mb-6 text-2xl font-bold">
        Product Variants
      </h2>

      <div className="grid gap-4 md:grid-cols-5">

        <input
          placeholder="Color"
          value={color}
          onChange={(e) => setColor(e.target.value)}
          className="rounded-xl border p-3"
        />
        <input
          type="color"
          value={colorHex}
          onChange={(e) => setColorHex(e.target.value)}
          className="h-12 w-full rounded-xl border"
        />

        <input
          placeholder="Size"
          value={size}
          onChange={(e) => setSize(e.target.value)}
          className="rounded-xl border p-3"
        />

        <input
          placeholder="Lens"
          value={lens}
          onChange={(e) => setLens(e.target.value)}
          className="rounded-xl border p-3"
        />

        <input
          placeholder="Price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          className="rounded-xl border p-3"
        />

        <input
          placeholder="Stock"
          value={stock}
          onChange={(e) => setStock(e.target.value)}
          className="rounded-xl border p-3"
        />

      </div>

      <button
        onClick={save}
        className="mt-5 rounded-full bg-[#264653] px-6 py-3 text-white"
      >
        Add Variant
      </button>

      <div className="mt-8 space-y-3">

        {variants.map((item) => (

          <div
            key={item.id}
            className="flex items-center justify-between rounded-xl border p-4"
          >

            <div>
              <div className="flex items-center gap-3">
              
                <div
                  className="h-6 w-6 rounded-full border"
                  style={{
                    background: item.color_hex,
                  }}
                />
              
                <strong>{item.color}</strong>
              
              </div>

              {" | "}

              {item.size}

              {" | "}

              {item.lens_index}

              {" | "}

              EGP {item.price}

              {" | "}

              Stock {item.stock}
            </div>

            <button
              onClick={() => remove(item.id!)}
              className="rounded-lg bg-red-600 px-4 py-2 text-white"
            >
              Delete
            </button>

          </div>

        ))}

      </div>

    </div>
  );
}

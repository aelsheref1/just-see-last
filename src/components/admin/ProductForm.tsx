"use client";

import { useState } from "react";

type Props = {
  onSubmit: (data: {
    name: string;
    price: number;
    description: string;
    brand: string;
    stock: number;
    category: string;
    featured: boolean;
  }) => void;
};

export default function ProductForm({
  onSubmit,
}: Props) {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] =
    useState("");
  const [brand, setBrand] =
    useState("JUST SEE");
  const [stock, setStock] = useState("0");
  const [category, setCategory] =
    useState("Sunglasses");
  const [featured, setFeatured] =
    useState(false);

  function submit() {
    onSubmit({
      name,
      price: Number(price),
      description,
      brand,
      stock: Number(stock),
      category,
      featured,
    });
  }

  return (
    <div className="space-y-5">

      <input
        placeholder="Product Name"
        value={name}
        onChange={(e) =>
          setName(e.target.value)
        }
        className="w-full rounded-xl border p-4"
      />

      <input
        type="number"
        placeholder="Price"
        value={price}
        onChange={(e) =>
          setPrice(e.target.value)
        }
        className="w-full rounded-xl border p-4"
      />

      <textarea
        rows={5}
        placeholder="Description"
        value={description}
        onChange={(e) =>
          setDescription(e.target.value)
        }
        className="w-full rounded-xl border p-4"
      />

      <input
        placeholder="Brand"
        value={brand}
        onChange={(e) =>
          setBrand(e.target.value)
        }
        className="w-full rounded-xl border p-4"
      />

      <input
        type="number"
        placeholder="Stock"
        value={stock}
        onChange={(e) =>
          setStock(e.target.value)
        }
        className="w-full rounded-xl border p-4"
      />

      <select
        value={category}
        onChange={(e) =>
          setCategory(e.target.value)
        }
        className="w-full rounded-xl border p-4"
      >
        <option value="Sunglasses">
          Sunglasses
        </option>

        <option value="Optical">
          Optical
        </option>

      </select>

      <label className="flex items-center gap-3">

        <input
          type="checkbox"
          checked={featured}
          onChange={(e) =>
            setFeatured(e.target.checked)
          }
        />

        Featured Product

      </label>

      <button
        onClick={submit}
        className="w-full rounded-full bg-[#264653] py-4 font-bold text-white"
      >
        Continue
      </button>

    </div>
  );
}

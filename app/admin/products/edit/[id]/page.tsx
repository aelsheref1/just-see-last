"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { supabase } from "@/src/lib/supabase";
import VariantManager from "@/src/components/admin/VariantManager";

import {
  getFrameMetadata,
  saveFrameMetadata,
} from "@/src/services/frameMetadata";

export default function EditProductPage() {
  const { id } = useParams();
  const router = useRouter();

  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [image, setImage] = useState("");
  const [category, setCategory] = useState("Sunglasses");
  const [stock, setStock] = useState("");
  const [loading, setLoading] = useState(true);
const [tab, setTab] = useState<
  "general" | "frame"
>("general");

const [frame, setFrame] = useState({
  eye_size: "",
  bridge_size: "",
  temple_length: "",
  frame_width: "",
  lens_height: "",
  weight: "",
  material: "",
  gender: "",
  frame_shape: "",
  rim_type: "",
  frame_style: "",
});
  useEffect(() => {
    async function loadProduct() {
      const { data } = await supabase
        .from("products")
        .select("*")
        .eq("id", id)
        .single();

      if (data) {
        setName(data.name);
        setPrice(String(data.price));
        setImage(data.image);
        setCategory(data.category);
        setStock(String(data.stock));
      }

      setLoading(false);
    }

    loadProduct();const metadata = await getFrameMetadata(
      Number(id)
    );
    
    if (metadata) {
      setFrame({
        eye_size: metadata.eye_size ?? "",
        bridge_size: metadata.bridge_size ?? "",
        temple_length:
          metadata.temple_length ?? "",
        frame_width:
          metadata.frame_width ?? "",
        lens_height:
          metadata.lens_height ?? "",
        weight:
          metadata.weight ?? "",
        material:
          metadata.material ?? "",
        gender:
          metadata.gender ?? "",
        frame_shape:
          metadata.frame_shape ?? "",
        rim_type:
          metadata.rim_type ?? "",
        frame_style:
          metadata.frame_style ?? "",
      });
    }
    
  }, [id]);

  async function updateProduct() {
    const { error } = await supabase
      .from("products")
      .update({
        name,
        price: Number(price),
        image,
        category,
        stock: Number(stock),
})
      .eq("id", id);
await saveFrameMetadata({

  product_id: Number(id),

  eye_size: Number(frame.eye_size),

  bridge_size: Number(frame.bridge_size),

  temple_length: Number(frame.temple_length),

  frame_width: Number(frame.frame_width),

  lens_height: Number(frame.lens_height),

  weight: Number(frame.weight),

  material: frame.material,

  gender: frame.gender,

  frame_shape: frame.frame_shape,

  rim_type: frame.rim_type,

  frame_style: frame.frame_style,

});
    if (error) {
      alert(error.message);
      return;
    }

    router.push("/admin/products");
  }

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center">
        Loading...
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#F8F5EF] p-6">

      <div className="mx-auto max-w-xl rounded-3xl bg-white p-8 shadow">

        <h1 className="mb-8 text-4xl font-black text-[#264653]">
          Edit Product
        </h1>

        <div className="space-y-5">

          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full rounded-xl border p-4"
          />

          <input
            type="number"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            className="w-full rounded-xl border p-4"
          />
          <input
            type="number"
            placeholder="Stock"
            value={stock}
            onChange={(e) => setStock(e.target.value)}
            className="w-full rounded-xl border p-4"
          />

          <input
            value={image}
            onChange={(e) => setImage(e.target.value)}
            className="w-full rounded-xl border p-4"
          />

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full rounded-xl border p-4"
          >
            <option>Sunglasses</option>
            <option>Optical</option>
          </select>
          <div className="space-y-2">
          
            <label className="font-semibold">
              Stock
            </label>
          
            <div className="flex items-center gap-3">
          
              <button
                type="button"
                onClick={() => setStock(String(Math.max(0, Number(stock) - 1)))}
                className="h-12 w-12 rounded-xl bg-red-500 text-2xl text-white"
              >
                -
              </button>
          
              <input
                type="number"
                value={stock}
                onChange={(e) => setStock(e.target.value)}
                className="flex-1 rounded-xl border p-4 text-center text-xl font-bold"
              />
          
              <button
                type="button"
                onClick={() => setStock(String(Number(stock) + 1))}
                className="h-12 w-12 rounded-xl bg-green-600 text-2xl text-white"
              >
                +
              </button>
          
            </div>
          
          </div>
<hr className="my-8" />

<h2 className="text-2xl font-bold text-[#264653]">
  Frame Specifications
</h2>

<div className="grid grid-cols-2 gap-4">

  <input
    placeholder="Eye Size"
    value={frame.eye_size}
    onChange={(e)=>
      setFrame({
        ...frame,
        eye_size:e.target.value,
      })
    }
    className="rounded-xl border p-4"
  />

  <input
    placeholder="Bridge Size"
    value={frame.bridge_size}
    onChange={(e)=>
      setFrame({
        ...frame,
        bridge_size:e.target.value,
      })
    }
    className="rounded-xl border p-4"
  />

  <input
    placeholder="Temple Length"
    value={frame.temple_length}
    onChange={(e)=>
      setFrame({
        ...frame,
        temple_length:e.target.value,
      })
    }
    className="rounded-xl border p-4"
  />

  <input
    placeholder="Frame Width"
    value={frame.frame_width}
    onChange={(e)=>
      setFrame({
        ...frame,
        frame_width:e.target.value,
      })
    }
    className="rounded-xl border p-4"
  />

  <input
    placeholder="Lens Height"
    value={frame.lens_height}
    onChange={(e)=>
      setFrame({
        ...frame,
        lens_height:e.target.value,
      })
    }
    className="rounded-xl border p-4"
  />

  <input
    placeholder="Weight"
    value={frame.weight}
    onChange={(e)=>
      setFrame({
        ...frame,
        weight:e.target.value,
      })
    }
    className="rounded-xl border p-4"
  />

</div>
          <button
            onClick={updateProduct}
            className="w-full rounded-full bg-[#264653] py-4 text-white"
          >
            Save Changes
          </button>
<VariantManager productId={Number(id)} />
        </div>

      </div>

    </main>
  );
}

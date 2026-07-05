"use client";

import { useEffect, useState } from "react";
import { getLenses } from "@/src/services/lenses";

type Lens = {
  id: number;
  name: string;
  category: string;
  price: number;
};

type Props = {
  onChange: (price: number, data: any) => void;
};

export default function LensConfigurator({
  onChange,
}: Props) {
  const [types, setTypes] = useState<Lens[]>([]);
  const [indexes, setIndexes] = useState<Lens[]>([]);
  const [coatings, setCoatings] = useState<Lens[]>([]);

  const [typeId, setTypeId] = useState("");
  const [indexId, setIndexId] = useState("");
  const [selectedCoatings, setSelectedCoatings] = useState<number[]>([]);

  useEffect(() => {
    load();
  }, []);

  async function load() {
    setTypes(await getLenses("Type") as Lens[]);
    setIndexes(await getLenses("Index") as Lens[]);
    setCoatings(await getLenses("Coating") as Lens[]);
  }

  useEffect(() => {
    let total = 0;

    const t = types.find((x) => x.id === Number(typeId));
    const i = indexes.find((x) => x.id === Number(indexId));

    if (t) total += Number(t.price);
    if (i) total += Number(i.price);

    coatings.forEach((c) => {
      if (selectedCoatings.includes(c.id)) {
        total += Number(c.price);
      }
    });

    onChange(total, {
      typeId,
      indexId,
      coatings: selectedCoatings,
    });

  }, [typeId, indexId, selectedCoatings]);

  return (
    <div className="rounded-3xl bg-white p-6 shadow mt-8">

      <h2 className="text-2xl font-bold mb-6">
        Lens Options
      </h2>

      <select
        value={typeId}
        onChange={(e) => setTypeId(e.target.value)}
        className="mb-4 w-full rounded-xl border p-3"
      >
        <option value="">Lens Type</option>

        {types.map((item) => (
          <option key={item.id} value={item.id}>
            {item.name} (+EGP {item.price})
          </option>
        ))}
      </select>

      <select
        value={indexId}
        onChange={(e) => setIndexId(e.target.value)}
        className="mb-6 w-full rounded-xl border p-3"
      >
        <option value="">Lens Index</option>

        {indexes.map((item) => (
          <option key={item.id} value={item.id}>
            {item.name} (+EGP {item.price})
          </option>
        ))}
      </select>

      <div className="space-y-3">

        {coatings.map((item) => (

          <label
            key={item.id}
            className="flex items-center gap-3"
          >

            <input
              type="checkbox"
              checked={selectedCoatings.includes(item.id)}
              onChange={(e) => {

                if (e.target.checked) {
                  setSelectedCoatings([
                    ...selectedCoatings,
                    item.id,
                  ]);
                } else {
                  setSelectedCoatings(
                    selectedCoatings.filter(
                      (x) => x !== item.id
                    )
                  );
                }

              }}
            />

            {item.name}

            (+EGP {item.price})

          </label>

        ))}

      </div>

    </div>
  );
}

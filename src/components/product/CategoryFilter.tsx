"use client";

interface Props {
  category: string;
  setCategory: (value: string) => void;
}

const categories = [
  "All",
  "Sunglasses",
  "Optical",
];

export default function CategoryFilter({
  category,
  setCategory,
}: Props) {
  return (
    <div className="mb-8 flex flex-wrap gap-3">

      {categories.map((item) => (

        <button
          key={item}
          onClick={() => setCategory(item)}
          className={`rounded-full px-5 py-3 font-semibold transition ${
            category === item
              ? "bg-[#264653] text-white"
              : "border bg-white hover:border-[#264653]"
          }`}
        >
          {item}
        </button>

      ))}

    </div>
  );
}




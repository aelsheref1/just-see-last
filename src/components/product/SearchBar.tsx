"use client";

interface Props {
  search: string;
  setSearch: (value: string) => void;
}

export default function SearchBar({
  search,
  setSearch,
}: Props) {
  return (
    <div className="mb-8">

      <input
        type="text"
        placeholder="Search glasses..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="
          w-full
          rounded-2xl
          border
          border-gray-300
          bg-white
          px-5
          py-4
          text-lg
          outline-none
          transition
          focus:border-[#264653]
          focus:ring-2
          focus:ring-[#264653]/20
        "
      />

    </div>
  );
}

"use client";

interface Props {
  sort: string;
  setSort: (value: string) => void;
}

export default function SortSelect({
  sort,
  setSort,
}: Props) {
  return (
    <div className="mb-8 flex justify-end">

      <select
        value={sort}
        onChange={(e) => setSort(e.target.value)}
        className="rounded-xl border bg-white px-4 py-3 font-medium outline-none"
      >
        <option value="default">
          Default
        </option>

        <option value="low">
          Price: Low to High
        </option>

        <option value="high">
          Price: High to Low
        </option>

        <option value="name">
          Name A-Z
        </option>

      </select>

    </div>
  );
}

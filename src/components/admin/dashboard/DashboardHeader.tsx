"use client";

type Props = {
  onLogout: () => void;
};

export default function DashboardHeader({
  onLogout,
}: Props) {
  return (
    <div className="mb-10 flex items-center justify-between">

      <h1 className="text-4xl font-black text-[#264653]">
        Admin Dashboard
      </h1>

      <button
        onClick={onLogout}
        className="rounded-full bg-red-600 px-6 py-3 font-semibold text-white hover:bg-red-700"
      >
        Logout
      </button>

    </div>
  );
}

"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { supabase } from "@/src/lib/supabase";
import Barcode from "react-barcode";
import { QRCodeSVG } from "qrcode.react";
import Link from "next/link";

type Serial = {
  id: number;
  serial_number: string;
  status: string;
  order_id: number | null;
  created_at: string;
};

export default function InventoryDetailsPage() {
  const { id } = useParams();

  const [serials, setSerials] = useState<Serial[]>([]);
const [search, setSearch] = useState("");
  useEffect(() => {
    loadSerials();
  }, []);

  async function loadSerials() {
    const { data } = await supabase
      .from("inventory_serials")
      .select("*")
      .eq("product_id", id)
      .order("id", { ascending: false });

    setSerials((data as Serial[]) || []);
  }

  return (
    <main className="min-h-screen bg-[#F8F5EF] p-8">
      <div className="mx-auto max-w-6xl">

        <h1 className="mb-8 text-4xl font-black text-[#264653]">
          Product Serials
        </h1>

        <div className="rounded-3xl bg-white p-6 shadow">
        <input
          type="text"
          placeholder="Search serial..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="mb-6 w-full rounded-xl border p-4"
        />

          <table className="w-full">

            <thead>

              <tr className="border-b">
<th className="p-4 text-left">
  Print
</th>
                <th className="p-4 text-left">
                  Serial
                </th>

                <th className="p-4 text-left">
                  Status
                </th>

                <th className="p-4 text-left">
                  Order
                </th>

              </tr>

            </thead>

            <tbody>

              {serials
                .filter((serial) =>
                  serial.serial_number
                    .toLowerCase()
                    .includes(search.toLowerCase())
                )
                .map((serial) => (

                <tr
                  key={serial.id}
                  className="border-b"
                >

                  <td className="p-4">
                  
                    <p className="mb-3 font-mono font-bold">
                      {serial.serial_number}
                    </p>
                  
                    <Barcode
                      value={serial.serial_number}
                      width={1.3}
                      height={40}
                      fontSize={12}
                      displayValue={false}
                    />
                  
                    <div className="mt-3">
                      <QRCodeSVG
                        value={serial.serial_number}
                        size={60}
                      />
                    </div>
                  
                  </td>

                 <td className="p-4">
                 
                   <span
                     className={`rounded-full px-3 py-1 text-sm font-semibold text-white ${
                       serial.status === "Available"
                         ? "bg-green-600"
                         : serial.status === "Sold"
                         ? "bg-red-600"
                         : "bg-yellow-500"
                     }`}
                   >
                     {serial.status}
                   </span>
                 
                 </td>

                  <td className="p-4">
                    {serial.order_id || "-"}
                  </td>

<td className="p-4">

  <Link
    href={`/admin/serial/${serial.id}`}
    className="rounded-lg bg-[#264653] px-4 py-2 text-white"
  >
    Print
  </Link>

</td>
                </tr>

              ))}

            </tbody>

          </table>

        </div>

      </div>
    </main>
  );
}

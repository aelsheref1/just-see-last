"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { supabase } from "@/src/lib/supabase";
import Barcode from "react-barcode";
import { QRCodeSVG } from "qrcode.react";

type Serial = {
  id: number;
  serial_number: string;
  status: string;
};

export default function PrintSerialPage() {
  const { id } = useParams();
  const [serial, setSerial] = useState<Serial | null>(null);

  useEffect(() => {
    loadSerial();
  }, []);

  async function loadSerial() {
    const { data } = await supabase
      .from("inventory_serials")
      .select("*")
      .eq("id", id)
      .single();

    if (data) {
      setSerial(data as Serial);
    }
  }

  if (!serial) {
    return <main className="p-10">Loading...</main>;
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-gray-100">

      <div className="rounded-3xl bg-white p-10 shadow">

        <h1 className="text-center text-3xl font-black text-[#264653]">
          JUST SEE
        </h1>

        <p className="mt-6 text-center font-mono font-bold">
          {serial.serial_number}
        </p>

        <div className="mt-6 flex justify-center">
          <Barcode
            value={serial.serial_number}
            displayValue={false}
          />
        </div>

        <div className="mt-6 flex justify-center">
          <QRCodeSVG
            value={serial.serial_number}
            size={120}
          />
        </div>

        <button
          onClick={() => window.print()}
          className="mt-8 w-full rounded-xl bg-[#264653] py-3 font-semibold text-white"
        >
          Print Label
        </button>

      </div>

    </main>
  );
}

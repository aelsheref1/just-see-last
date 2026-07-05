"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/src/lib/supabase";

type Customer = {
  customer_name: string;
  customer_phone: string;
  customer_address: string;
};

export default function CustomersPage() {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    loadCustomers();
  }, []);

  async function loadCustomers() {
    const { data, error } = await supabase
      .from("orders")
      .select("customer_name,customer_phone,customer_address")
      .order("customer_name");

    if (error) {
      alert(error.message);
      return;
    }

    setCustomers(data || []);
  }const filteredCustomers = customers.filter((customer) =>
    customer.customer_name
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <main className="min-h-screen bg-[#F8F5EF] p-8">

      <div className="mx-auto max-w-7xl">

        <h1 className="mb-8 text-4xl font-black text-[#264653]">
          Customers
        </h1>

        <input
          type="text"
          placeholder="Search customer..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="mb-6 w-full rounded-xl border p-4"
        />

        <div className="overflow-x-auto rounded-3xl bg-white shadow">

          <table className="min-w-full">

            <thead className="bg-[#264653] text-white">

              <tr>
                <th className="p-4">Name</th>
                <th>Phone</th>
                <th>Address</th>
              </tr>

            </thead>

            <tbody>

              {filteredCustomers.map((customer, index) => (
                <tr
                  key={index}
                  className="border-b hover:bg-gray-50"
                >
                  <td className="p-4 text-center">
                    {customer.customer_name}
                  </td>

                  <td className="text-center">
                    {customer.customer_phone}
                  </td>

                  <td className="text-center">
                    {customer.customer_address}
                  </td>
                </tr>
              ))}            </tbody>

          </table>

        </div>

      </div>

    </main>
  );
}

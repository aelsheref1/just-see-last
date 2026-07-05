"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/src/lib/supabase";
import RoleGuard from "@/src/components/auth/RoleGuard";

type User = {
  id: number;
  email: string;
  role: string;
  active: boolean;
};

export default function UsersPage() {
  const [users, setUsers] = useState<User[]>([]);

  useEffect(() => {
    loadUsers();
  }, []);

  async function loadUsers() {
    const { data } = await supabase
      .from("admin_users")
      .select("*")
      .order("id");

    setUsers((data as User[]) || []);
  }

  async function toggleUser(id: number, active: boolean) {
    await supabase
      .from("admin_users")
      .update({
        active: !active,
      })
      .eq("id", id);

    loadUsers();
  }

  return (
    <RoleGuard roles={["admin"]}>
      <main className="min-h-screen bg-[#F8F5EF] p-8">

        <div className="mx-auto max-w-6xl">

          <h1 className="mb-8 text-4xl font-black text-[#264653]">
            Users
          </h1>

          <div className="rounded-3xl bg-white p-6 shadow">

            <table className="w-full">

              <thead>
                <tr>
                  <th>Email</th>
                  <th>Role</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>

                {users.map((user) => (

                  <tr
                    key={user.id}
                    className="border-b text-center"
                  >

                    <td className="p-4">
                      {user.email}
                    </td>

                    <td>

                      <select
                        value={user.role}
                        onChange={async (e) => {
                          await supabase
                            .from("admin_users")
                            .update({
                              role: e.target.value,
                            })
                            .eq("id", user.id);

                          loadUsers();
                        }}
                        className="rounded-lg border p-2"
                      >
                        <option value="admin">Admin</option>
                        <option value="manager">Manager</option>
                        <option value="seller">Seller</option>
                        <option value="inventory">Inventory</option>
                      </select>

                    </td>

                    <td>
                      {user.active ? "✅ Active" : "❌ Disabled"}
                    </td>

                    <td>

                      <button
                        onClick={() =>
                          toggleUser(
                            user.id,
                            user.active
                          )
                        }
                        className="rounded-lg bg-[#264653] px-4 py-2 text-white"
                      >
                        {user.active ? "Disable" : "Enable"}
                      </button>

                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>

        </div>

      </main>
    </RoleGuard>
  );
}

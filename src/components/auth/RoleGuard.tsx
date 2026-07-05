"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/src/lib/supabase";

type Props = {
  roles: string[];
  children: React.ReactNode;
};

export default function RoleGuard({
  roles,
  children,
}: Props) {
  const router = useRouter();

  const [loading, setLoading] = useState(true);
  const [allowed, setAllowed] = useState(false);

  useEffect(() => {
    checkRole();
  }, []);

  async function checkRole() {
    const {
      data: { session },
    } = await supabase.auth.getSession();

    if (!session) {
      router.replace("/login");
      return;
    }

    const { data: admin } = await supabase
      .from("admin_users")
      .select("role,active")
      .eq("email", session.user.email)
      .single();

    if (!admin || !admin.active) {
      await supabase.auth.signOut();
      router.replace("/login");
      return;
    }

    if (!roles.includes(admin.role)) {
      router.replace("/admin");
      return;
    }

    setAllowed(true);
    setLoading(false);
  }

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center">
        Loading...
      </main>
    );
  }

  if (!allowed) {
    return null;
  }

  return <>{children}</>;
}

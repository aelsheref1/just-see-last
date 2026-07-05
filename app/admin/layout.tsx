"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/src/lib/supabase";
import AdminSidebar from "@/src/components/admin/layout/AdminSidebar";


export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function checkUser() {
      const {
        data: { session },
      } = await supabase.auth.getSession();

      if (!session) {
        router.replace("/login");
        return;
      }

      const { data: admin } = await supabase
        .from("admin_users")
        .select("*")
        .eq("email", session.user.email)
        .eq("active", true)
        .single();
      
      if (!admin) {
        await supabase.auth.signOut();
        alert("Access denied.");
        router.replace("/login");
        return;
      }
localStorage.setItem("userRole", admin.role);
      setLoading(false);
    }

    checkUser();
  }, [router]);

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center">
        Loading...
      </main>
    );
  }

 return (
   <div className="flex min-h-screen">
 
     <AdminSidebar />
 
     <div className="flex-1">
       {children}
     </div>
 
   </div>
 );
}

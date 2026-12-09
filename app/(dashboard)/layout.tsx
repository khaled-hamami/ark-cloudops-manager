"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/auth-context";
import { Sidebar } from "@/components/sidebar";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) router.push("/login");
  }, [loading, user, router]);

  return (
    <div className="flex min-h-screen">
      {user && <Sidebar />}
      {/* children are always rendered, but invisible until we know the user is logged in */}
      <main className={`flex-1 p-8 ${user ? "" : "invisible"}`}>
        {children}
      </main>
    </div>
  );
}

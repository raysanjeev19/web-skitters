"use client";

import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation"; // ✅ App Router router
import { useEffect } from "react";
import AdminPanel from "@/components/AdminPanel";

export default function AdminPage() {
  const { data: session, status } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (status === "loading") return;

    if (!session) {
      router.push("/api/auth/signin");
    } else if (session.user.role !== "admin") {
      router.push("/dashboard");
    }
  }, [session, status, router]);

  if (status === "loading") {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-lg">Loading...</div>
      </div>
    );
  }

  if (!session || session.user.role !== "admin") {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-lg text-red-500">
          Access Denied – Admin Only
        </div>
      </div>
    );
  }

  return <AdminPanel currentUser={session.user} isDarkMode={false} />;
}

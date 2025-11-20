"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";

// app/auth/layout.jsx
export default function AuthLayout({ children }) {
  const router = useRouter();
  const auth = useAuth();

  // ✅ DEMO MODE: Redirect to chat if already authenticated
  useEffect(() => {
    if (!auth?.loading) {
      const token = localStorage.getItem("laqtaha_token");
      if (token) {
        router.replace("/chat");
      }
    }
  }, [auth?.loading, router]);

  // Don't show auth pages if already logged in
  if (auth?.loading) {
    return <div>Loading...</div>;
  }

  return (
    <div >
      {children}
    </div>
  );
}

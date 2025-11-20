"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Sidebar from "./chat/components/Sidebar/Sidebar";
import ChatHeader from "./chat/components/ChatHeader/ChatHeader";
import styles from "./mainLayout.module.css";
import { useAuth } from "@/context/AuthContext";

export default function PagesLayout({ children }) {
  const router = useRouter();
  const auth = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(true);

  // ✅ DEMO MODE: Redirect to login if not authenticated
  useEffect(() => {
    if (!auth?.loading) {
      const token = localStorage.getItem("laqtaha_token");
      if (!token) {
        router.replace("/login");
      }
    }
  }, [auth?.loading, router]);

  // Show loading while checking auth
  if (auth?.loading) {
    return <div className={styles.mainLayout}>Loading...</div>;
  }

  const toggleSidebar = () => setSidebarOpen((v) => !v);

  return (
    <div className={styles.mainLayout}>
      {/* نمرر الحالة والفنكشن */}
      <Sidebar isOpen={sidebarOpen} onToggle={toggleSidebar} />

      <div className={styles.contentArea}>
        {/* نخلي ChatHeader يقدر يقفل/يفتح الـ Sidebar */}
        <ChatHeader onToggleSidebar={toggleSidebar} />
        <main className={styles.pageContent}>{children}</main>
      </div>
    </div>
  );
}

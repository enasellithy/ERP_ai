"use client";

import { useAuthStore } from "@/contexts/auth";
import { useTranslation } from "@/hooks/useTranslation";
import { Sidebar, Navbar } from "@/components/layout/Sidebar";
import { useEffect } from "react";

interface DashboardLayoutProps {
  children: React.ReactNode;
}

export default function DashboardLayout({ children }: DashboardLayoutProps) {
  const { user, logout, locale, setLocale, isAuthenticated, initialize } =
    useAuthStore();
  const { t, setLocale: _setLocale } = useTranslation();

  useEffect(() => {
    initialize();
    if (locale !== "en" && locale !== "ar") {
      document.documentElement.dir = "ltr";
    } else {
      document.documentElement.dir = locale === "ar" ? "rtl" : "ltr";
      document.documentElement.lang = locale;
    }
  }, [locale, initialize]);

  if (!isAuthenticated) {
    return null;
  }

  const handleLocaleChange = (val: "en" | "ar") => {
    setLocale(val);
    _setLocale(val);
    document.documentElement.dir = val === "ar" ? "rtl" : "ltr";
    document.documentElement.lang = val;
  };

  return (
    <div className="flex h-screen">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Navbar user={user} onLogout={logout} onLocaleChange={handleLocaleChange} />
        <main className="flex-1 overflow-y-auto p-6 bg-background">{children}</main>
      </div>
    </div>
  );
}

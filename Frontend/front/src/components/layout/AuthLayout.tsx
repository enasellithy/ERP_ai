"use client";

import { useAuthStore } from "@/contexts/auth";
import { useTranslation } from "@/hooks/useTranslation";
import { useEffect } from "react";
import DashboardLayout from "@/components/layout/DashboardLayout";

interface AuthLayoutProps {
  children: React.ReactNode;
}

export default function AuthLayout({ children }: AuthLayoutProps) {
  const { isAuthenticated, initialize } = useAuthStore();
  const { t, locale } = useTranslation();

  useEffect(() => {
    initialize();
    document.documentElement.dir = locale === "ar" ? "rtl" : "ltr";
    document.documentElement.lang = locale;
  }, [locale, initialize]);

  if (isAuthenticated) {
    return <DashboardLayout>{children}</DashboardLayout>;
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <div className="w-full max-w-md bg-card border rounded-xl p-6 shadow-sm">
        {children}
      </div>
    </div>
  );
}

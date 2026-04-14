"use client";

import { ReactNode, useEffect, useState } from "react";
import { Sidebar } from "./sidebar";
import { useAuth } from "@/lib/auth-context";
import { LogOut, Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";

interface DashboardLayoutProps {
  children: ReactNode;
  activeItem: string;
  onItemClick: (id: string) => void;
  pageTitle: string;
}

export function DashboardLayout({
  children,
  activeItem,
  onItemClick,
  pageTitle,
}: DashboardLayoutProps) {
  const { logout } = useAuth();
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Header */}
      <header className="border-b bg-muted/30 px-4 py-2 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <img src="/icon.svg" alt="Logo" className="w-6 h-6" />
          <span className="text-sm font-medium text-foreground">
            @TrungTrinhCoffee
          </span>
        </div>
        <div className="flex items-center gap-4">
          <button
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="flex items-center justify-center w-8 h-8 rounded-full text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
            title="Đổi giao diện"
          >
            {mounted && theme === "dark" ? (
              <Sun className="w-5 h-5" />
            ) : (
              <Moon className="w-5 h-5" />
            )}
          </button>

          <button
            onClick={() => void logout()}
            className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            Đăng xuất
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex-1 flex">
        <Sidebar activeItem={activeItem} onItemClick={onItemClick} />

        <main className="flex-1 p-4">
          <fieldset className="border border-foreground/30 h-full rounded">
            <legend className="ml-4 px-2 text-sm text-foreground">
              {pageTitle}
            </legend>
            <div className="p-4 h-full">{children}</div>
          </fieldset>
        </main>
      </div>

      {/* Footer */}
      <footer className="border-t bg-muted/30 px-4 py-2">
        <div className="h-4" />
      </footer>
    </div>
  );
}

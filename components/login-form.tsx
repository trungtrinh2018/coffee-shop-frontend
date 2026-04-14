"use client";

import React from "react";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuth } from "@/lib/auth-context";

interface LoginFormProps {
  onLoginSuccess: () => void;
}

export function LoginForm({ onLoginSuccess }: LoginFormProps) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { login } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!username || !password) {
      setError("Vui lòng nhập đầy đủ thông tin");
      return;
    }

    try {
      setIsSubmitting(true);
      const success = await login(username, password);
      if (success) {
        onLoginSuccess();
      } else {
        setError("Đăng nhập không thành công");
      }
    } finally {
      setIsSubmitting(false);
    }
  };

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
      </header>

      {/* Main Content */}
      <main className="flex-1 flex flex-col items-center justify-center p-8">
        <h1 className="text-4xl font-bold text-purple-600 mb-12 tracking-wide">
          ĐĂNG NHẬP
        </h1>

        <form onSubmit={handleSubmit} className="w-full max-w-md space-y-8">
          <div className="flex items-center gap-4">
            <Label htmlFor="username" className="w-32 text-foreground">
              Tên đăng nhập:
            </Label>
            <Input
              id="username"
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="flex-1 border-foreground/50"
              disabled={isSubmitting}
            />
          </div>

          <div className="flex items-center gap-4">
            <Label htmlFor="password" className="w-32 text-foreground">
              Mật khẩu:
            </Label>
            <Input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="flex-1 border-foreground/50"
              disabled={isSubmitting}
            />
          </div>

          {error && (
            <p className="text-destructive text-center text-sm">{error}</p>
          )}

          <div className="flex justify-center pt-4">
            <Button
              type="submit"
              variant="outline"
              className="px-8 border-foreground/50 text-foreground hover:bg-muted bg-transparent"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Đang đăng nhập..." : "Đăng nhập"}
            </Button>
          </div>
        </form>
      </main>

      {/* Footer */}
      <footer className="border-t bg-muted/30 px-4 py-2">
        <div className="h-4" />
      </footer>
    </div>
  );
}

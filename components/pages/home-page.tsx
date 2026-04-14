"use client"

import { useAuth } from "@/lib/auth-context"

export function HomePage() {
  const { user } = useAuth()
  const isAdmin = user?.role === "admin"

  return (
    <div
      className={`h-full flex flex-col items-center justify-center rounded ${
        isAdmin ? "bg-cyan-200" : "bg-gray-300"
      }`}
    >
      <h1
        className={`text-4xl md:text-5xl font-light mb-16 ${
          isAdmin ? "text-rose-400" : "text-muted-foreground"
        }`}
      >
        XIN CHÀO, {user?.username} !
      </h1>

      {/* Smiley face */}
      <div className="flex flex-col items-center">
        <div className="flex gap-8 mb-4">
          <div
            className={`w-4 h-4 rounded-full ${
              isAdmin ? "bg-cyan-400" : "bg-gray-100"
            }`}
          />
          <div
            className={`w-4 h-4 rounded-full ${
              isAdmin ? "bg-cyan-400" : "bg-gray-100"
            }`}
          />
        </div>
        <div
          className={`w-24 h-12 border-b-4 rounded-b-full ${
            isAdmin ? "border-cyan-400" : "border-gray-100"
          }`}
        />
      </div>
    </div>
  )
}

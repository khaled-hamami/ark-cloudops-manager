"use client";
import { createContext, useContext, useEffect, useState } from "react";
import { api } from "@/lib/api";
import type { User } from "@/types";

// TEMPORARY: fake login while the backend has no /auth/login.
// Set to false after Phase 2.
const MOCK_AUTH = true;

type AuthContextType = {
  user: User | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
};

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  logout: () => Promise<void>;

  // on page load, restore the user saved in localStorage
  useEffect(() => {
    const saved = localStorage.getItem("user");
    if (saved) setUser(JSON.parse(saved));
    setLoading(false);
  }, []);

  async function login(email: string, password: string) {
    let data: { user: User };
    if (MOCK_AUTH) {
      const role = email.startsWith("admin")
        ? "ADMIN"
        : email.startsWith("devops")
          ? "DEVOPS"
          : "VIEWER";
      data = { user: { id: 1, email, fullName: email.split("@")[0], role } };
    } else {
      data = await api("/auth/login", {
        method: "POST",
        body: JSON.stringify({ email, password }),
      });
    }

    localStorage.setItem("user", JSON.stringify(data.user)); // only the user info, no token
    setUser(data.user);
  }

  async function logout() {
    if (!MOCK_AUTH) {
      await api("/auth/logout", { method: "POST" }).catch(() => {});
    }
    localStorage.removeItem("user");
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
}

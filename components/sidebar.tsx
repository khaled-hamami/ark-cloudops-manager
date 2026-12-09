"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "@/context/auth-context";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ThemeToggle } from "@/components/theme-toggle";
import type { Role } from "@/types";

const ALL: Role[] = ["ADMIN", "DEVOPS", "VIEWER"];

const links: { href: string; label: string; roles: Role[] }[] = [
  { href: "/dashboard", label: "Dashboard", roles: ALL },
  { href: "/projects", label: "Projects", roles: ALL },
  { href: "/servers", label: "Servers", roles: ALL },
  { href: "/applications", label: "Applications", roles: ALL },
  { href: "/alerts", label: "Alerts", roles: ALL },
  { href: "/users", label: "Users", roles: ["ADMIN"] },
];

export function Sidebar() {
  const { user, logout } = useAuth();
  const pathname = usePathname();
  const router = useRouter();

  if (!user) return null;

  async function handleLogout() {
    await logout();
    router.push("/login");
  }

  return (
    <aside className="w-60 border-r p-4 flex flex-col gap-4">
      <h2 className="text-xl font-bold">Ark</h2>

      <nav className="flex flex-col gap-1 flex-1">
        {links
          .filter((l) => l.roles.includes(user.role))
          .map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`rounded-md px-3 py-2 text-sm hover:bg-accent ${
                pathname.startsWith(l.href) ? "bg-accent font-medium" : ""
              }`}
            >
              {l.label}
            </Link>
          ))}
      </nav>

      <div className="flex flex-col gap-2 border-t pt-4">
        <div className="text-sm">{user.fullName}</div>
        <Badge variant="secondary" className="w-fit">
          {user.role}
        </Badge>
        <div className="flex gap-2">
          <ThemeToggle />
          <Button variant="outline" onClick={handleLogout}>
            Logout
          </Button>
        </div>
      </div>
    </aside>
  );
}

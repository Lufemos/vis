import Link from "next/link";

import { signOut } from "@/app/auth/actions";
import { Brand } from "@/components/brand";

const nav = [
  { label: "Overview", icon: "⌂", active: true },
  { label: "Expenditure", icon: "↗" },
  { label: "Access pipeline", icon: "⇥" },
  { label: "Supply continuity", icon: "◈" },
  { label: "Operational waste", icon: "◎" },
];

export function DashboardShell({
  children,
  displayName,
  email,
}: {
  children: React.ReactNode;
  displayName: string;
  email: string;
}) {
  const initials = displayName
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <main className="dashboard-shell">
      <aside className="dashboard-sidebar">
        <Brand inverse />
        <nav aria-label="Workspace navigation">
          <span className="dashboard-nav__label">Workspace</span>
          {nav.map((item) => (
            <Link className={item.active ? "active" : ""} href={item.active ? "/dashboard" : "#"} key={item.label}>
              <span aria-hidden="true">{item.icon}</span>{item.label}
              {!item.active && <small>Soon</small>}
            </Link>
          ))}
        </nav>
        <div className="dashboard-sidebar__footer">
          <div className="dashboard-user">
            <span>{initials || "VI"}</span>
            <div><strong>{displayName}</strong><small>{email}</small></div>
          </div>
          <form action={signOut}><button type="submit">Sign out</button></form>
        </div>
      </aside>
      <section className="dashboard-main">{children}</section>
    </main>
  );
}

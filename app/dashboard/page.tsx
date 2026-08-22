import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";

import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { createClient } from "@/lib/supabase/server";

export const metadata: Metadata = { title: "Workspace" };

const moduleCards = [
  { label: "Expenditure", value: "€244.3M", detail: "Auditable source population", tone: "green" },
  { label: "Access pipeline", value: "116", detail: "CSE procedures in latest extract", tone: "blue" },
  { label: "Supply signals", value: "2,605", detail: "AIFA + EMA monitored records", tone: "amber" },
  { label: "Data coverage", value: "72.2%", detail: "Unresolved spend with exact AIC match", tone: "lime" },
];

export default async function DashboardPage() {
  if (!isSupabaseConfigured()) {
    return (
      <DashboardShell displayName="Prototype administrator" email="Supabase connection pending">
        <div className="dashboard-topbar"><div><small>VIS Pharma Compass</small><h1>Workspace setup</h1></div><span className="environment-badge">Prototype</span></div>
        <div className="setup-banner">
          <span>1</span>
          <div><strong>Connect Supabase to activate secure accounts</strong><p>The interface is ready. Add the project URL and publishable key to enable session protection, sign-up and sign-in.</p></div>
          <Link href="/">View public page</Link>
        </div>
        <DashboardContent />
      </DashboardShell>
    );
  }

  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/auth/sign-in");

  const displayName =
    (typeof user.user_metadata?.full_name === "string" && user.user_metadata.full_name) ||
    user.email?.split("@")[0] ||
    "VIS user";

  return (
    <DashboardShell displayName={displayName} email={user.email || ""}>
      <div className="dashboard-topbar">
        <div><small>VIS Pharma Compass</small><h1>Good morning, {displayName.split(" ")[0]}.</h1></div>
        <span className="environment-badge"><i /> Secure workspace</span>
      </div>
      <DashboardContent />
    </DashboardShell>
  );
}

function DashboardContent() {
  return (
    <>
      <div className="dashboard-intro"><div><span className="kicker">Governance overview</span><h2>Start from the pressure that matters.</h2></div><p>Current prototype evidence · updated 21 Aug 2026</p></div>
      <div className="dashboard-kpis">
        {moduleCards.map((card) => (
          <article className={`dashboard-kpi dashboard-kpi--${card.tone}`} key={card.label}>
            <div><span>{card.label}</span><i /></div>
            <strong>{card.value}</strong>
            <small>{card.detail}</small>
          </article>
        ))}
      </div>
      <div className="dashboard-grid">
        <article className="dashboard-panel dashboard-panel--wide">
          <div className="dashboard-panel__heading"><div><span>Expenditure trajectory</span><small>Illustrative prototype</small></div><button>Last 12 months⌄</button></div>
          <div className="dashboard-bars" aria-label="Illustrative monthly expenditure bars">
            {[54, 60, 57, 68, 63, 71, 76, 70, 81, 78, 88, 94].map((height, index) => (
              <div key={index}><span style={{ height: `${height}%` }} /><small>{["S", "O", "N", "D", "J", "F", "M", "A", "M", "J", "J", "A"][index]}</small></div>
            ))}
          </div>
          <div className="dashboard-panel__legend"><span><i className="legend-actual" />Observed</span><span><i className="legend-plan" />Plan threshold</span></div>
        </article>
        <article className="dashboard-panel">
          <div className="dashboard-panel__heading"><div><span>Priority signals</span><small>For review</small></div><button>View all</button></div>
          <div className="priority-list">
            <div><span className="priority-icon priority-icon--amber">!</span><p><strong>12 supply alerts</strong><small>Require local stock validation</small></p><em>High</em></div>
            <div><span className="priority-icon priority-icon--blue">↗</span><p><strong>89 CSE procedures</strong><small>Remain in active exchange</small></p><em>Track</em></div>
            <div><span className="priority-icon priority-icon--green">✓</span><p><strong>24 affected AICs</strong><small>Batch-quality measures structured</small></p><em>Ready</em></div>
          </div>
        </article>
      </div>
      <p className="dashboard-footnote">Prototype values are research evidence and illustrative UI—not live hospital operational data.</p>
    </>
  );
}

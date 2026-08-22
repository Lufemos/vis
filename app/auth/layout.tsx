import { Brand } from "@/components/brand";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <main className="auth-shell">
      <section className="auth-story">
        <div className="auth-story__grid" />
        <Brand inverse />
        <div className="auth-story__copy">
          <span className="kicker kicker--lime">A governed workspace</span>
          <h2>Evidence you can trace. Decisions you can defend.</h2>
          <p>
            A shared operating environment for pharmaceutical expenditure, access, continuity and efficiency.
          </p>
        </div>
        <div className="auth-story__signal">
          <span className="status-dot" />
          <div><strong>Prototype environment</strong><small>Secure authentication foundation</small></div>
        </div>
      </section>
      <section className="auth-panel">{children}</section>
    </main>
  );
}

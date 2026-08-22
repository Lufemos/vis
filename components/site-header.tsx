import Link from "next/link";

import { Brand } from "@/components/brand";

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="shell site-header__inner">
        <Brand />
        <nav className="site-nav" aria-label="Primary navigation">
          <a href="#platform">Platform</a>
          <a href="#governance">Governance</a>
          <a href="#security">Security</a>
        </nav>
        <div className="site-header__actions">
          <Link className="text-link text-link--quiet" href="/auth/sign-in">
            Sign in
          </Link>
          <Link className="button button--small button--dark" href="/auth/sign-up">
            Request access
          </Link>
        </div>
      </div>
    </header>
  );
}

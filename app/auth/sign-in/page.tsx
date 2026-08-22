import type { Metadata } from "next";
import Link from "next/link";

import { SignInForm } from "@/components/auth/sign-in-form";

export const metadata: Metadata = { title: "Sign in" };

export default async function SignInPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string; message?: string }>;
}) {
  const params = await searchParams;

  return (
    <div className="auth-card">
      <div className="auth-card__heading">
        <span className="auth-step">Secure access</span>
        <h1>Welcome back.</h1>
        <p>Sign in to continue to your VIS workspace.</p>
      </div>
      {params.message && <div className="form-notice form-notice--success">✓ {params.message}</div>}
      <SignInForm next={params.next} />
      <p className="auth-switch">New to VIS? <Link href="/auth/sign-up">Create an account</Link></p>
      <p className="auth-back"><Link href="/">← Back to the platform</Link></p>
    </div>
  );
}

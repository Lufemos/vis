import type { Metadata } from "next";
import Link from "next/link";

import { SignUpForm } from "@/components/auth/sign-up-form";

export const metadata: Metadata = { title: "Create account" };

export default function SignUpPage() {
  return (
    <div className="auth-card">
      <div className="auth-card__heading">
        <span className="auth-step">Prototype access</span>
        <h1>Create your account.</h1>
        <p>Set up your secure identity for the first VIS workspace.</p>
      </div>
      <SignUpForm />
      <p className="auth-switch">Already registered? <Link href="/auth/sign-in">Sign in</Link></p>
      <p className="auth-back"><Link href="/">← Back to the platform</Link></p>
    </div>
  );
}

import type { Metadata } from "next";
import Link from "next/link";

import { ForgotPasswordForm } from "@/components/auth/forgot-password-form";

export const metadata: Metadata = { title: "Reset password" };

export default function ForgotPasswordPage() {
  return (
    <div className="auth-card">
      <div className="auth-card__heading">
        <span className="auth-step">Account recovery</span>
        <h1>Reset your password.</h1>
        <p>We will send a secure reset link to your account email.</p>
      </div>
      <ForgotPasswordForm />
      <p className="auth-switch"><Link href="/auth/sign-in">Return to sign in</Link></p>
    </div>
  );
}

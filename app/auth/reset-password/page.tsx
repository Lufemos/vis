import type { Metadata } from "next";

import { ResetPasswordForm } from "@/components/auth/reset-password-form";

export const metadata: Metadata = { title: "Choose a new password" };

export default function ResetPasswordPage() {
  return (
    <div className="auth-card">
      <div className="auth-card__heading">
        <span className="auth-step">Account recovery</span>
        <h1>Choose a new password.</h1>
        <p>Use a unique password with at least eight characters.</p>
      </div>
      <ResetPasswordForm />
    </div>
  );
}

import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Check your email" };

export default async function CheckEmailPage({
  searchParams,
}: {
  searchParams: Promise<{ email?: string }>;
}) {
  const { email } = await searchParams;

  return (
    <div className="auth-card auth-card--message">
      <div className="message-icon">✉</div>
      <div className="auth-card__heading">
        <span className="auth-step">One final step</span>
        <h1>Check your email.</h1>
        <p>
          We sent a confirmation link{email ? <> to <strong>{email}</strong></> : ""}. Open it to activate your account.
        </p>
      </div>
      <Link className="auth-submit" href="/auth/sign-in">Return to sign in <span>→</span></Link>
    </div>
  );
}

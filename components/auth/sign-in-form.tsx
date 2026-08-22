"use client";

import Link from "next/link";
import { useActionState } from "react";

import { signIn } from "@/app/auth/actions";
import { FormNotice } from "@/components/auth/form-notice";
import { SubmitButton } from "@/components/auth/submit-button";
import { initialAuthState } from "@/lib/auth/types";

export function SignInForm({ next = "/dashboard" }: { next?: string }) {
  const [state, formAction] = useActionState(signIn, initialAuthState);

  return (
    <form action={formAction} className="auth-form" noValidate>
      <input name="next" type="hidden" value={next} />
      <FormNotice state={state} />
      <label className="field">
        <span>Work email</span>
        <input
          aria-describedby={state.fieldErrors?.email ? "email-error" : undefined}
          aria-invalid={Boolean(state.fieldErrors?.email)}
          autoComplete="email"
          name="email"
          placeholder="name@organization.it"
          type="email"
        />
        {state.fieldErrors?.email && <small id="email-error">{state.fieldErrors.email}</small>}
      </label>
      <label className="field">
        <span className="field__label-row">
          Password
          <Link href="/auth/forgot-password">Forgot password?</Link>
        </span>
        <input
          aria-describedby={state.fieldErrors?.password ? "password-error" : undefined}
          aria-invalid={Boolean(state.fieldErrors?.password)}
          autoComplete="current-password"
          name="password"
          placeholder="Enter your password"
          type="password"
        />
        {state.fieldErrors?.password && <small id="password-error">{state.fieldErrors.password}</small>}
      </label>
      <SubmitButton pendingLabel="Signing in…">Sign in securely</SubmitButton>
    </form>
  );
}

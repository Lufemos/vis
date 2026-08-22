"use client";

import { useActionState } from "react";

import { signUp } from "@/app/auth/actions";
import { FormNotice } from "@/components/auth/form-notice";
import { SubmitButton } from "@/components/auth/submit-button";
import { initialAuthState } from "@/lib/auth/types";

export function SignUpForm() {
  const [state, formAction] = useActionState(signUp, initialAuthState);

  return (
    <form action={formAction} className="auth-form" noValidate>
      <FormNotice state={state} />
      <label className="field">
        <span>Full name</span>
        <input
          aria-invalid={Boolean(state.fieldErrors?.fullName)}
          autoComplete="name"
          name="fullName"
          placeholder="Your full name"
          type="text"
        />
        {state.fieldErrors?.fullName && <small>{state.fieldErrors.fullName}</small>}
      </label>
      <label className="field">
        <span>Work email</span>
        <input
          aria-invalid={Boolean(state.fieldErrors?.email)}
          autoComplete="email"
          name="email"
          placeholder="name@organization.it"
          type="email"
        />
        {state.fieldErrors?.email && <small>{state.fieldErrors.email}</small>}
      </label>
      <label className="field">
        <span>Password</span>
        <input
          aria-invalid={Boolean(state.fieldErrors?.password)}
          autoComplete="new-password"
          minLength={8}
          name="password"
          placeholder="At least 8 characters"
          type="password"
        />
        {state.fieldErrors?.password ? <small>{state.fieldErrors.password}</small> : <em>Use at least 8 characters.</em>}
      </label>
      <label className="consent-field">
        <input name="terms" required type="checkbox" />
        <span>I agree to use this prototype responsibly and accept the applicable privacy terms.</span>
      </label>
      <SubmitButton pendingLabel="Creating account…">Create account</SubmitButton>
    </form>
  );
}

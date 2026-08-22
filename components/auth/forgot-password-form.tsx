"use client";

import { useActionState } from "react";

import { requestPasswordReset } from "@/app/auth/actions";
import { FormNotice } from "@/components/auth/form-notice";
import { SubmitButton } from "@/components/auth/submit-button";
import { initialAuthState } from "@/lib/auth/types";

export function ForgotPasswordForm() {
  const [state, formAction] = useActionState(requestPasswordReset, initialAuthState);

  return (
    <form action={formAction} className="auth-form" noValidate>
      <FormNotice state={state} />
      <label className="field">
        <span>Account email</span>
        <input autoComplete="email" name="email" placeholder="name@organization.it" type="email" />
        {state.fieldErrors?.email && <small>{state.fieldErrors.email}</small>}
      </label>
      <SubmitButton pendingLabel="Sending link…">Send reset link</SubmitButton>
    </form>
  );
}

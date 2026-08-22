"use client";

import { useActionState } from "react";

import { updatePassword } from "@/app/auth/actions";
import { FormNotice } from "@/components/auth/form-notice";
import { SubmitButton } from "@/components/auth/submit-button";
import { initialAuthState } from "@/lib/auth/types";

export function ResetPasswordForm() {
  const [state, formAction] = useActionState(updatePassword, initialAuthState);

  return (
    <form action={formAction} className="auth-form" noValidate>
      <FormNotice state={state} />
      <label className="field">
        <span>New password</span>
        <input autoComplete="new-password" minLength={8} name="password" placeholder="At least 8 characters" type="password" />
        {state.fieldErrors?.password && <small>{state.fieldErrors.password}</small>}
      </label>
      <SubmitButton pendingLabel="Updating password…">Set new password</SubmitButton>
    </form>
  );
}

import type { AuthActionState } from "@/lib/auth/types";

export function FormNotice({ state }: { state: AuthActionState }) {
  if (!state.message) return null;

  return (
    <div className={`form-notice form-notice--${state.status}`} aria-live="polite" role="status">
      <span aria-hidden="true">{state.status === "success" ? "✓" : "!"}</span>
      {state.message}
    </div>
  );
}

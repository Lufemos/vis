"use server";

import { redirect } from "next/navigation";

import type { AuthActionState } from "@/lib/auth/types";
import {
  getSiteUrl,
  isStrongEnoughPassword,
  isValidEmail,
  normalizeEmail,
  readString,
  safeRedirectPath,
} from "@/lib/auth/validation";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { createClient } from "@/lib/supabase/server";

const notConfigured: AuthActionState = {
  status: "error",
  message: "Authentication is being connected. Please try again after Supabase setup is complete.",
};

export async function signIn(
  _previousState: AuthActionState,
  formData: FormData,
): Promise<AuthActionState> {
  const email = normalizeEmail(formData.get("email"));
  const password = readString(formData.get("password"));
  const next = safeRedirectPath(formData.get("next"));

  const fieldErrors: AuthActionState["fieldErrors"] = {};
  if (!isValidEmail(email)) fieldErrors.email = "Enter a valid email address.";
  if (!password) fieldErrors.password = "Enter your password.";
  if (Object.keys(fieldErrors).length) return { status: "error", fieldErrors };
  if (!isSupabaseConfigured()) return notConfigured;

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) return { status: "error", message: "Email or password is not correct." };

  redirect(next);
}

export async function signUp(
  _previousState: AuthActionState,
  formData: FormData,
): Promise<AuthActionState> {
  if (formData.get("terms") !== "on") {
    return {
      status: "error",
      message: "Please accept the Terms of Use and Privacy Policy to continue.",
    };
  }

  const fullName = readString(formData.get("fullName"));
  const email = normalizeEmail(formData.get("email"));
  const password = readString(formData.get("password"));

  const fieldErrors: AuthActionState["fieldErrors"] = {};
  if (fullName.length < 2) fieldErrors.fullName = "Enter your full name.";
  if (!isValidEmail(email)) fieldErrors.email = "Enter a valid work email.";
  if (!isStrongEnoughPassword(password)) {
    fieldErrors.password = "Use at least 8 characters.";
  }
  if (Object.keys(fieldErrors).length) return { status: "error", fieldErrors };
  if (!isSupabaseConfigured()) return notConfigured;

  const supabase = await createClient();
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: { full_name: fullName },
      emailRedirectTo: getSiteUrl("/auth/confirm"),
    },
  });

  if (error) return { status: "error", message: error.message };
  if (data.session) redirect("/dashboard");
  redirect(`/auth/check-email?email=${encodeURIComponent(email)}`);
}

export async function requestPasswordReset(
  _previousState: AuthActionState,
  formData: FormData,
): Promise<AuthActionState> {
  const email = normalizeEmail(formData.get("email"));
  if (!isValidEmail(email)) {
    return { status: "error", fieldErrors: { email: "Enter a valid email address." } };
  }
  if (!isSupabaseConfigured()) return notConfigured;

  const supabase = await createClient();
  const { error } = await supabase.auth.resetPasswordForEmail(email, {
    redirectTo: getSiteUrl("/auth/reset-password"),
  });
  if (error) return { status: "error", message: error.message };

  return {
    status: "success",
    message: "If an account exists for that address, a reset link is on its way.",
  };
}

export async function updatePassword(
  _previousState: AuthActionState,
  formData: FormData,
): Promise<AuthActionState> {
  const password = readString(formData.get("password"));
  if (!isStrongEnoughPassword(password)) {
    return { status: "error", fieldErrors: { password: "Use at least 8 characters." } };
  }
  if (!isSupabaseConfigured()) return notConfigured;

  const supabase = await createClient();
  const { error } = await supabase.auth.updateUser({ password });
  if (error) return { status: "error", message: error.message };
  redirect("/dashboard");
}

export async function signOut() {
  if (isSupabaseConfigured()) {
    const supabase = await createClient();
    await supabase.auth.signOut();
  }
  redirect("/auth/sign-in");
}

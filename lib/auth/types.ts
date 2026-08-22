export type AuthActionState = {
  status: "idle" | "error" | "success";
  message?: string;
  fieldErrors?: {
    email?: string;
    fullName?: string;
    password?: string;
  };
};

export const initialAuthState: AuthActionState = { status: "idle" };

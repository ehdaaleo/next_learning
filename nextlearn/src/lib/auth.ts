import type { AuthFormState, User } from "@/types/user";

export function validateAuthForm(form: AuthFormState) {
  const errors: Partial<AuthFormState> = {};

  if (!form.email.includes("@")) {
    errors.email = "Enter a valid email address.";
  }

  if (form.password.length < 6) {
    errors.password = "Password must be at least 6 characters.";
  }

  return errors;
}

export function createMockUser(email: string): User {
  return {
    id: "demo-user",
    name: email.split("@")[0] || "Demo User",
    email,
  };
}

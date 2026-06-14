"use server";

import { hash } from "bcryptjs";
import { AuthError } from "next-auth";

import { db } from "@/lib/db";
import { signIn, signOut } from "@/lib/auth";
import { loginSchema, registerSchema } from "@/lib/validations/auth";
import type { ActionState } from "@/types";

function getValues(formData: FormData) {
  return {
    name: String(formData.get("name") ?? ""),
    email: String(formData.get("email") ?? ""),
    password: String(formData.get("password") ?? ""),
    image: String(formData.get("image") ?? ""),
  };
}

export async function loginAction(
  _prevState: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const parsed = loginSchema.safeParse({
    email: String(formData.get("email") ?? ""),
    password: String(formData.get("password") ?? ""),
  });

  if (!parsed.success) {
    return {
      success: false,
      message: "Periksa kembali email dan password Anda.",
      fieldErrors: parsed.error.flatten().fieldErrors,
    };
  }

  try {
    await signIn("credentials", {
      email: parsed.data.email,
      password: parsed.data.password,
      redirectTo: "/dashboard",
    });
  } catch (error) {
    if (error instanceof AuthError) {
      return {
        success: false,
        message: "Email atau password salah.",
      };
    }

    throw error;
  }

  return {
    success: true,
    message: "Login berhasil.",
  };
}

export async function registerAction(
  _prevState: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const rawValues = getValues(formData);
  const parsed = registerSchema.safeParse(rawValues);

  if (!parsed.success) {
    return {
      success: false,
      message: "Form registrasi belum valid.",
      fieldErrors: parsed.error.flatten().fieldErrors,
    };
  }

  const existingUser = await db.user.findUnique({
    where: { email: parsed.data.email },
    select: { id: true },
  });

  if (existingUser) {
    return {
      success: false,
      message: "Email sudah digunakan.",
      fieldErrors: {
        email: ["Gunakan email lain."],
      },
    };
  }

  const hashedPassword = await hash(parsed.data.password, 12);

  await db.user.create({
    data: {
      name: parsed.data.name,
      email: parsed.data.email,
      password: hashedPassword,
      image: parsed.data.image || null,
    },
  });

  try {
    await signIn("credentials", {
      email: parsed.data.email,
      password: parsed.data.password,
      redirectTo: "/dashboard",
    });
  } catch (error) {
    if (error instanceof AuthError) {
      return {
        success: false,
        message: "Registrasi berhasil, tetapi login otomatis gagal. Silakan login manual.",
      };
    }

    throw error;
  }

  return {
    success: true,
    message: "Registrasi berhasil.",
  };
}

export async function logoutAction() {
  await signOut({
    redirectTo: "/",
  });
}

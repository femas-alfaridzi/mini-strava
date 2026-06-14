"use client";

import { useActionState } from "react";

import { registerAction } from "@/actions/auth-actions";
import { SubmitButton } from "@/components/submit-button";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const initialState = {
  success: false,
  message: "",
  fieldErrors: {},
};

export function RegisterForm() {
  const [state, formAction] = useActionState(registerAction, initialState);

  return (
    <Card className="w-full max-w-md border-white/70 bg-white/90 backdrop-blur">
      <CardHeader>
        <CardTitle>Buat akun baru</CardTitle>
        <CardDescription>
          Daftar dan mulai simpan aktivitas lari atau bersepeda Anda hari ini.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form action={formAction} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">Nama</Label>
            <Input id="name" name="name" placeholder="Nama lengkap" />
            {state.fieldErrors?.name ? (
              <p className="text-xs text-red-500">{state.fieldErrors.name[0]}</p>
            ) : null}
          </div>
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input id="email" name="email" type="email" placeholder="nama@email.com" />
            {state.fieldErrors?.email ? (
              <p className="text-xs text-red-500">{state.fieldErrors.email[0]}</p>
            ) : null}
          </div>
          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>
            <Input id="password" name="password" type="password" placeholder="Minimal 6 karakter" />
            {state.fieldErrors?.password ? (
              <p className="text-xs text-red-500">{state.fieldErrors.password[0]}</p>
            ) : null}
          </div>
          <div className="space-y-2">
            <Label htmlFor="image">Foto Profil URL</Label>
            <Input id="image" name="image" type="url" placeholder="https://..." />
            {state.fieldErrors?.image ? (
              <p className="text-xs text-red-500">{state.fieldErrors.image[0]}</p>
            ) : null}
          </div>
          {state.message ? (
            <p className="rounded-2xl bg-red-50 px-4 py-3 text-sm text-red-600">{state.message}</p>
          ) : null}
          <SubmitButton className="w-full" pendingText="Membuat akun...">
            Register
          </SubmitButton>
          <Button asChild variant="outline" className="w-full">
            <a href="/login">Sudah punya akun? Login</a>
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}

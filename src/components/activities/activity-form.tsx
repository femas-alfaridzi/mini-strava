"use client";

import Link from "next/link";
import { useActionState, useState } from "react";
import type { Activity } from "@prisma/client";

import { SubmitButton } from "@/components/submit-button";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import type { ActionState } from "@/types";

const initialState: ActionState = {
  success: false,
  message: "",
  fieldErrors: {},
};

type ActivityFormProps = {
  title: string;
  description: string;
  submitLabel: string;
  pendingLabel: string;
  action: (state: ActionState, formData: FormData) => Promise<ActionState>;
  initialData?: Activity;
};

export function ActivityForm({
  title,
  description,
  submitLabel,
  pendingLabel,
  action,
  initialData,
}: ActivityFormProps) {
  const [state, formAction] = useActionState(action, initialState);
  const [activityType, setActivityType] = useState(initialData?.activityType ?? "RUNNING");

  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent>
        <form action={formAction} className="space-y-5">
          <div className="grid gap-5 md:grid-cols-2">
            <div className="space-y-2 md:col-span-2">
              <Label htmlFor="title">Judul aktivitas</Label>
              <Input
                id="title"
                name="title"
                defaultValue={initialData?.title}
                placeholder="Contoh: Morning Long Run"
              />
              {state.fieldErrors?.title ? (
                <p className="text-xs text-red-500">{state.fieldErrors.title[0]}</p>
              ) : null}
            </div>
            <div className="space-y-2">
              <Label>Tipe aktivitas</Label>
              <input type="hidden" name="activityType" value={activityType} />
              <Select
                defaultValue={activityType}
                onValueChange={(value) => setActivityType(value as "RUNNING" | "CYCLING")}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Pilih tipe aktivitas" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="RUNNING">Running</SelectItem>
                  <SelectItem value="CYCLING">Cycling</SelectItem>
                </SelectContent>
              </Select>
              {state.fieldErrors?.activityType ? (
                <p className="text-xs text-red-500">{state.fieldErrors.activityType[0]}</p>
              ) : null}
            </div>
            <div className="space-y-2">
              <Label htmlFor="date">Tanggal</Label>
              <Input
                id="date"
                name="date"
                type="date"
                defaultValue={initialData ? initialData.date.toISOString().slice(0, 10) : ""}
              />
              {state.fieldErrors?.date ? (
                <p className="text-xs text-red-500">{state.fieldErrors.date[0]}</p>
              ) : null}
            </div>
            <div className="space-y-2">
              <Label htmlFor="distance">Jarak (km)</Label>
              <Input
                id="distance"
                name="distance"
                type="number"
                step="0.1"
                defaultValue={initialData?.distance}
                placeholder="5.0"
              />
              {state.fieldErrors?.distance ? (
                <p className="text-xs text-red-500">{state.fieldErrors.distance[0]}</p>
              ) : null}
            </div>
            <div className="space-y-2">
              <Label htmlFor="duration">Durasi (menit)</Label>
              <Input
                id="duration"
                name="duration"
                type="number"
                defaultValue={initialData?.duration}
                placeholder="45"
              />
              {state.fieldErrors?.duration ? (
                <p className="text-xs text-red-500">{state.fieldErrors.duration[0]}</p>
              ) : null}
            </div>
            <div className="space-y-2 md:col-span-2">
              <Label htmlFor="calories">Kalori</Label>
              <Input
                id="calories"
                name="calories"
                type="number"
                defaultValue={initialData?.calories}
                placeholder="500"
              />
              {state.fieldErrors?.calories ? (
                <p className="text-xs text-red-500">{state.fieldErrors.calories[0]}</p>
              ) : null}
            </div>
            <div className="space-y-2 md:col-span-2">
              <Label htmlFor="notes">Catatan</Label>
              <Textarea
                id="notes"
                name="notes"
                defaultValue={initialData?.notes ?? ""}
                placeholder="Tambahkan catatan singkat tentang aktivitas ini..."
              />
              {state.fieldErrors?.notes ? (
                <p className="text-xs text-red-500">{state.fieldErrors.notes[0]}</p>
              ) : null}
            </div>
          </div>
          {state.message ? (
            <p className="rounded-2xl bg-red-50 px-4 py-3 text-sm text-red-600">{state.message}</p>
          ) : null}
          <div className="flex flex-col gap-3 sm:flex-row">
            <SubmitButton pendingText={pendingLabel}>{submitLabel}</SubmitButton>
            <Button asChild variant="outline">
              <Link href="/activities">Kembali</Link>
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}

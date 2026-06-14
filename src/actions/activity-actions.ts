"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import { db } from "@/lib/db";
import { requireUser } from "@/lib/data";
import { activitySchema } from "@/lib/validations/activity";
import type { ActionState } from "@/types";

function normalizeActivityPayload(formData: FormData) {
  return {
    title: String(formData.get("title") ?? ""),
    activityType: String(formData.get("activityType") ?? ""),
    date: String(formData.get("date") ?? ""),
    distance: formData.get("distance"),
    duration: formData.get("duration"),
    calories: formData.get("calories"),
    notes: String(formData.get("notes") ?? ""),
  };
}

function revalidateActivityRoutes() {
  revalidatePath("/dashboard");
  revalidatePath("/activities");
  revalidatePath("/statistics");
  revalidatePath("/profile");
}

export async function createActivityAction(
  _prevState: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const user = await requireUser();
  const parsed = activitySchema.safeParse(normalizeActivityPayload(formData));

  if (!parsed.success) {
    return {
      success: false,
      message: "Data aktivitas belum valid.",
      fieldErrors: parsed.error.flatten().fieldErrors,
    };
  }

  const activity = await db.activity.create({
    data: {
      ...parsed.data,
      date: new Date(parsed.data.date),
      userId: user.id,
      notes: parsed.data.notes || null,
    },
  });

  revalidateActivityRoutes();
  redirect(`/activities/${activity.id}`);
}

export async function updateActivityAction(
  activityId: string,
  _prevState: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const user = await requireUser();
  const parsed = activitySchema.safeParse(normalizeActivityPayload(formData));

  if (!parsed.success) {
    return {
      success: false,
      message: "Perubahan aktivitas belum valid.",
      fieldErrors: parsed.error.flatten().fieldErrors,
    };
  }

  const activity = await db.activity.findFirst({
    where: {
      id: activityId,
      userId: user.id,
    },
    select: { id: true },
  });

  if (!activity) {
    return {
      success: false,
      message: "Aktivitas tidak ditemukan.",
    };
  }

  await db.activity.update({
    where: { id: activity.id },
    data: {
      ...parsed.data,
      date: new Date(parsed.data.date),
      notes: parsed.data.notes || null,
    },
  });

  revalidateActivityRoutes();
  revalidatePath(`/activities/${activity.id}`);
  revalidatePath(`/activities/${activity.id}/edit`);
  redirect(`/activities/${activity.id}`);
}

export async function deleteActivityAction(activityId: string) {
  const user = await requireUser();

  await db.activity.deleteMany({
    where: {
      id: activityId,
      userId: user.id,
    },
  });

  revalidateActivityRoutes();
  redirect("/activities");
}

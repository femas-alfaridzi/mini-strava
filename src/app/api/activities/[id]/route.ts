import { NextResponse } from "next/server";

import { auth } from "@/lib/auth";
import { db } from "@/lib/db";
import { activitySchema } from "@/lib/validations/activity";

type RouteContext = {
  params: Promise<{
    id: string;
  }>;
};

export async function GET(_request: Request, context: RouteContext) {
  const session = await auth();

  if (!session?.user?.id) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  const { id } = await context.params;
  const activity = await db.activity.findFirst({
    where: {
      id,
      userId: session.user.id,
    },
  });

  if (!activity) {
    return NextResponse.json({ message: "Aktivitas tidak ditemukan." }, { status: 404 });
  }

  return NextResponse.json(activity);
}

export async function PATCH(request: Request, context: RouteContext) {
  const session = await auth();

  if (!session?.user?.id) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json();
  const parsed = activitySchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      {
        message: "Payload tidak valid.",
        errors: parsed.error.flatten().fieldErrors,
      },
      { status: 400 },
    );
  }

  const { id } = await context.params;
  const activity = await db.activity.findFirst({
    where: {
      id,
      userId: session.user.id,
    },
    select: { id: true },
  });

  if (!activity) {
    return NextResponse.json({ message: "Aktivitas tidak ditemukan." }, { status: 404 });
  }

  const updatedActivity = await db.activity.update({
    where: { id: activity.id },
    data: {
      ...parsed.data,
      date: new Date(parsed.data.date),
      notes: parsed.data.notes || null,
    },
  });

  return NextResponse.json(updatedActivity);
}

export async function DELETE(_request: Request, context: RouteContext) {
  const session = await auth();

  if (!session?.user?.id) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  const { id } = await context.params;

  const result = await db.activity.deleteMany({
    where: {
      id,
      userId: session.user.id,
    },
  });

  if (!result.count) {
    return NextResponse.json({ message: "Aktivitas tidak ditemukan." }, { status: 404 });
  }

  return NextResponse.json({ success: true });
}

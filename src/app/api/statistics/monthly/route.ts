import { NextResponse } from "next/server";

import { auth } from "@/lib/auth";
import { getMonthlyStats } from "@/lib/data";

export async function GET() {
  const session = await auth();

  if (!session?.user?.id) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  const stats = await getMonthlyStats(session.user.id);
  return NextResponse.json(stats);
}

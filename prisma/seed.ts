import { hash } from "bcryptjs";
import { PrismaClient } from "@prisma/client";

import { demoActivities } from "@/prisma/seed-data";

const prisma = new PrismaClient();

async function main() {
  const password = await hash("password123", 12);

  const user = await prisma.user.upsert({
    where: { email: "demo@ministrava.dev" },
    update: {},
    create: {
      name: "Demo Runner",
      email: "demo@ministrava.dev",
      password,
      image:
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=240&q=80",
    },
  });

  await prisma.activity.deleteMany({
    where: { userId: user.id },
  });

  await prisma.activity.createMany({
    data: demoActivities.map((activity) => ({
      ...activity,
      userId: user.id,
    })),
  });
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });

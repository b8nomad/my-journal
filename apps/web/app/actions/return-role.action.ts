"use server";
import type { UserRole } from "@prisma/client";
import { prisma } from "db/client";

export async function returnRole(userId: string): Promise<UserRole> {
  const user = await prisma.user.findFirst({
    where: { id: userId },
    select: { user_role: true },
  });

  return user?.user_role!;
}

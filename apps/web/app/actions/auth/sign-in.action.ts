"use server";
import { prisma } from "db/client";
import { comparePass } from "shared";
import { createSessionCache } from "cache-db";
import { checkEmail } from "shared";

export async function signin(
  state: { message: string; error: boolean },
  formData: FormData
) {
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;

  try {
    if (!email || !password) {
      throw new Error("All fields are required");
    }

    const isEmailValid = await checkEmail(email);
    if (!isEmailValid) {
      throw new Error("Invalid email");
    }

    const user = await prisma.user.findFirst({
      where: { email },
    });

    if (!user) {
      throw new Error("User not found");
    }

    if(!user.is_authenticated) {
      throw new Error("User is not authenticated. Please complete the sign-up process.");
    }

    const isValid = await comparePass(password, user.password);

    if (!isValid) {
      throw new Error("Invalid password");
    }

    const sessionId = await createSessionCache(user.id, user.email);

    return { message: sessionId, error: false };
  } catch (error) {
    return { message: (error as Error).message, error: true };
  }
}

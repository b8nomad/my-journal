"use server";
import { prisma } from "db/client";
import { comparePass } from "shared";
import { createSessionCache } from "cache-db";
import { checkEmail } from "shared";
import { cookies } from "next/headers";

export async function signin(
  state: { message: string; sessionId: string; error: boolean },
  formData: FormData
) {
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;
  const cookieStore = await cookies();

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

    if (!user.is_authenticated) {
      throw new Error(
        "User is not authenticated. Please complete the sign-up process."
      );
    }

    const isValid = await comparePass(password, user.password);

    if (!isValid) {
      throw new Error("Invalid password");
    }

    const sessionId = await createSessionCache(user.id, user.name || "dreamer", user.email);

    cookieStore.set("sessionId", sessionId, {
      httpOnly: true,
      secure: true,
      maxAge: 60 * 60 * 24,
    });

    console.log(cookieStore.get("sessionId"));

    return { message: "Sign in successful", sessionId, error: false };
  } catch (error) {
    return { message: (error as Error).message, error: true };
  }
}

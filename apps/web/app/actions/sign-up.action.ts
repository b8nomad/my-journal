"use server";
import { checkEmail, encryptPass, genOtp } from "shared";
import { sendOtpEmail } from "sending-mails";
import { prisma } from "db/client";
import { compareOtpCache, createOtpCache } from "cache-db";

export async function signUp(
  prevState: { step: string; message: string; error: boolean },
  formData: FormData
) {
  const name = formData.get("name") as string | undefined;
  const email = formData.get("email") as string | undefined;
  const password = formData.get("password") as string | undefined;
  const conf_password = formData.get("confirmPassword") as string | undefined;
  const user_otp = formData.get("otp") as string | undefined;
  let error: boolean = false;
  let message = "";

  try {
    switch (prevState.step) {
      case "1":
        if (!name || !email || !password || !conf_password) {
          throw new Error("All fields are required");
        }

        if (password !== conf_password) {
          throw new Error("Passwords do not match");
        }

        if(password.length < 8) {
          throw new Error("Password must be at least 8 characters long");
        }

        const isEmailValid = await checkEmail(email);
        if (!isEmailValid) {
          throw new Error("Invalid email");
        }

        const user = await prisma.user.findFirst({
          where: { email },
        });

        if (user && user.is_authenticated) {
          throw new Error("User with this email already exists");
        }

        const otp = await createOtpCache(email);
        const hashPassword = await encryptPass(password);
        const sentOtp = await sendOtpEmail({ email, otp });

        if (!sentOtp) {
          throw new Error("Failed to send OTP. Please try again.");
        }

        if (!user) {
          await prisma.user.create({
            data: {
              name,
              email,
              password: hashPassword,
              is_authenticated: false,
            },
          });
        }

        message = "Enter the OTP sent to your email.";
        break;

      case "2":
        if (!email || !user_otp) {
          throw new Error("All fields are required");
        }

        const compareOtp = await compareOtpCache(email, user_otp!);

        if (!compareOtp) {
          throw new Error("Invalid OTP code");
        }

        await prisma.user.update({
          where: { email },
          data: { is_authenticated: true },
        });

        message = "Account verified successfully!";
        break;
    }

    return {
      step: (parseInt(prevState.step) + 1).toString(),
      message: message,
    };
  } catch (error) {
    return {
      step: prevState.step,
      message: (error as Error).message,
      error: true,
    };
  }
}

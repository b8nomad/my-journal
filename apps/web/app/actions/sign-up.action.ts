"use server";
import { checkEmail, encryptPass, genOtp } from "shared";
import { sendOtpEmail } from "sending-mails";
import { prisma } from "db/client";
import { compareOtpCache, createOtpCache } from "cache-db";

export async function signUp(
  prevState: { step: string; message: string },
  formData: FormData
) {
  const name = formData.get("name") as string | undefined;
  const email = formData.get("email") as string | undefined;
  const password = formData.get("password") as string | undefined;
  const conf_password = formData.get("confirmPassword") as string | undefined;
  const user_otp = formData.get("otp") as string | undefined;
  let error: boolean = false;

  switch (prevState.step) {
    case "1": {
      if(!name || !email || !password || !conf_password) {
        prevState.message = "All fields are required";
        error = true;
        break;
      }

      if (password !== conf_password) {
        prevState.message = "Passwords do not match";
        error = true;
        break;
      }

      const isEmailValid = await checkEmail(email);
      if (!isEmailValid) {
        prevState.message = "Invalid email";
        error = true;
        break;
      }

      const user = await prisma.user.findFirst({
        where: { email },
      });

      if (user && user.is_authenticated) {
        prevState.message = "User with this email already exists";
        error = true;
        break;
      }

      const otp = await createOtpCache(email);

      const hashPassword = await encryptPass(password);

      const sentOtp = await sendOtpEmail({ email, otp });

      if (!sentOtp) {
        prevState.message = "Failed to send OTP. Please try again.";
        error = true;
        break;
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

      prevState.message = "Enter the OTP sent to your email.";
      break;
    }
    case "2": {
      if(!email || !user_otp) {
        prevState.message = "All fields are required";
        error = true;
        break;
      }

      const compareOtp = await compareOtpCache(email, user_otp!);

      if (!compareOtp) {
        prevState.message = "Invalid OTP code";
        error = true;
        break;
      }

      await prisma.user.update({
        where: { email },
        data: { is_authenticated: true },
      });

      break;
    }
  }

  if (error) {
    const user = await prisma.user.findFirst({
      where: { email },
    });

    if (user && !user.is_authenticated) {
      await prisma.user.delete({
        where: { email },
      });
    }

    prevState.step = "-1";
    return prevState;
  }

  prevState.step = (parseInt(prevState.step) + 1).toString();
  return prevState;
}

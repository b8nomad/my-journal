import { transporter } from "../index";

export async function sendOtpEmail({
  email,
  otp,
}: {
  email: string;
  otp: string;
}) {
  const sent = await transporter.sendMail({
    from: '"My Journal" <noreply@devmail.b8nomad.lol>',
    to: email,
    subject: "Your OTP Code",
    html: `<p>Your OTP code is: <strong>${otp}</strong></p>`,
  });

  return sent.accepted.length > 0;
}

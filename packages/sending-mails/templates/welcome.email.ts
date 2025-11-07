import { transporter } from "../index";

export async function sendRegistrationEmail({
  email,
  name,
}: {
  email: string;
  name: string;
}) {
  await transporter.sendMail({
    from: '"My Journal" <noreply@devmail.b8nomad.lol>',
    to: email,
    subject: "Welcome to My Journal",
    html: `<p>Hi ${name},</p><p>Thank you for registering at My Journal!</p>`,
  });
}

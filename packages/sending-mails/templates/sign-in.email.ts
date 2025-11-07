import { transporter } from "..";
export async function sendSignInNotificationEmail({
  email,
  name,
  device,
  ip,
  location,
}: {
  email: string;
  name: string;
  device?: string;
  ip?: string;
  location?: string;
}) {
  const time = new Date().toLocaleString();

  const details = `
    ${device ? `<tr><td style="padding:6px 0;"><strong>Device:</strong> ${device}</td></tr>` : ""}
    ${ip ? `<tr><td style="padding:6px 0;"><strong>IP:</strong> ${ip}</td></tr>` : ""}
    ${location ? `<tr><td style="padding:6px 0;"><strong>Location:</strong> ${location}</td></tr>` : ""}
    <tr><td style="padding:6px 0;"><strong>Time:</strong> ${time}</td></tr>
`;

  await transporter.sendMail({
    from: '"My Journal" <noreply@devmail.b8nomad.lol>',
    to: email,
    subject: "Activity: New Sign-In to Your Account",
    html: `<!doctype html>
<html>
<head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width" />
</head>
<body style="margin:0;padding:0;background:#f4f6f8;font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial;">
    <table role="presentation" width="100%" style="border-collapse:collapse;">
        <tr>
            <td align="center" style="padding:32px 16px;">
                <table role="presentation" width="600" style="max-width:600px;border-collapse:collapse;background:#ffffff;border-radius:8px;overflow:hidden;box-shadow:0 4px 24px rgba(16,24,40,0.08);">
                    <tr>
                        <td style="padding:24px 32px;background:linear-gradient(90deg,#4f46e5,#06b6d4);color:#ffffff;">
                            <h1 style="margin:0;font-size:20px;font-weight:600;">My Journal</h1>
                            <p style="margin:6px 0 0;font-size:14px;opacity:0.95;">Security notification</p>
                        </td>
                    </tr>

                    <tr>
                        <td style="padding:24px 32px;color:#0f172a;">
                            <p style="margin:0 0 12px;font-size:16px;">Hi ${name},</p>
                            <p style="margin:0 0 16px;color:#374151;">We detected a new sign-in to your My Journal account. If this was you, no action is required. If you don't recognize this activity, please secure your account immediately.</p>

                            <table role="presentation" width="100%" style="margin:12px 0 20px;border-collapse:collapse;background:#f8fafc;border-radius:6px;padding:12px;">
                                ${details}
                            </table>

                            <p style="margin:0 0 18px;">
                                <a href="https://myjournal.com/account/security" style="display:inline-block;padding:10px 16px;background:#111827;color:#ffffff;border-radius:6px;text-decoration:none;font-weight:600;">Secure your account</a>
                            </p>

                            <p style="margin:0;font-size:13px;color:#6b7280;">If you need help, contact our support at <a href="mailto:support@myjournal.com" style="color:#2563eb;text-decoration:none;">support@myjournal.com</a>.</p>
                        </td>
                    </tr>

                    <tr>
                        <td style="padding:16px 32px;background:#f9fafb;color:#6b7280;font-size:12px;">
                            <p style="margin:0;">If you didn't sign in, we recommend changing your password and enabling two-factor authentication.</p>
                            <p style="margin:8px 0 0;color:#9ca3af;">My Journal · <a href="https://myjournal.com" style="color:#9ca3af;text-decoration:underline;">myjournal.com</a></p>
                        </td>
                    </tr>
                </table>

                <p style="margin:16px 0 0;font-size:12px;color:#9ca3af;">This notification was sent to ${email} • © ${new Date().getFullYear()} My Journal</p>
            </td>
        </tr>
    </table>
</body>
</html>`,
    text: `Hi ${name},

We detected a new sign-in to your My Journal account.

${device ? `Device: ${device}\n` : ""}${ip ? `IP: ${ip}\n` : ""}${location ? `Location: ${location}\n` : ""}Time: ${time}

If this was you, no action is required. If you don't recognize this activity, secure your account: https://myjournal.com/account/security

Support: support@myjournal.com
`,
  });
}

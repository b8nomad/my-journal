import nodemailer, { type Transporter } from 'nodemailer';

import 'dotenv/config';

export const transporter: Transporter = nodemailer.createTransport({
    host: "smtp-relay.brevo.com",
    port: 587,
    secure: false,
    auth: {
        user: "9b0e98001@smtp-brevo.com",
        pass: "PKfbE14TAY7tnVxC",
    },
});

export * from "./templates/otp.email";
export * from "./templates/welcome.email";
export * from "./templates/sign-in.email";

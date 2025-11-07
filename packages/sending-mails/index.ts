import nodemailer, { type Transporter } from 'nodemailer';
import dotenv from 'dotenv';
import path from 'path';

dotenv.config({ path: path.resolve(process.cwd(), '../../.env') });

export const transporter: Transporter = nodemailer.createTransport({
    host: process.env.SM_HOST,
    port: 587,
    secure: false,
    auth: {
        user: process.env.SM_USER,
        pass: process.env.SM_PASS,
    },
});

export * from "./templates/otp.email";
export * from "./templates/welcome.email";
export * from "./templates/sign-in.email";

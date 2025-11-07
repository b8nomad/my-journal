import bcrypt from "bcrypt";

const SALT_ROUNDS = 10;

export async function encryptPass(password: string): Promise<string>{
    const hashedPassword = await bcrypt.hash(password, SALT_ROUNDS);
    return hashedPassword;
}

export async function comparePass(password: string, hashedPassword: string): Promise<boolean>{
    const isMatch = await bcrypt.compare(password, hashedPassword);
    return isMatch;
}
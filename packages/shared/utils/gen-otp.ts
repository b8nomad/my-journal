import crypto from 'crypto';

const CHARSET = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ';

/**
 * Generate a cryptographically secure alphanumeric OTP.
 * Default length is 6.
 */
export function genOtp(length = 6): string {
    if (!Number.isInteger(length) || length <= 0) {
        throw new TypeError('length must be a positive integer');
    }

    let otp = '';
    const charsetLen = CHARSET.length;
    const maxByte = 256 - (256 % charsetLen); // rejection threshold to avoid modulo bias

    while (otp.length < length) {
        const buf = crypto.randomBytes(length - otp.length);
        for (let i = 0; i < buf.length && otp.length < length; i++) {
            const b = buf[i]!;
            if (b < maxByte) {
                otp += CHARSET[b % charsetLen];
            }
        }
    }

    return otp;
}

export default genOtp;
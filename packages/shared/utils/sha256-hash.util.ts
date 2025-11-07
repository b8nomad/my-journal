import crypto from 'crypto';

export function sha256Hash(data: string): string {
  const hash = crypto.createHash('sha256');
  hash.update(data);
  return hash.digest('hex');
}

export function compareSha256Hash(data: string, hash: string): boolean {
    const dataHash = sha256Hash(data);
    return dataHash === hash;
}
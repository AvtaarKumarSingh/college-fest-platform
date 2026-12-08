/**
 * Ignitia 2027 — PSIT Kanpur Fest Platform
 * Author: Pranjal Yadav (github.com/pranjal2410719) · Team Braynix (braynix.in)
 */

// Cloudflare Workers & Node.js compatible Web Crypto utilities

function hexToBytes(hex: string): Uint8Array {
  if (hex.length % 2 !== 0) throw new Error('Invalid hex string');
  const bytes = new Uint8Array(hex.length / 2);
  for (let i = 0; i < hex.length; i += 2) {
    bytes[i / 2] = parseInt(hex.slice(i, i + 2), 16);
  }
  return bytes;
}

function bytesToHex(bytes: Uint8Array): string {
  return Array.from(bytes)
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

function bytesToBase64(bytes: Uint8Array): string {
  if (typeof Buffer !== 'undefined') {
    return Buffer.from(bytes).toString('base64');
  }
  let binary = '';
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary);
}

function base64ToBytes(b64: string): Uint8Array {
  if (typeof Buffer !== 'undefined') {
    return new Uint8Array(Buffer.from(b64, 'base64'));
  }
  const binary = atob(b64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

async function getAesKey(): Promise<CryptoKey> {
  const hexKey = process.env.PII_ENCRYPTION_KEY;
  if (!hexKey || hexKey.length !== 64) {
    throw new Error('PII_ENCRYPTION_KEY must be a 64-character hex string (32 bytes)');
  }
  const rawKey = hexToBytes(hexKey);
  return crypto.subtle.importKey('raw', rawKey.buffer as ArrayBuffer, { name: 'AES-GCM' }, false, [
    'encrypt',
    'decrypt',
  ]);
}

export async function encryptPII(data: Record<string, unknown>): Promise<{
  encrypted_payload: string;
  iv: string;
  auth_tag: string;
}> {
  const key = await getAesKey();
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const encoded = new TextEncoder().encode(JSON.stringify(data));

  const ciphertextWithTag = new Uint8Array(
    await crypto.subtle.encrypt({ name: 'AES-GCM', iv: iv.buffer as ArrayBuffer, tagLength: 128 }, key, encoded)
  );

  // Web Crypto appends the 16-byte auth tag at the end of the ciphertext
  const tagStart = ciphertextWithTag.length - 16;
  const ciphertext = ciphertextWithTag.slice(0, tagStart);
  const authTag = ciphertextWithTag.slice(tagStart);

  return {
    encrypted_payload: bytesToBase64(ciphertext),
    iv: bytesToBase64(iv),
    auth_tag: bytesToBase64(authTag),
  };
}

export async function decryptPII<T = Record<string, unknown>>(
  encrypted_payload: string,
  ivB64: string,
  authTagB64: string
): Promise<T> {
  const key = await getAesKey();
  const iv = base64ToBytes(ivB64);
  const ciphertext = base64ToBytes(encrypted_payload);
  const authTag = base64ToBytes(authTagB64);

  const combined = new Uint8Array(ciphertext.length + authTag.length);
  combined.set(ciphertext, 0);
  combined.set(authTag, ciphertext.length);

  const decrypted = await crypto.subtle.decrypt(
    { name: 'AES-GCM', iv: iv.buffer as ArrayBuffer, tagLength: 128 },
    key,
    combined.buffer as ArrayBuffer
  );

  return JSON.parse(new TextDecoder().decode(decrypted)) as T;
}

export async function sha256Hex(input: string): Promise<string> {
  const encoded = new TextEncoder().encode(input.trim().toLowerCase());
  const hash = await crypto.subtle.digest('SHA-256', encoded);
  return bytesToHex(new Uint8Array(hash));
}

export function generateRandomToken(byteLength = 32): string {
  const bytes = crypto.getRandomValues(new Uint8Array(byteLength));
  return bytesToHex(bytes);
}

export async function verifyHmacSha256(
  secret: string,
  payload: string,
  signatureHex: string
): Promise<boolean> {
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey(
    'raw',
    enc.encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign']
  );
  const mac = await crypto.subtle.sign('HMAC', key, enc.encode(payload));
  const expectedHex = bytesToHex(new Uint8Array(mac));
  if (expectedHex.length !== signatureHex.length) return false;
  let diff = 0;
  for (let i = 0; i < expectedHex.length; i++) {
    diff |= expectedHex.charCodeAt(i) ^ signatureHex.charCodeAt(i);
  }
  return diff === 0;
}

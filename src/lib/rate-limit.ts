const windows = new Map<string, number[]>();

export function checkRateLimit(
  key: string,
  maxRequests: number,
  windowMs: number
): { allowed: boolean; remaining: number } {
  const now = Date.now();
  const timestamps = windows.get(key) ?? [];
  const valid = timestamps.filter((t) => now - t < windowMs);

  if (valid.length >= maxRequests) {
    windows.set(key, valid);
    return { allowed: false, remaining: 0 };
  }

  valid.push(now);
  windows.set(key, valid);
  return { allowed: true, remaining: maxRequests - valid.length };
}

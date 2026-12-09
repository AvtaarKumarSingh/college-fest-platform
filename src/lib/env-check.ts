const REQUIRED_ENV_KEYS = [
  'RAZORPAY_KEY_SECRET',
  'HYPERSWITCH_API_KEY',
  'SUPABASE_SERVICE_ROLE_KEY',
] as const;

export function assertRequiredEnv(): void {
  if (process.env.NODE_ENV !== 'production') {
    return;
  }

  for (const key of REQUIRED_ENV_KEYS) {
    const val = process.env[key]?.trim();
    if (!val || val.includes('your-')) {
      throw new Error(`Missing or placeholder required environment variable: ${key}`);
    }
  }
}

assertRequiredEnv();

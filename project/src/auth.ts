import { supabase } from './lib/supabase';
import type { Role, Session } from './types';

const authErrors = [
  'Email or password is incorrect.',
  'OTP is incorrect.',
  'This workspace opens only from the office network on a registered device.',
  'We could not complete sign in. Please try again.',
] as const;

type PasswordResponse =
  | { ok: true; next: 'otp' }
  | { ok: false; error: (typeof authErrors)[number] };

type OtpResponse =
  | { ok: true; session: Session }
  | { ok: false; error: (typeof authErrors)[number] };

function accessContext() {
  const params = new URLSearchParams(window.location.search);
  return {
    network: params.get('access') === 'hotspot' ? 'hotspot' as const : 'office' as const,
    deviceId: params.get('device') === 'unregistered' ? 'EDU-LT-889' : 'EDU-LT-204',
  };
}

async function callAuth(body: Record<string, string>) {
  try {
    const { data, error } = await supabase.functions.invoke('educrm-auth', { body: { ...body, ...accessContext() } });
    if (error || !data || typeof data !== 'object') return { ok: false, error: 'We could not complete sign in. Please try again.' } as const;
    return data as Record<string, unknown>;
  } catch {
    return { ok: false, error: 'We could not complete sign in. Please try again.' } as const;
  }
}

export async function verifyPassword(email: string, password: string): Promise<PasswordResponse> {
  const data = await callAuth({ step: 'password', email, password });
  if (data.ok === true && data.next === 'otp') return { ok: true, next: 'otp' };
  if (data.error === 'This workspace opens only from the office network on a registered device.') return { ok: false, error: data.error };
  if (data.error === 'Email or password is incorrect.') return { ok: false, error: data.error };
  return { ok: false, error: 'We could not complete sign in. Please try again.' };
}

export async function verifyOtp(email: string, password: string, otp: string): Promise<OtpResponse> {
  const data = await callAuth({ step: 'otp', email, password, otp });
  if (data.ok === true && typeof data.sessionId === 'string' && data.user && typeof data.user === 'object') {
    const user = data.user as { name?: string; email?: string; role?: Role };
    if (user.name && user.email && user.role) return { ok: true, session: { sessionId: data.sessionId, name: user.name, email: user.email, role: user.role } };
  }
  if (data.error === 'This workspace opens only from the office network on a registered device.') return { ok: false, error: data.error };
  if (data.error === 'OTP is incorrect.') return { ok: false, error: data.error };
  return { ok: false, error: 'We could not complete sign in. Please try again.' };
}

const store = new Map<string, { otp: string; expires: number }>();

export function setOTP(email: string, otp: string) {
  store.set(email, {
    otp,
    expires: Date.now() + 5 * 60 * 1000,
  });
}

export function getOTP(email: string) {
  return store.get(email);
}

export function deleteOTP(email: string) {
  store.delete(email);
}

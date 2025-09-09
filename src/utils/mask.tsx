export const maskPan = (pan: string) => {
  const digits = (pan ?? "").replace(/\D/g, "");
  if (digits.length <= 4) return "****";
  const first6 = digits.slice(0, 6).replace(/\d/g, "*");
  const mid = digits.slice(6, -4).replace(/\d/g, "*");
  const last4 = digits.slice(-4);
  return first6 + mid + last4;
};

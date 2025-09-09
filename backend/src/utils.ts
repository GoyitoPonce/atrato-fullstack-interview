export const maskPan = (pan: string) => {
  const digits = (pan ?? "").replace(/\D/g, "");
  if (!digits) return "****";
  if (digits.length <= 4) return "****";
  const first6 = digits.slice(0, 6).replace(/\d/g, "*");
  const mid = digits.slice(6, -4).replace(/\d/g, "*");
  const last4 = digits.slice(-4);
  return first6 + mid + last4;
};

export const sanitizeOut = <T extends Record<string, any>>(p: T) => {
  const c = JSON.parse(JSON.stringify(p));
  if (c.cardInfo) {
    if (c.cardInfo.number) c.cardInfo.number = maskPan(String(c.cardInfo.number));
    if (c.cardInfo.cvv) c.cardInfo.cvv = "***";
    if (c.cardInfo.pin) c.cardInfo.pin = "****";
  }
  return c;
};

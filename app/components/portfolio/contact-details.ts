export function phoneHref(value: string) {
  const phone = value.trim().replace(/[\s().-]/g, "");
  return /^\+?\d+$/.test(phone) ? `tel:${phone}` : undefined;
}

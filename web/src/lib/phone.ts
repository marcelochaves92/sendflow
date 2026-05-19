const MAX_PHONE_DIGITS = 11;

export const normalizePhone = (phone: string): string =>
  phone.replace(/\D/g, "");

export const sanitizePhoneInput = (value: string): string =>
  normalizePhone(value).slice(0, MAX_PHONE_DIGITS);

export const formatPhoneInput = (digits: string): string => {
  const d = sanitizePhoneInput(digits);
  if (d.length === 0) return "";
  if (d.length <= 2) return `(${d}`;
  if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
  if (d.length <= 10) {
    return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
  }
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
};

export const formatPhoneDisplay = (phone: string): string => {
  const digits = normalizePhone(phone);
  if (digits.length === 11) {
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
  }
  if (digits.length === 10) {
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
  }
  return phone;
};

export const isValidPhone = (phone: string): boolean => {
  const digits = normalizePhone(phone);
  return digits.length >= 10 && digits.length <= 11;
};

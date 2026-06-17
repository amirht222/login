export function isRequired(value) {
  return String(value ?? "").trim().length > 0;
}

export function isNationalCode(code) {
  if (!code) return false;

  code = String(code).trim();

  if (!/^\d{8,10}$/.test(code)) {
    return false;
  }

  if (code.length < 10) {
    code = code.padStart(10, "0");
  }

  if (/^(\d)\1{9}$/.test(code)) {
    return false;
  }

  const checkDigit = Number(code[9]);

  let sum = 0;

  for (let i = 0; i < 9; i++) {
    sum += Number(code[i]) * (10 - i);
  }

  const remainder = sum % 11;

  return remainder < 2
    ? checkDigit === remainder
    : checkDigit === 11 - remainder;
}

export function isMobileNumber(value) {
  return /^09\d{9}$/.test(String(value).trim());
}

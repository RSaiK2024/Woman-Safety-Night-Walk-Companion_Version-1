// ============================================================
// Validators — name and phone number validation
// ============================================================

export function validateName(name: string): string | null {
  const trimmed = name.trim();
  if (!trimmed) return 'Name is required.';
  if (trimmed.length < 2) return 'Name must be at least 2 characters.';
  if (trimmed.length > 50) return 'Name must be under 50 characters.';
  return null;
}

export function validatePhone(phone: string): string | null {
  const trimmed = phone.trim();
  if (!trimmed) return 'Phone number is required.';
  // Allow digits, spaces, hyphens, parentheses, and leading +
  const cleaned = trimmed.replace(/[\s\-().]/g, '');
  if (!/^\+?\d{7,15}$/.test(cleaned)) {
    return 'Enter a valid phone number (7–15 digits, country code optional).';
  }
  return null;
}

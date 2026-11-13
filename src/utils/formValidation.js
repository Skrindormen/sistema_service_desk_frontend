const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function normalizeEmail(value) {
  return String(value || "").trim().toLowerCase();
}

export function validateEmail(value, maxLength = 150) {
  const email = String(value || "").trim();
  if (!email) return "Informe seu e-mail.";
  if (email.length > maxLength) return `O e-mail deve ter no máximo ${maxLength} caracteres.`;
  if (!EMAIL_PATTERN.test(email)) return "Informe um endereço de e-mail válido.";
  return "";
}

export function validateLoginCredentials(email, password) {
  const emailError = validateEmail(email, 150);
  if (emailError) return emailError;
  if (!String(password || "").length) return "Informe sua senha.";
  if (String(password).length > 72) return "A senha deve ter no máximo 72 caracteres.";
  return "";
}

export function validateNewPassword(value) {
  const password = String(value || "");
  if ([...password].length < 8) return "A senha deve ter pelo menos 8 caracteres.";
  if (new TextEncoder().encode(password).length > 72) return "A senha deve ocupar no máximo 72 bytes.";
  if (!/\p{Lu}/u.test(password)) return "Inclua pelo menos uma letra maiúscula.";
  if (!/\p{Ll}/u.test(password)) return "Inclua pelo menos uma letra minúscula.";
  if (!/\p{N}/u.test(password)) return "Inclua pelo menos um número.";
  if (!/[^\p{L}\p{N}]/u.test(password)) return "Inclua pelo menos um caractere especial.";
  return "";
}

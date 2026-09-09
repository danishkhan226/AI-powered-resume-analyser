/**
 * Validation utilities for Authentication & Forms
 */

export const EMAIL_REGEX = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
export const USERNAME_REGEX = /^[a-zA-Z0-9_]{3,24}$/;

/**
 * Validates an email address.
 * @param {string} email
 * @returns {string|null} Error message or null if valid.
 */
export function validateEmail(email) {
  if (!email || !email.trim()) {
    return "Email address is required.";
  }
  const cleanEmail = email.trim();
  if (!EMAIL_REGEX.test(cleanEmail)) {
    return "Please enter a valid email address (e.g. name@example.com).";
  }
  return null;
}

/**
 * Validates a username.
 * @param {string} username
 * @returns {string|null} Error message or null if valid.
 */
export function validateUsername(username) {
  if (!username || !username.trim()) {
    return "Username is required.";
  }
  const cleanUsername = username.trim();
  if (cleanUsername.length < 3) {
    return "Username must be at least 3 characters.";
  }
  if (cleanUsername.length > 24) {
    return "Username cannot exceed 24 characters.";
  }
  if (!/^[a-zA-Z0-9_]+$/.test(cleanUsername)) {
    return "Username can only contain letters, numbers, and underscores.";
  }
  return null;
}

/**
 * Validates a password.
 * @param {string} password
 * @param {number} minLength
 * @returns {string|null} Error message or null if valid.
 */
export function validatePassword(password, minLength = 6) {
  if (!password) {
    return "Password is required.";
  }
  if (password.length < minLength) {
    return `Password must be at least ${minLength} characters.`;
  }
  return null;
}

/**
 * Checks password strength and returns score, label, color, and checks.
 * @param {string} password
 */
export function getPasswordStrength(password) {
  if (!password) {
    return {
      score: 0,
      label: "Empty",
      color: "#64748B",
      percent: 0,
      hasMinLength: false,
      hasNumber: false,
      hasMixedCase: false,
      hasSpecial: false,
    };
  }

  const hasMinLength = password.length >= 8;
  const hasNumber = /\d/.test(password);
  const hasMixedCase = /[a-z]/.test(password) && /[A-Z]/.test(password);
  const hasSpecial = /[^A-Za-z0-9]/.test(password);

  let score = 0;
  if (password.length >= 6) score += 1;
  if (hasMinLength) score += 1;
  if (hasNumber || hasSpecial) score += 1;
  if (hasMixedCase && (hasNumber || hasSpecial)) score += 1;

  const mapping = [
    { label: "Very Weak", color: "#EF4444", percent: 20 },
    { label: "Weak", color: "#EF4444", percent: 35 },
    { label: "Fair", color: "#F59E0B", percent: 60 },
    { label: "Good", color: "#5275F2", percent: 80 },
    { label: "Strong", color: "#22C55E", percent: 100 },
  ];

  const current = mapping[score] || mapping[0];

  return {
    score,
    label: current.label,
    color: current.color,
    percent: current.percent,
    hasMinLength,
    hasNumber,
    hasMixedCase,
    hasSpecial,
  };
}

/**
 * Validates password match for confirmation.
 * @param {string} password
 * @param {string} confirmPassword
 * @returns {string|null} Error message or null if valid.
 */
export function validatePasswordMatch(password, confirmPassword) {
  if (!confirmPassword) {
    return "Please confirm your password.";
  }
  if (password !== confirmPassword) {
    return "Passwords do not match.";
  }
  return null;
}

/**
 * Validates login identifier (which can be either email or username).
 * @param {string} identifier
 * @returns {string|null} Error message or null if valid.
 */
export function validateIdentifier(identifier) {
  if (!identifier || !identifier.trim()) {
    return "Email or username is required.";
  }
  const clean = identifier.trim();
  if (clean.includes("@")) {
    return validateEmail(clean);
  }
  if (clean.length < 3) {
    return "Username must be at least 3 characters.";
  }
  return null;
}

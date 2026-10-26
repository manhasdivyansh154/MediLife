/**
 * Reusable Form Validation Helpers
 */

export const validateEmail = (email) => {
  if (!email || !email.trim()) return "Email address is required";
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!regex.test(email.trim())) return "Please enter a valid email address";
  return null;
};

export const validatePhone = (phone) => {
  if (!phone || !phone.trim()) return "Phone number is required";
  const clean = phone.replace(/[\s-]/g, '');
  if (!/^\+?[0-9]{10,13}$/.test(clean)) {
    return "Please enter a valid 10-digit mobile number";
  }
  return null;
};

export const getPasswordStrength = (password) => {
  if (!password) return { score: 0, label: 'Empty', color: '#64748B' };
  let score = 0;
  if (password.length >= 8) score += 1;
  if (/[A-Z]/.test(password)) score += 1;
  if (/[0-9]/.test(password)) score += 1;
  if (/[^A-Za-z0-9]/.test(password)) score += 1;

  if (score <= 1) return { score: 1, label: 'Weak', color: '#FF5263' };
  if (score <= 3) return { score: 2, label: 'Moderate', color: '#FFC857' };
  return { score: 3, label: 'Strong', color: '#55E6C1' };
};

export const validatePassword = (password) => {
  if (!password) return "Password is required";
  if (password.length < 6) return "Password must be at least 6 characters";
  return null;
};

export const validateFile = (file, maxSizeMB = 5, allowedTypes = ['application/pdf', 'image/jpeg', 'image/png']) => {
  if (!file) return "Please choose a file to upload";
  if (!allowedTypes.includes(file.type)) {
    return "Unsupported file format. Please upload PDF, PNG, or JPG.";
  }
  const maxBytes = maxSizeMB * 1024 * 1024;
  if (file.size > maxBytes) {
    return `File size exceeds ${maxSizeMB}MB limit.`;
  }
  return null;
};

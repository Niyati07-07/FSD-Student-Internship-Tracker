const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function isValidEmail(email) {
  return EMAIL_REGEX.test(String(email || '').trim());
}

export function isValidUrl(url) {
  const trimmed = String(url || '').trim();
  if (!trimmed) return true;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

export function validateRegisterForm(values, existingEmails = []) {
  const errors = {};
  const fullName = String(values.fullName || '').trim();
  const email = String(values.email || '').trim().toLowerCase();
  const password = String(values.password || '');
  const confirmPassword = String(values.confirmPassword || '');
  const university = String(values.university || '').trim();
  const courseYear = String(values.courseYear || '').trim();

  if (!fullName) {
    errors.fullName = 'Full name is required.';
  }

  if (!email) {
    errors.email = 'Email address is required.';
  } else if (!isValidEmail(email)) {
    errors.email = 'Please enter a valid email address.';
  } else if (existingEmails.includes(email)) {
    errors.email = 'An account with this email already exists.';
  }

  if (!password) {
    errors.password = 'Password is required.';
  } else if (password.length < 8) {
    errors.password = 'Password must be at least 8 characters long.';
  }

  if (!confirmPassword) {
    errors.confirmPassword = 'Please confirm your password.';
  } else if (password !== confirmPassword) {
    errors.confirmPassword = 'Passwords do not match.';
  }

  if (!university) {
    errors.university = 'University / college name is required.';
  }

  if (!courseYear) {
    errors.courseYear = 'Course and year are required.';
  }

  return errors;
}

export function validateLoginForm(values) {
  const errors = {};
  const email = String(values.email || '').trim();
  const password = String(values.password || '');

  if (!email) {
    errors.email = 'Email address is required.';
  } else if (!isValidEmail(email)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!password) {
    errors.password = 'Password is required.';
  }

  return errors;
}

export function validateInternshipForm(values) {
  const errors = {};

  if (!String(values.companyName || '').trim()) {
    errors.companyName = 'Company name is required.';
  }

  if (!String(values.role || '').trim()) {
    errors.role = 'Role / position is required.';
  }

  if (!String(values.locationType || '').trim()) {
    errors.locationType = 'Location type is required.';
  }

  if (!String(values.applicationDate || '').trim()) {
    errors.applicationDate = 'Application date is required.';
  }

  if (!String(values.deadline || '').trim()) {
    errors.deadline = 'Deadline date is required.';
  }

  if (!String(values.status || '').trim()) {
    errors.status = 'Status is required.';
  }

  if (values.jobLink && !isValidUrl(values.jobLink)) {
    errors.jobLink = 'Enter a valid URL starting with http:// or https://';
  }

  return errors;
}

import { readStorage, writeStorage, removeStorage } from './storage';
import { validateRegisterForm } from './validation';

/**
 * NOTE FOR PRODUCTION:
 * Real applications need a proper backend server (with secure password hashing,
 * HTTP-only cookies or signed JWTs, and server-side RBAC).
 *
 * This module encapsulates authentication behind an async service interface so
 * that localStorage mock storage can later be swapped directly for Firebase Auth
 * or Supabase Auth without changing AuthContext or page components.
 */

const USERS_KEY = 'abesec_tracker_users_v1';
const SESSION_KEY = 'abesec_tracker_session_v1';

const DEFAULT_ACCOUNTS = [
  {
    id: 'user-admin-abesec',
    fullName: 'ABESEC Placement Admin',
    email: 'admin@abesec.com',
    password: 'Admin@123',
    university: 'ABES Engineering College, Ghaziabad',
    courseYear: 'Training & Placement Cell',
    role: 'admin',
    createdAt: '2026-01-01T00:00:00.000Z',
  },
  {
    id: 'user-student-abesec',
    fullName: 'Aarav Sharma',
    email: 'student@abesec.com',
    password: 'Student@123',
    university: 'ABES Engineering College, Ghaziabad',
    courseYear: 'B.Tech CSE - 3rd Year',
    role: 'student',
    createdAt: '2026-01-01T00:00:00.000Z',
  },
];

function sanitizeUser(user) {
  if (!user) return null;
  const { password: _password, ...safeUser } = user;
  return safeUser;
}

function getStoredUsers() {
  const users = readStorage(USERS_KEY, []);
  return Array.isArray(users) ? users : [];
}

export function seedDefaultAccounts() {
  const existing = getStoredUsers();
  const existingEmails = new Set(
    existing.map((u) => String(u.email || '').toLowerCase())
  );

  let changed = false;
  const nextUsers = [...existing];

  for (const account of DEFAULT_ACCOUNTS) {
    if (!existingEmails.has(account.email.toLowerCase())) {
      nextUsers.push(account);
      changed = true;
    }
  }

  if (changed || existing.length === 0) {
    writeStorage(USERS_KEY, nextUsers);
  }
}

export async function getCurrentSession() {
  seedDefaultAccounts();
  const session = readStorage(SESSION_KEY, null);
  if (!session || !session.id) return null;

  const users = getStoredUsers();
  const matched = users.find((u) => u.id === session.id);
  return matched ? sanitizeUser(matched) : null;
}

export async function getAllRegisteredEmails() {
  const users = getStoredUsers();
  return users.map((u) => String(u.email || '').toLowerCase());
}

export async function loginWithEmail({ email, password }) {
  seedDefaultAccounts();
  const normalizedEmail = String(email || '').trim().toLowerCase();
  const users = getStoredUsers();

  const matched = users.find(
    (u) => String(u.email || '').toLowerCase() === normalizedEmail
  );

  if (!matched || matched.password !== password) {
    throw new Error('Invalid email or password. Please check your credentials.');
  }

  const safeUser = sanitizeUser(matched);
  writeStorage(SESSION_KEY, safeUser);
  return safeUser;
}

export async function registerStudent(formData) {
  seedDefaultAccounts();
  const users = getStoredUsers();
  const existingEmails = users.map((u) => String(u.email || '').toLowerCase());

  const validationErrors = validateRegisterForm(formData, existingEmails);
  if (Object.keys(validationErrors).length > 0) {
    const error = new Error('Please fix the highlighted form errors.');
    error.fieldErrors = validationErrors;
    throw error;
  }

  const newUser = {
    id:
      typeof crypto !== 'undefined' && crypto.randomUUID
        ? crypto.randomUUID()
        : `student-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    fullName: String(formData.fullName).trim(),
    email: String(formData.email).trim().toLowerCase(),
    password: String(formData.password),
    university: String(formData.university).trim(),
    courseYear: String(formData.courseYear).trim(),
    // Registration always creates a student account
    role: 'student',
    createdAt: new Date().toISOString(),
  };

  writeStorage(USERS_KEY, [...users, newUser]);
  return sanitizeUser(newUser);
}

export async function logoutSession() {
  removeStorage(SESSION_KEY);
}

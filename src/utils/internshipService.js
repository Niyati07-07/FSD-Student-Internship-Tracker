import { readStorage, writeStorage } from './storage';

const INTERNSHIPS_KEY = 'abesec_tracker_internships_v1';

function getStoredInternships() {
  const items = readStorage(INTERNSHIPS_KEY, []);
  return Array.isArray(items) ? items : [];
}

function saveInternships(items) {
  writeStorage(INTERNSHIPS_KEY, items);
}

export async function fetchInternshipsForUser(user) {
  if (!user) return [];
  const all = getStoredInternships();
  if (user.role === 'admin') {
    return all;
  }
  return all.filter((entry) => entry.userId === user.id);
}

export async function createInternshipEntry(payload, user) {
  if (!user) {
    throw new Error('Authentication required.');
  }

  const all = getStoredInternships();
  const now = new Date().toISOString();
  const newEntry = {
    id:
      typeof crypto !== 'undefined' && crypto.randomUUID
        ? crypto.randomUUID()
        : `intern-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    companyName: String(payload.companyName || '').trim(),
    role: String(payload.role || '').trim(),
    locationType: payload.locationType || 'Remote',
    applicationDate: payload.applicationDate || '',
    deadline: payload.deadline || '',
    stipend: String(payload.stipend || '').trim(),
    status: payload.status || 'Wishlist',
    jobLink: String(payload.jobLink || '').trim(),
    contactInfo: String(payload.contactInfo || '').trim(),
    notes: String(payload.notes || '').trim(),
    userId: user.id,
    studentName: user.fullName,
    studentEmail: user.email,
    createdAt: now,
    updatedAt: now,
  };

  const next = [newEntry, ...all];
  saveInternships(next);
  return newEntry;
}

export async function updateInternshipEntry(id, updates, user) {
  if (!user) {
    throw new Error('Authentication required.');
  }

  const all = getStoredInternships();
  const targetIndex = all.findIndex((item) => item.id === id);
  if (targetIndex === -1) {
    throw new Error('Internship entry not found.');
  }

  const target = all[targetIndex];
  if (user.role !== 'admin' && target.userId !== user.id) {
    throw new Error('You do not have permission to edit this entry.');
  }

  const updated = {
    ...target,
    companyName: String(updates.companyName ?? target.companyName).trim(),
    role: String(updates.role ?? target.role).trim(),
    locationType: updates.locationType ?? target.locationType,
    applicationDate: updates.applicationDate ?? target.applicationDate,
    deadline: updates.deadline ?? target.deadline,
    stipend: String(updates.stipend ?? target.stipend).trim(),
    status: updates.status ?? target.status,
    jobLink: String(updates.jobLink ?? target.jobLink).trim(),
    contactInfo: String(updates.contactInfo ?? target.contactInfo).trim(),
    notes: String(updates.notes ?? target.notes).trim(),
    updatedAt: new Date().toISOString(),
  };

  const next = [...all];
  next[targetIndex] = updated;
  saveInternships(next);
  return updated;
}

export async function deleteInternshipEntry(id, user) {
  if (!user) {
    throw new Error('Authentication required.');
  }

  const all = getStoredInternships();
  const target = all.find((item) => item.id === id);
  if (!target) {
    throw new Error('Internship entry not found.');
  }

  if (user.role !== 'admin' && target.userId !== user.id) {
    throw new Error('You do not have permission to delete this entry.');
  }

  const next = all.filter((item) => item.id !== id);
  saveInternships(next);
  return id;
}

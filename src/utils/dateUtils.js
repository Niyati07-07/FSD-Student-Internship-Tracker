const CLOSED_STATUSES = new Set(['Accepted', 'Rejected']);

export function parseLocalDate(dateStr) {
  if (!dateStr) return null;
  const parts = String(dateStr).split('-').map(Number);
  if (parts.length !== 3 || parts.some(Number.isNaN)) return null;
  const [year, month, day] = parts;
  return new Date(year, month - 1, day);
}

export function formatDisplayDate(dateStr) {
  const date = parseLocalDate(dateStr);
  if (!date) return '—';
  return date.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

export function getDeadlineInfo(deadlineStr, status) {
  if (!deadlineStr) {
    return { state: 'none', daysLeft: null, label: '' };
  }

  if (CLOSED_STATUSES.has(status)) {
    return { state: 'closed', daysLeft: null, label: '' };
  }

  const deadlineDate = parseLocalDate(deadlineStr);
  if (!deadlineDate) {
    return { state: 'none', daysLeft: null, label: '' };
  }

  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const diffMs = deadlineDate.getTime() - today.getTime();
  const daysLeft = Math.round(diffMs / (1000 * 60 * 60 * 24));

  if (daysLeft < 0) {
    const overdueDays = Math.abs(daysLeft);
    return {
      state: 'overdue',
      daysLeft,
      label: `Overdue by ${overdueDays} day${overdueDays === 1 ? '' : 's'}`,
    };
  }

  if (daysLeft === 0) {
    return {
      state: 'soon',
      daysLeft: 0,
      label: 'Due today',
    };
  }

  if (daysLeft <= 7) {
    return {
      state: 'soon',
      daysLeft,
      label: `Due in ${daysLeft} day${daysLeft === 1 ? '' : 's'}`,
    };
  }

  return { state: 'normal', daysLeft, label: '' };
}

export function getTodayDateInputValue() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

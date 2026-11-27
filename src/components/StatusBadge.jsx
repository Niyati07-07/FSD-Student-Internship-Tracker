const STATUS_CLASS_MAP = {
  Wishlist: 'status-wishlist',
  Applied: 'status-applied',
  'Interview Scheduled': 'status-interview-scheduled',
  Offer: 'status-offer',
  Rejected: 'status-rejected',
  Accepted: 'status-accepted',
};

export function StatusBadge({ status }) {
  const statusClass = STATUS_CLASS_MAP[status] || 'status-wishlist';
  return <span className={`status-badge ${statusClass}`}>{status}</span>;
}

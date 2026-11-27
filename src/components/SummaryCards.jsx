export function SummaryCards({ internships }) {
  const total = internships.length;
  const interviews = internships.filter(
    (item) => item.status === 'Interview Scheduled'
  ).length;
  const offers = internships.filter(
    (item) => item.status === 'Offer' || item.status === 'Accepted'
  ).length;
  const acceptedCount = internships.filter(
    (item) => item.status === 'Accepted'
  ).length;
  const rejections = internships.filter(
    (item) => item.status === 'Rejected'
  ).length;

  return (
    <section className="summary-grid" aria-label="Internship summary">
      <div className="summary-card">
        <span className="summary-label">Total Applications</span>
        <span className="summary-value">{total}</span>
        <span className="summary-meta">All tracked internships</span>
      </div>

      <div className="summary-card card-interviews">
        <span className="summary-label">Interviews</span>
        <span className="summary-value">{interviews}</span>
        <span className="summary-meta">Scheduled interviews</span>
      </div>

      <div className="summary-card card-offers">
        <span className="summary-label">Offers</span>
        <span className="summary-value">{offers}</span>
        <span className="summary-meta">
          {acceptedCount > 0
            ? `${acceptedCount} accepted`
            : 'Offers & accepted'}
        </span>
      </div>

      <div className="summary-card card-rejections">
        <span className="summary-label">Rejections</span>
        <span className="summary-value">{rejections}</span>
        <span className="summary-meta">Closed outcomes</span>
      </div>
    </section>
  );
}

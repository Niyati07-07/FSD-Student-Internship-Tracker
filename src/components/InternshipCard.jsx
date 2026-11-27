import { formatDisplayDate, getDeadlineInfo } from '../utils/dateUtils';
import { Button } from './Button';
import { StatusBadge } from './StatusBadge';

export function InternshipCard({
  internship,
  isAdmin = false,
  showStatus = true,
  onEdit,
  onDelete,
}) {
  const deadlineInfo = getDeadlineInfo(internship.deadline, internship.status);
  const urgencyClass =
    deadlineInfo.state === 'overdue'
      ? 'card-overdue'
      : deadlineInfo.state === 'soon'
        ? 'card-soon'
        : '';

  return (
    <article className={`internship-card ${urgencyClass}`.trim()}>
      <div className="card-top">
        <div>
          <h4 className="card-company">{internship.companyName}</h4>
          <p className="card-role">{internship.role}</p>
        </div>
        {showStatus && <StatusBadge status={internship.status} />}
      </div>

      {isAdmin && internship.studentName && (
        <span className="card-student-chip">
          Student: {internship.studentName}
        </span>
      )}

      <div className="card-meta-list">
        <span>
          <strong>Mode:</strong> {internship.locationType}
          {internship.stipend ? ` • Stipend: ${internship.stipend}` : ''}
        </span>
        <span>
          <strong>Applied:</strong> {formatDisplayDate(internship.applicationDate)}
        </span>
        <span>
          <strong>Deadline:</strong> {formatDisplayDate(internship.deadline)}
        </span>
        {deadlineInfo.label && (
          <span
            className={`deadline-pill ${
              deadlineInfo.state === 'overdue'
                ? 'deadline-overdue'
                : 'deadline-soon'
            }`}
          >
            {deadlineInfo.label}
          </span>
        )}
        {internship.contactInfo && (
          <span>
            <strong>Contact:</strong> {internship.contactInfo}
          </span>
        )}
      </div>

      {internship.notes && <p className="card-notes">{internship.notes}</p>}

      <div className="card-actions">
        <div>
          {internship.jobLink && (
            <a
              href={internship.jobLink}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost btn-sm"
            >
              Job Link
            </a>
          )}
        </div>
        <div className="table-actions">
          <Button
            variant="secondary"
            size="sm"
            onClick={() => onEdit(internship)}
            aria-label={`Edit ${internship.companyName} ${internship.role}`}
          >
            Edit
          </Button>
          <Button
            variant="danger"
            size="sm"
            onClick={() => onDelete(internship)}
            aria-label={`Delete ${internship.companyName} ${internship.role}`}
          >
            Delete
          </Button>
        </div>
      </div>
    </article>
  );
}

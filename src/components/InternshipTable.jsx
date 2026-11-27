import { formatDisplayDate, getDeadlineInfo } from '../utils/dateUtils';
import { Button } from './Button';
import { StatusBadge } from './StatusBadge';

export function InternshipTable({
  internships,
  isAdmin = false,
  onEdit,
  onDelete,
}) {
  return (
    <div className="table-container">
      <table className="internship-table">
        <thead>
          <tr>
            <th>Company &amp; Role</th>
            {isAdmin && <th>Student Name</th>}
            <th>Location</th>
            <th>Applied On</th>
            <th>Deadline</th>
            <th>Stipend</th>
            <th>Status</th>
            <th>Contact / Link</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {internships.map((item) => {
            const deadlineInfo = getDeadlineInfo(item.deadline, item.status);
            const rowClass =
              deadlineInfo.state === 'overdue'
                ? 'row-overdue'
                : deadlineInfo.state === 'soon'
                  ? 'row-soon'
                  : '';

            return (
              <tr key={item.id} className={rowClass}>
                <td>
                  <div className="table-company">{item.companyName}</div>
                  <div className="table-role">{item.role}</div>
                  {item.notes && (
                    <div
                      className="table-role"
                      style={{ marginTop: '0.2rem', maxWidth: '240px' }}
                    >
                      {item.notes}
                    </div>
                  )}
                </td>

                {isAdmin && (
                  <td>
                    <div className="table-company">
                      {item.studentName || 'Student'}
                    </div>
                    {item.studentEmail && (
                      <div className="table-role">{item.studentEmail}</div>
                    )}
                  </td>
                )}

                <td>{item.locationType}</td>
                <td>{formatDisplayDate(item.applicationDate)}</td>
                <td>
                  <div>{formatDisplayDate(item.deadline)}</div>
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
                </td>
                <td>{item.stipend || '—'}</td>
                <td>
                  <StatusBadge status={item.status} />
                </td>
                <td>
                  <div className="table-role">
                    {item.contactInfo || '—'}
                  </div>
                  {item.jobLink && (
                    <a
                      href={item.jobLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ fontSize: '0.8rem', fontWeight: 600 }}
                    >
                      View Posting
                    </a>
                  )}
                </td>
                <td>
                  <div className="table-actions">
                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={() => onEdit(item)}
                      aria-label={`Edit ${item.companyName} ${item.role}`}
                    >
                      Edit
                    </Button>
                    <Button
                      variant="danger"
                      size="sm"
                      onClick={() => onDelete(item)}
                      aria-label={`Delete ${item.companyName} ${item.role}`}
                    >
                      Delete
                    </Button>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

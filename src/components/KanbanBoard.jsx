import { INTERNSHIP_STATUSES } from '../utils/constants';
import { InternshipCard } from './InternshipCard';
import { StatusBadge } from './StatusBadge';

export function KanbanBoard({
  internships,
  isAdmin = false,
  onEdit,
  onDelete,
}) {
  return (
    <section className="kanban-board" aria-label="Internship Kanban board">
      {INTERNSHIP_STATUSES.map((status) => {
        const items = internships.filter((entry) => entry.status === status);
        return (
          <div key={status} className="kanban-column">
            <div className="kanban-col-header">
              <StatusBadge status={status} />
              <span className="kanban-count">{items.length}</span>
            </div>

            {items.length === 0 ? (
              <div className="kanban-empty">No entries</div>
            ) : (
              items.map((item) => (
                <InternshipCard
                  key={item.id}
                  internship={item}
                  isAdmin={isAdmin}
                  showStatus={false}
                  onEdit={onEdit}
                  onDelete={onDelete}
                />
              ))
            )}
          </div>
        );
      })}
    </section>
  );
}

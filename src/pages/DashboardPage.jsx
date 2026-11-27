import { useMemo, useState } from 'react';
import { Button } from '../components/Button';
import { DeleteConfirmModal } from '../components/DeleteConfirmModal';
import { InternshipFormModal } from '../components/InternshipFormModal';
import { InternshipTable } from '../components/InternshipTable';
import { KanbanBoard } from '../components/KanbanBoard';
import { SummaryCards } from '../components/SummaryCards';
import { useAuth } from '../hooks/useAuth';
import { useInternships } from '../hooks/useInternships';
import { INTERNSHIP_STATUSES, SORT_OPTIONS } from '../utils/constants';
import { parseLocalDate } from '../utils/dateUtils';

export function DashboardPage() {
  const { user, isAdmin } = useAuth();
  const {
    internships,
    loading,
    saving,
    error,
    addInternship,
    editInternship,
    removeInternship,
  } = useInternships(user);

  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [sortBy, setSortBy] = useState('applicationDate_desc');
  const [viewMode, setViewMode] = useState('table');

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [deletingItem, setDeletingItem] = useState(null);

  const filteredAndSorted = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const filtered = internships.filter((item) => {
      const matchesStatus =
        statusFilter === 'ALL' || item.status === statusFilter;

      const matchesSearch =
        !query ||
        item.companyName.toLowerCase().includes(query) ||
        item.role.toLowerCase().includes(query) ||
        (isAdmin &&
          String(item.studentName || '')
            .toLowerCase()
            .includes(query));

      return matchesStatus && matchesSearch;
    });

    const [field, direction] = sortBy.split('_');
    const multiplier = direction === 'asc' ? 1 : -1;

    return [...filtered].sort((a, b) => {
      const dateA = parseLocalDate(a[field])?.getTime() ?? 0;
      const dateB = parseLocalDate(b[field])?.getTime() ?? 0;
      return (dateA - dateB) * multiplier;
    });
  }, [internships, searchQuery, statusFilter, sortBy, isAdmin]);

  const openAddModal = () => {
    setEditingItem(null);
    setIsFormOpen(true);
  };

  const openEditModal = (item) => {
    setEditingItem(item);
    setIsFormOpen(true);
  };

  const handleSaveInternship = async (formData) => {
    if (editingItem) {
      await editInternship(editingItem.id, formData);
    } else {
      await addInternship(formData);
    }
  };

  const handleConfirmDelete = async () => {
    if (!deletingItem) return;
    await removeInternship(deletingItem.id);
    setDeletingItem(null);
  };

  return (
    <div aria-labelledby="dashboard-heading">
      <div className="dashboard-header">
        <div>
          <h1 id="dashboard-heading" className="dashboard-title">
            {isAdmin ? 'Admin Internship Overview' : 'My Internship Tracker'}
          </h1>
          <p className="dashboard-subtitle">
            {isAdmin
              ? 'Viewing and managing internship applications across all students.'
              : `${user?.university || 'ABESEC Ghaziabad'}${user?.courseYear ? ` • ${user.courseYear}` : ''}`}
          </p>
        </div>

        <Button onClick={openAddModal}>+ Add Internship</Button>
      </div>

      <SummaryCards internships={internships} />

      <div className="toolbar-card">
        <div className="toolbar-filters">
          <div className="search-input">
            <label htmlFor="internship-search" className="sr-only">
              Search by company or role
            </label>
            <input
              id="internship-search"
              type="search"
              className="form-control"
              placeholder={
                isAdmin
                  ? 'Search company, role, or student...'
                  : 'Search by company or role...'
              }
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
            />
          </div>

          <div className="filter-select">
            <label htmlFor="status-filter" className="sr-only">
              Filter by status
            </label>
            <select
              id="status-filter"
              className="form-control"
              value={statusFilter}
              onChange={(event) => setStatusFilter(event.target.value)}
            >
              <option value="ALL">All Statuses</option>
              {INTERNSHIP_STATUSES.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
          </div>

          <div className="filter-select">
            <label htmlFor="sort-select" className="sr-only">
              Sort internships
            </label>
            <select
              id="sort-select"
              className="form-control"
              value={sortBy}
              onChange={(event) => setSortBy(event.target.value)}
            >
              {SORT_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="view-toggle" role="group" aria-label="View mode">
          <button
            type="button"
            className={`view-toggle-btn ${viewMode === 'table' ? 'active' : ''}`}
            onClick={() => setViewMode('table')}
            aria-pressed={viewMode === 'table'}
          >
            Table View
          </button>
          <button
            type="button"
            className={`view-toggle-btn ${viewMode === 'kanban' ? 'active' : ''}`}
            onClick={() => setViewMode('kanban')}
            aria-pressed={viewMode === 'kanban'}
          >
            Kanban Board
          </button>
        </div>
      </div>

      {error && (
        <div
          className="alert alert-error"
          role="alert"
          style={{ marginBottom: '1rem' }}
        >
          {error}
        </div>
      )}

      {loading ? (
        <div className="state-panel" role="status" aria-live="polite">
          <div className="spinner" aria-hidden="true" />
          <p>Loading internship applications...</p>
        </div>
      ) : internships.length === 0 ? (
        <div className="state-panel">
          <h2>No internships yet. Add your first one!</h2>
          <p>
            Start tracking your applications, upcoming deadlines, interviews,
            and offers in one place.
          </p>
          <Button onClick={openAddModal}>+ Add First Internship</Button>
        </div>
      ) : filteredAndSorted.length === 0 ? (
        <div className="state-panel">
          <h3>No matching internships found</h3>
          <p>Try clearing your search query or changing the status filter.</p>
          <Button
            variant="secondary"
            onClick={() => {
              setSearchQuery('');
              setStatusFilter('ALL');
            }}
          >
            Reset Filters
          </Button>
        </div>
      ) : viewMode === 'table' ? (
        <InternshipTable
          internships={filteredAndSorted}
          isAdmin={isAdmin}
          onEdit={openEditModal}
          onDelete={setDeletingItem}
        />
      ) : (
        <KanbanBoard
          internships={filteredAndSorted}
          isAdmin={isAdmin}
          onEdit={openEditModal}
          onDelete={setDeletingItem}
        />
      )}

      <InternshipFormModal
        isOpen={isFormOpen}
        onClose={() => {
          setIsFormOpen(false);
          setEditingItem(null);
        }}
        onSubmit={handleSaveInternship}
        editingItem={editingItem}
        saving={saving}
      />

      <DeleteConfirmModal
        isOpen={Boolean(deletingItem)}
        item={deletingItem}
        onClose={() => setDeletingItem(null)}
        onConfirm={handleConfirmDelete}
        deleting={saving}
      />
    </div>
  );
}

import { useState, useEffect, useCallback } from 'react';
import { getTasks, deleteTask as deleteTaskApi } from '../services/api';
import TaskTable from '../components/tasks/TaskTable.jsx';
import StatCard from '../components/tasks/StatCard.jsx';
import ConfirmDialog from '../components/common/ConfirmDialog.jsx';
import Toast from '../components/common/Toast.jsx';

/**
 * Dashboard Page
 * - Summary cards: Total / Pending / In-Progress / Completed counts.
 *   These are computed from the full task list, so they stay accurate
 *   no matter which filters are active.
 * - Search tasks by title (applies on Enter or the Search button,
 *   not on every keystroke).
 * - Filter by status and priority. The backend accepts `?status=`
 *   (see services/api.js), but filtering here is done client-side so
 *   the summary cards above always reflect all tasks.
 * - Task table with Edit/Delete actions.
 * - Delete uses an accessible confirmation dialog.
 * - Loading indicator, error banner and empty states.
 * - Auto-dismissing success/error toast notifications.
 */
const Dashboard = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [searchInput, setSearchInput] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [priorityFilter, setPriorityFilter] = useState('all');

  const [toast, setToast] = useState(null);
  const [taskToDelete, setTaskToDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const showToast = useCallback((type, text) => {
    setToast({ type, text });
  }, []);

  // Auto-dismiss toasts after 3.5 seconds
  useEffect(() => {
    if (!toast) return undefined;
    const timer = setTimeout(() => setToast(null), 3500);
    return () => clearTimeout(timer);
  }, [toast]);

  const fetchTasks = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await getTasks();

      // Backend returns { success: true, count, data: [tasks] }
      if (!response?.success) {
        throw new Error(response?.message || 'Failed to load tasks');
      }
      setTasks(response.data || []);
    } catch (err) {
      const message = err?.message || 'Failed to load tasks';
      setError(message);
      showToast('error', message);
      setTasks([]);
    } finally {
      setLoading(false);
    }
  }, [showToast]);

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  const confirmDelete = async () => {
    if (!taskToDelete) return;
    setDeleting(true);
    try {
      const response = await deleteTaskApi(taskToDelete._id);
      if (!response?.success) {
        showToast('error', response?.message || 'Failed to delete task');
        return;
      }
      showToast('success', 'Task deleted successfully');
      setTaskToDelete(null);
      await fetchTasks();
    } catch (err) {
      showToast('error', err?.message || 'Failed to delete task');
    } finally {
      setDeleting(false);
    }
  };

  const handleSearchSubmit = (event) => {
    event.preventDefault();
    setSearchQuery(searchInput.trim());
  };

  const clearFilters = () => {
    setSearchInput('');
    setSearchQuery('');
    setStatusFilter('all');
    setPriorityFilter('all');
  };

  const hasActiveFilters =
    searchQuery.trim() !== '' || statusFilter !== 'all' || priorityFilter !== 'all';

  // Title search + status/priority filtering (all client-side)
  const visibleTasks = tasks.filter((task) => {
    const matchesSearch =
      !searchQuery ||
      task.title?.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus =
      statusFilter === 'all' || task.status === statusFilter;
    const matchesPriority =
      priorityFilter === 'all' || task.priority === priorityFilter;
    return matchesSearch && matchesStatus && matchesPriority;
  });

  // Summary counts always reflect the full task list
  const totalCount = tasks.length;
  const pendingCount = tasks.filter((t) => t.status === 'pending').length;
  const inProgressCount = tasks.filter((t) => t.status === 'in-progress').length;
  const completedCount = tasks.filter((t) => t.status === 'completed').length;

  return (
    <div>
      <Toast
        type={toast?.type}
        message={toast?.text}
        onClose={() => setToast(null)}
      />

      {/* Summary Cards */}
      <section className="summary-cards" aria-label="Task summary">
        <StatCard label="Total Tasks" value={totalCount} />
        <StatCard label="Pending" value={pendingCount} />
        <StatCard label="In Progress" value={inProgressCount} />
        <StatCard label="Completed" value={completedCount} />
      </section>

      {/* Search — applies on Enter or the Search button (not on every keystroke) */}
      <form className="search-bar" onSubmit={handleSearchSubmit}>
        <label htmlFor="task-search" className="sr-only">
          Search tasks by title
        </label>
        <input
          id="task-search"
          type="text"
          placeholder="Search by title…"
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
          className="search-input"
        />
        <button type="submit" className="btn btn-secondary">
          Search
        </button>
      </form>

      {/* Filters */}
      <div className="filters">
        <div className="filter-field">
          <label htmlFor="status-filter">Status</label>
          <select
            id="status-filter"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="all">All Statuses</option>
            <option value="pending">Pending</option>
            <option value="in-progress">In Progress</option>
            <option value="completed">Completed</option>
          </select>
        </div>

        <div className="filter-field">
          <label htmlFor="priority-filter">Priority</label>
          <select
            id="priority-filter"
            value={priorityFilter}
            onChange={(e) => setPriorityFilter(e.target.value)}
          >
            <option value="all">All Priorities</option>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </div>

        {hasActiveFilters && (
          <button type="button" className="btn btn-outline" onClick={clearFilters}>
            Clear filters
          </button>
        )}
      </div>

      {error && (
        <div className="error-banner" role="alert">
          <span>{error}</span>
          <button
            type="button"
            className="btn btn-outline btn-sm"
            onClick={fetchTasks}
          >
            Retry
          </button>
        </div>
      )}

      {loading ? (
        <div className="loading-state">
          <span className="spinner" aria-hidden="true" />
          <span>Loading tasks…</span>
        </div>
      ) : visibleTasks.length === 0 ? (
        <div className="empty-state">
          {hasActiveFilters ? (
            <>
              <p>No tasks match the current search or filters.</p>
              <button
                type="button"
                className="btn btn-outline"
                onClick={clearFilters}
              >
                Clear search &amp; filters
              </button>
            </>
          ) : (
            <>
              <p>No tasks yet.</p>
              <p>Click “New Task” to create your first one.</p>
            </>
          )}
        </div>
      ) : (
        <TaskTable tasks={visibleTasks} onDelete={(task) => setTaskToDelete(task)} />
      )}

      <ConfirmDialog
        open={Boolean(taskToDelete)}
        title="Delete task"
        message={`Delete “${taskToDelete?.title || 'this task'}”? This cannot be undone.`}
        confirmLabel="Delete"
        loading={deleting}
        onConfirm={confirmDelete}
        onCancel={() => setTaskToDelete(null)}
      />
    </div>
  );
};

export default Dashboard;

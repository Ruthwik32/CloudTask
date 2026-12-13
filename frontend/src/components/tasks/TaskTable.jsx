import { Link } from 'react-router-dom';

/**
 * TaskTable Component
 * Renders tasks in a responsive table.
 * Columns: Title, Description, Priority, Status, Due Date, Actions.
 *
 * Props:
 * - tasks: array of task objects from the backend
 * - onDelete(task): called with the full task when Delete is clicked
 *   (the Dashboard opens a confirmation dialog with it)
 */

const STATUS_LABELS = {
  pending: 'Pending',
  'in-progress': 'In Progress',
  completed: 'Completed',
};

const formatDate = (dateStr) => {
  if (!dateStr) return '-';
  const date = new Date(dateStr);
  // YYYY-MM-DD in UTC to avoid timezone day-shifts
  return Number.isNaN(date.getTime()) ? '-' : date.toISOString().split('T')[0];
};

const TaskTable = ({ tasks = [], onDelete }) => (
  <div className="table-wrapper">
    <table className="task-table">
      <thead>
        <tr>
          <th scope="col">Title</th>
          <th scope="col">Description</th>
          <th scope="col">Priority</th>
          <th scope="col">Status</th>
          <th scope="col">Due Date</th>
          <th scope="col">Actions</th>
        </tr>
      </thead>
      <tbody>
        {tasks.map((task) => (
          <tr key={task._id}>
            <td>{task.title}</td>
            <td>{task.description || '-'}</td>
            <td>
              {/* CSS classes: .badge.low / .medium / .high */}
              <span className={`badge ${task.priority}`}>{task.priority}</span>
            </td>
            <td>
              {/* CSS classes: .badge.pending / .in-progress / .completed */}
              <span className={`badge ${task.status}`}>
                {STATUS_LABELS[task.status] || task.status}
              </span>
            </td>
            <td>{formatDate(task.dueDate)}</td>
            <td className="actions-cell">
              <Link to={`/edit/${task._id}`} className="btn btn-sm btn-outline">
                Edit
              </Link>
              <button
                type="button"
                className="btn btn-sm btn-danger"
                onClick={() => onDelete?.(task)}
                aria-label={`Delete task ${task.title}`}
              >
                Delete
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

export default TaskTable;

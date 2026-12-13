import { useState, useEffect } from 'react';
import { format } from 'date-fns';

/**
 * TaskForm Component
 * Reusable form shared by the Create and Edit pages.
 *
 * Fields:
 * - title: required, trimmed (backend trims too)
 * - description: optional
 * - priority: low | medium | high (default medium)
 * - status: pending | in-progress | completed (default pending)
 * - dueDate: required, must be a valid date
 *
 * Validation runs on submit and clears per-field as the user types.
 * Every field has an associated <label htmlFor> for accessibility.
 */
function TaskForm({
  initialData,
  onSubmit,
  onCancel,
  loading,
  mode = 'create', // 'create' or 'edit'
}) {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    priority: 'medium',
    status: 'pending',
    dueDate: '',
  });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (initialData) {
      setFormData({
        title: initialData.title || '',
        description: initialData.description || '',
        priority: initialData.priority || 'medium',
        status: initialData.status || 'pending',
        // <input type="date"> needs YYYY-MM-DD
        dueDate: initialData.dueDate
          ? format(new Date(initialData.dueDate), 'yyyy-MM-dd')
          : '',
      });
    }
  }, [initialData]);

  const validate = () => {
    const newErrors = {};

    if (!formData.title.trim()) {
      newErrors.title = 'Title is required';
    }

    if (!formData.dueDate) {
      newErrors.dueDate = 'Due date is required';
    } else if (Number.isNaN(new Date(formData.dueDate).getTime())) {
      newErrors.dueDate = 'Please enter a valid date';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    onSubmit({ ...formData, title: formData.title.trim() });
  };

  return (
    <form onSubmit={handleSubmit} className="task-form" noValidate>
      <h2>{mode === 'create' ? 'Create Task' : 'Edit Task'}</h2>

      <div className="form-group">
        <label htmlFor="title">
          Title <span className="required">*</span>
        </label>
        <input
          type="text"
          id="title"
          name="title"
          value={formData.title}
          onChange={handleChange}
          className={errors.title ? 'error' : ''}
          aria-invalid={Boolean(errors.title)}
          aria-describedby={errors.title ? 'title-error' : undefined}
          placeholder="e.g. Prepare sprint demo"
        />
        {errors.title && (
          <span className="error-message" id="title-error" role="alert">
            {errors.title}
          </span>
        )}
      </div>

      <div className="form-group">
        <label htmlFor="description">Description</label>
        <textarea
          id="description"
          name="description"
          value={formData.description}
          onChange={handleChange}
          rows={3}
          placeholder="Optional details…"
        />
      </div>

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="priority">Priority</label>
          <select
            id="priority"
            name="priority"
            value={formData.priority}
            onChange={handleChange}
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="status">Status</label>
          <select
            id="status"
            name="status"
            value={formData.status}
            onChange={handleChange}
          >
            <option value="pending">Pending</option>
            <option value="in-progress">In Progress</option>
            <option value="completed">Completed</option>
          </select>
        </div>
      </div>

      <div className="form-group">
        <label htmlFor="dueDate">
          Due Date <span className="required">*</span>
        </label>
        <input
          type="date"
          id="dueDate"
          name="dueDate"
          value={formData.dueDate}
          onChange={handleChange}
          className={errors.dueDate ? 'error' : ''}
          aria-invalid={Boolean(errors.dueDate)}
          aria-describedby={errors.dueDate ? 'dueDate-error' : undefined}
        />
        {errors.dueDate && (
          <span className="error-message" id="dueDate-error" role="alert">
            {errors.dueDate}
          </span>
        )}
      </div>

      <div className="form-actions">
        <button
          type="button"
          className="btn btn-secondary"
          onClick={onCancel}
          disabled={loading}
        >
          Cancel
        </button>
        <button type="submit" className="btn btn-primary" disabled={loading}>
          {loading
            ? 'Saving…'
            : mode === 'create'
              ? 'Create Task'
              : 'Save Changes'}
        </button>
      </div>
    </form>
  );
}

export default TaskForm;

import { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { getTaskById, updateTask, deleteTask } from '../services/api';
import TaskForm from '../components/forms/TaskForm.jsx';
import ConfirmDialog from '../components/common/ConfirmDialog.jsx';
import Toast from '../components/common/Toast.jsx';

/**
 * TaskEdit Page (route: /edit/:id)
 * - Fetches the task by ID and pre-fills the shared TaskForm
 * - Update via PUT, or Delete with a confirmation dialog
 * - Backend shape: { success, data: task } — note `response.data`
 *   IS the task here (single task), unlike the list endpoint where
 *   `response.data` is an array.
 */
const TaskEdit = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [task, setTask] = useState(null);
  const [loadingTask, setLoadingTask] = useState(true);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [message, setMessage] = useState(null);

  useEffect(() => {
    if (!message) return undefined;
    const timer = setTimeout(() => setMessage(null), 3500);
    return () => clearTimeout(timer);
  }, [message]);

  useEffect(() => {
    const loadTask = async () => {
      try {
        const response = await getTaskById(id);
        if (!response?.success) {
          setMessage({
            type: 'error',
            text: response?.message || 'Task not found',
          });
          setTask(null);
          return;
        }
        setTask(response.data);
      } catch (err) {
        setMessage({
          type: 'error',
          text: err?.message || 'Failed to load task',
        });
        setTask(null);
      } finally {
        setLoadingTask(false);
      }
    };

    loadTask();
  }, [id]);

  const handleUpdate = async (data) => {
    setSaving(true);
    setMessage(null);
    try {
      const response = await updateTask(id, data);
      if (!response?.success) {
        setMessage({
          type: 'error',
          text: response?.message || 'Failed to update task',
        });
        return;
      }
      setMessage({ type: 'success', text: 'Task updated successfully' });
      navigate('/');
    } catch (err) {
      setMessage({
        type: 'error',
        text: err?.message || 'Failed to update task',
      });
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    setDeleting(true);
    try {
      const response = await deleteTask(id);
      if (!response?.success) {
        setMessage({
          type: 'error',
          text: response?.message || 'Failed to delete task',
        });
        return;
      }
      setMessage({ type: 'success', text: 'Task deleted successfully' });
      setConfirmOpen(false);
      navigate('/');
    } catch (err) {
      setMessage({
        type: 'error',
        text: err?.message || 'Failed to delete task',
      });
    } finally {
      setDeleting(false);
    }
  };

  if (loadingTask) {
    return (
      <div className="loading-state">
        <span className="spinner" aria-hidden="true" />
        <span>Loading task…</span>
      </div>
    );
  }

  if (!task) {
    return (
      <div className="page">
        <Toast
          type={message?.type}
          message={message?.text}
          onClose={() => setMessage(null)}
        />
        <div className="empty-state">
          <p>This task could not be loaded.</p>
          <Link to="/" className="btn btn-secondary">
            Back to Dashboard
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="page">
      <Toast
        type={message?.type}
        message={message?.text}
        onClose={() => setMessage(null)}
      />

      <div className="page-header">
        <h2>Edit Task</h2>
        <Link to="/" className="btn btn-secondary">
          Back to Dashboard
        </Link>
      </div>

      <TaskForm
        initialData={task}
        onSubmit={handleUpdate}
        onCancel={() => navigate('/')}
        loading={saving}
        mode="edit"
      />

      <div className="delete-actions">
        <button
          type="button"
          className="btn btn-danger"
          onClick={() => setConfirmOpen(true)}
        >
          Delete Task
        </button>
      </div>

      <ConfirmDialog
        open={confirmOpen}
        title="Delete task"
        message={`Delete “${task.title}”? This cannot be undone.`}
        confirmLabel="Delete"
        loading={deleting}
        onConfirm={handleDelete}
        onCancel={() => setConfirmOpen(false)}
      />
    </div>
  );
};

export default TaskEdit;

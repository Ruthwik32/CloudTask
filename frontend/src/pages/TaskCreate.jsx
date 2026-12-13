import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { createTask } from '../services/api';
import TaskForm from '../components/forms/TaskForm.jsx';
import Toast from '../components/common/Toast.jsx';

/**
 * TaskCreate Page (route: /create)
 * - Form to create a new task (validation handled in TaskForm)
 * - Saves through the API service, shows a toast, then navigates
 *   to the dashboard (no full-page reload).
 */
const TaskCreate = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(null);

  useEffect(() => {
    if (!message) return undefined;
    const timer = setTimeout(() => setMessage(null), 3500);
    return () => clearTimeout(timer);
  }, [message]);

  const handleSubmit = async (data) => {
    setLoading(true);
    setMessage(null);
    try {
      const response = await createTask(data);
      if (!response?.success) {
        setMessage({
          type: 'error',
          text: response?.message || 'Failed to create task',
        });
        return;
      }
      setMessage({ type: 'success', text: 'Task created successfully' });
      navigate('/');
    } catch (err) {
      setMessage({
        type: 'error',
        text: err?.message || 'Failed to create task',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page">
      <Toast
        type={message?.type}
        message={message?.text}
        onClose={() => setMessage(null)}
      />

      <div className="page-header">
        <h2>Create Task</h2>
        <Link to="/" className="btn btn-secondary">
          Back to Dashboard
        </Link>
      </div>

      <TaskForm
        initialData={null}
        onSubmit={handleSubmit}
        onCancel={() => navigate('/')}
        loading={loading}
        mode="create"
      />
    </div>
  );
};

export default TaskCreate;

import { Link, useLocation } from 'react-router-dom';

/**
 * Header Component
 * - Hamburger toggle for the mobile sidebar
 * - Page title that follows the current route
 * - "New Task" CTA
 */
const Header = ({ onToggle }) => {
  const { pathname } = useLocation();

  const pageTitle = pathname.startsWith('/create')
    ? 'Create Task'
    : pathname.startsWith('/edit')
      ? 'Edit Task'
      : 'Dashboard';

  return (
    <header className="header">
      <button
        type="button"
        className="hamburger"
        onClick={onToggle}
        aria-label="Toggle navigation menu"
      >
        ☰
      </button>
      <div className="app-title">
        <Link to="/" className="brand-link">
          {pageTitle}
        </Link>
        <span className="subtitle">Task Management Dashboard</span>
      </div>
      <div className="actions">
        <Link to="/create" className="btn btn-primary">
          + New Task
        </Link>
      </div>
    </header>
  );
};

export default Header;

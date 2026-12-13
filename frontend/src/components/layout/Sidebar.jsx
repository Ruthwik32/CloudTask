import { NavLink } from 'react-router-dom';

/**
 * Sidebar Component
 * - Desktop: fixed left panel.
 * - Mobile (< 768px): hidden off-canvas until `isOpen` adds the
 *   `open` class (toggled by the hamburger in the Header).
 * - Links to Dashboard and Create Task, with active highlighting.
 */
const Sidebar = ({ isOpen, onNavigate }) => (
  <nav className={`sidebar${isOpen ? ' open' : ''}`} aria-label="Main navigation">
    <div className="brand">
      <h2>CloudTask</h2>
    </div>
    <ul className="sidebar-menu">
      <li className="nav-item">
        <NavLink
          to="/"
          end
          className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
          onClick={onNavigate}
        >
          Dashboard
        </NavLink>
      </li>
      <li className="nav-item">
        <NavLink
          to="/create"
          className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
          onClick={onNavigate}
        >
          Create Task
        </NavLink>
      </li>
    </ul>
    <p className="sidebar-footer">Frigga assessment build</p>
  </nav>
);

export default Sidebar;

import { useState } from 'react';
import Sidebar from './Sidebar.jsx';
import Header from './Header.jsx';

/**
 * DashboardLayout
 * Combines Sidebar (left) + Header (top) + page content.
 * Owns the mobile sidebar open/closed state.
 *
 * CSS note: the sidebar is `position: fixed`, so only `.layout-content`
 * needs the 260px left margin on desktop. On mobile the margin is removed
 * and the sidebar slides in as an overlay controlled by the `open` class.
 */
const DashboardLayout = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="dashboard-layout">
      <Sidebar
        isOpen={sidebarOpen}
        onNavigate={() => setSidebarOpen(false)}
      />
      <div className="layout-content">
        <Header onToggle={() => setSidebarOpen((open) => !open)} />
        <main className="page-content">{children}</main>
      </div>
    </div>
  );
};

export default DashboardLayout;

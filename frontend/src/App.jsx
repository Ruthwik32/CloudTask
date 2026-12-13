import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import DashboardLayout from './components/layout/DashboardLayout';
import Dashboard from './pages/Dashboard.jsx';
import TaskCreate from './pages/TaskCreate.jsx';
import TaskEdit from './pages/TaskEdit.jsx';

/**
 * Main App component with routing
 * Wraps all pages in a layout that includes Sidebar and Header
 */
const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<DashboardLayout><Dashboard /></DashboardLayout>} />
        <Route path="/create" element={<DashboardLayout><TaskCreate /></DashboardLayout>} />
        <Route path="/edit/:id" element={<DashboardLayout><TaskEdit /></DashboardLayout>} />
      </Routes>
    </Router>
  );
};

export default App;
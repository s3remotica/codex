import { Link, NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Layout = ({ children }) => {
  const { user, logout } = useAuth();

  return (
    <div className="app-shell">
      <header className="top-nav">
        <Link className="brand" to="/">Expenses Tracker</Link>
        <nav>
          <NavLink to="/">Dashboard</NavLink>
          <NavLink to="/expenses">Expenses</NavLink>
          <NavLink to="/reports">Reports</NavLink>
        </nav>
        <div className="user-actions">
          <span>{user?.name}</span>
          <button onClick={logout}>Logout</button>
        </div>
      </header>
      <main className="page-content">{children}</main>
    </div>
  );
};

export default Layout;

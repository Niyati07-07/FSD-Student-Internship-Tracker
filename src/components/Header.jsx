import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { Button } from './Button';

export function Header() {
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link
          to={isAuthenticated ? '/dashboard' : '/login'}
          className="brand-link"
        >
          <span className="brand-emblem" aria-hidden="true">
            AB
          </span>
          <span className="brand-text">
            <span className="brand-title">ABESEC Ghaziabad</span>
            <span className="brand-subtitle">Student Internship Tracker</span>
          </span>
        </Link>

        <nav className="header-nav" aria-label="Main navigation">
          {isAuthenticated && user ? (
            <>
              <div className="user-pill">
                <span className="user-name">{user.fullName}</span>
                <span className="role-tag">{user.role}</span>
              </div>
              <Button
                variant="secondary"
                size="sm"
                className="btn-header-logout"
                onClick={handleLogout}
              >
                Logout
              </Button>
            </>
          ) : (
            <>
              <NavLink
                to="/login"
                className={({ isActive }) =>
                  `nav-link ${isActive ? 'active' : ''}`
                }
              >
                Login
              </NavLink>
              <NavLink
                to="/register"
                className={({ isActive }) =>
                  `nav-link ${isActive ? 'active' : ''}`
                }
              >
                Register
              </NavLink>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}

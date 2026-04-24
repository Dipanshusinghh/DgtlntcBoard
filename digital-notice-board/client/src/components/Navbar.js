// ── Navbar Component ──────────────────────────────────────────
import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-toastify';

const Navbar = () => {
  const { isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();
  const [dark, setDark] = useState(() => localStorage.getItem('nb_theme') === 'dark');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
    localStorage.setItem('nb_theme', dark ? 'dark' : 'light');
  }, [dark]);

  const handleLogout = () => {
    logout();
    toast.info('Logged out successfully');
    navigate('/');
  };

  return (
    <nav className="navbar">
      <Link to="/" className="navbar-brand">
        <div className="navbar-logo">📋</div>
        <span className="navbar-title">Notice<span>Board</span></span>
      </Link>

      <div className="navbar-actions">
        {/* Dark mode toggle */}
        <button className="btn-icon" onClick={() => setDark(!dark)} title="Toggle theme">
          {dark ? '☀️' : '🌙'}
        </button>

        {isAuthenticated ? (
          <>
            <Link to="/admin/dashboard">
              <button className="btn btn-secondary btn-sm">🗂 Dashboard</button>
            </Link>
            <button className="btn btn-secondary btn-sm" onClick={handleLogout}>
              Sign Out
            </button>
          </>
        ) : (
          <Link to="/admin/login">
            <button className="btn btn-primary btn-sm">🔐 Admin</button>
          </Link>
        )}
      </div>
    </nav>
  );
};

export default Navbar;

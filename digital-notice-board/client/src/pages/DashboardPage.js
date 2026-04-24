// ── Admin Dashboard Page ──────────────────────────────────────
import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import NoticeCard from '../components/NoticeCard';
import NoticeForm from '../components/NoticeForm';
import DeleteConfirm from '../components/DeleteConfirm';
import Pagination from '../components/Pagination';
import { getAdminNotices, changePassword } from '../utils/api';
import { toast } from 'react-toastify';

const CATEGORIES = ['All', 'General', 'Urgent', 'Event', 'Announcement', 'Holiday'];

const DashboardPage = () => {
  const { admin, logout } = useAuth();
  const navigate = useNavigate();

  const [view, setView] = useState('notices'); // 'notices' | 'settings'
  const [notices, setNotices] = useState([]);
  const [pagination, setPagination] = useState({ page: 1, pages: 1, total: 0 });
  const [stats, setStats] = useState({ total: 0, pinned: 0, urgent: 0, active: 0 });
  const [search, setSearch] = useState('');
  const [searchInput, setSearchInput] = useState('');
  const [category, setCategory] = useState('All');
  const [loading, setLoading] = useState(true);

  // Modal states
  const [showForm, setShowForm] = useState(false);
  const [editNotice, setEditNotice] = useState(null);
  const [deleteNotice, setDeleteNotice] = useState(null);

  // Password change form
  const [pwForm, setPwForm] = useState({ currentPassword: '', newPassword: '', confirm: '' });
  const [pwLoading, setPwLoading] = useState(false);

  const fetchNotices = useCallback(async (page = 1) => {
    setLoading(true);
    try {
      const params = { page, limit: 12 };
      if (search) params.search = search;
      if (category !== 'All') params.category = category;
      const res = await getAdminNotices(params);
      setNotices(res.data.notices);
      setPagination(res.data.pagination);

      // compute stats from full data for first page
      if (page === 1 && !search && category === 'All') {
        const all = res.data.notices;
        setStats({
          total: res.data.pagination.total,
          pinned: all.filter(n => n.isPinned).length,
          urgent: all.filter(n => n.category === 'Urgent').length,
          active: all.filter(n => n.isActive).length,
        });
      }
    } catch (err) {
      toast.error('Failed to load notices');
    } finally {
      setLoading(false);
    }
  }, [search, category]);

  useEffect(() => { fetchNotices(1); }, [fetchNotices]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setSearch(searchInput);
  };

  const handleEdit = (notice) => { setEditNotice(notice); setShowForm(true); };
  const handleDelete = (notice) => setDeleteNotice(notice);

  const handlePwChange = async (e) => {
    e.preventDefault();
    if (pwForm.newPassword !== pwForm.confirm) { toast.error('Passwords do not match'); return; }
    if (pwForm.newPassword.length < 6) { toast.error('Password must be at least 6 characters'); return; }
    setPwLoading(true);
    try {
      await changePassword({ currentPassword: pwForm.currentPassword, newPassword: pwForm.newPassword });
      toast.success('Password changed! Please login again.');
      logout();
      navigate('/admin/login');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to change password');
    } finally {
      setPwLoading(false);
    }
  };

  return (
    <div>
      <Navbar />
      <div className="dashboard-layout">
        {/* Sidebar */}
        <aside className="dashboard-sidebar">
          <div className="sidebar-section">
            <div className="sidebar-label">Menu</div>
            <button className={`sidebar-item ${view === 'notices' ? 'active' : ''}`} onClick={() => setView('notices')}>
              📋 Manage Notices
            </button>
            <button className={`sidebar-item ${view === 'settings' ? 'active' : ''}`} onClick={() => setView('settings')}>
              ⚙️ Settings
            </button>
          </div>
          <div className="sidebar-section">
            <div className="sidebar-label">Account</div>
            <div className="sidebar-item" style={{ cursor: 'default', color: 'var(--text-muted)' }}>
              👤 {admin?.email}
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="dashboard-main">
          {view === 'notices' && (
            <>
              {/* Stats */}
              <div className="stats-grid">
                <div className="stat-card">
                  <div className="stat-icon">📋</div>
                  <div className="stat-value">{stats.total}</div>
                  <div className="stat-label">Total Notices</div>
                </div>
                <div className="stat-card">
                  <div className="stat-icon">📌</div>
                  <div className="stat-value">{stats.pinned}</div>
                  <div className="stat-label">Pinned</div>
                </div>
                <div className="stat-card">
                  <div className="stat-icon">🚨</div>
                  <div className="stat-value">{stats.urgent}</div>
                  <div className="stat-label">Urgent</div>
                </div>
                <div className="stat-card">
                  <div className="stat-icon">✅</div>
                  <div className="stat-value">{stats.active}</div>
                  <div className="stat-label">Active</div>
                </div>
              </div>

              {/* Header + Add Button */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
                <div>
                  <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', fontWeight: 700 }}>All Notices</h2>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>Manage and publish your notices</p>
                </div>
                <button className="btn btn-primary" onClick={() => { setEditNotice(null); setShowForm(true); }}>
                  ➕ Add Notice
                </button>
              </div>

              {/* Search & Filter */}
              <form className="search-bar" onSubmit={handleSearchSubmit} style={{ marginBottom: '1.5rem' }}>
                <div className="search-input-wrap">
                  <span className="search-icon">🔍</span>
                  <input
                    type="text" placeholder="Search notices..."
                    value={searchInput}
                    onChange={(e) => setSearchInput(e.target.value)}
                  />
                </div>
                <select className="filter-select" value={category} onChange={(e) => setCategory(e.target.value)}>
                  {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
                <button type="submit" className="btn btn-primary">Search</button>
                {(search || category !== 'All') && (
                  <button type="button" className="btn btn-secondary" onClick={() => { setSearch(''); setSearchInput(''); setCategory('All'); }}>Clear</button>
                )}
              </form>

              {/* Notices Grid */}
              {loading ? (
                <div style={{ textAlign: 'center', padding: '4rem' }}>
                  <div className="spinner" style={{ margin: '0 auto' }}></div>
                </div>
              ) : notices.length === 0 ? (
                <div className="empty-state">
                  <div className="empty-icon">📭</div>
                  <h3 className="empty-title">No notices yet</h3>
                  <p style={{ marginBottom: '1.5rem' }}>Start by creating your first notice.</p>
                  <button className="btn btn-primary" onClick={() => { setEditNotice(null); setShowForm(true); }}>➕ Create Notice</button>
                </div>
              ) : (
                <div className="notice-grid">
                  {notices.map(notice => (
                    <NoticeCard
                      key={notice._id}
                      notice={notice}
                      isAdmin
                      onEdit={handleEdit}
                      onDelete={handleDelete}
                    />
                  ))}
                </div>
              )}

              <Pagination page={pagination.page} pages={pagination.pages} onChange={(p) => fetchNotices(p)} />
            </>
          )}

          {view === 'settings' && (
            <div style={{ maxWidth: 480 }}>
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', fontWeight: 700, marginBottom: '0.5rem' }}>⚙️ Settings</h2>
              <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>Manage your admin account</p>

              <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 'var(--radius)', padding: '1.5rem' }}>
                <h3 style={{ fontFamily: 'var(--font-display)', marginBottom: '1.25rem' }}>🔑 Change Password</h3>
                <form onSubmit={handlePwChange}>
                  <div className="form-group">
                    <label className="form-label">Current Password</label>
                    <input
                      type="password" className="form-control"
                      value={pwForm.currentPassword}
                      onChange={(e) => setPwForm(p => ({ ...p, currentPassword: e.target.value }))}
                      placeholder="Enter current password"
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">New Password</label>
                    <input
                      type="password" className="form-control"
                      value={pwForm.newPassword}
                      onChange={(e) => setPwForm(p => ({ ...p, newPassword: e.target.value }))}
                      placeholder="At least 6 characters"
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Confirm New Password</label>
                    <input
                      type="password" className="form-control"
                      value={pwForm.confirm}
                      onChange={(e) => setPwForm(p => ({ ...p, confirm: e.target.value }))}
                      placeholder="Repeat new password"
                    />
                  </div>
                  <button type="submit" className="btn btn-primary" disabled={pwLoading}>
                    {pwLoading ? '⏳ Saving...' : '✅ Update Password'}
                  </button>
                </form>
              </div>

              <div style={{ background: 'var(--urgent-light)', border: '1px solid #ffa39e', borderRadius: 'var(--radius)', padding: '1.5rem', marginTop: '1.5rem' }}>
                <h3 style={{ color: 'var(--urgent)', marginBottom: '0.75rem' }}>⚠️ Danger Zone</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', marginBottom: '1rem' }}>
                  Logging out will end your admin session.
                </p>
                <button className="btn btn-danger" onClick={() => { logout(); navigate('/'); }}>
                  🚪 Logout
                </button>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* Modals */}
      {showForm && (
        <NoticeForm
          notice={editNotice}
          onClose={() => { setShowForm(false); setEditNotice(null); }}
          onSuccess={() => fetchNotices(1)}
        />
      )}
      {deleteNotice && (
        <DeleteConfirm
          notice={deleteNotice}
          onClose={() => setDeleteNotice(null)}
          onSuccess={() => fetchNotices(1)}
        />
      )}
    </div>
  );
};

export default DashboardPage;

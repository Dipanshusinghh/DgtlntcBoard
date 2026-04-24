// ── Home Page (Public) ────────────────────────────────────────
import React, { useState, useEffect, useCallback } from 'react';
import Navbar from '../components/Navbar';
import NoticeCard from '../components/NoticeCard';
import NoticeModal from '../components/NoticeModal';
import Pagination from '../components/Pagination';
import { getNotices } from '../utils/api';

const CATEGORIES = ['All', 'General', 'Urgent', 'Event', 'Announcement', 'Holiday'];

const HomePage = () => {
  const [notices, setNotices] = useState([]);
  const [pagination, setPagination] = useState({ page: 1, pages: 1, total: 0 });
  const [search, setSearch] = useState('');
  const [searchInput, setSearchInput] = useState('');
  const [category, setCategory] = useState('All');
  const [selectedNotice, setSelectedNotice] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchNotices = useCallback(async (page = 1) => {
    setLoading(true);
    try {
      const params = { page, limit: 9 };
      if (search) params.search = search;
      if (category !== 'All') params.category = category;
      const res = await getNotices(params);
      setNotices(res.data.notices);
      setPagination(res.data.pagination);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [search, category]);

  useEffect(() => { fetchNotices(1); }, [fetchNotices]);

  // Auto-refresh every 30 seconds
  useEffect(() => {
    const interval = setInterval(() => fetchNotices(pagination.page), 30000);
    return () => clearInterval(interval);
  }, [fetchNotices, pagination.page]);

  const handleSearch = (e) => {
    e.preventDefault();
    setSearch(searchInput);
  };

  return (
    <div>
      <Navbar />
      <div className="page-container">
        {/* Header */}
        <div className="page-header">
          <h1 className="page-title">📋 Digital Notice Board</h1>
          <p className="page-subtitle">
            Stay updated with the latest announcements and notices. Auto-refreshes every 30 seconds.
          </p>
        </div>

        {/* Search & Filter */}
        <form className="search-bar" onSubmit={handleSearch}>
          <div className="search-input-wrap">
            <span className="search-icon">🔍</span>
            <input
              type="text"
              placeholder="Search notices..."
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
            />
          </div>
          <select
            className="filter-select"
            value={category}
            onChange={(e) => { setCategory(e.target.value); }}
          >
            {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
          <button type="submit" className="btn btn-primary">Search</button>
          {(search || category !== 'All') && (
            <button type="button" className="btn btn-secondary" onClick={() => { setSearch(''); setSearchInput(''); setCategory('All'); }}>
              Clear
            </button>
          )}
        </form>

        {/* Results info */}
        {!loading && (
          <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem', marginBottom: '1rem' }}>
            {pagination.total} notice{pagination.total !== 1 ? 's' : ''} found
            {search && ` for "${search}"`}
          </p>
        )}

        {/* Notices Grid */}
        {loading ? (
          <div style={{ textAlign: 'center', padding: '4rem' }}>
            <div className="spinner" style={{ margin: '0 auto' }}></div>
            <p style={{ color: 'var(--text-muted)', marginTop: '1rem' }}>Loading notices...</p>
          </div>
        ) : notices.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">📭</div>
            <h3 className="empty-title">No notices found</h3>
            <p>Check back later or try a different search.</p>
          </div>
        ) : (
          <div className="notice-grid">
            {notices.map(notice => (
              <NoticeCard
                key={notice._id}
                notice={notice}
                onClick={setSelectedNotice}
              />
            ))}
          </div>
        )}

        <Pagination
          page={pagination.page}
          pages={pagination.pages}
          onChange={(p) => fetchNotices(p)}
        />
      </div>

      {/* Notice Detail Modal */}
      {selectedNotice && (
        <NoticeModal notice={selectedNotice} onClose={() => setSelectedNotice(null)} />
      )}
    </div>
  );
};

export default HomePage;

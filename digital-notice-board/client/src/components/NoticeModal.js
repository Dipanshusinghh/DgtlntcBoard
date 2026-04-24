// ── Notice Detail Modal ───────────────────────────────────────
import React from 'react';

const CATEGORY_COLORS = {
  General: 'cat-General', Urgent: 'cat-Urgent',
  Event: 'cat-Event', Announcement: 'cat-Announcement', Holiday: 'cat-Holiday',
};

const NoticeModal = ({ notice, onClose }) => {
  if (!notice) return null;

  const formatDate = (d) =>
    new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' });

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2 className="modal-title">{notice.title}</h2>
          <button className="btn-icon" onClick={onClose}>✕</button>
        </div>
        <div className="modal-body">
          {notice.image && (
            <img
              src={`/uploads/${notice.image}`}
              alt={notice.title}
              className="notice-detail-img"
              onError={(e) => e.target.style.display = 'none'}
            />
          )}
          <div className="notice-detail-meta">
            <span className={`notice-category ${CATEGORY_COLORS[notice.category] || 'cat-General'}`}>
              {notice.category}
            </span>
            {notice.isPinned && <span className="notice-category" style={{ background: '#fff0ec', color: '#d4380d' }}>📌 Pinned</span>}
            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>📅 {formatDate(notice.createdAt)}</span>
          </div>
          <p className="notice-detail-content">{notice.content}</p>
        </div>
        <div className="modal-footer">
          <button className="btn btn-secondary" onClick={onClose}>Close</button>
        </div>
      </div>
    </div>
  );
};

export default NoticeModal;

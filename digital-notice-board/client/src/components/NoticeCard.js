// ── Notice Card Component ─────────────────────────────────────
import React from 'react';

const CATEGORY_COLORS = {
  General: 'cat-General',
  Urgent: 'cat-Urgent',
  Event: 'cat-Event',
  Announcement: 'cat-Announcement',
  Holiday: 'cat-Holiday',
};

const NoticeCard = ({ notice, onEdit, onDelete, isAdmin, onClick }) => {
  const formatDate = (dateStr) =>
    new Date(dateStr).toLocaleDateString('en-IN', {
      day: 'numeric', month: 'short', year: 'numeric',
    });

  return (
    <div
      className={`notice-card ${notice.isPinned ? 'pinned' : ''}`}
      onClick={() => !isAdmin && onClick && onClick(notice)}
    >
      {notice.isPinned && <span className="pinned-badge">📌 Pinned</span>}

      {notice.image && (
        <img
          src={`/uploads/${notice.image}`}
          alt={notice.title}
          className="notice-card-img"
          onError={(e) => e.target.style.display = 'none'}
        />
      )}

      <div className="notice-card-body">
        <span className={`notice-category ${CATEGORY_COLORS[notice.category] || 'cat-General'}`}>
          {notice.category}
        </span>
        <h3 className="notice-card-title">{notice.title}</h3>
        <p className="notice-card-content">{notice.content}</p>
      </div>

      <div className="notice-card-footer">
        <span>📅 {formatDate(notice.createdAt)}</span>
        {isAdmin && (
          <div className="notice-card-actions" onClick={(e) => e.stopPropagation()}>
            <button className="btn btn-secondary btn-sm" onClick={() => onEdit(notice)}>✏️ Edit</button>
            <button className="btn btn-danger btn-sm" onClick={() => onDelete(notice)}>🗑</button>
          </div>
        )}
      </div>
    </div>
  );
};

export default NoticeCard;

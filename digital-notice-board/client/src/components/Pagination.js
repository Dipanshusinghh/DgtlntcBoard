// ── Pagination Component ──────────────────────────────────────
import React from 'react';

const Pagination = ({ page, pages, onChange }) => {
  if (pages <= 1) return null;

  const getPageNumbers = () => {
    const nums = [];
    for (let i = 1; i <= pages; i++) {
      if (i === 1 || i === pages || (i >= page - 1 && i <= page + 1)) {
        nums.push(i);
      } else if (nums[nums.length - 1] !== '...') {
        nums.push('...');
      }
    }
    return nums;
  };

  return (
    <div className="pagination">
      <button className="page-btn" onClick={() => onChange(page - 1)} disabled={page === 1}>◀</button>
      {getPageNumbers().map((n, i) =>
        n === '...'
          ? <span key={i} style={{ color: 'var(--text-muted)' }}>•••</span>
          : <button key={n} className={`page-btn ${page === n ? 'active' : ''}`} onClick={() => onChange(n)}>{n}</button>
      )}
      <button className="page-btn" onClick={() => onChange(page + 1)} disabled={page === pages}>▶</button>
    </div>
  );
};

export default Pagination;

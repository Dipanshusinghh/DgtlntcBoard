// ── Notice Form Modal (Admin) ─────────────────────────────────
import React, { useState, useEffect, useRef } from 'react';
import { createNotice, updateNotice } from '../utils/api';
import { toast } from 'react-toastify';

const CATEGORIES = ['General', 'Urgent', 'Event', 'Announcement', 'Holiday'];

const initialState = { title: '', content: '', category: 'General', isPinned: false };

const NoticeForm = ({ notice, onClose, onSuccess }) => {
  const [form, setForm] = useState(initialState);
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [removeImage, setRemoveImage] = useState(false);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const fileRef = useRef();

  const isEdit = !!notice;

  useEffect(() => {
    if (isEdit) {
      setForm({
        title: notice.title || '',
        content: notice.content || '',
        category: notice.category || 'General',
        isPinned: notice.isPinned || false,
      });
      if (notice.image) setImagePreview(`/uploads/${notice.image}`);
    }
  }, [notice, isEdit]);

  const validate = () => {
    const errs = {};
    if (!form.title.trim()) errs.title = 'Title is required';
    else if (form.title.length > 150) errs.title = 'Max 150 characters';
    if (!form.content.trim()) errs.content = 'Content is required';
    return errs;
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm(prev => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
    setErrors(prev => ({ ...prev, [name]: '' }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) { toast.error('Image must be under 5MB'); return; }
    setImageFile(file);
    setImagePreview(URL.createObjectURL(file));
    setRemoveImage(false);
  };

  const handleRemoveImage = () => {
    setImageFile(null);
    setImagePreview(null);
    setRemoveImage(true);
    if (fileRef.current) fileRef.current.value = '';
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }

    setLoading(true);
    try {
      const fd = new FormData();
      fd.append('title', form.title);
      fd.append('content', form.content);
      fd.append('category', form.category);
      fd.append('isPinned', form.isPinned);
      if (imageFile) fd.append('image', imageFile);
      if (removeImage) fd.append('removeImage', 'true');

      if (isEdit) {
        await updateNotice(notice._id, fd);
        toast.success('Notice updated!');
      } else {
        await createNotice(fd);
        toast.success('Notice created!');
      }
      onSuccess();
      onClose();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2 className="modal-title">{isEdit ? '✏️ Edit Notice' : '➕ New Notice'}</h2>
          <button className="btn-icon" onClick={onClose}>✕</button>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="modal-body">
            {/* Title */}
            <div className="form-group">
              <label className="form-label">Title <span className="required">*</span></label>
              <input
                name="title" value={form.title} onChange={handleChange}
                className="form-control" placeholder="Enter notice title..."
                maxLength={150}
              />
              {errors.title && <p className="form-error">{errors.title}</p>}
            </div>

            {/* Content */}
            <div className="form-group">
              <label className="form-label">Content <span className="required">*</span></label>
              <textarea
                name="content" value={form.content} onChange={handleChange}
                className="form-control" placeholder="Enter notice content..."
                rows={5}
              />
              {errors.content && <p className="form-error">{errors.content}</p>}
            </div>

            {/* Category & Pinned */}
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Category</label>
                <select name="category" value={form.category} onChange={handleChange} className="form-control filter-select" style={{ width: '100%' }}>
                  {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Options</label>
                <div className="toggle-wrap" style={{ marginTop: '0.5rem' }}>
                  <label className="toggle">
                    <input type="checkbox" name="isPinned" checked={form.isPinned} onChange={handleChange} />
                    <span className="toggle-slider"></span>
                  </label>
                  <span style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>📌 Pin this notice</span>
                </div>
              </div>
            </div>

            {/* Image Upload */}
            <div className="form-group">
              <label className="form-label">Image (optional)</label>
              <input type="file" accept="image/*" ref={fileRef} onChange={handleImageChange} style={{ display: 'none' }} />
              {imagePreview ? (
                <div>
                  <img src={imagePreview} alt="Preview" className="img-preview" />
                  <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.5rem' }}>
                    <button type="button" className="btn btn-secondary btn-sm" onClick={() => fileRef.current.click()}>Change Image</button>
                    <button type="button" className="btn btn-danger btn-sm" onClick={handleRemoveImage}>Remove</button>
                  </div>
                </div>
              ) : (
                <div className="img-upload-area" onClick={() => fileRef.current.click()}>
                  <div className="img-upload-icon">🖼</div>
                  <p className="img-upload-text">Click to upload image (JPG, PNG, GIF — max 5MB)</p>
                </div>
              )}
            </div>
          </div>
          <div className="modal-footer">
            <button type="button" className="btn btn-secondary" onClick={onClose} disabled={loading}>Cancel</button>
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? '⏳ Saving...' : (isEdit ? '✅ Update' : '✅ Create Notice')}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default NoticeForm;

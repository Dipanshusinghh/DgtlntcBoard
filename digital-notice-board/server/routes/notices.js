// ── Notice Routes ─────────────────────────────────────────────
const express = require('express');
const router = express.Router();
const path = require('path');
const fs = require('fs');
const Notice = require('../models/Notice');
const { protect } = require('../middleware/auth');
const upload = require('../middleware/upload');

// ── GET /api/notices  (public) ───────────────────────────────
router.get('/', async (req, res) => {
  try {
    const { search, category, page = 1, limit = 10 } = req.query;
    const query = { isActive: true };

    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { content: { $regex: search, $options: 'i' } },
      ];
    }
    if (category && category !== 'All') {
      query.category = category;
    }

    const skip = (parseInt(page) - 1) * parseInt(limit);
    const total = await Notice.countDocuments(query);

    const notices = await Notice.find(query)
      .sort({ isPinned: -1, createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    res.json({
      success: true,
      notices,
      pagination: {
        total,
        page: parseInt(page),
        pages: Math.ceil(total / parseInt(limit)),
        limit: parseInt(limit),
      },
    });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error', error: err.message });
  }
});

// ── GET /api/notices/:id  (public) ──────────────────────────
router.get('/:id', async (req, res) => {
  try {
    const notice = await Notice.findById(req.params.id);
    if (!notice) return res.status(404).json({ success: false, message: 'Notice not found.' });
    res.json({ success: true, notice });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error', error: err.message });
  }
});

// ── POST /api/notices  (admin only) ─────────────────────────
router.post('/', protect, upload.single('image'), async (req, res) => {
  try {
    const { title, content, category, isPinned } = req.body;
    if (!title || !content) {
      return res.status(400).json({ success: false, message: 'Title and content are required.' });
    }

    const noticeData = {
      title,
      content,
      category: category || 'General',
      isPinned: isPinned === 'true' || isPinned === true,
    };

    if (req.file) {
      noticeData.image = req.file.filename;
    }

    const notice = await Notice.create(noticeData);
    res.status(201).json({ success: true, message: 'Notice created successfully.', notice });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error', error: err.message });
  }
});

// ── PUT /api/notices/:id  (admin only) ──────────────────────
router.put('/:id', protect, upload.single('image'), async (req, res) => {
  try {
    const notice = await Notice.findById(req.params.id);
    if (!notice) return res.status(404).json({ success: false, message: 'Notice not found.' });

    const { title, content, category, isPinned, isActive, removeImage } = req.body;
    if (title) notice.title = title;
    if (content) notice.content = content;
    if (category) notice.category = category;
    if (isPinned !== undefined) notice.isPinned = isPinned === 'true' || isPinned === true;
    if (isActive !== undefined) notice.isActive = isActive === 'true' || isActive === true;

    // Handle image update
    if (req.file) {
      // Delete old image if exists
      if (notice.image) {
        const oldPath = path.join(__dirname, '../uploads', notice.image);
        if (fs.existsSync(oldPath)) fs.unlinkSync(oldPath);
      }
      notice.image = req.file.filename;
    } else if (removeImage === 'true' && notice.image) {
      const oldPath = path.join(__dirname, '../uploads', notice.image);
      if (fs.existsSync(oldPath)) fs.unlinkSync(oldPath);
      notice.image = null;
    }

    await notice.save();
    res.json({ success: true, message: 'Notice updated successfully.', notice });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error', error: err.message });
  }
});

// ── DELETE /api/notices/:id  (admin only) ───────────────────
router.delete('/:id', protect, async (req, res) => {
  try {
    const notice = await Notice.findById(req.params.id);
    if (!notice) return res.status(404).json({ success: false, message: 'Notice not found.' });

    // Delete associated image
    if (notice.image) {
      const imgPath = path.join(__dirname, '../uploads', notice.image);
      if (fs.existsSync(imgPath)) fs.unlinkSync(imgPath);
    }

    await notice.deleteOne();
    res.json({ success: true, message: 'Notice deleted successfully.' });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error', error: err.message });
  }
});

// ── GET /api/notices/admin/all  (admin - includes inactive) ─
router.get('/admin/all', protect, async (req, res) => {
  try {
    const { search, category, page = 1, limit = 20 } = req.query;
    const query = {};

    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { content: { $regex: search, $options: 'i' } },
      ];
    }
    if (category && category !== 'All') query.category = category;

    const skip = (parseInt(page) - 1) * parseInt(limit);
    const total = await Notice.countDocuments(query);
    const notices = await Notice.find(query)
      .sort({ isPinned: -1, createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    res.json({
      success: true,
      notices,
      pagination: { total, page: parseInt(page), pages: Math.ceil(total / parseInt(limit)), limit: parseInt(limit) },
    });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error', error: err.message });
  }
});

module.exports = router;

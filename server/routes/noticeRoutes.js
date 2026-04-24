const express = require('express');
const Notice = require('../models/Notice');
const { protect } = require('../middleware/authMiddleware');
const router = express.Router();

// @desc    Fetch all notices
// @route   GET /api/notices
// @access  Public
router.get('/', async (req, res) => {
  try {
    const notices = await Notice.find({}).sort({ createdAt: -1 });
    res.json(notices);
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
});

// @desc    Create a notice
// @route   POST /api/notices
// @access  Private/Admin
router.post('/', protect, async (req, res) => {
  try {
    const { title, content, image } = req.body;

    const notice = new Notice({
      title,
      content,
      image,
    });

    const createdNotice = await notice.save();
    res.status(201).json(createdNotice);
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
});

// @desc    Update a notice
// @route   PUT /api/notices/:id
// @access  Private/Admin
router.put('/:id', protect, async (req, res) => {
  try {
    const { title, content, image } = req.body;

    const notice = await Notice.findById(req.params.id);

    if (notice) {
      notice.title = title || notice.title;
      notice.content = content || notice.content;
      notice.image = image !== undefined ? image : notice.image;

      const updatedNotice = await notice.save();
      res.json(updatedNotice);
    } else {
      res.status(404).json({ message: 'Notice not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
});

// @desc    Delete a notice
// @route   DELETE /api/notices/:id
// @access  Private/Admin
router.delete('/:id', protect, async (req, res) => {
  try {
    const notice = await Notice.findById(req.params.id);

    if (notice) {
      await Notice.deleteOne({ _id: notice._id });
      res.json({ message: 'Notice removed' });
    } else {
      res.status(404).json({ message: 'Notice not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
});

module.exports = router;

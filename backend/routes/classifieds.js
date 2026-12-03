import express from 'express';
import Classified from '../models/Classified.js';
import { authenticate, authorize } from '../middleware/auth.js';

const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const { category, search, page = 1, limit = 12 } = req.query;
    const query = { isApproved: true, status: 'active' };
    
    if (category) query.category = category;
    if (search) query.title = new RegExp(search, 'i');

    const classifieds = await Classified.find(query)
      .populate('userId', 'name phone')
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .sort({ createdAt: -1 });

    const count = await Classified.countDocuments(query);
    res.json({ classifieds, totalPages: Math.ceil(count / limit), currentPage: page });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.post('/', authenticate, async (req, res) => {
  try {
    const classified = new Classified({ ...req.body, userId: req.user._id });
    await classified.save();
    res.status(201).json(classified);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.patch('/:id/approve', authenticate, authorize('admin'), async (req, res) => {
  try {
    const classified = await Classified.findByIdAndUpdate(req.params.id, { isApproved: true }, { new: true });
    res.json(classified);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;

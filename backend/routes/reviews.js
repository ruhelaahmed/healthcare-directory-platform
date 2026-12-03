import express from 'express';
import Review from '../models/Review.js';
import Doctor from '../models/Doctor.js';
import { authenticate, authorize } from '../middleware/auth.js';

const router = express.Router();

router.get('/doctor/:doctorId', async (req, res) => {
  try {
    const reviews = await Review.find({ doctorId: req.params.doctorId, isApproved: true })
      .populate('userId', 'name avatar')
      .sort({ createdAt: -1 });
    res.json(reviews);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.post('/', authenticate, async (req, res) => {
  try {
    const { doctorId, rating, comment } = req.body;
    const review = new Review({ doctorId, userId: req.user._id, rating, comment });
    await review.save();

    const reviews = await Review.find({ doctorId, isApproved: true });
    const avgRating = reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length;
    await Doctor.findByIdAndUpdate(doctorId, { rating: avgRating, reviewCount: reviews.length });

    res.status(201).json(review);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.patch('/:id/approve', authenticate, authorize('admin'), async (req, res) => {
  try {
    const review = await Review.findByIdAndUpdate(req.params.id, { isApproved: true }, { new: true });
    res.json(review);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;

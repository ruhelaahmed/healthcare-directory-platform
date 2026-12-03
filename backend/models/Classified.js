import mongoose from 'mongoose';

const classifiedSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  title: { type: String, required: true },
  description: String,
  category: String,
  price: Number,
  images: [String],
  location: String,
  status: { type: String, enum: ['active', 'sold', 'expired'], default: 'active' },
  isApproved: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model('Classified', classifiedSchema);

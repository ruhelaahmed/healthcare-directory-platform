import mongoose from 'mongoose';

const categorySchema = new mongoose.Schema({
  name: { type: String, required: true },
  slug: { type: String, required: true, unique: true },
  description: String,
  seoTitle: String,
  seoDescription: String,
  type: { type: String, enum: ['doctor', 'classified'], required: true },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model('Category', categorySchema);

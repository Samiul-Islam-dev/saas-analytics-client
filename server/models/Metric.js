import mongoose from 'mongoose';

const metricSchema = new mongoose.Schema(
  {
    date: { type: Date, required: true, unique: true, index: true },
    mrr: { type: Number, required: true, min: 0 },
    activeUsers: { type: Number, required: true, min: 0 },
    churnedUsers: { type: Number, required: true, min: 0 },
    visitors: { type: Number, required: true, min: 0 },
    conversions: { type: Number, required: true, min: 0 },
  },
  { timestamps: true }
);

export default mongoose.model('Metric', metricSchema);

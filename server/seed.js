import 'dotenv/config';
import dns from 'node:dns';
dns.setServers(['8.8.8.8', '1.1.1.1']);
import mongoose from 'mongoose';
import connectDB from './config/db.js';
import User from './models/User.js';
import Metric from './models/Metric.js';

const DAY_MS = 24 * 60 * 60 * 1000;
const DAYS = 30;

const mulberry32 = (seed) => () => {
  seed += 0x6d2b79f5;
  let t = seed;
  t = Math.imul(t ^ (t >>> 15), t | 1);
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

const rand = mulberry32(2026);
const between = (min, max) => min + rand() * (max - min);

const buildMetrics = () => {
  const now = new Date();
  const today = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate());

  let activeUsers = 4200;
  const metrics = [];

  for (let i = DAYS - 1; i >= 0; i--) {
    const date = new Date(today - i * DAY_MS);
    const dayIndex = DAYS - 1 - i;
    const weekday = date.getUTCDay();
    const weekendFactor = weekday === 0 || weekday === 6 ? 0.72 : 1;

    const visitors = Math.round(
      1800 * (1 + dayIndex * 0.007) * weekendFactor * between(0.9, 1.1)
    );
    const conversions = Math.round(visitors * between(0.016, 0.026));
    const churnedUsers = Math.round(activeUsers * between(0.0012, 0.0022));

    activeUsers += conversions - churnedUsers;
    const mrr = Math.round(activeUsers * 11.4 + between(-300, 300));

    metrics.push({ date, mrr, activeUsers, churnedUsers, visitors, conversions });
  }

  return metrics;
};

const seed = async () => {
  await connectDB();

  await User.deleteMany({ email: { $in: ['admin@demo.com', 'user@demo.com'] } });
  await Metric.deleteMany({});

  await User.create([
    { name: 'Admin', email: 'admin@demo.com', password: '123456', role: 'admin', plan: 'pro' },
    { name: 'Demo User', email: 'user@demo.com', password: '123456', role: 'user', plan: 'free' },
  ]);

  const metrics = await Metric.insertMany(buildMetrics());

  console.log(`Seeded 2 users and ${metrics.length} days of metrics`);
  await mongoose.disconnect();
};

seed().catch(async (err) => {
  console.error(err);
  await mongoose.disconnect();
  process.exit(1);
});

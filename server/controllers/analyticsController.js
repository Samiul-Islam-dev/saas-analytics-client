import Metric from '../models/Metric.js';
import asyncHandler from '../utils/asyncHandler.js';

const DAY_MS = 24 * 60 * 60 * 1000;
const RANGES = { '7d': 7, '30d': 30, '90d': 90 };

const startOfUtcDay = (date) =>
  new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate()));

const round = (value, digits = 2) => {
  const factor = 10 ** digits;
  return Math.round(value * factor) / factor;
};

const summarize = (rows) => {
  if (!rows.length) return null;

  const first = rows[0];
  const last = rows[rows.length - 1];
  const churned = rows.reduce((sum, r) => sum + r.churnedUsers, 0);
  const visitors = rows.reduce((sum, r) => sum + r.visitors, 0);
  const conversions = rows.reduce((sum, r) => sum + r.conversions, 0);

  return {
    mrr: last.mrr,
    activeUsers: last.activeUsers,
    churnRate: first.activeUsers ? (churned / first.activeUsers) * 100 : 0,
    conversion: visitors ? (conversions / visitors) * 100 : 0,
  };
};

const withChange = (current, previous) => ({
  value: round(current),
  change: previous ? round(((current - previous) / previous) * 100) : null,
});

export const getAnalytics = asyncHandler(async (req, res) => {
  const range = req.query.range || '30d';
  const days = RANGES[range];

  if (!days) {
    return res.status(400).json({ message: 'range must be one of 7d, 30d, 90d' });
  }

  const end = startOfUtcDay(new Date());
  const start = new Date(end.getTime() - (days - 1) * DAY_MS);
  const previousStart = new Date(start.getTime() - days * DAY_MS);

  const rows = await Metric.find({ date: { $gte: previousStart, $lte: end } })
    .sort({ date: 1 })
    .lean();

  const currentRows = rows.filter((r) => r.date >= start);
  const previousRows = rows.filter((r) => r.date < start);

  const current = summarize(currentRows);
  const previous = summarize(previousRows);

  const kpis = current
    ? {
        mrr: withChange(current.mrr, previous?.mrr),
        activeUsers: withChange(current.activeUsers, previous?.activeUsers),
        churnRate: withChange(current.churnRate, previous?.churnRate),
        conversion: withChange(current.conversion, previous?.conversion),
      }
    : null;

  const chart = currentRows.map((r) => ({
    date: r.date.toISOString().slice(0, 10),
    mrr: r.mrr,
    activeUsers: r.activeUsers,
    churnRate: r.activeUsers ? round((r.churnedUsers / r.activeUsers) * 100) : 0,
    conversion: r.visitors ? round((r.conversions / r.visitors) * 100) : 0,
  }));

  res.json({ range, kpis, chart, generatedAt: new Date().toISOString() });
});

export const upsertMetric = asyncHandler(async (req, res) => {
  const { date, mrr, activeUsers, churnedUsers, visitors, conversions } = req.body;

  const parsed = new Date(date);
  if (Number.isNaN(parsed.getTime())) {
    return res.status(400).json({ message: 'A valid date is required' });
  }

  const metric = await Metric.findOneAndUpdate(
    { date: startOfUtcDay(parsed) },
    { mrr, activeUsers, churnedUsers, visitors, conversions },
    { new: true, upsert: true, runValidators: true, setDefaultsOnInsert: true }
  );

  res.status(201).json({ metric });
});

import { Router } from 'express';
import { getAnalytics, upsertMetric } from '../controllers/analyticsController.js';
import { protect, authorize } from '../middleware/authMiddleware.js';

const router = Router();

router.get('/', protect, getAnalytics);
router.post('/', protect, authorize('admin'), upsertMetric);

export default router;

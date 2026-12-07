import { Router } from 'express';
import {
  initPayment,
  paymentSuccess,
  paymentFail,
  paymentCancel,
} from '../controllers/paymentController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = Router();

router.post('/init', protect, initPayment);
router.post('/success/:tranId', paymentSuccess);
router.post('/fail/:tranId', paymentFail);
router.post('/cancel/:tranId', paymentCancel);

export default router;

import crypto from 'node:crypto';
import User from '../models/User.js';
import Transaction from '../models/Transaction.js';
import asyncHandler from '../utils/asyncHandler.js';
import { getBaseUrl, INIT_PATH, VALIDATION_PATH } from '../config/sslcommerz.js';

const PRO_PRICE = 999;
const CURRENCY = 'BDT';

const clientRedirect = (res, status) =>
  res.redirect(303, `${process.env.CLIENT_URL}/dashboard?payment=${status}`);

const apiOrigin = (req) => `${req.protocol}://${req.get('host')}`;

export const initPayment = asyncHandler(async (req, res) => {
  const { user } = req;

  if (user.plan === 'pro') {
    return res.status(400).json({ message: 'Already on the pro plan' });
  }

  const tranId = `TXN_${Date.now()}_${crypto.randomBytes(4).toString('hex')}`;
  await Transaction.create({
    user: user._id,
    tranId,
    amount: PRO_PRICE,
    currency: CURRENCY,
  });

  const origin = apiOrigin(req);
  const payload = new URLSearchParams({
    store_id: process.env.STORE_ID,
    store_passwd: process.env.STORE_PASSWD,
    total_amount: String(PRO_PRICE),
    currency: CURRENCY,
    tran_id: tranId,
    success_url: `${origin}/api/payment/success/${tranId}`,
    fail_url: `${origin}/api/payment/fail/${tranId}`,
    cancel_url: `${origin}/api/payment/cancel/${tranId}`,
    product_name: 'Pro Plan',
    product_category: 'Subscription',
    product_profile: 'non-physical-goods',
    shipping_method: 'NO',
    num_of_item: '1',
    cus_name: user.name,
    cus_email: user.email,
    cus_add1: 'N/A',
    cus_city: 'Dhaka',
    cus_country: 'Bangladesh',
    cus_phone: '01700000000',
  });

  const response = await fetch(`${getBaseUrl()}${INIT_PATH}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: payload,
  });
  const data = await response.json();

  if (data.status !== 'SUCCESS' || !data.GatewayPageURL) {
    await Transaction.updateOne({ tranId }, { status: 'failed' });
    return res
      .status(502)
      .json({ message: data.failedreason || 'Payment gateway rejected the request' });
  }

  res.json({ tranId, url: data.GatewayPageURL });
});

const validatePayment = async (valId) => {
  const query = new URLSearchParams({
    val_id: valId,
    store_id: process.env.STORE_ID,
    store_passwd: process.env.STORE_PASSWD,
    format: 'json',
  });
  const response = await fetch(`${getBaseUrl()}${VALIDATION_PATH}?${query}`);
  return response.json();
};

export const paymentSuccess = asyncHandler(async (req, res) => {
  const { tranId } = req.params;
  const valId = req.body?.val_id;

  const transaction = await Transaction.findOne({ tranId });
  if (!transaction) return clientRedirect(res, 'failed');
  if (transaction.status === 'paid') return clientRedirect(res, 'success');
  if (!valId) {
    await Transaction.updateOne({ tranId }, { status: 'failed' });
    return clientRedirect(res, 'failed');
  }

  const result = await validatePayment(valId);
  const settled = ['VALID', 'VALIDATED'].includes(result.status);
  const matches =
    result.tran_id === tranId &&
    Math.abs(Number(result.amount) - transaction.amount) < 0.01;

  if (!settled || !matches) {
    await Transaction.updateOne({ tranId }, { status: 'failed' });
    return clientRedirect(res, 'failed');
  }

  await Transaction.updateOne({ tranId }, { status: 'paid', valId });
  await User.findByIdAndUpdate(transaction.user, { plan: 'pro' });

  clientRedirect(res, 'success');
});

export const paymentFail = asyncHandler(async (req, res) => {
  await Transaction.updateOne(
    { tranId: req.params.tranId, status: 'pending' },
    { status: 'failed' }
  );
  clientRedirect(res, 'failed');
});

export const paymentCancel = asyncHandler(async (req, res) => {
  await Transaction.updateOne(
    { tranId: req.params.tranId, status: 'pending' },
    { status: 'cancelled' }
  );
  clientRedirect(res, 'cancelled');
});

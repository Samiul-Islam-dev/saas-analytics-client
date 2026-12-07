const PRODUCTION_URL = 'https://securepay.sslcommerz.com';
const SANDBOX_URL = 'https://sandbox.sslcommerz.com';

export const getBaseUrl = () =>
  process.env.IS_LIVE === 'true' ? PRODUCTION_URL : SANDBOX_URL;

export const INIT_PATH = '/gwprocess/v4/api.php';
export const VALIDATION_PATH = '/validator/api/validationserverAPI.php';

import { useState } from 'react';
import { paymentService } from '../services/api.js';

export default function UpgradeButton() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleUpgrade = async () => {
    setLoading(true);
    setError('');
    try {
      const { data } = await paymentService.init();
      window.location.assign(data.url);
    } catch (err) {
      setError(err.response?.data?.message || 'Could not start the payment');
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-start gap-2 sm:items-end">
      <button type="button" onClick={handleUpgrade} disabled={loading} className="btn-primary">
        {loading ? 'Redirecting to gateway…' : 'Upgrade to Pro (৳2,500)'}
      </button>
      {error && (
        <p role="alert" className="text-xs text-rose-500">
          {error}
        </p>
      )}
    </div>
  );
}

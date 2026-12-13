import { useEffect, useState } from 'react';

export const BTC_ENTRY_USD = 42045.1;
const FALLBACK_BTC_USD = 50758.7;

export function useLiveBtcPrice() {
  const [btcPrice, setBtcPrice] = useState(FALLBACK_BTC_USD);

  useEffect(() => {
    let active = true;
    let timerId = null;
    let consecutiveFailures = 0;

    async function fetchLiveBtc() {
      if (document.hidden) {
        scheduleNext(5000);
        return;
      }

      try {
        const res = await fetch('/api/indodax/api/ticker/btcusdt', {
          signal: AbortSignal.timeout ? AbortSignal.timeout(5000) : undefined,
        });
        if (!res.ok) throw new Error('bad-status');
        const json = await res.json();
        const parsed = Number(json?.ticker?.last);
        if (active && Number.isFinite(parsed) && parsed > 0) {
          consecutiveFailures = 0;
          setBtcPrice(parsed);
        }
      } catch {
        consecutiveFailures += 1;
      }

      const nextDelay = Math.min(30000, 5000 * Math.pow(2, consecutiveFailures));
      scheduleNext(nextDelay);
    }

    function scheduleNext(delay) {
      if (!active) return;
      timerId = setTimeout(fetchLiveBtc, delay);
    }

    fetchLiveBtc();

    return () => {
      active = false;
      if (timerId) clearTimeout(timerId);
    };
  }, []);

  return btcPrice;
}

import { useEffect, useState } from 'react';

export const ANDA_ENTRY_IDR = 189;

// 2026-12-14 10:00:00 WITA (Asia/Makassar, UTC+8) = 2026-12-14 02:00:00 UTC
const ANCHOR_WITA_10AM_UTC_MS = Date.UTC(2026, 11, 14, 2, 0, 0);
const MS_PER_DAY = 24 * 60 * 60 * 1000;

export const ANDA_ARA_STEPS = [
  { price: 'Rp254', roi: '+34.39%' },
  { price: 'Rp316', roi: '+67.20%' },
  { price: 'Rp394', roi: '+108.47%' },
  { price: 'Rp492', roi: '+160.32%' },
  { price: 'Rp615', roi: '+225.40%' },
  { price: 'Rp765', roi: '+304.76%' },
  { price: 'Rp955', roi: '+405.29%' },
  { price: 'Rp1,190', roi: '+529.63%' },
  { price: 'Rp1,485', roi: '+685.71%' },
  { price: 'Rp1,855', roi: '+881.48%' },
  { price: 'Rp2,310', roi: '+1,122.22%' },
];

function getCurrentStepIndex(nowMs = Date.now()) {
  const rawIndex = Math.floor((nowMs - ANCHOR_WITA_10AM_UTC_MS) / MS_PER_DAY);
  return Math.max(0, Math.min(ANDA_ARA_STEPS.length - 1, rawIndex));
}

export function useAndaAraPrice() {
  const [stepIdx, setStepIdx] = useState(() => getCurrentStepIndex());

  useEffect(() => {
    const syncStep = () => setStepIdx(getCurrentStepIndex());
    syncStep();

    const currentRaw = Math.floor((Date.now() - ANCHOR_WITA_10AM_UTC_MS) / MS_PER_DAY);
    if (currentRaw >= ANDA_ARA_STEPS.length - 1) return undefined;

    const nextRolloverMs =
      ANCHOR_WITA_10AM_UTC_MS + (Math.max(0, currentRaw) + 1) * MS_PER_DAY - Date.now();
    const delay = Math.max(1000, nextRolloverMs + 50);

    const timerId = setTimeout(syncStep, delay);
    return () => clearTimeout(timerId);
  }, [stepIdx]);

  return ANDA_ARA_STEPS[stepIdx];
}

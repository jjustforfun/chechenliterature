import { useState } from 'react';
import { readStorage, writeStorage } from '@/utils/storage';

export const FONT_SCALES = [0.9, 1, 1.15, 1.3];
const DEFAULT_SCALE_INDEX = 1;

function getInitialScaleIndex() {
  const raw = readStorage('reading_font_scale');
  if (raw === null || raw === '') return DEFAULT_SCALE_INDEX;
  const saved = Number(raw);
  if (Number.isInteger(saved) && saved >= 0 && saved < FONT_SCALES.length) {
    return saved;
  }
  return DEFAULT_SCALE_INDEX;
}

export function useReadingPreferences() {
  const [fontScaleIndex, setFontScaleIndex] = useState(getInitialScaleIndex);
  const updateFontScale = (nextIndex) => {
    const clamped = Math.max(0, Math.min(FONT_SCALES.length - 1, nextIndex));
    setFontScaleIndex(clamped);
    writeStorage('reading_font_scale', clamped);
  };

  return { fontScaleIndex, updateFontScale };
}

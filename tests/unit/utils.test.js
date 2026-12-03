import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { isWithin3Months, matchAlert } from '../../src/content/utils.js';

describe('isWithin3Months', () => {
  beforeEach(() => {
    // Mock current date to 2026-04-30 for consistent testing
    vi.useFakeTimers();
    vi.setSystemTime(new Date(2026, 3, 30)); // Month is 0-indexed (3 = April)
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('should return true for a date within 90 days', () => {
    // 2026 is ROC 115. April 30. 90 days ago is around end of Jan.
    expect(isWithin3Months('115/03/01')).toBe(true);
  });

  it('should return false for a date older than 90 days', () => {
    expect(isWithin3Months('114/12/01')).toBe(false);
  });

  it('should handle invalid formats gracefully', () => {
    expect(isWithin3Months('')).toBe(false);
    expect(isWithin3Months('115/03')).toBe(false);
  });
});

describe('matchAlert', () => {
  it('should match SGLT2 by exact name', () => {
    const alert = matchAlert('JARDIANCE', '', '');
    expect(alert).not.toBeNull();
    expect(alert.category).toBe('SGLT2i');
  });

  it('should match generic SGLT2 by ATC code', () => {
    const alert = matchAlert('UNKNOWN_DRUG', 'A10BK99', '');
    expect(alert).not.toBeNull();
    expect(alert.category).toBe('SGLT2i');
  });

  it('should match ACEI/ARB by ingredient suffix', () => {
    const alert = matchAlert('SOME_DRUG', '', 'VALSARTAN');
    expect(alert).not.toBeNull();
    expect(alert.category).toBe('ACEI/ARB');
  });

  it('should not match irrelevant drugs', () => {
    const alert = matchAlert('PANADOL', 'N02BE01', 'PARACETAMOL');
    expect(alert).toBeNull();
  });

  it('should prioritize SGLT2 over Metformin for combo pills', () => {
    // SGLT2 + Metformin combo (e.g. XIGDUO, SYNJARDY)
    // Both SGLT2 and Metformin are in the ingredient string
    const alert = matchAlert('SYNJARDY', 'A10BD20', 'EMPAGLIFLOZIN/METFORMIN');
    expect(alert).not.toBeNull();
    // It must trigger the SGLT2 alert (3 days) instead of Metformin (1 day)
    expect(alert.category).toBe('SGLT2i');
    expect(alert.days).toBe('3 天');
  });

  it('should fallback to Metformin if only Metformin is present', () => {
    const alert = matchAlert('GLUCOPHAGE', 'A10BA02', 'METFORMIN');
    expect(alert).not.toBeNull();
    expect(alert.category).toBe('Metformin');
    expect(alert.days).toBe('1 天');
  });

  it('should match Clopidogrel by ingredient name (Pidogrel case)', () => {
    const alert = matchAlert('PIDOGREL', '', 'Clopidogrel');
    expect(alert).not.toBeNull();
    expect(alert.category).toBe('P2Y12');
    expect(alert.days).toBe('5 天');
  });

  it('should match Metformin with HCl suffix in ingredient (Loditon case)', () => {
    const alert = matchAlert('LODITON', '', 'Metformin HCl');
    expect(alert).not.toBeNull();
    expect(alert.category).toBe('Metformin');
    expect(alert.days).toBe('1 天');
  });

  it('should match NOAC by ingredient (generic Apixaban)', () => {
    const alert = matchAlert('GENERIC_APIXABAN', '', 'Apixaban');
    expect(alert).not.toBeNull();
    expect(alert.category).toBe('NOAC');
    expect(alert.days).toBe('2 天');
  });

  it('should match Warfarin by ingredient (generic brand)', () => {
    const alert = matchAlert('COUMADIN', '', 'Warfarin Sodium');
    expect(alert).not.toBeNull();
    expect(alert.category).toBe('VKA');
  });

  it('should match GLP-1 by ingredient (Semaglutide)', () => {
    const alert = matchAlert('WEGOVY', '', 'Semaglutide');
    expect(alert).not.toBeNull();
    expect(alert.category).toBe('GLP-1 RA');
    expect(alert.days).toBe('7 天');
  });

  it('should match Aspirin by alternative ingredient name', () => {
    const alert = matchAlert('SOME_ASPIRIN', '', 'Acetylsalicylic Acid');
    expect(alert).not.toBeNull();
    expect(alert.category).toBe('Antiplatelet');
  });

  it('should match ACEI by ingredient suffix -pril', () => {
    const alert = matchAlert('RENITEC', '', 'Enalapril');
    expect(alert).not.toBeNull();
    expect(alert.category).toBe('ACEI/ARB');
  });

  it('should match ARB by ingredient suffix -sartan', () => {
    const alert = matchAlert('DIOVAN', '', 'Valsartan');
    expect(alert).not.toBeNull();
    expect(alert.category).toBe('ACEI/ARB');
  });

  it('should NOT match Heparinoid as Heparin (topical cream exclusion)', () => {
    // Heparinoid (e.g., Hirudoid) is a topical cream, not injectable Heparin
    const alert = matchAlert('HIRUDOID', '', 'Heparinoid');
    expect(alert).toBeNull();
  });

  it('should still match injectable Heparin correctly', () => {
    const alert = matchAlert('HEPARIN SODIUM', 'B01AB01', 'Heparin');
    expect(alert).not.toBeNull();
    expect(alert.category).toBe('Heparin');
  });

  // === SGLT2i 複方藥精確匹配測試 ===
  it('should match GLYXAMBI with correct Chinese name (糖順平) by ATC code', () => {
    const alert = matchAlert('GLYXAMBI', 'A10BD19', 'EMPAGLIFLOZIN/LINAGLIPTIN');
    expect(alert).not.toBeNull();
    expect(alert.cht).toBe('糖順平');
    expect(alert.name).toBe('GLYXAMBI');
  });

  it('should match SYNJARDY with correct Chinese name (恩美糖) by ATC code', () => {
    const alert = matchAlert('SYNJARDY', 'A10BD20', 'EMPAGLIFLOZIN/METFORMIN');
    expect(alert).not.toBeNull();
    expect(alert.cht).toBe('恩美糖');
    expect(alert.name).toBe('SYNJARDY');
  });

  it('should match JARDIANCE with correct Chinese name (恩排糖) by ATC code', () => {
    const alert = matchAlert('JARDIANCE', 'A10BK03', 'EMPAGLIFLOZIN');
    expect(alert).not.toBeNull();
    expect(alert.cht).toBe('恩排糖');
    expect(alert.name).toBe('JARDIANCE');
  });

  it('should match QTERN with correct Chinese name (控糖穩) by ATC code', () => {
    const alert = matchAlert('QTERN', 'A10BD21', 'DAPAGLIFLOZIN/SAXAGLIPTIN');
    expect(alert).not.toBeNull();
    expect(alert.cht).toBe('控糖穩');
    expect(alert.name).toBe('QTERN');
  });

  it('should match XIGDUO with correct Chinese name (釋多糖) by ATC code', () => {
    const alert = matchAlert('XIGDUO', 'A10BD15', 'DAPAGLIFLOZIN/METFORMIN');
    expect(alert).not.toBeNull();
    expect(alert.cht).toBe('釋多糖');
    expect(alert.name).toBe('XIGDUO');
  });

  it('should match FORXIGA with correct Chinese name (福適佳) by ATC code', () => {
    const alert = matchAlert('FORXIGA', 'A10BK01', 'DAPAGLIFLOZIN');
    expect(alert).not.toBeNull();
    expect(alert.cht).toBe('福適佳');
    expect(alert.name).toBe('FORXIGA');
  });
});

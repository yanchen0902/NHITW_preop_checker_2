import { PRE_OP_ALERTS } from './rules.js';

export function isWithin3Months(rocDateStr) {
  if (!rocDateStr) return false;
  const parts = rocDateStr.split('/');
  if (parts.length !== 3) return false;
  const year = parseInt(parts[0], 10) + 1911;
  const month = parseInt(parts[1], 10) - 1;
  const day = parseInt(parts[2], 10);

  const prescriptionDate = new Date(year, month, day);
  const today = new Date();

  const diffTime = Math.abs(today - prescriptionDate);
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

  return diffDays <= 90;
}

export function matchAlert(medicineName, atcCode, ingredient) {
  const normName = medicineName ? medicineName.toUpperCase() : '';
  const normAtc = atcCode ? atcCode.toUpperCase() : '';
  const normIng = ingredient ? ingredient.toUpperCase() : '';

  // === 第一輪：精確匹配（品牌名稱 + ATC 代碼） ===
  // 優先使用精確匹配，確保複方藥能正確對應中文名
  for (let alert of PRE_OP_ALERTS) {
    // Match by brand name
    if (alert.name && normName.includes(alert.name)) {
      return alert;
    }

    // Match by exact ATC code (for combo drugs with unique ATC codes)
    if (alert.atc && normAtc === alert.atc) {
      return alert;
    }
  }

  // === 第二輪：ATC 代碼前綴匹配 ===
  // 用於 ACEI/ARB 等使用前綴匹配的類別（如 C09）
  for (let alert of PRE_OP_ALERTS) {
    if (alert.atc && alert.atc.length < 7 && normAtc.startsWith(alert.atc)) {
      return alert;
    }
  }

  // === 第三輪：成分匹配（作為 fallback） ===
  // 只有在品牌名和 ATC 都無法匹配時才使用
  for (let alert of PRE_OP_ALERTS) {
    if (alert.ingredients && alert.ingredients.length > 0 && normIng) {
      if (alert.category === 'SGLT2i') {
        // SGLT2i: only match if ingredient contains GLIFLOZIN
        for (let ing of alert.ingredients) {
          if (ing.includes('GLIFLOZIN') && normIng.includes(ing)) {
            return alert;
          }
        }
      } else {
        // Other categories: match any ingredient
        for (let ing of alert.ingredients) {
          if (normIng.includes(ing)) {
            // Exclude HEPARINOID from matching HEPARIN (topical cream, not injectable)
            if (ing === 'HEPARIN' && normIng.includes('HEPARINOID')) {
              continue;
            }
            return alert;
          }
        }
      }
    }
  }

  // Fallback: catch-all for SGLT2 not in the list (e.g., new generic brands)
  if (normAtc.startsWith('A10BK') || normIng.includes('GLIFLOZIN')) {
    return { name: medicineName, atc: atcCode || 'A10BK', days: '3 天', category: 'SGLT2i', ingredients: [], note: '單方/含 SGLT2 抑制劑' };
  }

  return null;
}

export function getAnonymizedPatientInfo() {
  let name = "";
  let id = "";

  const nameEl = document.querySelector('.member-info .name');
  if (nameEl) name = nameEl.textContent.trim();

  const idEl = document.querySelector('.member-info .idno');
  if (idEl) {
    const fullText = idEl.textContent.trim();
    const match = fullText.match(/[A-Z][12\d][*\d]{7}\d/);
    if (match) {
      id = match[0];
    } else {
      id = fullText.replace('身分證號：', '').trim();
    }
  }

  if (!name) {
    const backupNameEl = document.querySelector('span[id*="Name"]');
    if (backupNameEl) name = backupNameEl.textContent.trim();
  }

  if (!name) name = "未知病患";
  if (!id) id = "**********";

  let anonName = name;
  if (name.length >= 2 && !name.includes('〇') && !name.includes('*')) {
    if (name.length === 2) {
      anonName = name.charAt(0) + '〇';
    } else {
      anonName = name.charAt(0) + '〇'.repeat(name.length - 2) + name.charAt(name.length - 1);
    }
  }

  let anonId = id;
  if (id.length === 10 && !id.includes('*')) {
    anonId = id.substring(0, 4) + '****' + id.substring(8);
  }

  return { name: anonName, id: anonId, originalDate: new Date().toLocaleDateString('zh-TW') };
}

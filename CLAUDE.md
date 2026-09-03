# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a Chrome Extension (Manifest V3) for Taiwanese healthcare professionals. It scans the National Health Insurance (NHI) cloud-based medication history system to automatically detect high-risk pre-operative medications within the last 3 months and generates anonymized printable pre-operative assessment reports.

**Key Privacy Principle**: All computation happens locally in the browser. No patient health information (PHI) is collected or transmitted externally.

## Development Commands

```bash
# Install dependencies
npm install

# Development mode with hot reload (requires Chrome extension reload)
npm run dev

# Build production version (outputs to dist/)
npm run build

# Run all unit tests with coverage
npm run test

# Watch mode for unit tests during development
npm run test:watch

# Run E2E tests with Playwright
npm run test:e2e

# Code quality
npm run lint
npm run format
```

**Testing Individual Modules**: To test specific utilities during development:
```bash
npm run test -- src/content/utils
```

**Coverage Requirements**: The project enforces 70% minimum coverage for statements, branches, functions, and lines (configured in [vite.config.js:14-18](vite.config.js#L14-L18)).

## Architecture Overview

### Content Script Flow

The extension uses a single content script that injects into `*.nhi.gov.tw` pages:

1. **[src/content/index.js](src/content/index.js)**: Entry point that creates floating button and monitors DOM changes
2. **[src/content/scanner.js](src/content/scanner.js)**: Scans HTML tables for medication data, filters by 3-month window, deduplicates by category+name (keeping most recent)
3. **[src/content/utils.js](src/content/utils.js)**: Core logic for date validation (ROC calendar), medication matching, and patient data anonymization
4. **[src/content/rules.js](src/content/rules.js)**: PRE_OP_ALERTS array containing medication rules (ATC codes, stopping days, categories)
5. **[src/content/ui.js](src/content/ui.js)**: Renders modal with XSS protection (escapeHTML function) and print functionality

### Key Data Structures

**Medication Rule Object** ([src/content/rules.js](src/content/rules.js)):
```javascript
{
  name: 'JARDIANCE',        // Brand name (uppercase)
  atc: 'A10BK03',           // ATC5 code
  days: '3 天',             // Recommended stopping period
  category: 'SGLT2i',       // Drug category
  note: 'Empagliflozin',    // Clinical note (often contains generic name)
  cht: '恩排糖'             // Chinese brand name
}
```

**Matched Drug Object** (scanner output):
```javascript
{
  date: '115/03/15',        // ROC calendar date
  medicineName: 'JARDIANCE',
  atcCode: 'A10BK03',
  rule: { /* rule object */ }
}
```

### Medication Matching Logic

The [matchAlert](src/content/utils.js#L20-L60) function uses a hierarchical matching strategy:

1. **Exact brand name match**: Checks if medicine name includes alert.name
2. **ATC code prefix match**: Matches by ATC code (e.g., all C09* for ACEI/ARB)
3. **Ingredient-based matching**: Extracts generic name from alert.note and matches against ingredient column
4. **Fallback generic rules**:
   - Any A10BK* or 'GLIFLOZIN' in ingredient → SGLT2i (3 days)
   - Any A10BA02 or 'METFORMIN' → Metformin (1 day)

**Important**: SGLT2 matching takes precedence over Metformin for combination pills (A10BD* codes).

### Date Handling

Taiwan uses the ROC (Minguo) calendar where year = Western year - 1911. The [isWithin3Months](src/content/utils.js#L3-L18) function:
- Parses ROC dates in format "YYY/MM/DD"
- Converts to Western calendar by adding 1911
- Validates within 90-day window from current date

### Anonymization Strategy

[getAnonymizedPatientInfo](src/content/utils.js#L62-L103) implements:
- **Name**: Keeps first and last character, replaces middle with 〇 (e.g., 王小明 → 王〇明)
- **ID**: Keeps first 4 and last 2 characters, masks middle with **** (e.g., A123456789 → A123****89)
- Falls back to "未知病患" and "**********" if data unavailable

### XSS Protection

All user-facing data in [ui.js](src/content/ui.js#L15-L26) is sanitized through the `escapeHTML` function which escapes `&<>'"` characters before inserting into DOM via innerHTML.

## Project Structure Notes

- **Vite Build System**: Uses @crxjs/vite-plugin for Chrome Extension bundling (Manifest V3 compliant)
- **Test Mocking**: Unit tests in [tests/unit/utils.test.js](tests/unit/utils.test.js) use Vitest's fake timers (vi.setSystemTime) to ensure reproducible date-based tests
- **E2E Setup**: Playwright tests configured to run in headless mode ([playwright.config.js:7](playwright.config.js#L7))
- **CI/CD**: GitHub Actions workflow runs lint → unit tests → build pipeline ([.github/workflows/ci.yml](.github/workflows/ci.yml))

## Medication Rules Management

When adding new medication rules to [src/content/rules.js](src/content/rules.js):

1. Use uppercase for brand names (name field)
2. Verify ATC codes match WHO ATC classification
3. Include Chinese brand name (cht) for better UX
4. Put generic name in note field for ingredient matching
5. Group by category (SGLT2i, P2Y12, NOAC, GLP-1 RA, etc.)
6. Special cases:
   - ACEI/ARB: Uses ATC prefix 'C09' and ingredient regex /SARTAN|PRIL\b/
   - GLP-1 RA: Triggers special UI alert about aspiration risk

## Common Issues

**Extension not loading**: Ensure `npm run build` creates dist/ folder, then load dist/ in Chrome's developer mode (chrome://extensions/).

**Tests failing with date issues**: Check that vi.setSystemTime in test setup matches expected ROC calendar conversions (ROC year = Western year - 1911).

**Medication not detected**: Verify the table structure on NHI website matches expected columns (藥品名稱, 就醫日期, ATC5代碼, 成分名稱). The scanner requires at minimum 藥品名稱 and 就醫日期 columns.

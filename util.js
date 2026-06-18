// ============================================================
// Part 1 — Section 7: ES Modules
// util.js — named exports + default export
// ============================================================

// Named export: add
export const add = (a, b) => a + b;

// Named export: capitalize
export const capitalize = str => str.charAt(0).toUpperCase() + str.slice(1);

// Named export: APP_VERSION constant
export const APP_VERSION = "1.0.0";

// Default export: formatCurrency
// Returns a string formatted as Nigerian Naira, e.g. "₦45,000.00"
const formatCurrency = amount =>
  `₦${amount.toLocaleString("en-NG", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

export default formatCurrency;

/** All transaction categories available when recording a transaction. */
export const CATEGORIES = [
  'Food & Dining',
  'Salary & Paycheck',
  'Housing & Rent',
  'Utilities & Bills',
  'Shopping',
  'Entertainment',
  'Investments',
  'Other',
];

/**
 * Categories that make sense as expense budgets.
 * Excludes income-only categories like "Salary & Paycheck".
 */
export const EXPENSE_CATEGORIES = [
  'Food & Dining',
  'Housing & Rent',
  'Utilities & Bills',
  'Shopping',
  'Entertainment',
  'Investments',
  'Other',
];

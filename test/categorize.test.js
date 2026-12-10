import { suggestCategory } from '../src/utils/categorize';

test.each([
  [' ZOMATO dinner ', 'Food & Dining'],
  ['salary credit for rent', 'Salary & Paycheck'],
  ['Uber trip', 'Other'],
  ['unrecognized item', ''],
  ['  ', ''],
])('suggests a category for %p', (description, category) => {
  expect(suggestCategory(description)).toBe(category);
});

const styles = typeof document === 'undefined' ? null : getComputedStyle(document.documentElement)
const token = (name) => styles?.getPropertyValue('--' + name).trim()

export const chart = {
  coral: token('color-danger'),
  lavender: token('color-primary'),
  mint: token('color-secondary'),
  ice: token('color-savings'),
  slate: token('chart-slate'),
  grid: token('chart-grid'),
  edge: token('chart-edge'),
  text: token('color-text'),
  label: token('color-text-muted'),
}

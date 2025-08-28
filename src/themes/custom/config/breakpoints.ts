export const breakpoints = {
  xs: '320px',
  sm: '640px',
  md: '768px',
  lg: '1024px',
  xl: '1280px',
  '2xl': '1536px',
};

// Media query helpers
export const media = {
  xs: `@media (min-width: ${breakpoints.xs})`,
  sm: `@media (min-width: ${breakpoints.sm})`,
  md: `@media (min-width: ${breakpoints.md})`,
  lg: `@media (min-width: ${breakpoints.lg})`,
  xl: `@media (min-width: ${breakpoints.xl})`,
  '2xl': `@media (min-width: ${breakpoints['2xl']})`,
  
  // Max width queries
  xsMax: `@media (max-width: ${parseInt(breakpoints.sm) - 1}px)`,
  smMax: `@media (max-width: ${parseInt(breakpoints.md) - 1}px)`,
  mdMax: `@media (max-width: ${parseInt(breakpoints.lg) - 1}px)`,
  lgMax: `@media (max-width: ${parseInt(breakpoints.xl) - 1}px)`,
  xlMax: `@media (max-width: ${parseInt(breakpoints['2xl']) - 1}px)`,
  
  // Range queries
  smOnly: `@media (min-width: ${breakpoints.sm}) and (max-width: ${parseInt(breakpoints.md) - 1}px)`,
  mdOnly: `@media (min-width: ${breakpoints.md}) and (max-width: ${parseInt(breakpoints.lg) - 1}px)`,
  lgOnly: `@media (min-width: ${breakpoints.lg}) and (max-width: ${parseInt(breakpoints.xl) - 1}px)`,
  xlOnly: `@media (min-width: ${breakpoints.xl}) and (max-width: ${parseInt(breakpoints['2xl']) - 1}px)`,
  
  // Orientation queries
  portrait: '@media (orientation: portrait)',
  landscape: '@media (orientation: landscape)',
  
  // Print
  print: '@media print',
  
  // Motion
  reducedMotion: '@media (prefers-reduced-motion: reduce)',
  
  // Dark mode
  darkMode: '@media (prefers-color-scheme: dark)',
};

// Container max widths
export const containerMaxWidths = {
  sm: '640px',
  md: '768px',
  lg: '1024px',
  xl: '1280px',
  '2xl': '1536px',
};

// Grid columns
export const gridColumns = {
  xs: 1,
  sm: 2,
  md: 3,
  lg: 4,
  xl: 5,
  '2xl': 6,
};
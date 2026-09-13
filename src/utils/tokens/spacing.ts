export const spacing = {
  0: '0px',
  px: '1px',
  0.5: '2px',
  1: '4px',
  1.5: '6px',
  2: '8px',
  2.5: '10px',
  3: '12px',
  3.5: '14px',
  4: '16px',
  5: '20px',
  6: '24px',
  7: '28px',
  8: '32px',
  9: '36px',
  10: '40px',
  11: '44px',
  12: '48px',
  14: '56px',
  16: '64px',
  20: '80px',
  24: '96px',
  28: '112px',
  32: '128px',
  36: '144px',
  40: '160px',
  44: '176px',
  48: '192px',
  52: '208px',
  56: '224px',
  60: '240px',
  64: '256px',
  72: '288px',
  80: '320px',
  96: '384px',
} as const;

export const spacingScale = {
  micro: spacing[1],
  tiny: spacing[2],
  small: spacing[3],
  base: spacing[4],
  medium: spacing[6],
  large: spacing[8],
  xlarge: spacing[12],
  xxlarge: spacing[16],
  huge: spacing[24],
} as const;

export const layout = {
  sidebarWidth: '224px',
  headerHeight: '64px',
  bottomNavHeight: '64px',
  maxContentWidth: '1280px',
  maxArticleWidth: '720px',
  cardMinWidth: '280px',
  cardMaxWidth: '400px',
  modalMaxWidth: '480px',
  dialogMaxWidth: '640px',
  pagePadding: '16px',
  sectionGap: '48px',
} as const;

export const breakpoints = {
  sm: '640px',
  md: '768px',
  lg: '1024px',
  xl: '1280px',
  '2xl': '1536px',
} as const;

export const zIndex = {
  behind: -1,
  base: 0,
  dropdown: 1000,
  sticky: 1100,
  fixed: 1200,
  backdrop: 1300,
  modal: 1400,
  popover: 1500,
  tooltip: 1600,
  toast: 1700,
  top: 9999,
} as const;

export type SpacingToken = typeof spacing;
export type SpacingScale = typeof spacingScale;
export type LayoutToken = typeof layout;
export type BreakpointToken = typeof breakpoints;
export type ZIndexToken = typeof zIndex;

// Lab 5, Task 1: shared design tokens for both appearance modes.
export const Colors = {
  light: {
    text: '#222722',
    muted: '#646E66',
    background: '#FAFAF7',
    card: '#E9EDE7',
    border: '#D1DAD0',
    primary: '#365C48',
    onPrimary: '#FFFFFF',
    danger: '#B42318',
  },
  dark: {
    text: '#F5F5F0',
    muted: '#B5C2B7',
    background: '#161B18',
    card: '#252D27',
    border: '#435045',
    primary: '#A1C9AB',
    onPrimary: '#162018',
    danger: '#FF8E82',
  },
} as const;

export type Theme = (typeof Colors)['light'] | (typeof Colors)['dark'];
export const Spacing = { xs: 4, sm: 8, md: 16, lg: 24, xl: 32 } as const;
export const FontSize = { small: 13, body: 16, title: 20, hero: 28 } as const;
export const Radius = { sm: 8, md: 12, pill: 999 } as const;

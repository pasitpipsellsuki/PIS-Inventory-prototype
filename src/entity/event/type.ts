// Theme
export const THEME_KEYS = ['button', 'tagChar', 'tagBackground', 'checkBox', 'dropDownHover'] as const
export type ThemeKeys = typeof THEME_KEYS[number]

export type ThemeColorPair = {
  sskTheme: string
  cssColor: string
}

export type ThemeColor = {
  [K in ThemeKeys]: ThemeColorPair
}

export type ThemePayload = {
  theme: ThemeColor
}

export type ConflictVersionInput = {
  id: string
}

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
  theme: string // aerospace, sky, etc.
  fallback?: Record<string, string> // flexible
}

export type ConflictVersionInput = {
  id: string
}

// --- Incoming event payloads ---

export type SettingReplyPayload = { data: { id: number } }
export function isSettingReplyPayload(p: unknown): p is SettingReplyPayload {
  return typeof (p as any)?.data?.id === 'number'
}

export type VariantReplyPayload = { data: { id: number } }
export function isVariantReplyPayload(p: unknown): p is VariantReplyPayload {
  return typeof (p as any)?.data?.id === 'number'
}

export type RedirectPayload = { path: string }
export function isRedirectPayload(p: unknown): p is RedirectPayload {
  return typeof (p as any)?.path === 'string'
}

export type QueryStringPayload = { queryString: { keyword: string; filter: string; page: string } }
export function isQueryStringPayload(p: unknown): p is QueryStringPayload {
  const qs = (p as any)?.queryString
  return typeof qs?.keyword === 'string'
      && typeof qs?.filter  === 'string'
      && typeof qs?.page    === 'string'
}

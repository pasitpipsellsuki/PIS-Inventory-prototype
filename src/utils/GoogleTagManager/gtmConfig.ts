import type  { GTMConfig } from "@/types/gtmConfig"
export function getGTMConfig(): GTMConfig | null {
  const id = import.meta.env.VITE_GTM_ID
  const auth = import.meta.env.VITE_GTM_AUTH
  const preview = import.meta.env.VITE_GTM_PREVIEW
  const cookiesWin = import.meta.env.VITE_GTM_COOKIES_WIN
  const isProd = import.meta.env.VITE_ENV === 'production'

  if (!id) {
    console.error('GTM_ID is missing in environment variables')
    return null
  }

  return { id, auth, preview, cookiesWin, isProd }
}

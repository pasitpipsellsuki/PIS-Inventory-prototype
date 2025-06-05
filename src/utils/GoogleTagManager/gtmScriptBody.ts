export function loadGTMBody() {
  const gtmId = import.meta.env.VITE_GTM_ID
  const gtmAuth = import.meta.env.VITE_GTM_AUTH
  const gtmPreview = import.meta.env.VITE_GTM_PREVIEW
  const gtmCookiesWin = import.meta.env.VITE_GTM_COOKIES_WIN
  const isProd = import.meta.env.VITE_ENV === 'production'

  if (!gtmId) {
    console.error('GTM_ID is missing in environment variables')
    return
  }

  let src = `https://www.googletagmanager.com/ns.html?id=${gtmId}`
  if (!isProd) {
    src += `&gtm_auth=${gtmAuth}&gtm_preview=${gtmPreview}&gtm_cookies_win=${gtmCookiesWin}`
  }

  const iframe = document.createElement('iframe')
  iframe.src = src
  iframe.height = '0'
  iframe.width = '0'
  iframe.style.display = 'none'
  iframe.style.visibility = 'hidden'

  const placeholder = document.getElementById('gtm-script-placeholder-body')
  if (placeholder) {
        placeholder.replaceWith(iframe)
  }
}

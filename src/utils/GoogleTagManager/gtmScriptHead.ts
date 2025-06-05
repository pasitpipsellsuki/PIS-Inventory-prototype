export const loadGTMHead = () => {
  const gtmId = import.meta.env.VITE_GTM_ID
  const gtmAuth = import.meta.env.VITE_GTM_AUTH
  const gtmPreview = import.meta.env.VITE_GTM_PREVIEW
  const gtmCookiesWin = import.meta.env.VITE_GTM_COOKIES_WIN
  const isProd = import.meta.env.VITE_ENV === 'production'

  if (!gtmId) {
    console.error("GTM_ID is missing in environment variables")
    return
  }

  let src = `https://www.googletagmanager.com/gtm.js?id=${gtmId}`
  if (!isProd) {
    src += `&gtm_auth=${gtmAuth}&gtm_preview=${gtmPreview}&gtm_cookies_win=${gtmCookiesWin}`
  }

  const script = document.createElement('script')
  script.innerHTML = `
    (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
    new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
    j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
    '${src}';f.parentNode.insertBefore(j,f);
    })(window,document,'script','dataLayer','${gtmId}');
  `

  const placeholder = document.getElementById('gtm-script-placeholder-head')
  if (placeholder) {
    placeholder.replaceWith(script)
  }
}

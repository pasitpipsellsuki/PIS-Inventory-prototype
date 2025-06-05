import { getGTMConfig } from '@/utils/GoogleTagManager/gtmConfig'
import type { GTMConfig } from '@/types/gtmConfig'

function getQueryParams(config: GTMConfig): string {
  if (config.isProd) return ''
  return `&gtm_auth=${config.auth}&gtm_preview=${config.preview}&gtm_cookies_win=${config.cookiesWin}`
}

export function loadGTMBody() {
  const config = getGTMConfig()
  if (!config) return

  const src = `https://www.googletagmanager.com/ns.html?id=${config.id}${getQueryParams(config)}`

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

export function loadGTMHead(): void {
  const config = getGTMConfig()
  if (!config) return

  const src = `https://www.googletagmanager.com/gtm.js?id=${config.id}${getQueryParams(config)}`

  const script = document.createElement('script')
  script.innerHTML = `
    (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
    new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
    j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
    '${src}';f.parentNode.insertBefore(j,f);
    })(window,document,'script','dataLayer','${config.id}');
  `

  const placeholder = document.getElementById('gtm-script-placeholder-head')
  if (placeholder) placeholder.replaceWith(script)
}

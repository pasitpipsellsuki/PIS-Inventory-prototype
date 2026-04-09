import { ref, computed, watch } from 'vue'
import { validateEvent } from '@/utils/IFrameEvent/dataEventPayloadValidation'
import { EVENT_TOPICS } from '@/entity/event/topics'
import type { ThemePayload } from '@/entity/event/type'

const themeName = ref<string>(isEmbedded() ? '' : 'aerospace-orange')
const fallbackColors = ref<Record<string, string>>({})
const delayTimeApplyThemeFallBack = 500

let initialized = false
let themeMessageHandler: ((event: MessageEvent) => void) | null = null

export function useTheme(whiteListArray: string[] = []) {
  if (!initialized) {
    if (isEmbedded()) {
      document.documentElement.style.visibility = 'hidden'
    }

    setupThemeListener(whiteListArray)

    // Apply initial theme
    applyTheme()

    // Watch for theme changes
    watch([themeName, fallbackColors], () => {
      applyTheme()
    })

    initialized = true
  }

  // Add theme preset heres
  const themeColorMain = computed(() => themeName.value)
  const themeColorSoft = computed(() => `${themeName.value}.50`)

  //  theme variable plain css, if have new preset add here
  const themeFallBack = computed(() => ({
    main: getCssVar('--color-primary-500') || '#EC5E2A',
    soft: getCssVar('--color-primary-50') || '#FCEFE7'
  }))

  return {
    themeColorMain, // Main theme color
    themeColorSoft, // Lighter theme color
    themeFallBack // CSS fallback
  }
}

export function cleanupTheme() {
  if (themeMessageHandler) {
    window.removeEventListener('message', themeMessageHandler)
    themeMessageHandler = null
    initialized = false
    themeName.value = isEmbedded() ? '' : 'aerospace-orange'
    fallbackColors.value = {}
  }
}

function applyTheme() {
  const root = document.documentElement

  applyLitTheme(themeName.value)

  Object.entries(fallbackColors.value).forEach(([key, value]) => {
    root.style.setProperty(`--${key}`, value)
  })
}

function applyLitTheme(theme: string) {
  document.documentElement.setAttribute('ssk-theme', theme)
}

function getCssVar(name: string) {
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim()
}

function setupThemeListener(whiteListArray: string[]) {
  if (!isEmbedded()) return

  const applyThemeFallbackTimer = setTimeout(() => {
    themeName.value = 'aerospace-orange'
    document.documentElement.style.visibility = 'visible'
  }, delayTimeApplyThemeFallBack)

  themeMessageHandler = (event: MessageEvent) => {
    const data = validateEvent(event, whiteListArray)
    if (!data) return

    if (data.topic === EVENT_TOPICS.THEME_UPDATE) {
      const payload = data.payload as ThemePayload

      if (!payload?.theme || typeof payload.theme !== 'string') {
        console.warn('invalid theme')
        return
      }

      themeName.value = payload.theme
      fallbackColors.value = payload.fallback || {}

      clearTimeout(applyThemeFallbackTimer)
      document.documentElement.style.visibility = 'visible'
    }
  }

  window.addEventListener('message', themeMessageHandler)
}

function isEmbedded(): boolean {
  const params = new URLSearchParams(window.location.search)
  return !!params.get('app_name')
}

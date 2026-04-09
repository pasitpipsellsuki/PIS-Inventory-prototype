import { ref, computed, watchEffect } from 'vue'
import { validateEvent } from '@/utils/IFrameEvent/dataEventPayloadValidation'
import { EVENT_TOPICS } from '@/entity/event/topics'
import type { ThemePayload } from '@/entity/event/type'

const themeName = ref<string>(isEmbedded() ? '' : 'aerospace-orange')
const fallbackColors = ref<Record<string, string>>({})

let initialized = false

export function useTheme(whiteListArray: string[] = []) {
  if (!initialized) {
    if (isEmbedded()) {
      document.documentElement.style.visibility = 'hidden'
    }

    setupThemeListener(whiteListArray)

    watchEffect(() => {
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

  const fallbackTimer = setTimeout(() => {
    themeName.value = 'aerospace-orange'
    document.documentElement.style.visibility = 'visible'
  }, 500)

  window.addEventListener('message', (event) => {
    const isValidEvent = validateEvent(event, whiteListArray)
    if (!isValidEvent) return

    let data
    try {
      data = JSON.parse(event.data)
    } catch {
      return
    }

    if (data.topic === EVENT_TOPICS.THEME_UPDATE) {
      const payload = data.payload as ThemePayload

      if (!payload?.theme || typeof payload.theme !== 'string') {
        console.warn('invalid theme')
        return
      }

      themeName.value = payload.theme
      fallbackColors.value = payload.fallback || {}

      clearTimeout(fallbackTimer)
      document.documentElement.style.visibility = 'visible'
    }
  })
}

function isEmbedded(): boolean {
  const params = new URLSearchParams(window.location.search)
  return !!params.get('app_name')
}

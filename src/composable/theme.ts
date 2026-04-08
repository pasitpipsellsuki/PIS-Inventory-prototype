import { ref, watchEffect } from 'vue'
import { validateEvent } from "@/utils/IFrameEvent/dataEventPayloadValidation";
import { THEME_KEYS, type ThemeColor } from '@/entity/event/type';
import { EVENT_TOPICS } from '@/entity/event/topics';

const defaultTheme: ThemeColor = {
  button: {
    sskTheme: "aerospace-orange",
    cssColor: "#EC5E2A"
  },
  tagChar: {
    sskTheme: "aerospace-orange",
    cssColor: "#EC5E2A"
  },
  tagBackground: {
    sskTheme: "aerospace-orange.50",
    cssColor: "#FCEFE7"
  },
  checkBox: {
    sskTheme: "aerospace-orange",
    cssColor: "#EC5E2A"
  },
  dropDownHover: {
    sskTheme: "aerospace-orange.50",
    cssColor: "#FCEFE7"
  }
}


const theme = ref<ThemeColor>(defaultTheme)
let initialized = false

export function useTheme(whiteListArray: string[] = []) {
  if (!initialized) {
    setupThemeListener(whiteListArray)

    watchEffect(() => {
      applyTheme(theme.value)
    })

    initialized = true
  }

  return theme
}

// compare payload if missing will use default theme
function buildFinalTheme(
  incoming: any,
  defaultTheme: ThemeColor
): {
  isValid: boolean
  missingKeys: string[]
  result: ThemeColor
} {
  const result: ThemeColor = { ...defaultTheme }
  const missingKeys: string[] = []

  if (!incoming || typeof incoming !== 'object') {
    return { isValid: false, missingKeys, result }
  }

  for (const key of THEME_KEYS) {
    const value = incoming[key]

    if (!value) {
      missingKeys.push(key)
      continue
    }

    if (
      typeof value === 'object' &&
      typeof value.sskTheme === 'string' &&
      typeof value.cssColor === 'string'
    ) {
      result[key] = value
    } else {
      return { isValid: false, missingKeys: [], result: defaultTheme }
    }
  }

  for (const key in incoming) {
    if (!(key in defaultTheme)) {
      return { isValid: false, missingKeys: [], result: defaultTheme }
    }
  }

  return { isValid: true, missingKeys, result }
}

function applyTheme(theme: ThemeColor) {
  const root = document.documentElement

  for (const key of THEME_KEYS) {
    root.style.setProperty(`--${key}`, theme[key].cssColor)
  }
}

function setupThemeListener(whiteListArray: string[]) {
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
      const incomingTheme = data.payload?.theme

      const { isValid, missingKeys, result } =
        buildFinalTheme(incomingTheme, defaultTheme)

      if (!isValid) {
        console.warn('[Theme] invalid payload')
        return
      }

      if (missingKeys.length > 0) {
        console.warn(`[Theme] missing keys: ${missingKeys.join(', ')}`)
      }

      theme.value = result
    }
  })
}

import { computed, watchEffect } from 'vue'
import { useIframe } from './Iframe'


const appThemeMap = {
  ccs3: {
    button: "#1B8BF5",
    buttonSSK: "info",
    tag: {
      text: "#1B8BF5",
      background: "#EFF6FF"
    },
  },
  default: {
    button: "rgb(236, 94, 42)",
    buttonSSK: "secondary",
    tag: {
      text: "rgb(236, 94, 42)",
      background: "rgb(252, 239, 231)"
    }
  }
}

export function useTheme() {
  const iframe = useIframe()

  const theme = computed(() => {
    return appThemeMap[iframe.appName as keyof typeof appThemeMap]
      || appThemeMap.default
  })

  watchEffect(() => {
    applyTheme(theme)
  })

  return { theme }
}

function applyTheme(theme: ReturnType<typeof useTheme>['theme']) {
  const root = document.documentElement
  root.style.setProperty(
    '--color-brand-secondary-6',
    theme.value.button
  )
}
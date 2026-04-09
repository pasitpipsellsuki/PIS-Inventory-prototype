type ChangeModalBodyStyleOptions = {
  modalId: string
  headerStyles?: Record<string, string>
  bodyStyles?: Record<string, string>
  footerStyles?: Record<string, string>
}

export function changeModalBodyStyle({
  modalId,
  headerStyles,
  bodyStyles,
  footerStyles
}: ChangeModalBodyStyleOptions) {
  setTimeout(() => {
    const modalElement = document.getElementById(modalId);
    if (typeof window === 'undefined' || !modalElement?.shadowRoot) return

    const headerEl = modalElement.shadowRoot.querySelector('.header')
    if (!headerEl || !(headerEl instanceof HTMLElement)) return

    const bodyEl = modalElement.shadowRoot.querySelector('.body-slot')
    if (!bodyEl || !(bodyEl instanceof HTMLElement)) return

    const footerEl = modalElement.shadowRoot.querySelector('.footer')
    if (!footerEl || !(footerEl instanceof HTMLElement)) return

    Object.entries(headerStyles || {}).forEach(([key, value]) => {
      headerEl.style.setProperty(key, value)
    })
    Object.entries(bodyStyles || {}).forEach(([key, value]) => {
      bodyEl.style.setProperty(key, value)
    })
    Object.entries(footerStyles || {}).forEach(([key, value]) => {
      footerEl.style.setProperty(key, value)
    })
  }, 0);

}
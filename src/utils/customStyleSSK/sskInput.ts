type ChangeInputStyle = {
    containerId: string
    styles: Record<string, string>
}

export function changeInputStyle({
    containerId,
    styles
}: ChangeInputStyle) {
    setTimeout(() => {
        if (typeof window === 'undefined') return

        const container = document.getElementById(containerId)
        if (!container) return

        const inputs = container.querySelectorAll<HTMLElement>(`ssk-input`)
        inputs.forEach((element) => {
            const input = element.shadowRoot?.querySelector('input')
            if (!input) return

            Object.entries(styles).forEach(([key, value]) => {
                input.style.setProperty(key, value)
            })
        })
    }, 0);
}
type ChangeButtonStyleOptions = {
    containerId: string
    buttonClassName: string
    styles: Record<string, string>
}

export function changeButtonStyle({
    containerId,
    buttonClassName,
    styles
}: ChangeButtonStyleOptions) {
    setTimeout(() => {
        if (typeof window === 'undefined') return

        const container = document.getElementById(containerId)
        if (!container) return

        const buttons = container.querySelectorAll<HTMLElement>(
            `ssk-button.${buttonClassName}`
        )
        buttons.forEach((element) => {
            const button = element.shadowRoot?.querySelector('button')
            if (!button) return

            Object.entries(styles).forEach(([key, value]) => {
                button.style.setProperty(key, value)
            })
        })
    }, 0);
}
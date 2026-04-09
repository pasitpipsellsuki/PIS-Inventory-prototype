type ChangeBadgeStyle = {
    containerId: string
    styles: Record<string, string>
}

export function changeBadgeStyle({
    containerId,
    styles
}: ChangeBadgeStyle) {
    setTimeout(() => {
        if (typeof window === 'undefined') return

        const container = document.getElementById(containerId)
        if (!container) return

        const badges = container.querySelectorAll<HTMLElement>('ssk-badge')
        badges.forEach((element) => {
            const span = element.shadowRoot?.querySelector('span')
            if (!span) return

            Object.entries(styles).forEach(([key, value]) => {
                span.style.setProperty(key, value)
            })
        })
    }, 0)
}
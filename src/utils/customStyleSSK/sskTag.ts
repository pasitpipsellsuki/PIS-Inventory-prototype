type ChangeTagStyleOptions = {
    containerId: string
    tagClassName: string
    styles: Record<string, string>
}

export function changeTagStyle({
    containerId,
    tagClassName,
    styles
}: ChangeTagStyleOptions) {
    setTimeout(() => {
        if (typeof window === 'undefined') return

        const container = document.getElementById(containerId)
        if (!container) return

        const tags = container.querySelectorAll<HTMLElement>(
            `ssk-tag.${tagClassName}`
        )

        tags.forEach((element) => {
            const span = element.shadowRoot?.querySelector('span')
            if (!span) return

            Object.entries(styles).forEach(([key, value]) => {
                span.style.setProperty(key, value)
            })
        })
    }, 0)
}
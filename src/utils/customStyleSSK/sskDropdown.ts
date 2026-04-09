type ChangeDropdownStyleOptions = {
    containerId: string
    styles: Record<string, string>
    isRemovePostfix?: boolean
}

export function changeDropdownStyle({
    containerId,
    styles,
    isRemovePostfix = false
}: ChangeDropdownStyleOptions) {
    setTimeout(() => {
        if (typeof window === 'undefined') return

        const container = document.getElementById(containerId)
        if (!container) return

        const options = container.querySelectorAll<HTMLElement>(
            `ssk-dropdown-option`
        )
        options.forEach((element) => {
            const spanOpt = element.shadowRoot?.querySelector('span')
            if (!spanOpt) return

            if (isRemovePostfix) {
                const postfix = spanOpt.querySelector('.postfix')
                if (postfix) {
                    postfix.remove()
                    spanOpt.style.gridTemplateColumns = "unset"
                }
            }

            Object.entries(styles).forEach(([key, value]) => {
                spanOpt.style.setProperty(key, value)
            })


        })
    }, 0);
}
type ChangeSSKTableStyle = {
  tableID: string
  styles: Record<string, string>
}

export function changeSSKTableStyle({
  tableID,
  styles
}: ChangeSSKTableStyle) {
  setTimeout(() => {
    if (typeof window === 'undefined') return

    const sskTable = document.getElementById(tableID)
    if (!sskTable) return

    const tableData = sskTable.shadowRoot?.querySelector<HTMLElement>(`.table`)
    if (!tableData) return

    Object.entries(styles).forEach(([key, value]) => {
      tableData.style.setProperty(key, value)
    })
  }, 0);
}

export function calculateColumnWidths(columnMinWidth: number[]): string[] {
  const smallestColumnWidth = Math.min(...columnMinWidth)
  return columnMinWidth.map((width) => {
    const ratio = Number((width / smallestColumnWidth).toFixed(3))
    return `minmax(${width}px, ${ratio}fr)`
  })
}
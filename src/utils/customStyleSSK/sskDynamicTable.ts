type ChangeSSKTaleStyle = {
  tableID: string
  styles: Record<string, string>
}

export function changeSSKTaleStyle({
  tableID,
  styles
}: ChangeSSKTaleStyle) {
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
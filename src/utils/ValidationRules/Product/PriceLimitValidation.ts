export function filteredProductPriceLimit(value: string): string {
  let cleanedValue = value.trim()

  cleanedValue = cleanedValue.replace(/^0+(?=\d)/, '')

  if (/^(0|[1-9]\d*)(\.\d+)?|^(\.\d+)$/.test(cleanedValue)) {
    return cleanedValue
  } else {
    return ''
  }
}

export function filteredProductPriceLimit(value: string): string {
  let cleanedValue = value.trim() // Trim any leading or trailing spaces
  // Remove leading zeros unless it's the only digit
  cleanedValue = cleanedValue.replace(/^0+(?=\d)/, '')

  // Check if the value is a non-negative number without the "e" prefix
  if (/^([1-9]\d*|0)(\.\d+)?$/.test(cleanedValue)) {
    // Limit the length to 6 digits
    if (cleanedValue.length > 9) {
      cleanedValue = cleanedValue.slice(0, 9)
    }
    return cleanedValue // Return the cleaned value
  } else {
    // If the value is invalid, return an empty string
    return ''
  }
}

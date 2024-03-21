export function filteredProductPriceLimit(value: string): string {
  let cleanedValue = value.trim() // Trim any leading or trailing spaces

  // Remove leading zeros unless it's the only digit
  cleanedValue = cleanedValue.replace(/^0+(?=\d)/, '')

  const limitInteger = 9
  const isDecimalNumber = cleanedValue.split('.').length > 1
  const integerVal = cleanedValue.split('.')[0]

  // Check if the value is a non-negative number without the "e" prefix
  if (/^(0|[1-9]\d*)(\.\d+)?|^(\.\d+)$/.test(cleanedValue)) {
    // Limit the length to 9 digits and not decimal number
    if (!isDecimalNumber && cleanedValue.length > limitInteger) {
      cleanedValue = cleanedValue.slice(0, limitInteger)
    } else if (isDecimalNumber && integerVal.length > limitInteger) {
      cleanedValue = integerVal.slice(0, limitInteger) + '.' + cleanedValue.split('.')[1]
    }
    return cleanedValue // Return the cleaned value
  } else {
    // If the value is invalid, return an empty string
    return ''
  }
}

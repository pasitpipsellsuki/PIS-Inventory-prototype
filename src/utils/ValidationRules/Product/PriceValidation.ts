
export function hasLeadingZero(str: string): boolean {
  return /^0\d+/.test(str);
}

export function isInvalidNumber(price: string): boolean {
  return isNaN(Number(price)) || Number(price) < 0;
}

export function isLengthMoreThan10(price: string): boolean {
  return price.length > 10;
}

export function filteredProductPrice(value: string): string {
  const cleanedValue = value.replace(/^[.]+|[^0-9.]/g, '');
  const parts = cleanedValue.split('.');

  if (parts.length > 1) {
    parts[1] = parts[1].substring(0, 2);
  }

  const formattedValue = parts.length > 2
    ? parts[0] + '.' + parts[1]
    : parts.join('.');
  
  return formattedValue;
}

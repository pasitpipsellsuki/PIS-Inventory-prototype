export function isInvalidNumber(price: string): boolean {
  return isNaN(Number(price)) || Number(price) < 0;
}

export function filteredNumber(value: string): string {
  const cleanedValue = value.replace(/^[.]+|[^0-9.]/g, '');
  return cleanedValue;
}

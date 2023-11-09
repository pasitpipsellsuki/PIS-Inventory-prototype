export function isContainsSymbols(str: string): boolean {
  return /[^a-zA-Z0-9ก-๙\s]/.test(str)
}

export function filteredProductName(value: string): string {
  if (value.length > 120) {
      value = value.slice(0, 120); 
}
  return value;
}
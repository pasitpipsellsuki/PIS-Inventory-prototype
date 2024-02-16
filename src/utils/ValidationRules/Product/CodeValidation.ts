export function filteredProductCode(value: string): string {
  let cleanedValue = value.replace(/[^a-zA-Z0-9-_]/g, ''); // Removed space from the regex pattern
  if (cleanedValue.length > 30) {
    cleanedValue = cleanedValue.slice(0, 30); 
  }
  return cleanedValue;
}

export function isLengthLessThan2(code: string): boolean {
  return code.length < 2;
}

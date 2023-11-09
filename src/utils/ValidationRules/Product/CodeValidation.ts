export function filteredProductCode(value: string): string {
  const cleanedValue = value.replace(/[^a-zA-Z0-9-_ ]/g, '');
  return cleanedValue;
}

export function isLengthLessThan2(code: string): boolean {
  return code.length < 2;
}

export function isLengthMoreThan30(code: string): boolean {
  return code.length > 30;
}
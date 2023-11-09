export function filteredProductDescription(value: string): string {
  if (value.length > 500) {
    value = value.slice(0, 500); 
}
  return value;
}
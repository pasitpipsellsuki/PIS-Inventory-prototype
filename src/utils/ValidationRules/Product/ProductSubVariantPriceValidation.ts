// Function to filter and format the price as a string
export function filteredProductSubVariantPrice(value: string): string {
  const cleanedValue = value.replace(/[^\d.]/g, '');
  const parts = cleanedValue.split('.');

  if (parts.length > 1) {
    parts[1] = parts[1].substring(0, 2);
  }

  const formattedValue = parts.length > 1
    ? parts[0] + '.' + parts[1]
    : parts[0];

  return formattedValue;
}
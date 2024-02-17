export function filteredProductBarCode(value: string): string {
  let cleanedValue = value.replace(/\D/g, ''); // Replace non-digit characters with an empty string
  // Limit the length to 13 digits
  if (cleanedValue.length > 13) {
    cleanedValue = cleanedValue.slice(0, 13);
  }
  console.log(value, cleanedValue);
  return cleanedValue;
}

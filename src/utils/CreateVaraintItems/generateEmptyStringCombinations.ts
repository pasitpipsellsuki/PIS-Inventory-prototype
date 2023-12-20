export function generateEmptyStringCombinations(combinations: string[][]) {
  return combinations.map(combination => combination.concat(''));
}
import { generateEmptyStringCombinations } from './generateEmptyStringCombinations'

export function generateCombinations(arrays: any[][]) {
  return arrays
    .reduce(
      (combinations, currentArray) => {
        if (currentArray.length === 0) {
          return generateEmptyStringCombinations(combinations)
        }
        return combinations.flatMap((combination) =>
          currentArray.map((option) => combination.concat(option))
        )
      },
      [[]]
    )
    .map((combination) => combination.join('**/**'))
}

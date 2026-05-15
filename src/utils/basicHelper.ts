// export function setCursorToPerviousPosition(
//   formatValueFromInput: string,
//   inputElement: HTMLInputElement | null
// ) {
//   if (inputElement) {
//     const currentCursorPosition = inputElement.selectionStart ?? 0

//     const originalValue = inputElement.value
//     const lengthDifference = formatValueFromInput.length - originalValue.length

//     setTimeout(() => {
//   inputElement.setSelectionRange(
//     currentCursorPosition + lengthDifference,
//     currentCursorPosition + lengthDifference
//   )
// }, 0)
//   }
//   return
// }

export function setCursorToPerviousPosition(
  newFormattedValue: string,
  inputElement: HTMLInputElement | null
) {
  if (!inputElement) return

  const currentCursorPosition = inputElement.selectionStart ?? 0
  const originalValue = inputElement.value
  const nonCommaBeforeCursor = originalValue.slice(0, currentCursorPosition).replace(/,/g, '').length

  let newCursorPos = newFormattedValue.length
  if (nonCommaBeforeCursor === 0) {
    newCursorPos = 0
  } else {
    let digitCount = 0
    for (let i = 0; i < newFormattedValue.length; i++) {
      if (newFormattedValue[i] !== ',') {
        digitCount++
        if (digitCount === nonCommaBeforeCursor) {
          newCursorPos = i + 1
          break
        }
      }
    }
  }

  setTimeout(() => {
    inputElement.setSelectionRange(newCursorPos, newCursorPos)
  }, 0)
}

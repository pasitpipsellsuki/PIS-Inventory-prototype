export function getInputElementInInputTag(variantId: string) {
  const inputTag = document.getElementById(variantId)
  if (inputTag && inputTag.shadowRoot) {
    return inputTag.shadowRoot.querySelector(
      'input[type="text"]'
    ) as HTMLInputElement | null
  }
  return null
}

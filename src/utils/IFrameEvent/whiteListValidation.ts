export function isInWhiteListUrl(url: string, whiteListArray: Array<string>): boolean {
  return whiteListArray.includes(url)
}

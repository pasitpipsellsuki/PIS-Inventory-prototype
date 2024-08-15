export function findItemInArray<T>(
  array: T[],
  item: T,
  compareFn?: (a: T, b: T) => boolean
): T | undefined {
  if (compareFn) {
    return array.find((element) => compareFn(element, item))
  }
  return array.find((element) => element === item)
}

export function findIndexByKey<T>(array: T[], key: keyof T, value: any): number {
  return array.findIndex((item: T) => item[key] === value)
}

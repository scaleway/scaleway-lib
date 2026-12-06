export const parseRangeParts = (query: string, separator: string): [string, string] | null => {
  const [min, max, ...rest] = query.split(separator)
  if (min === undefined || min === '' || max === undefined || max === '' || rest.length > 0) {
    return null
  }
  return [min, max]
}

export function cleanFiltersObjectKeys(obj: Record<string, any>) {
  const filteredEntries = Object.entries(obj).filter(
    ([_, value]) => value !== undefined && value !== null && value !== ''
  );

  const result: Record<string, any> = {};
  for (const [key, value] of filteredEntries) {
    result[key] = value;
  }
  return result;
}

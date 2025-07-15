export function removeUndefined(obj: Record<string, any>) {
  return Object.keys(obj).reduce((acc, key) => {
    const value = obj[key];
    if (value !== undefined) {
      acc[key] = value;
    }
    return acc;
  }, {} as Record<string, any>);
}

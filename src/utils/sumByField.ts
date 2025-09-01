export function sumByField<T extends Record<string, any>>(data: T[], field: keyof T): number {
    return data.reduce((acc, item) => {
    const value = Number(item[field] ?? 0);
    return acc + (isNaN(value) ? 0 : value);
    }, 0);
}

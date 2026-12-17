/** Helpers for reading URL search values inside a route's validateSearch. */
export function readString(search: Record<string, unknown>, key: string): string | undefined {
  const value = search[key];
  if (typeof value === "string" && value.length > 0) return value;
  if (typeof value === "number") return String(value);
  return undefined;
}

export function readNumber(search: Record<string, unknown>, key: string): number | undefined {
  const value = Number(search[key]);
  return Number.isInteger(value) && value > 0 ? value : undefined;
}

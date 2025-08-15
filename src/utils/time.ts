export function addMinutes(d: Date, m: number) { return new Date(d.getTime() + m*60_000); }
export function rangeDays(from: Date, days: number) {
  const start = new Date(from.getFullYear(), from.getMonth(), from.getDate());
  return Array.from({ length: days }, (_, i) => new Date(start.getTime() + i*24*60*60*1000));
}

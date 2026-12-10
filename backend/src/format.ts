export function kes(cents: number): string {
  return "KES " + (cents / 100).toFixed(2);
}
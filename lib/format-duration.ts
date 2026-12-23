/** Formats seconds as "18h 24m", "2h" or "45m". Under a minute counts as "1m". */
export function formatDuration(seconds: number | null | undefined): string {
  if (!seconds || seconds <= 0) return "0m";

  const totalMinutes = Math.max(1, Math.floor(seconds / 60));
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;

  if (hours === 0) return `${minutes}m`;
  return minutes === 0 ? `${hours}h` : `${hours}h ${minutes}m`;
}

export function formatRelativeTime(
  iso: string,
  now: Date = new Date()
): string {
  const diff = new Date(iso).getTime() - now.getTime();

  const formatter = new Intl.RelativeTimeFormat("fr", {
    numeric: "auto",
  });

  const minutes = Math.trunc(diff / 60000);
  const hours = Math.trunc(diff / 3600000);
  const days = Math.trunc(diff / 86400000);

  if (Math.abs(minutes) < 1) return "à l'instant";
  if (Math.abs(minutes) < 60)
    return formatter.format(minutes, "minute");
  if (Math.abs(hours) < 24)
    return formatter.format(hours, "hour");

  return formatter.format(days, "day");
}
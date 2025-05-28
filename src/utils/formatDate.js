export function formatDate(date, showWeekDay = true) {
  if (!(date instanceof Date) || isNaN(date)) return "";

  if (showWeekDay) {
    return new Intl.DateTimeFormat("tr-TR", {
      day: "numeric",
      month: "long",
      year: "numeric",
      weekday: "long",
    }).format(date);
  }

    return new Intl.DateTimeFormat("tr-TR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);
}

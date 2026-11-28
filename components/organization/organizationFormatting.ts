export function dayKey(value: string | Date, timeZone: string) {
  return new Intl.DateTimeFormat("en-CA", { timeZone, year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date(value));
}

export function classTime(value: string, timeZone: string) {
  return new Intl.DateTimeFormat("es-CR", { timeZone, hour: "2-digit", minute: "2-digit", hour12: false }).format(new Date(value));
}

export function money(value: number, currency: string) {
  return new Intl.NumberFormat("es-CR", { style: "currency", currency, maximumFractionDigits: 0 }).format(value);
}

export function dateLabel(value: string, timeZone: string) {
  return new Intl.DateTimeFormat("es-CR", { timeZone, day: "numeric", month: "long", year: "numeric" }).format(new Date(value));
}

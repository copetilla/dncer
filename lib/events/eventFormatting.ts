export function formatEventDate(value: string, options: Intl.DateTimeFormatOptions) {
  // Los timestamps sin zona conservan la fecha y hora local guardadas.
  const hasZone = /(?:Z|[+-]\d{2}:?\d{2})$/.test(value);
  const normalized = hasZone ? value : `${value.replace(" ", "T")}Z`;
  return new Intl.DateTimeFormat("es-CR", {
    ...options,
    timeZone: hasZone ? "America/Costa_Rica" : "UTC",
  }).format(new Date(normalized));
}

export function formatEventPrice(price: number, currency: string) {
  return Number(price) === 0 ? "Gratis" : new Intl.NumberFormat("es-CR", {
    style: "currency", currency, maximumFractionDigits: 0,
  }).format(Number(price));
}

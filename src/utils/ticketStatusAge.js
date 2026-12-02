export function getTicketStatusReference(ticket) {
  return ticket?.updated_at || ticket?.data_abertura || ticket?.created_at || null;
}

export function formatTicketStatusAge(ticket, now = Date.now()) {
  const reference = getTicketStatusReference(ticket);
  if (!reference) return "—";

  const timestamp = new Date(reference).getTime();
  if (Number.isNaN(timestamp)) return "—";

  const elapsedMinutes = Math.max(0, Math.floor((now - timestamp) / 60_000));
  if (elapsedMinutes < 1) return "há menos de 1 min";
  if (elapsedMinutes < 60) return `há ${elapsedMinutes} min`;

  const elapsedHours = Math.floor(elapsedMinutes / 60);
  const remainingMinutes = elapsedMinutes % 60;
  if (elapsedHours < 24) return `há ${elapsedHours} h ${remainingMinutes} min`;

  const elapsedDays = Math.floor(elapsedHours / 24);
  const remainingHours = elapsedHours % 24;
  return `há ${elapsedDays} d ${remainingHours} h`;
}

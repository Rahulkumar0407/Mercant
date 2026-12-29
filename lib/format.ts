// Presentation-only formatting helpers. Money is integer subunits (paise).

const inrFormatter = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

export function formatPaise(paise: number | null | undefined): string {
  const value = Number(paise);
  const safe = Number.isFinite(value) ? value : 0;
  return inrFormatter.format(safe / 100);
}

function truncateId(id: string, head = 6, tail = 4): string {
  const trimmed = id.trim();
  if (trimmed.length <= head + tail + 1) return trimmed;
  return `${trimmed.slice(0, head)}…${trimmed.slice(-tail)}`;
}

export function formatOrderId(id: string | null | undefined): string {
  if (!id) return "—";
  return truncateId(String(id));
}

export function formatTransactionId(id: string | null | undefined): string {
  if (!id) return "—";
  return truncateId(String(id));
}

export function formatMonospaceId(id: string | null | undefined): string {
  if (!id) return "—";
  return String(id);
}
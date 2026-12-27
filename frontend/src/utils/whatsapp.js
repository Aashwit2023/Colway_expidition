// All form submissions are forwarded to this WhatsApp number (country code 91 + number).
export const WHATSAPP_NUMBER = "919569606855";

const isFilled = (v) =>
  Array.isArray(v) ? v.length > 0 : v !== undefined && v !== null && String(v).trim() !== "";

/**
 * Build a WhatsApp click-to-chat URL with a pre-filled message.
 * @param {string} title   Heading of the message, e.g. "New Trek Booking"
 * @param {Array<[string, any]|string>} lines  [label, value] pairs (empty values skipped) or plain strings / "" for blank line
 */
export function buildWhatsAppUrl(title, lines = []) {
  const body = lines
    .map((line) => {
      if (typeof line === "string") return line;
      const [label, value] = line;
      if (!isFilled(value)) return null;
      return `*${label}:* ${Array.isArray(value) ? value.join(", ") : String(value).trim()}`;
    })
    .filter((l) => l !== null)
    .join("\n");

  const text = `*${title}* - Colway Expedition\n\n${body}`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}

/** Open WhatsApp with the message. Call synchronously inside a click/submit handler to avoid popup blockers. */
export function sendToWhatsApp(title, lines) {
  const url = buildWhatsAppUrl(title, lines);
  const win = window.open(url, "_blank", "noopener,noreferrer");
  if (!win) window.location.href = url; // popup blocked -> same tab
}

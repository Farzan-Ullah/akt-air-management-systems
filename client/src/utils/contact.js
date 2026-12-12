import { SITE_SETTINGS } from "../data/siteData";

/** Build a pre-filled WhatsApp chat URL from site settings, or null if unconfigured. */
export function getWhatsAppHref() {
  const digits = (SITE_SETTINGS.whatsapp || SITE_SETTINGS.phone || "").replace(/\D/g, "");
  if (!digits) return null;
  const text = encodeURIComponent(SITE_SETTINGS.whatsappMessage || "");
  return text ? `https://wa.me/${digits}?text=${text}` : `https://wa.me/${digits}`;
}

/** Normalize a display phone number into a tel: URI. */
export function toTelHref(phone) {
  return `tel:${String(phone || "").replace(/\s+/g, "")}`;
}

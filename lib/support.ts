/** Numéro WhatsApp du support commercial (surchargeable par NEXT_PUBLIC_SUPPORT_WHATSAPP). */
export const SUPPORT_WHATSAPP = process.env.NEXT_PUBLIC_SUPPORT_WHATSAPP || '237670754372';

/** Lien wa.me vers le support, avec un message prérempli. */
export function supportWhatsAppUrl(message: string): string {
  return `https://wa.me/${SUPPORT_WHATSAPP}?text=${encodeURIComponent(message)}`;
}

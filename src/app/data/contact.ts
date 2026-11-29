export const contactPhoneDisplay = "+212 617 108 823";
export const contactWhatsAppNumber = "212617108823";
export const contactEmail = "contact.atlastoubkaltrek@gmail.com";
export const contactWhatsAppUrl = `https://wa.me/${contactWhatsAppNumber}`;
export const contactMailtoUrl = `mailto:${contactEmail}`;

export function createWhatsAppUrl(message: string) {
  return `${contactWhatsAppUrl}?text=${encodeURIComponent(message)}`;
}

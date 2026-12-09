export const WHATSAPP_NUMBER = "233592470446";
export const WHATSAPP_DISPLAY = "+233 59 247 0446";
// Use api.whatsapp.com/send — resolves more reliably in desktop browsers and
// in-app webviews than wa.me, which can fail to open (no-response click).
export const WHATSAPP_LINK = (text: string) =>
  `https://api.whatsapp.com/send?phone=${WHATSAPP_NUMBER}&text=${encodeURIComponent(text)}`;

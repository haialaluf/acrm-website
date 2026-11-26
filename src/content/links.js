/* Destinations, shared by both languages. */
export const EMAIL = 'contact@tika-ai.com'
export const APP = 'https://app.delacrm.com'
export const DEMO = `mailto:${EMAIL}?subject=delaCRM%20demo`
/** The contact form near the foot of the page; every "Get in touch" button leads here. */
export const CONTACT = '#contact'

/**
 * Where the contact form posts its answers, as JSON. The site has no server of
 * its own, so this is a form service's address (e.g. a Formspree form:
 * 'https://formspree.io/f/xxxxxxxx') that forwards each message to EMAIL.
 * Until it is filled in, sending the form opens the visitor's email app with
 * the message written out, addressed to EMAIL.
 */
export const FORM_ENDPOINT = 'https://formspree.io/f/xwloznge'

/**
 * delaCRM's own WhatsApp number, international format with no plus or spaces
 * (e.g. '972501234567'). Until it is filled in, the WhatsApp buttons lead to
 * the contact form rather than to a dead wa.me link.
 */
const WHATSAPP_NUMBER = ''

/** Whether the WhatsApp buttons really open WhatsApp; their labels follow it. */
export const HAS_WHATSAPP = Boolean(WHATSAPP_NUMBER)

/** A chat with us on WhatsApp, opened with `text` already typed. */
export const whatsapp = (text) =>
  WHATSAPP_NUMBER
    ? `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`
    : CONTACT

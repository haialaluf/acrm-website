/**
 * delacrm.com/retreat-israel: the page for the retreat community. It is the
 * Hebrew page with this offer's terms: 150 ₪ a month, and no setup package.
 * Hebrew only, so it has no language toggle.
 *
 * Only what differs from he.js is here. A price is swapped in place, and the
 * build fails if the default price can't be found, so the two can't drift
 * apart without anyone noticing.
 */
import he, { PRICE } from './he.js'

const RETREAT_PRICE = '150 ₪'

const swap = (s) => {
  if (!s.includes(PRICE)) throw new Error(`retreat.js: "${PRICE}" not found in: ${s}`)
  return s.replaceAll(PRICE, RETREAT_PRICE)
}

/** The setup package's price is left out of these, as it is off this page. */
const NO_SETUP = {
  automations: 'הודעה לכל ליד חדש, תזכורת לפני ביקור, בקשת ביקורת אחרי עבודה. מתחילים בחינם, או בונים איתנו. צריכים אוטומציה לתהליך נוסף? מתארים אותו ל־Claude או ל־ChatGPT, והוא בונה טיוטה.',
  ai: 'הוא עונה לפי המידע של העסק, קובע ומזיז תורים ופגישות ביומן, ומעביר אליכם רק את מה שדורש אתכם. נבנה אותו איתכם.',
  ways: 'אפיון והקמה של אוטומציות לתהליכים ושל נציגי AI, יחד איתכם. אחר כך ממשיכים במנוי החודשי.',
  faq: 'שיחת אפיון עם הצוות שלנו: איך לקוחות מגיעים אליכם, מה הם שואלים ומה אתם עונים. אחר כך אנחנו בונים איתכם את האוטומציות לתהליכים ואת נציגי ה־AI, ובודקים אותם לפני שהם פונים ללקוחות.',
}

const { variants } = he.hero
const SETUP_Q = 'מה כוללת חבילת האפיון וההקמה?'
const PRICE_Q = 'כמה זה עולה?'

export default {
  ...he,
  meta: { ...he.meta, description: swap(he.meta.description) },
  switchTo: null,
  hero: {
    ...he.hero,
    note: swap(he.hero.note),
    variants: {
      ...variants,
      automations: { ...variants.automations, lede: NO_SETUP.automations },
      ai: { ...variants.ai, lede: NO_SETUP.ai },
    },
  },
  work: { ...he.work, note: swap(he.work.note) },
  build: {
    ...he.build,
    ways: {
      ...he.build.ways,
      items: he.build.ways.items.map((w) => (w.cta ? { ...w, body: NO_SETUP.ways } : w)),
    },
  },
  pricing: {
    ...he.pricing,
    plan: { ...he.pricing.plan, price: { ...he.pricing.plan.price, now: swap(he.pricing.plan.price.now) } },
    setup: null,
  },
  faq: {
    ...he.faq,
    items: he.faq.items.map((f) =>
      f.q === PRICE_Q ? { ...f, a: swap(f.a) } : f.q === SETUP_Q ? { ...f, a: NO_SETUP.faq } : f,
    ),
  },
  cta: { ...he.cta, note: swap(he.cta.note) },
  // Leads from this page say so, in the subject and as a field of their own.
  contact: {
    ...he.contact,
    source: 'Retreat Israel',
    fields: { ...he.contact.fields, source: { label: 'מקור' } },
    mailSubject: `${he.contact.mailSubject} · Retreat Israel`,
  },
}

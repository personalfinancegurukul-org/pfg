/** The live address, used for search engines and shared pictures: change it here if the site moves. */
export const SITE = 'https://personalfinancegurukul.com'

/** The welcome video. Links open YouTube itself: playing it here would mean changing the privacy page first. */
export const WELCOME = 'https://www.youtube.com/watch?v=KXWVNfcklgc'

/** What a shared link shows. */
export const SHARE = {
  siteName: 'PersonalFinanceGurukul',
  type: 'website' as const,
  url: './', // the page's own address
  locale: 'en_IN',
  images: [{
    url: `${SITE}/opengraph-image.png`,
    width: 1200,
    height: 630,
    alt: 'Make money make sense. Arnav, Meera, Farida, Gurpreet and Thomas together on an evening street.',
  }],
}

/** Where people write to us. The backend sends messages to the same one (modules/contact/messages.ts). */
export const EMAIL = 'contact@personalfinancegurukul.com'

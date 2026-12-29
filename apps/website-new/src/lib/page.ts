const NAME = 'PersonalFinanceGurukul'
// What a shared link shows needs the full live address: change it here if the site moves.
const PICTURE = 'https://personalfinancegurukul.com/opengraph-image.png'

/** A page's title and description, for the browser, for Google and for shared links. */
export function page(title?: string, description = 'Free, simple money lessons and safe practice for adults in India. For learning only. Not investment advice.') {
  const full = title ? `${title} | ${NAME}` : `${NAME} | Make money make sense`
  return {
    meta: [
      { title: full },
      { name: 'description', content: description },
      { property: 'og:title', content: full },
      { property: 'og:description', content: description },
      { property: 'og:site_name', content: NAME },
      { property: 'og:type', content: 'website' },
      { property: 'og:locale', content: 'en_IN' },
      { property: 'og:image', content: PICTURE },
      { property: 'og:image:width', content: '1200' },
      { property: 'og:image:height', content: '630' },
      { property: 'og:image:alt', content: 'Make money make sense. Arnav, Meera, Farida, Gurpreet and Thomas together on an evening street.' },
      { name: 'twitter:card', content: 'summary_large_image' },
    ],
  }
}

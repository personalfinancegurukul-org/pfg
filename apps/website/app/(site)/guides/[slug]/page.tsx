import { Guide, guideMeta, Says, Taps } from '@/components/Guide'
import { PickDemo } from '@/components/PickDemo'
import { ARTICLES, type Block } from '@/lib/articles'

type Props = { params: Promise<{ slug: string }> }
export const dynamicParams = false
export const generateStaticParams = () => Object.keys(ARTICLES).map((slug) => ({ slug }))
export const generateMetadata = async ({ params }: Props) => guideMeta((await params).slug)

/** **Two stars** in an article's text make bold words. */
const Words = ({ children }: { children: string }) => children.split('**').map((t, i) => (i % 2 ? <b key={i}>{t}</b> : t))
function Show({ block }: { block: Block }) {
  if (typeof block === 'string') return <p><Words>{block}</Words></p>
  if (Array.isArray(block)) return <ul>{block.map((t) => <li key={t}><Words>{t}</Words></li>)}</ul>
  return <ol>{block.steps.map((t) => <li key={t}><Words>{t}</Words></li>)}</ol>
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params
  const a = ARTICLES[slug]
  return (
    <Guide slug={slug} answer={<Words>{a.answer}</Words>} demo={<PickDemo demo={a.demo} />} next={a.next}>
      {a.parts.map(([heading, ...blocks], i) => (
        <section key={heading}>
          <h2>{heading}</h2>
          {blocks.map((b, n) => <Show key={n} block={b} />)}
          {a.says && i === a.parts.length - 1 && <Says name={a.says[0]}>{a.says[1]}</Says>}
        </section>
      ))}
      <section><h2>Mistakes to avoid</h2><Taps items={a.mistakes} /></section>
      <section><h2>Questions people ask</h2><Taps items={a.asks} /></section>
      {a.sources.length > 0 && <section>
        <h2>Where these rules come from</h2>
        <p>We read these pages on 30 December 2026:</p>
        <ul>{a.sources.map(([name, link, date]) => <li key={link}><a href={link}>{name}</a>{date && ` (${date})`}</li>)}</ul>
        <p>This is general information, not legal or tax advice.</p>
      </section>}
    </Guide>
  )
}

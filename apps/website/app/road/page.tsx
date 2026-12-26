import type { Metadata } from 'next'
import { Art } from '@/components/Art'
import { CheckButton } from '@/components/MoneyCheck'
import { Modules } from '@/components/Modules'
import { Curve, Footer, Nav } from '@/components/Site'
import road from '@/lib/road.json'

export const metadata: Metadata = {
  title: 'What you’ll learn',
  description: 'Six places, 48 modules and 397 short topics about money, from your first budget to big decisions.',
}

export default function Road() {
  return (
    <>
      <header className="nv top">
        <div className="w">
          <Nav />
          <div className="crumb">
            <h1>One road. <em>Six places.</em></h1>
            <p className="lead">48 modules and 397 short topics. Tap a module to see what’s inside. Lessons open soon.</p>
          </div>
        </div>
        <Curve fill="var(--wash)" />
      </header>
      <main>
        {road.map((p, i) => (
          <section className="stop" id={`place-${i + 1}`} key={p.name}>
            <div className="w">
              <div className="art">
                {i === 1 ? <Art name="place-1" /> : <img src={`/art/place-${i}.svg`} alt="" loading="lazy" width={490} height={325} />}
                <h2>{i + 1}. {p.name}</h2>
                <p className="lead">{p.intro}</p>
              </div>
              <div>
                <small>Level {i + 1}: {p.title}</small>
                <h3>{p.outcome}</h3>
                <Modules place={`place-${i + 1}`} count={p.modules.length}>{p.modules.map((m) => (
                  <details key={m.title}>
                    <summary>{m.title}</summary>
                    <ol>{m.topics.map((t) => <li key={t}>{t}</li>)}</ol>
                  </details>
                ))}</Modules>
              </div>
            </div>
          </section>
        ))}
      </main>
      <div style={{ background: 'var(--cream)' }}><Curve fill="var(--navy)" /></div>
      <section className="nv end">
        <div className="w">
          <h2>Not sure where to start?</h2>
          <p className="lead">Six questions. Two minutes. One clear next step.</p>
          <CheckButton>Take the Money Style Quiz</CheckButton>
        </div>
        <img className="scene" src="/art/evening.svg" alt="" loading="lazy" />
      </section>
      <Footer />
    </>
  )
}

import type { Metadata } from 'next'
import { CheckButton } from '@/components/MoneyCheck'
import { Curve, Footer, Nav } from '@/components/Site'

// Hidden until the new words are approved (TODO.md): nothing links here, and Google is asked to skip it.
export const metadata: Metadata = {
  title: 'Privacy',
  description: 'What this website does and doesn’t know about you, in plain words.',
  robots: { index: false },
}

// Keep this true: change it before adding accounts, forms, cookies, visitor counting or videos from other sites.
const ANSWERS = [
  ['What do you ask me for?', 'My Finance Check asks about your age, your family and your money. Good guesses are fine. We never ask for your phone number, email, account numbers, PAN, PIN or OTP. There is no sign-up yet.'],
  ['What happens to my finance check answers?', 'They stay in your browser, where the sums are done, and are never sent to us. Nobody at PersonalFinanceGurukul can see them. They are gone when you close or reload the page. If you print your result or save it as a PDF, that copy is yours to look after.'],
  ['And my Money Style Quiz answers?', 'The same. They are never sent to us, and they are gone when you close the Money Style Quiz.'],
  ['And the sliders on the main page?', 'It works the same way. The sums happen in your browser, and we don’t see the amounts you pick.'],
  ['What if I write to you?', 'Your message and your email, with your name and phone number if you give them, go to our mailbox, so we can reply. This website saves only the time a message came, to stop spam. We don’t use your email or phone number for anything else.'],
  ['Do you use cookies or follow me around?', 'We don’t show ads, follow you to other websites or use another company’s counting tool. We do count each visit once: the time, the first page you opened, the site you came from, the kind of phone and browser, and your state and country. We don’t save your name or your internet (IP) address with it, so we can’t tell who came. The pages you read without logging in don’t set cookies.'],
  ['What does any website see?', 'To send you a page, the company that runs our servers sees basic details such as your internet (IP) address and type of browser. It may keep them for a short time to keep the site safe.'],
  ['Will this change?', 'Yes, when accounts open, because saving your progress means keeping some details. We’ll update this page before that happens and ask you first.'],
]

export default function Privacy() {
  return (
    <>
      <header className="nv top">
        <div className="w">
          <Nav />
          <div className="crumb">
            <h1>Your privacy. <em>In plain words.</em></h1>
            <p className="lead">Whatever you type on this website stays with you. We never see it.</p>
          </div>
        </div>
        <Curve fill="#fff" />
      </header>
      <main className="w prv">
        {ANSWERS.map(([q, a]) => (
          <section key={q}><h2>{q}</h2><p>{a}</p></section>
        ))}
        <small>Last updated 29 December 2026.</small>
        <div className="cta"><CheckButton>Take the Money Style Quiz</CheckButton></div>
      </main>
      <Curve fill="var(--navy)" />
      <Footer />
    </>
  )
}

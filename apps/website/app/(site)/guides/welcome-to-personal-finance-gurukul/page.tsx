import Link from 'next/link'
import { Guide, Sums, Taps, guideMeta } from '@/components/Guide'
import { PickDemo } from '@/components/PickDemo'
import { Play } from '@/components/Site'
import type { Demo } from '@/lib/demo'
import { WELCOME } from '@/lib/share'

export const metadata = guideMeta('welcome-to-personal-finance-gurukul')

// The welcome video on YouTube, as an article. Its spoken words: docs/Lessons/00 Welcome/v0/PFG_Channel_Intro_Jhamman_16x9_1080p_script.md
// Where the video promises something that isn't ready, this says so
const DOUBLE: Demo = {
  ask: '₹1 lakh. When does it become ₹2 lakh?',
  picks: [
    { button: 'At 4% a year', says: 'In about 18 years.', list: ['72 ÷ 4 = 18'], note: 'An assumed rate, only to show the sum. Tax and rising prices are left out.' },
    { button: 'At 8% a year', says: 'In about 9 years.', list: ['72 ÷ 8 = 9'], note: 'An assumed rate, only to show the sum. Tax and rising prices are left out.' },
    { button: 'At 12% a year', says: 'In about 6 years.', list: ['72 ÷ 12 = 6'], note: 'An assumed rate, not a promise. A higher return also means a higher risk of loss.' },
  ],
}
const RAHUL: [string, string][] = [['Running the house', '₹25,000'], ['Home loan EMI', '₹20,000'], ['Personal needs', '₹10,000'], ['Left at the end', '₹5,000']]
const PILLARS: [string, string][] = [
  ['Learn', 'Ideas in simple language.'],
  ['Experiment', 'Sums, quizzes and games you try yourself. No real money is at risk while you learn.'],
  ['Grow', 'Better money habits, step by step.'],
  ['Build wealth', 'Long-term goals, planned responsibly.'],
  ['Together', 'Everyday examples, discussed openly.'],
]
const AREAS: [string, string][] = [
  ['Money basics', 'Budgeting, saving and managing your money each month.'],
  ['Loans and debt', 'EMIs, credit cards and interest rates.'],
  ['Investing', 'SIPs, mutual funds and how money grows on its own growth.'],
  ['Planning', 'Emergency money, insurance and retirement.'],
  ['Tax', 'Indian tax basics, and the rule changes that affect your money.'],
  ['Trying it yourself', 'Calculators and games where you use your own numbers.'],
]

export default function Page() {
  return (
    <Guide slug="welcome-to-personal-finance-gurukul" demo={<PickDemo demo={DOUBLE} />} next={['50-30-20-rule', 'emergency-fund', 'compound-interest', 'track-your-spending', 'health-insurance']}
      answer={<>You’ve watched fifty finance videos. But do you know how long ₹1 lakh takes to double? <b>Divide 72 by the yearly return.</b> That’s the Rule of 72, and it’s how we teach: one simple rule at a time.</>}>
      <a className="vp" href={WELCOME} target="_blank" rel="noreferrer" aria-label="Play on YouTube: the welcome video, 5 min">
        <img src="/art/welcome.jpg" alt="" width={1000} height={562} />
        <span><Play />Watch the welcome video<small>5 min</small></span>
      </a>
      <section>
        <h2>Why Personal Finance Gurukul exists</h2>
        <p>We spend years learning maths, science and the skills for our jobs. We work hard for a better salary.</p>
        <p>But how much time do we spend learning how money works? How to manage a salary, handle a loan, build an emergency fund or invest responsibly?</p>
        <p><b>Money knowledge shouldn’t be complicated, or kept for experts.</b> Everyone deserves to understand their own money. That’s why we’re here.</p>
      </section>
      <section>
        <h2>The problem isn’t you</h2>
        <p>Watching finance videos feels like progress. A week later you’ve forgotten them, and nothing has changed.</p>
        <p>The problem is how money is taught. It’s full of hard words, and too often it’s really someone selling a product.</p>
      </section>
      <section>
        <h2>Meet Rahul, who pays on time</h2>
        <p>Rahul is a made-up example from the video. He earns ₹60,000 a month.</p>
        <Sums caption="Where Rahul’s ₹60,000 goes" rows={RAHUL} total={['His salary', '₹60,000']} />
        <p>He pays every EMI on time and runs his home well. But can he answer these?</p>
        <ul>
          <li>Does he have emergency money?</li>
          <li>Does he have enough insurance?</li>
          <li>Is he saving enough for retirement, and for his child’s education?</li>
          <li>When could he stop depending on his salary?</li>
        </ul>
        <p>Probably not. Many homes earn, save and borrow without a clear plan. <b>It takes knowing, planning and small steps you keep taking.</b></p>
      </section>
      <section>
        <h2>What we want for you</h2>
        <p>To understand your own numbers, and reach your goals with confidence.</p>
        <ul>
          <li><b>Simple rules first.</b> Complex products later.</li>
          <li><b>Don’t follow anyone blindly,</b> and that includes us.</li>
          <li><b>Know the reason</b> behind each money decision you make.</li>
        </ul>
      </section>
      <section>
        <h2>Our five pillars</h2>
        <p>Here, you don’t only learn about money. You experiment with it.</p>
        <ol>{PILLARS.map(([t, d]) => <li key={t}><b>{t}:</b> {d}</li>)}</ol>
      </section>
      <section>
        <h2>What we cover</h2>
        <p>India first: practical rules, with examples in rupees.</p>
        <Taps items={AREAS} />
        <p>On this website, the same ideas are set out as one road with six places. <Link href="/welcome#journey">See what each module teaches</Link>.</p>
      </section>
      <section>
        <h2>What you get</h2>
        <ul>
          <li><b>Short videos.</b> The plan is a lesson every third day: one idea, one video, one experiment.</li>
          <li><b>A Friday recap</b> with the main points of the week.</li>
          <li><b>Free on this website today:</b> <Link href="/finance-check">My Finance Check</Link> and our <Link href="/guides">money guides</Link>. Most guides have something to try at the top.</li>
          <li><b>Coming soon:</b> full lessons, and more calculators where you use your own numbers.</li>
        </ul>
      </section>
      <section>
        <h2>What you won’t get</h2>
        <ul><li>Overnight wealth.</li><li>Guaranteed returns.</li><li>Random stock tips.</li></ul>
        <p>Just plain language, Indian examples and real sums. We want money to feel less like studying, and more like levels in a game.</p>
      </section>
      <section>
        <h2>Where to start</h2>
        <p>You don’t need to become an expert overnight. You just need to start.</p>
        <ol>
          <li>Do <Link href="/finance-check">My Finance Check</Link>. It takes about 5 minutes and shows what to fix first.</li>
          <li>Read one guide about that.</li>
          <li><a href="https://www.youtube.com/@PersonalFinanceGurukul?sub_confirmation=1" target="_blank" rel="noreferrer">Subscribe on YouTube</a> for the next lesson.</li>
          <li>Tell us in the video’s comments: what’s your biggest money challenge right now? Please leave out account numbers and other private details.</li>
        </ol>
      </section>
    </Guide>
  )
}

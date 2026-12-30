import Link from 'next/link'
import { Guide, Says, Taps, guideMeta } from '@/components/Guide'
import { GuideDemo } from '@/components/GuideDemo'

export const metadata = guideMeta('mutual-funds')

// words and sums from Module 03.4. Kinds of funds only: never name a fund or say which to buy
const KINDS: [string, string][] = [
  ['Equity funds', 'They buy shares of companies. They can grow more over many years, and fall hard in a bad one. People use them for goals that are far away.'],
  ['Debt funds', 'They lend to governments and companies. They usually move less than shares, but they aren’t risk-free and they aren’t the same as an FD.'],
  ['Hybrid funds', 'They hold some shares and some debt. Check how much of each, because it changes the risk.'],
  ['Index funds', 'They copy a list of companies, such as the Nifty 50. They don’t try to beat it, so they usually cost less.'],
]
const WORDS: [string, string][] = [
  ['NAV', 'The price of one unit of the fund. ₹10,000 at a NAV of ₹25 buys 400 units. A low NAV doesn’t mean the fund is cheap.'],
  ['SIP', 'A fixed amount you put in regularly, such as every month. It builds a habit. It doesn’t protect you from a loss.'],
  ['Expense ratio', 'What the fund charges each year, as a share of your money. It’s taken from the fund, so you never see a bill.'],
  ['Exit load', 'A fee some funds charge if you leave early. With a 1% exit load, taking out ₹50,000 costs ₹500.'],
  ['Direct and regular plan', 'The same fund, sold in two ways. A regular plan includes a seller’s commission, so it usually costs more each year. A direct plan has no commission, and you choose by yourself.'],
  ['Riskometer', 'A dial shown with every fund, from low risk to very high risk. Look at it first.'],
]

export default function Page() {
  return (
    <Guide slug="mutual-funds" demo={<GuideDemo kind="cost" />} next={['compound-interest', 'emergency-fund']}
      answer={<>Many people put money in <b>one pot</b>. A manager invests the pot, and you own a small part of it. Your part can go up or down. Slide to see why small costs matter.</>}>
      <section>
        <h2>How does it work?</h2>
        <p>Say 100 people put in ₹1,000 each. The pot has ₹1,00,000. The fund buys many shares or bonds with it, so one bad company hurts less. You get units that show your part.</p>
        <p>In India, SEBI makes the rules for mutual funds. That means the fund must tell you what it does. It doesn’t mean you can’t lose money.</p>
        <Says name="Farida">I learnt what the choices were before I put in a single rupee.</Says>
      </section>
      <section>
        <h2>The main kinds</h2>
        <Taps items={KINDS} />
      </section>
      <section>
        <h2>Six words you’ll meet</h2>
        <Taps items={WORDS} />
      </section>
      <section>
        <h2>Are you ready to start?</h2>
        <p>Check these three first:</p>
        <ol>
          <li>You have <Link href="/guides/emergency-fund">some emergency money</Link>, so you won’t have to sell on a bad day.</li>
          <li>You’ve cleared your card dues. Few investments can be expected to grow as fast as card interest does.</li>
          <li>You won’t need this money soon. For shares, many people think in terms of seven years or more.</li>
        </ol>
      </section>
      <section>
        <h2>Five things to read before you choose</h2>
        <p>Every fund has a factsheet, a short paper on its website. Look for:</p>
        <ol>
          <li>What the fund is trying to do.</li>
          <li>The riskometer.</li>
          <li>What it holds: how much in shares, how much in debt.</li>
          <li>The expense ratio and the exit load.</li>
          <li>How it did against its index over many years, not only last year. Past results don’t promise the future.</li>
        </ol>
      </section>
      <section>
        <h2>Stay safe</h2>
        <p>Nobody can promise you a fixed return from a mutual fund. Never pay into a person’s own bank account or UPI. If you want advice, check that the adviser is registered on <a href="https://www.sebi.gov.in" target="_blank" rel="noreferrer">SEBI’s website</a>. The industry body, <a href="https://www.amfiindia.com" target="_blank" rel="noreferrer">AMFI</a>, lists every fund’s NAV and yearly cost.</p>
        <p>We don’t tell you which fund to buy, and nobody pays us to mention one.</p>
      </section>
    </Guide>
  )
}

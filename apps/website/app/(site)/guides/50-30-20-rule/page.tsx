import Link from 'next/link'
import { Guide, Sums, Taps, guideMeta } from '@/components/Guide'
import { GuideDemo } from '@/components/GuideDemo'

export const metadata = guideMeta('50-30-20-rule')

// words and sums from Module 01.3, video 4
const RULE: [string, string][] = [['Needs, 50%', '₹15,000'], ['Wants, 30%', '₹9,000'], ['Savings, 20%', '₹6,000']]
const CITY: [string, string][] = [['Needs, 65%', '₹19,500'], ['Wants, 20%', '₹6,000'], ['Savings, 15%', '₹4,500']]
const ASK: [string, string][] = [
  ['Do I use my full salary or what I get?', 'What you get: the pay that reaches your bank after tax and PF.'],
  ['Where do EMIs go?', 'Under needs, because you must pay them. If all your EMIs take more than ₹30 of every ₹100 you earn, be careful with new loans.'],
  ['Where does card debt go?', 'Pay at least the minimum from needs. Anything extra you pay can come from the savings part. Clearing card dues often helps you more than saving does.'],
  ['My pay changes every month. What do I do?', 'Plan with your lowest usual month. In a good month, put the extra into your emergency fund.'],
  ['Does PF count as savings?', 'It is savings, but you can’t easily use it in a bad month. This rule looks only at the pay that reaches you, so still keep a savings line.'],
]

export default function Page() {
  return (
    <Guide slug="50-30-20-rule" demo={<GuideDemo kind="split" />} next={['manage-monthly-salary', 'compound-interest']}
      answer={<>Split the pay that reaches your bank into three parts: <b>50% needs, 30% wants, 20% savings</b>. Slide to see it for your pay.</>}>
      <section>
        <h2>What goes where?</h2>
        <p><b>Needs</b> keep life and work going: rent, groceries, school fees, medicine, travel to work, insurance and EMIs.</p>
        <p><b>Wants</b> make life nicer: eating out, streaming apps, new clothes you don’t need yet, trips.</p>
        <p><b>Savings</b> are for later: first an emergency fund, then your goals.</p>
      </section>
      <section>
        <h2>An example with ₹30,000</h2>
        <Sums caption="The rule on ₹30,000 a month" rows={RULE} total={['Pay for the month', '₹30,000']} />
      </section>
      <section>
        <h2>What if rent takes too much?</h2>
        <p>That’s normal in a big city, or with a home loan. Change the shares. Here is 65/20/15 on the same pay:</p>
        <Sums caption="A plan for high rent on ₹30,000 a month" rows={CITY} total={['Pay for the month', '₹30,000']} />
        <p>Even 5% saved is a start. Try to add one or two rupees of every ₹100 every few months. The one thing to protect is the savings line: make it small, but don’t make it zero.</p>
      </section>
      <section>
        <h2>What the rule can’t tell you</h2>
        <p>It’s a quick check, not a law. It doesn’t know if you have children, parents to look after or loans. If your numbers are far from it, ask why. There may be a good reason.</p>
        <p>To build the full plan step by step, read <Link href="/guides/manage-monthly-salary">how to manage your monthly salary</Link>.</p>
      </section>
      <section>
        <h2>Questions people ask</h2>
        <Taps items={ASK} />
      </section>
    </Guide>
  )
}

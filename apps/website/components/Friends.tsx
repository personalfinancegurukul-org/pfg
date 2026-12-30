'use client'
import { Link } from '@/components/Link'
import { useState } from 'react'

const FRIENDS = [
  { name: 'Arnav', art: 'style-0', who: 'First job, Delhi', says: 'My salary is gone before the month ends.', job: 'He asks the questions most of us are shy to ask. If Arnav doesn’t get it, we explain it again.', learn: 'Where your salary goes, and how to save your first ₹1,000.', place: 1, at: 'Home' },
  { name: 'Meera', art: 'style-1', who: 'Runs a home in Tamil Nadu', says: 'We save, but prices keep going up.', job: 'She does the sums. Vegetables, school fees, gas: Meera turns big ideas into kitchen numbers.', learn: 'Why prices rise, and how savings grow or shrink over time.', place: 2, at: 'The Market' },
  { name: 'Farida', art: 'style-2', who: 'Owns a shop in Hyderabad', says: 'Is this loan a good idea for my shop?', job: 'She compares before she chooses. Farida asks what it costs, what could go wrong and who gains.', learn: 'How shares, funds and gold work, before you pick any.', place: 3, at: 'Bank Street' },
  { name: 'Gurpreet', art: 'gurpreet-full', who: 'Electrician and new father, Punjab', says: 'My pay changes every month.', job: 'He makes us laugh, then makes us plan. Some months are good and some aren’t, so he prepares for both.', learn: 'How to prepare for a bad day, choose cover and spot a scam.', place: 4, at: 'The Shelter' },
  { name: 'Thomas', art: 'style-3', who: 'Retiring soon, Mumbai', says: 'Will my savings last?', job: 'He slows everyone down. Thomas has made his mistakes, and he shares them so you can skip a few.', learn: 'How to plan for a home, children, tax and life after work.', place: 5, at: 'Family House' },
]

export function Friends() {
  const [pick, setPick] = useState(0)
  const f = FRIENDS[pick]
  return (
    <>
      <div className="pick" role="group" aria-label="Choose a friend">
        {FRIENDS.map((x, i) => (
          <button key={x.name} aria-pressed={i === pick} onClick={() => setPick(i)}>
            <img src={`/art/face-${x.name.toLowerCase()}.svg`} alt="" width={84} height={84} />
            {x.name}
          </button>
        ))}
      </div>
      <div className="who" aria-live="polite">
        <img src={`/art/${f.art}.svg`} alt="" width={240} height={358} />
        <div>
          <h3>“{f.says}”</h3>
          <small>{f.name}. {f.who}.</small>
          <dl>
            <dt>What {f.name} does in the lessons</dt><dd>{f.job}</dd>
            <dt>What you learn together</dt><dd>{f.learn}</dd>
          </dl>
          <Link href={`/road#place-${f.place}`}>Visit {f.at} on the road</Link>
        </div>
      </div>
    </>
  )
}

// The sums and the quiz behind the landing page. No page code here, so it can be tested on its own.
export const rupees = (n: number) => '₹' + n.toLocaleString('en-IN')

// Style questions: the value is a style (0 Free Spirit, 1 Steady Keeper, 2 Bold Builder, 3 Long Planner).
// Questions 4 and 6 check knowledge: 0 is right, 9 needs a lesson.
export const QUESTIONS: { q: string; options: [string, number][] }[] = [
  { q: 'Your salary arrives. What happens first?', options: [['I treat myself a little', 0], ['I pay bills, then put some aside', 1], ['I put it to work on something new', 2], ['I check it against my yearly plan', 3]] },
  { q: 'A friend tells you about a “great opportunity”. You…', options: [['Sleep on it and check the details', 3], ['Get excited and want in', 2], ['Say no, my money is safe where it is', 1], ['Forget about it by evening', 0]] },
  { q: 'You get ₹10,000 you didn’t expect.', options: [['It goes into savings', 1], ['Dinner with friends, of course', 0], ['It goes towards a goal years away', 3], ['I try an idea I’ve been thinking about', 2]] },
  { q: 'Prices rise 6% a year and your savings grow 3%. What happens?', options: [['My savings buy more', 9], ['My savings buy less', 0], ['I’m not sure', 9]] },
  { q: 'Your phone breaks. A new one costs ₹20,000. You…', options: [['Take a loan and sort it out later', 2], ['Use my emergency savings', 1], ['Use the money I set aside for this', 3], ['Buy it now and hope the month works out', 0]] },
  { q: 'A message says you won a prize. Pay a small fee to claim it. You…', options: [['Call them to check', 9], ['Pay, it’s a small amount', 9], ['Ignore and report it', 0]] },
]

// place: which of the six places on the road the lesson belongs to (0 is Home)
type Lesson = { title: string; place: number }
export const SCAM_LESSON: Lesson = { title: 'Protect against fraud and financial scams', place: 3 }
export const STYLES: { name: string; about: string; strength: string; watch: string; lesson: Lesson }[] = [
  { name: 'The Free Spirit', about: 'You enjoy today and don’t let money rule your life.', strength: 'You’re generous and relaxed about money.', watch: 'Small daily spends can add up quietly.', lesson: { title: 'Where does your salary go?', place: 0 } },
  { name: 'The Steady Keeper', about: 'You plan, save and keep your family’s money safe.', strength: 'You’re careful and consistent.', watch: 'Money that sits still can lose value as prices rise.', lesson: { title: 'Understand the value of money', place: 1 } },
  { name: 'The Bold Builder', about: 'You try things, take chances and learn by doing.', strength: 'You act when others only talk.', watch: 'Loans and quick decisions can cost more than they seem.', lesson: { title: 'Understand debt and borrowing', place: 0 } },
  { name: 'The Long Planner', about: 'You think years ahead before you decide.', strength: 'You stay calm and patient.', watch: 'Waiting for the perfect plan can delay a good one.', lesson: { title: 'Understand the investment landscape', place: 2 } },
]

/** Six answers in, a money style and a first lesson out. A tie goes to the style chosen first. */
export function result(answers: number[]) {
  const habits = [answers[0], answers[1], answers[2], answers[4]]
  const count = (s: number) => habits.filter((h) => h === s).length
  const most = Math.max(...habits.map(count))
  const style = habits.find((h) => count(h) === most)!
  // staying safe from scams comes first, then rising prices, then the style's own lesson
  const lesson = answers[5] ? SCAM_LESSON : answers[3] ? STYLES[1].lesson : STYLES[style].lesson
  return { style, lesson }
}

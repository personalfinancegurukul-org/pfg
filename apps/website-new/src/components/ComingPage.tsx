/** Stands in for a page that isn't built yet. Delete this file when nothing uses it. */
export function ComingPage({ title, about }: { title: string; about: string }) {
  return (
    <main className="wrap">
      <h1>{title}</h1>
      <p>{about}</p>
      <p className="note">This page isn’t built yet.</p>
    </main>
  )
}

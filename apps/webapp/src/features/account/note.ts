/** A note for the website, on the same address, so it can say "Hi Asha" and lead back here. It opens nothing. No name, no note. */
export function leaveNote(name: string | undefined) {
  try {
    if (!name) return ['pfg-member', 'pfg-name'].forEach((k) => localStorage.removeItem(k))
    localStorage.setItem('pfg-member', 'yes')
    localStorage.setItem('pfg-name', name.trim().split(/\s+/)[0])
  } catch { /* storage is blocked: the website shows Log in, which still leads here */ }
}

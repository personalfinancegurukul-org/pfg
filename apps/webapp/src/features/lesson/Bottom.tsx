import type { ReactNode } from 'react'

/** The bottom area of every lesson screen: the main button, and small links under it. On a phone it always touches the bottom of the screen.
    A lesson screen has three areas: top (the lesson and its steps), middle (the content, which fills what is left) and this. Their layout is in one place, at the start of lesson.css. */
export const Bottom = ({ children }: { children: ReactNode }) => <div className="ls-bar">{children}</div>

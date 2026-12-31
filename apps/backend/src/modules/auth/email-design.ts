import type { Email } from '@platform/auth'

// How our emails look. Mail apps need old-fashioned HTML: tables, styles on each tag, no script, no SVG, no web fonts.
// To see them, run: node docs/design/emails/build.mjs. The pictures are in apps/website/public/email, so they show once the site has them.

const FONT = "font-family:Manrope,'Segoe UI',Roboto,Helvetica,Arial,sans-serif"
const NAVY = 'bgcolor="#0B1B32"'
const SMALL = 'font-size:13px;line-height:1.5;color:#4d6176'

const cell = (style: string, inside: string, more = '') => `<td ${more} style="${FONT};${style}">${inside}</td>`
const row = (style: string, inside: string, more?: string) => `<tr>${cell(style, inside, more)}</tr>`
const table = (inside: string, style = '', more = 'width="100%"') => `<table role="presentation" ${more} cellpadding="0" cellspacing="0" border="0" style="border-collapse:separate;${style}">${inside}</table>`

const looks = {
  'verify-email': {
    big: 'Welcome!', under: 'One small step to growth.', line: 'Type this code to check your email.',
    safe: 'Didn’t sign up? Ignore this email.', picture: 'road-join', alt: 'Arnav at the start of a road with six stops, leading to a flag on a hill',
  },
  'reset-password': {
    big: 'Forgot it?', under: 'Let’s set a new password.', line: 'Type this code, then choose a new password.',
    safe: 'Didn’t ask for this? Ignore this email. Your password hasn’t changed.', picture: 'half-reset', alt: 'Gurpreet',
  },
  'already-joined': {
    big: 'Hello again!', under: 'You’re already with us.', line: 'Someone tried to sign up with this email, but it already has an account.',
    safe: 'Wasn’t you? Ignore this email. Nothing has changed.', picture: 'half-back', alt: 'Thomas',
  },
}

/** No spaces between the boxes: the app's code box takes 6 characters, so this must copy as 482913, not 4 8 2 9 1 3. */
const boxes = (code: string) => `<div style="font-size:0;white-space:nowrap">${[...code].map((n) =>
  `<span style="display:inline-block;width:30px;margin-right:4px;padding:8px 0;border-radius:8px;background:#ffffff;border:1px solid #DCE5EB;color:#0B1B32;font:700 24px/30px Consolas,Menlo,'Courier New',monospace;text-align:center">${n}</span>`).join('')}</div>`

/** The email as a page. `origin` is our site's address, `pictures` the folder of its pictures. */
export function emailPage(email: Email, origin: string, pictures = `${origin}/email`) {
  const look = looks[email.kind]
  const image = (name: string, width: number, alt: string, style: string) =>
    `<img src="${pictures}/${name}.png" width="${width}" alt="${alt}" style="border:0;color:#C9D6E2;font-size:12px;line-height:1.4;${style}">`

  const logo = table(`<tr><td width="48" valign="middle">${image('logo-art', 40, '', 'display:block')}</td>${cell('line-height:1.25',
    '<span style="font-size:17px;font-weight:800;letter-spacing:-.5px;white-space:nowrap"><span style="color:#75DDB8">Personal</span><span style="color:#D7A94B">Finance</span><span style="color:#0B9B91">Gurukul</span></span><br><span style="font-size:11px;font-weight:700;color:#C9D6E2;letter-spacing:.4px">Learn • Experiment • Grow</span>', 'valign="middle"')}</tr>`, '', '')
  const heading = `<div style="font-size:28px;line-height:1.15;font-weight:800;color:#ffffff;letter-spacing:-.5px">${look.big}</div><div style="font-size:16px;line-height:1.35;font-weight:700;color:#75DDB8;padding-top:3px">${look.under}</div>`

  // Sign-up is the start of the journey, so its road goes across the whole email. The others have a friend beside the words.
  const top = email.kind === 'verify-email'
    ? row('background:#0B1B32;padding:12px 20px 0', heading, NAVY) + row('background:#0B1B32;padding:0;font-size:0;line-height:0', image(look.picture, 558, look.alt, 'display:block;width:100%;height:auto'), NAVY)
    : row('background:#0B1B32;padding:4px 12px 0 20px', table(`<tr>${cell('padding:0 0 10px', heading, 'valign="middle"')}<td width="104" valign="bottom">${image(look.picture, 104, look.alt, 'display:block')}</td></tr>`), NAVY)

  const button = (to: string, inside: string) => `<a href="${origin}/learn/${to}" style="display:inline-block;padding:10px 22px;border-radius:99px;background:#087F78;color:#ffffff;font-size:15px;line-height:20px;font-weight:700;text-decoration:none">${inside}</a>`
  // Nothing can copy inside an email, so the button opens our own page, which copies on a tap. What comes after # is never sent to a server.
  const card = 'code' in email
    ? `<div style="font-size:14px;font-weight:700;color:#4d6176;padding-bottom:10px">Your code</div>${boxes(email.code)}<div style="padding-top:12px">${button(`copy#${email.code}`, `${image('copy', 18, '', 'vertical-align:-4px;margin-right:8px')}Copy code`)}</div><div style="${SMALL};padding-top:10px">Works for <b style="color:#15263A">10 minutes</b>. Don’t share it.</div>`
    : button('log-in', 'Log in')

  const mail = table(
    row('background:#0B1B32;padding:14px 20px 0', logo, NAVY) + top +
    row('padding:18px 20px 12px;text-align:center;font-size:16px;line-height:1.45;color:#15263A', look.line) +
    row('padding:0 20px', table(row('padding:14px 16px;text-align:center', card), 'background:#E7FAF1;border-radius:14px', 'width="100%" bgcolor="#E7FAF1"')) +
    row(`padding:12px 20px 14px;text-align:center;${SMALL}`, look.safe) +
    row(`padding:10px 20px 12px;text-align:center;border-top:1px solid #DCE5EB;${SMALL}`, `<a href="${origin}" style="color:#087F78;font-weight:700;text-decoration:none">${new URL(origin).host}</a>`),
    'max-width:560px;margin:0 auto;background:#ffffff;border:1px solid #DCE5EB;border-radius:16px;overflow:hidden', 'width="100%" align="center" bgcolor="#ffffff"')

  // Mint fills the sides on a computer, so the card doesn't look lost on a wide white screen.
  const body = table(`<tr><td align="center" style="padding:20px 8px">${mail}</td></tr>`, 'background:#E7FAF1', 'width="100%" bgcolor="#E7FAF1"')

  // The hidden line is what an inbox shows after the subject.
  return `<!DOCTYPE html>
<html lang="en-IN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>PersonalFinanceGurukul</title></head>
<body style="margin:0;padding:0;background:#E7FAF1"><div style="display:none;max-height:0;overflow:hidden">${'code' in email ? 'It works for 10 minutes.' : 'You can log in with it.'}</div>
${body}
</body></html>
`
}

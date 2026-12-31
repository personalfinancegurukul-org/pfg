// Email samples: three styles of the three emails we send. Run: node docs/design/emails/build.mjs
// The user chose A on 31 December 2026. A is the real design, read from the backend; B and C are kept only as ideas.
// Emails need old-fashioned HTML: tables, styles on each tag, no script, no SVG, no web fonts.
import { writeFileSync } from 'node:fs'
import { emailPage } from '../../../apps/backend/src/modules/auth/email-design.ts'

const SITE = 'https://personalfinancegurukul.com'
const FONT = "font-family:Manrope,'Segoe UI',Roboto,Helvetica,Arial,sans-serif"
const CODE = '482913'
const PICTURES = '../../../apps/website/public/email'
const KINDS = { join: 'verify-email', reset: 'reset-password', back: 'already-joined' }

const emails = {
  join: {
    name: 'Sign-up code', subject: `${CODE} is your PersonalFinanceGurukul verification code`,
    title: 'Welcome! One small step to growth.', line: 'Type this code to check your email.',
    friend: 'Arnav', hello: 'Hi, I’m Arnav. Type this code and we can start.',
    code: CODE, safe: 'Didn’t sign up? Ignore this email.',
  },
  reset: {
    name: 'New password code', subject: `${CODE} is your password reset code`,
    title: 'Let’s set a new password.', line: 'Type this code, then choose a new password.',
    friend: 'Gurpreet', hello: 'Forgot it? It happens. Type this code, then choose a new password.',
    code: CODE, safe: 'Didn’t ask for this? Ignore this email. Your password hasn’t changed.',
  },
  back: {
    name: 'Already have an account', subject: 'You already have a PersonalFinanceGurukul account',
    title: 'You’re already with us.', line: 'Someone tried to sign up with this email, but it already has an account.',
    friend: 'Thomas', hello: 'Someone tried to sign up with this email, but you already have an account.',
    safe: 'Wasn’t you? Ignore this email. Nothing has changed.',
  },
}

const td = (style, inside, more = '') => `<td ${more} style="${FONT};${style}">${inside}</td>`
const row = (style, inside, more) => `<tr>${td(style, inside, more)}</tr>`
const table = (inside, style = '', more = 'width="100%"') =>
  `<table role="presentation" ${more} cellpadding="0" cellspacing="0" border="0" style="border-collapse:separate;${style}">${inside}</table>`

const name = (size) => `<span style="font-size:${size}px;font-weight:800;letter-spacing:-.5px;white-space:nowrap"><span style="color:#75DDB8">Personal</span><span style="color:#D7A94B">Finance</span><span style="color:#0B9B91">Gurukul</span></span>`
const logo = (size = 17, mark = 40) => table(`<tr>
  <td width="${mark + 8}" valign="middle"><img src="${PICTURES}/logo-art.png" width="${mark}" height="${mark}" alt="" style="display:block;border:0"></td>
  ${td('line-height:1.25', `${name(size)}<br><span style="font-size:11px;font-weight:700;color:#C9D6E2;letter-spacing:.4px">Learn • Experiment • Grow</span>`, 'valign="middle"')}
</tr>`, '', '')

// No spaces between the boxes: the code box in the app takes 6 characters, so it must copy as 482913, not 4 8 2 9 1 3.
const boxes = (code) => `<div style="font-size:0;white-space:nowrap">${[...code].map((n) =>
  `<span style="display:inline-block;width:30px;margin-right:4px;padding:8px 0;border-radius:8px;background:#ffffff;border:1px solid #DCE5EB;color:#0B1B32;font:700 24px/30px Consolas,Menlo,'Courier New',monospace;text-align:center">${n}</span>`).join('')}</div>`
const whole = (code) => `<span style="font:700 34px/42px Consolas,Menlo,'Courier New',monospace;letter-spacing:8px;color:#0B1B32">${code}</span>`

const button = `<a href="${SITE}/learn/log-in" style="display:inline-block;padding:12px 26px;border-radius:99px;background:#087F78;color:#ffffff;font-size:16px;font-weight:700;text-decoration:none">Log in</a>`
// Opens our own page, which copies on a tap: nothing can copy inside an email.
const copy = (code) => `<a href="${SITE}/learn/copy#${code}" style="display:inline-block;margin-top:12px;padding:9px 20px 9px 16px;border-radius:99px;background:#087F78;color:#ffffff;font-size:15px;line-height:20px;font-weight:700;text-decoration:none"><img src="${PICTURES}/copy.png" width="18" height="18" alt="" style="border:0;vertical-align:-4px;margin-right:8px">Copy code</a>`
const small = 'font-size:13px;line-height:1.5;color:#4d6176'
const card = (e, code, fill) => table(row('padding:14px 16px', e.code
  ? `<div style="font-size:14px;font-weight:700;color:#4d6176;padding-bottom:10px">Your code</div>${code(e.code)}${copy(e.code)}<div style="${small};padding-top:10px">Works for <b style="color:#15263A">10 minutes</b>. Don’t share it.</div>`
  : button), `background:${fill};border-radius:14px`, `width="100%" bgcolor="${fill}"`)
const foot = `<a href="${SITE}" style="color:#087F78;font-weight:700;text-decoration:none">personalfinancegurukul.com</a>`
const shell = (inside) => table(inside, 'max-width:480px;margin:0 auto;background:#ffffff;border:1px solid #DCE5EB;border-radius:16px;overflow:hidden', 'width="100%" align="center" bgcolor="#ffffff"')
const NAVY = 'bgcolor="#0B1B32"'

const styles = {
  a: {
    name: 'A. Picture (chosen)', about: 'A drawn opening like your example. Sign-up shows the start of the journey, and a friend leads each email. The code is in boxes.',
    make: (e, kind) => emailPage({ kind: KINDS[kind], to: '', ...(e.code && { code: e.code }) }, SITE, PICTURES).match(/<\/div>\n(<table[\s\S]*)\n<\/body>/)[1],
  },
  b: {
    name: 'B. Shortest', about: 'Only the logo strip and the code in boxes. The least to read.',
    make: (e) => shell(
      row('background:#0B1B32;padding:10px 20px', logo(16, 36), NAVY) +
      row('padding:16px 20px 4px;font-size:19px;line-height:1.3;font-weight:800;color:#0B1B32', e.title) +
      row('padding:0 20px 12px;font-size:15px;line-height:1.45;color:#15263A', e.line) +
      row('padding:0 20px', card(e, boxes, '#F0F4F9')) +
      row(`padding:10px 20px 14px;${small}`, e.safe)),
  },
  c: {
    name: 'C. A friend tells you', about: 'One of the five friends says it. The code is in one piece, so one long press on a phone selects all of it.',
    make: (e, kind) => shell(
      row('background:#0B1B32;padding:10px 20px', logo(16, 36), NAVY) +
      row('padding:18px 20px 14px', table(`<tr>
        <td width="84" valign="middle"><img src="img/face-${kind}.png" width="72" height="72" alt="${e.friend}" style="display:block;border:0"></td>
        ${td('font-size:17px;line-height:1.4;font-weight:700;color:#0B1B32', e.hello, 'valign="middle"')}</tr>`)) +
      row('padding:0 20px', card(e, whole, '#FFF3D6')) +
      row(`padding:12px 20px 14px;${small}`, e.safe) +
      row(`padding:10px 20px 12px;border-top:1px solid #DCE5EB;${small}`, foot)),
  },
}

const page = (title, body, head = '') => `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${title}</title>${head}</head>
${body}</html>
`
let list = ''
for (const [key, style] of Object.entries(styles)) {
  list += `<section><h2>${style.name}</h2><p>${style.about}</p><div class="row">`
  for (const [kind, e] of Object.entries(emails)) {
    const html = style.make(e, kind)
    // The hidden line is what the inbox shows after the subject.
    writeFileSync(new URL(`${key}-${kind}.html`, import.meta.url), page(e.subject,
      `<body style="margin:0;padding:12px;background:#ffffff"><div style="display:none;max-height:0;overflow:hidden">${e.code ? 'It works for 10 minutes.' : 'You can log in with it.'}</div>\n${html}\n</body>`))
    // The chosen design is shown as on a computer and as on a phone; the old ideas only as on a phone.
    list += key === 'a'
      ? `<div class="pair"><h3>${e.name}</h3><small>Subject: ${e.subject}</small><div class="row"><div class="wide"><b>On a computer</b>${html}</div><div class="mail"><b>On a phone</b>${html}</div></div><a href="${key}-${kind}.html">Open alone</a></div>`
      : `<div class="mail"><b>${e.name}</b><small>Subject: ${e.subject}</small>${html}<a href="${key}-${kind}.html">Open alone</a></div>`
  }
  list += '</div></section>'
}
writeFileSync(new URL('index.html', import.meta.url), page('Email samples', `<body><h1>Email samples</h1><p>A is the design our real emails use. B and C are older ideas we didn’t choose. The code is a sample.</p>${list}</body>`, `<style>
body{margin:0;padding:24px 16px;background:#F5F8FA;color:#15263A;font:16px/1.5 Manrope,system-ui,sans-serif}h1,h2{color:#0B1B32;margin:0}section{margin-top:36px}p{margin:4px 0 14px;max-width:640px}
.pair{width:100%;margin-bottom:28px}.pair h3{margin:0;color:#0B1B32}.pair small{display:block;margin-bottom:10px;color:#4d6176}.pair>a{display:inline-block;margin-top:8px;color:#087F78;font-size:14px}.wide{flex:1 1 620px;min-width:0}.wide>b,.mail>b{display:block;margin-bottom:6px;font-size:14px}
.row{display:flex;flex-wrap:wrap;gap:24px;align-items:flex-start}.mail{width:100%;max-width:360px}.mail>small{display:block;color:#4d6176;margin-bottom:8px}.mail>a{display:inline-block;margin-top:8px;color:#087F78;font-size:14px}</style>`))

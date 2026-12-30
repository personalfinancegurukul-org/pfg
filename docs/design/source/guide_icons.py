"""One icon for each money guide on the website. Run: python3 guide_icons.py
Writes apps/website/public/art/guide/SLUG.svg. A new guide needs a line in ICONS. The three welcome-... ones are for /welcome."""
from pathlib import Path
N, D, T, K, M, G, F, W, P, C = '#0B1B32', '#122945', '#0B9B91', '#087F78', '#75DDB8', '#D7A94B', '#B8862B', '#fff', '#DCE5EB', '#FFF3D6'
r = lambda x, y, w, h, f, q=0: f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{q}" fill="{f}"/>'
c = lambda x, y, q, f: f'<circle cx="{x}" cy="{y}" r="{q}" fill="{f}"/>'
p = lambda d, f: f'<path d="{d}" fill="{f}"/>'
l = lambda d, s, w=3, dash='': f'<path d="{d}" fill="none" stroke="{s}" stroke-width="{w}" stroke-linecap="round" stroke-linejoin="round"' + (f' stroke-dasharray="{dash}"' if dash else '') + '/>'
at = lambda x, y, s, b: f'<g transform="translate({x} {y}) scale({s})">{b}</g>'
rs = lambda x, y, s, col=N: at(x, y, s, l('M-6-8H6M-6-3H6M-6-8h4a5 5 0 010 10h-4L4 9', col, 2.8))
coin = lambda x, y, q=14: c(x, y, q, G) + p(f'M{x} {y-q}a{q} {q} 0 010 {2*q}z', F) + c(x, y, q * .74, C) + rs(x, y, q / 19)

# main drawings, on a 120 x 90 picture
def doc(f=T, x=36, y=10): return r(x, y, 48, 70, W, 6) + p(f'M{x+24} {y}h18a6 6 0 016 6v58a6 6 0 01-6 6h-18z', P) + r(x + 8, y + 9, 22, 6, f, 3) + ''.join(l(f'M{x+10} {y+k}h{w}', N, 2.6) for k, w in ((26, 28), (36, 28), (46, 18)))
def clip(): return doc().replace(W, G, 1).replace(P, F, 1) + r(41, 18, 38, 57, W, 3) + r(50, 6, 20, 10, N, 4) + ''.join(l(f'M46 {y}l3 3 6-7', K, 3) + l(f'M61 {y}h13', N, 2.6) for y in (31, 46, 61))
def phone(b=''): return r(40, 6, 40, 78, N, 8) + r(44, 13, 32, 60, W, 3) + p('M60 13h13a3 3 0 013 3v54a3 3 0 01-3 3H60z', '#EDF3F6') + c(60, 78.5, 2.2, M) + b
def card(f=T, g=K, y=24): return r(26, y, 68, 44, f, 7) + p(f'M60 {y}h27a7 7 0 017 7v30a7 7 0 01-7 7H60z', g) + r(26, y + 8, 68, 9, N) + r(34, y + 25, 13, 9, G, 2) + l(f'M54 {y+30}h20', W, 3)
def bank(): return p('M60 8L26 30h68z', G) + p('M60 8v22h34z', F) + r(28, 30, 64, 7, N) + ''.join(r(x, 38, 9, 29, W) + r(x + 5, 38, 4, 29, P) for x in (33, 47, 64, 78)) + r(26, 67, 68, 7, T) + r(22, 74, 76, 7, K, 2) + c(60, 22, 4, C)
def house(a=G, b=F): return r(34, 40, 52, 41, W) + r(60, 40, 26, 41, P) + p('M60 8L24 42h36z', a) + p('M60 8v34h36z', b) + r(41, 54, 14, 27, T, 2) + r(66, 51, 13, 13, N, 2) + r(68, 53, 9, 9, C)
def umb(a=M, b=T): return l('M60 14v56q0 9 8 9t8-8', F, 4) + p('M60 12C38 12 26 28 25 47c7-6 12-6 17.5 0c5-6 12-6 17.5 0z', a) + p('M60 12c22 0 34 16 35 35c-7-6-12-6-17.5 0c-5-6-12-6-17.5 0z', b) + c(60, 11, 3, G)
def sprout(): return l('M60 58V28', K, 4) + p('M60 40C40 40 34 28 34 18c16 0 26 8 26 22z', M) + p('M60 32c0-14 10-22 26-22c0 12-8 22-26 22z', T) + p('M42 56h36l-5 26H47z', G) + p('M60 56h18l-5 26H60z', F) + r(39, 52, 42, 8, G, 2) + p('M60 52h19a2 2 0 012 2v4a2 2 0 01-2 2H60z', F)
def cal(b=''): return r(32, 15, 56, 64, W, 7) + p('M60 30h28v42a7 7 0 01-7 7H60z', '#EDF3F6') + p('M39 15h42a7 7 0 017 7v12H32V22a7 7 0 017-7z', T) + p('M60 15h21a7 7 0 017 7v12H60z', K) + l('M45 9v11M75 9v11', N, 4) + b
def days(): return ''.join(r(x, y, 8, 8, P, 2) for y in (42, 54, 66) for x in (39, 50, 61, 72))
def vault(): return r(28, 12, 64, 62, T, 8) + p('M60 12h24a8 8 0 018 8v46a8 8 0 01-8 8H60z', K) + r(35, 74, 10, 8, N, 2) + r(75, 74, 10, 8, N, 2) + c(60, 43, 20, N) + c(60, 43, 15, W) + l('M60 32v22M49 43h22', G, 4) + c(60, 43, 5, F)
def case(): return l('M48 26v-7a5 5 0 015-5h14a5 5 0 015 5v7', N, 4) + r(26, 26, 68, 50, G, 7) + p('M60 26h27a7 7 0 017 7v36a7 7 0 01-7 7H60z', F) + r(26, 46, 68, 6, N) + r(54, 42, 12, 14, C, 3)
def sack(): return p('M50 26h20c18 14 24 28 24 40c0 10-8 15-18 15H44c-10 0-18-5-18-15c0-12 6-26 24-40z', G) + p('M60 26h10c18 14 24 28 24 40c0 10-8 15-18 15H60z', F) + p('M46 10l7 6 7-6 7 6 7-6-5 16H51z', G) + r(48, 23, 24, 6, N, 3) + rs(60, 56, 1.5)
def chart(): return r(30, 52, 14, 28, M, 3) + r(53, 36, 14, 44, T, 3) + r(76, 18, 14, 62, K, 3) + l('M28 38L52 22L78 6', G, 4) + l('M68 5h11v10', G, 4) + l('M24 82h72', N, 4)
def tower(): return r(36, 8, 48, 74, W, 4) + p('M60 8h20a4 4 0 014 4v70H60z', P) + ''.join(r(x, y, 8, 8, G if (x + y) % 3 else T, 1.5) for y in (17, 31, 45) for x in (43, 56, 69)) + r(52, 60, 16, 22, K, 2) + l('M28 82h64', N, 4)
def shield(): return p('M60 8L88 18v24c0 20-12 32-28 40C44 74 32 62 32 42V18z', M) + p('M60 8L88 18v24c0 20-12 32-28 40z', T) + l('M47 44l9 10 17-20', W, 6)
def wallet(): return p('M36 20l44-12 5 14z', M) + r(26, 20, 66, 56, T, 8) + p('M60 20h24a8 8 0 018 8v40a8 8 0 01-8 8H60z', K) + r(74, 39, 24, 18, G, 6) + c(83, 48, 3.5, N)
def jar(fill=40): return r(38, 18, 44, 64, W, 10) + p(f'M38 {82-fill}h44v{fill-10}a10 10 0 01-10 10H48a10 10 0 01-10-10z', M) + p(f'M60 {82-fill}h22v{fill-10}a10 10 0 01-10 10H60z', T) + r(40, 8, 40, 11, G, 3) + p('M60 8h17a3 3 0 013 3v5a3 3 0 01-3 3H60z', F)
def stack(x, y, n): return ''.join(r(x - 14, y - 8 * i, 28, 7, G, 3) + r(x, y - 8 * i, 14, 7, F, 3) for i in range(n))
def env(): return r(26, 20, 68, 50, W, 6) + p('M26 64l26-22h16l26 22a6 6 0 01-6 6H32a6 6 0 01-6-6z', P) + p('M26 26a6 6 0 016-6h56a6 6 0 016 6L60 50z', T) + p('M60 20h28a6 6 0 016 6L60 50z', K)
def laptop(b): return r(30, 14, 60, 46, N, 5) + r(35, 19, 50, 36, W, 2) + p('M22 62h76l-5 12H27z', P) + p('M60 62h38l-5 12H60z', '#b9cad6') + b
def book(f=K): return r(34, 10, 52, 70, f, 6) + r(34, 10, 10, 70, N, 4) + r(52, 22, 26, 14, C, 3) + rs(65, 57, 1.3, G)
def bubble(x, y, f, b, flip=1): return at(x, y, 1, r(-24, -17, 48, 32, f, 11) + p(f'M{-12*flip} 10l{-4*flip} 15 {18*flip}-11z', f) + b)
def tree(): return r(56, 48, 8, 34, F, 2) + c(44, 38, 17, M) + c(60, 26, 19, M) + p('M60 7a19 19 0 0116 9a17 17 0 01-1 39H60z', T) + coin(46, 38, 7) + coin(62, 24, 7) + coin(75, 40, 7) + l('M34 82h52', N, 4)
def cane(): return l('M46 82V26a13 13 0 0126 0v5', G, 8) + l('M46 82V60', N, 8)
def chest(): return p('M28 40c0-18 8-26 20-26h24c12 0 20 8 20 26z', G) + p('M60 14h12c12 0 20 8 20 26H60z', F) + coin(46, 40, 9) + coin(60, 36, 10) + coin(75, 40, 9) + r(26, 44, 68, 34, G, 4) + p('M60 44h30a4 4 0 014 4v26a4 4 0 01-4 4H60z', F) + r(26, 44, 68, 6, N) + r(53, 44, 14, 16, C, 3) + c(60, 52, 3, N)
def glass(x): return p(f'M{x-13} 34h26l-4 46h-18z', W) + p(f'M{x-12} 42h24l-3.5 38h-17z', G) + p(f'M{x} 42h12l-3.5 38H{x}z', F) + l(f'M{x-4} 26q-5-6 0-11M{x+5} 26q-5-6 0-11', T, 3)
def pie(x=60, y=45, q=34): return c(x, y, q, T) + p(f'M{x} {y}V{y-q}a{q} {q} 0 010 {2*q}z', G) + p(f'M{x} {y}V{y+q}a{q} {q} 0 01{-q*.95:.1f} {-q*.69:.1f}z', N)
def bag(): return l('M50 16a10 9 0 0120 0', N, 4) + r(34, 15, 52, 66, M, 16) + p('M60 15h10a16 16 0 0116 16v34a16 16 0 01-16 16H60z', T) + r(42, 48, 36, 25, G, 5) + p('M60 48h13a5 5 0 015 5v15a5 5 0 01-5 5H60z', F) + l('M45 57h30', N, 3) + r(50, 27, 20, 7, N, 3)

# small sign at the bottom right
def b(kind, x=92, y=67):
    q = {
        'heart': (W, p('M0 9C-14-1-9-10-4-9Q-1-9 0-5Q1-9 4-9C9-10 14-1 0 9z', K)),
        'x': (N, l('M-5-5L5 5M5-5L-5 5', W, 4)), 'tick': (K, l('M-6 0l4 5 8-9', W, 4)), '!': (N, l('M0-7V1', G, 4.5) + c(0, 7, 2.6, G)),
        '?': (N, l('M-4-4a4.5 4.5 0 117 3.5q-3 2-3 3.5', G, 3.6) + c(0, 8, 2.3, G)),
        'cycle': (N, l('M-7-1A7 7 0 016-4M7 1A7 7 0 01-6 4', M, 3.2) + p('M8-9v8H0zM-8 9V1h8z', M)), 'go': (N, l('M-7 0H6M1-5l5 5-5 5', M, 3.6)),
        'lock': (N, l('M-4-1v-3a4 4 0 018 0v3', C, 2.8) + r(-6.5, -1.5, 13, 9.5, G, 2)), 'clock': (W, c(0, 0, 10, T) + l('M0-6V0l4 3', W, 3)),
        'cross': (W, p('M-3-9h6v6h6v6H3v6h-6V3h-6v-6h6z', K)), 'percent': (N, l('M5-7L-5 7', G, 3) + c(-5, -4, 3, M) + c(5, 4, 3, M)),
        'bolt': (N, p('M2-10L-7 2h6l-2 8L7-2H1z', G)), 'flower': (W, ''.join(c(a, e, 4.3, M) for a, e in ((0, -5.5), (5.2, -1.7), (3.2, 4.5), (-3.2, 4.5), (-5.2, -1.7))) + c(0, 0, 3.2, G)),
        'find': (W, l('M3 3l6 6', N, 4.5) + c(-1.5, -1.5, 7.5, N) + c(-1.5, -1.5, 4.6, M)), 'scissors': (W, l('M-6-9L4 4M6-9L-4 4', N, 3) + l('M-8 6a3 3 0 106 0a3 3 0 10-6 0M2 6a3 3 0 106 0a3 3 0 10-6 0', K, 2.6)),
        'pie': (W, pie(0, 0, 9)),
    }
    if kind == 'coin': return c(x, y, 16.5, W) + coin(x, y, 14)
    f, s = q[kind]
    return c(x, y, 16.5, W if f != W else N) + c(x, y, 14.5, f) + at(x, y, 1, s)
duo = lambda left, right: at(-2, 14, .62, left) + at(48, 14, .62, right) + l('M60 26v38', N, 2.5, '1 7')

SWAP = l('M36 82c-14-3-20-12-20-22M10 66l6-8 8 6', N, 4)
ICONS = {
 # the welcome guide, /welcome
 'welcome-videos': r(24, 14, 72, 50, N, 7) + r(29, 19, 62, 40, T, 3) + p('M60 19h28a3 3 0 013 3v34a3 3 0 01-3 3H60z', K) + c(60, 39, 14, G) + p('M55 31l14 8-14 8z', N) + l('M46 76h28M60 64v12', N, 5),
 'welcome-lessons': p('M60 24C48 14 34 14 22 18v52c12-4 26-4 38 6z', W) + p('M60 24c12-10 26-10 38-6v52c-12-4-26-4-38 6z', P) + l('M31 32q10-2 20 3M31 44q10-2 20 3M31 56q10-2 20 3', N, 2.6) + l('M60 24v52', G, 4) + coin(80, 44, 11),
 'welcome-to-personal-finance-gurukul': r(24, 64, 24, 18, M, 2) + r(48, 50, 24, 32, T, 2) + r(72, 36, 24, 46, K, 2) + l('M84 36V6', N, 4) + p('M84 7H58l7 8-7 8h26z', G) + coin(36, 54, 9) + coin(60, 40, 9),
 'welcome-progress': chart() + b('tick'),
 # salary and saving
 'manage-monthly-salary': cal(coin(60, 57, 17)), '50-30-20-rule': pie(),
 'emergency-fund': l('M40 48l-6 34M80 48l6 34M37 66h46', F, 4) + r(36, 12, 48, 38, N, 6) + p('M36 28h48v16a6 6 0 01-6 6H42a6 6 0 01-6-6z', M) + p('M60 28h24v16a6 6 0 01-6 6H60z', T) + r(48, 6, 24, 7, G, 3) + r(30, 49, 60, 5, G, 2),
 'track-your-spending': p('M34 8h40v70l-7-6-6 6-7-6-6 6-7-6-7 6z', W) + ''.join(l(f'M42 {y}h{w}', N, 2.8) for y, w in ((20, 24), (31, 16), (42, 20))) + l('M80 66l14 14', F, 8) + c(70, 56, 18, N) + c(70, 56, 13, M) + rs(70, 56, 1),
 'how-much-in-savings-account': jar() + rs(60, 60, 1.3, W), 'two-bank-accounts': r(20, 14, 36, 50, T, 5) + r(20, 14, 8, 50, K, 4) + r(66, 26, 36, 50, G, 5) + r(66, 26, 8, 50, F, 4) + rs(43, 39, 1, W) + rs(88, 51, 1) + l('M64 15q14-7 24 3M80 20l9-1 0-9', N, 3.5),
 'money-checklist': clip(), 'medical-emergency': l('M48 24v-6a5 5 0 015-5h14a5 5 0 015 5v6', N, 4) + r(26, 24, 68, 54, W, 8) + p('M60 24h26a8 8 0 018 8v38a8 8 0 01-8 8H60z', P) + p('M54 35h12v10h10v12H66v10H54V57H44V45h10z', K),
 # bank and UPI
 'wrong-upi-payment': phone(l('M50 42h18M61 34l8 8-8 8', K, 4.5)) + b('?'), 'auto-sweep': jar(58) + b('cycle'),
 'minimum-balance-charges': stack(44, 74, 3) + stack(76, 74, 6) + l('M22 46h76', N, 3, '5 6') + b('!', 24, 30), 'stop-auto-debits': cal(days()) + b('x'),
 'automatic-emi-payments': cal(l('M45 57l11 11 20-22', K, 6)) + b('cycle'),
 'neft-rtgs-imps-upi': r(57, 8, 6, 74, F, 2) + p('M34 12h46l10 8-10 8H34z', T) + p('M86 32H42l-10 8 10 8h44z', G) + p('M34 52h40l10 8-10 8H34z', N) + l('M48 82h24', N, 4), 'upi-lite': phone(rs(60, 42, 1.7, K)) + b('bolt'),
 'check-bank-statement': doc() + b('clock'), 'bank-app-settings': phone(''.join(r(49, y, 22, 11, f, 5.5) + c(x, y + 5.5, 3.8, W) for y, f, x in ((21, K, 65), (37, K, 65), (53, '#9fb1bf', 55)))) + b('tick'),
 'lost-debit-card': card() + b('lock'), 'salary-account-after-job': r(36, 8, 44, 74, N, 3) + r(42, 14, 32, 68, C) + p('M42 14l22 8v66l-22-6z', T) + c(59, 53, 2.6, G) + l('M72 46h26M89 37l9 9-9 9', G, 5),
 'change-mobile-number': p('M38 8h30l16 16v52a6 6 0 01-6 6H42a6 6 0 01-6-6V12z', T) + p('M60 8h8l16 16v52a6 6 0 01-6 6H60z', K) + r(46, 38, 28, 30, G, 5) + l('M60 38v30M46 53h28', N, 2.5) + b('cycle'),
 # fraud
 'money-stolen-from-bank': wallet() + b('!'), 'digital-arrest-scam': l('M52 22q8-7 16 0', N, 4) + l('M40 28a18 18 0 100 36a18 18 0 100-36', N, 8) + l('M80 28a18 18 0 100 36a18 18 0 100-36', D, 8) + r(30, 20, 20, 12, G, 3) + r(70, 20, 20, 12, F, 3) + b('x', 60, 72),
 'sim-swap-scam': phone(''.join(r(48 + 7 * i, 52 - 8 * i, 5, 8 + 8 * i, P if i else K, 1) for i in range(4)) + l('M49 28l22 26', N, 3.5)) + b('!'),
 'fake-bank-messages': env() + l('M88 4v30a9 9 0 01-18 0v-4l-5 5', N, 4) + b('?', 34, 70), 'protect-your-aadhaar': r(24, 18, 72, 50, W, 7) + p('M60 18h29a7 7 0 017 7v36a7 7 0 01-7 7H60z', '#EDF3F6') + r(24, 18, 72, 9, G, 4) + l('M34 58V47a8 8 0 0116 0v11M38 58V47a4 4 0 018 0v11', K, 2.6) + l('M60 40h26M60 50h18', N, 3) + b('lock'),
 # family
 'bank-account-nominee': book() + b('heart'), 'nominee-or-legal-heir': l('M60 12v64M30 24h60', N, 4.5) + l('M30 24L18 52M30 24l12 28M90 24L78 52M90 24l12 28', F, 2.5) + p('M15 52h30a15 13 0 01-30 0z', M) + p('M75 52h30a15 13 0 01-30 0z', T) + r(44, 76, 32, 6, G, 3) + c(60, 12, 5, G),
 'ppf-nominee': sprout() + b('heart'), 'demat-mutual-fund-nominee': chart() + b('heart'), 'check-all-nominees': clip() + b('heart'),
 'family-money-folder': p('M26 18a6 6 0 016-6h18l8 9h30a6 6 0 016 6v46H26z', F) + r(36, 18, 46, 40, W, 3) + l('M44 28h28', N, 3) + p('M22 36h76l-6 38a6 6 0 01-6 5H34a6 6 0 01-6-5z', G) + p('M60 52C48 44 52 37 57 38Q60 39 60 42Q60 39 63 38C68 37 72 44 60 52z', N).replace('<path', '<path transform="translate(-18 -20) scale(1.3)"'),
 'bank-money-after-death': bank() + b('flower'), 'loans-after-death': sack() + b('flower'), 'life-insurance-claim': umb() + b('coin', 38, 68), 'couples-and-money': glass(43) + glass(77),
 'child-education-cost': p('M34 42v20q26 18 52 0V42z', D) + p('M60 14L16 34l44 20z', T) + p('M60 14l44 20-44 20z', K) + l('M98 37v22', G, 3.5) + c(98, 62, 4.5, G) + b('coin', 34, 69),
 'if-you-lose-your-job': case() + b('x'), 'talk-money-with-children': bubble(44, 30, T, rs(0, -1, 1.1, W)) + bubble(78, 58, G, c(-9, -1, 3, N) + c(0, -1, 3, N) + c(9, -1, 3, N), -1),
 'help-parents-bank-online': phone(rs(60, 58, 1, K)) + l('M56 36h8M26 34l14-2M94 34l-14-2', N, 4) + ''.join(c(x, 36, 13, N) + c(x, 36, 9, '#BFEFDB') for x in (44, 76)),
 'parents-medical-costs': r(42, 8, 36, 13, N, 4) + r(38, 21, 44, 60, G, 8) + p('M60 21h14a8 8 0 018 8v44a8 8 0 01-8 8H60z', F) + r(38, 36, 44, 28, W) + p('M57 40h6v7h7v6h-7v7h-6v-7h-7v-6h7z', K) + b('coin'),
 'make-a-simple-will': doc(G) + l('M46 68q5-7 8 0t9-1', K, 2.6) + at(84, 52, 1, '<g transform="rotate(40)">' + r(-5, -32, 10, 42, T, 2) + r(0, -32, 5, 42, K) + p('M-5 10H5L0 20z', G) + r(-5, -34, 10, 6, N, 2) + '</g>'),
 # insurance
 'health-insurance': umb() + b('cross', 38, 68), 'stop-paying-term-insurance': l('M60 14v56q0 9 8 9t8-8', F, 4) + p('M60 12C38 12 26 28 25 47c7-6 12-6 17.5 0c5-6 12-6 17.5 0z', M) + l('M62 13c20 1 32 16 33 34c-7-6-12-6-17.5 0c-5-6-12-6-15.5 0', N, 3, '4 6') + b('x', 38, 68),
 'term-or-endowment': duo(umb(), sprout()), 'office-health-insurance': tower() + b('cross'),
 'health-insurance-waiting-period': r(34, 8, 52, 8, G, 3) + r(34, 74, 52, 8, F, 3) + p('M40 16h40c0 16-14 20-14 29s14 13 14 29H40c0-16 14-20 14-29S40 32 40 16z', W) + p('M45 28h30c-3 7-11 11-15 17c-4-6-12-10-15-17z', M) + p('M60 56c9 4 15 10 16 18H44c1-8 7-14 16-18z', T) + l('M60 46v10', T, 2.5),
 'cashless-or-reimbursement': r(28, 24, 64, 57, W, 4) + p('M60 24h28a4 4 0 014 4v53H60z', P) + r(24, 18, 72, 9, K, 3) + p('M55 32h10v7h7v10h-7v7H55v-7h-7V39h7z', T) + r(51, 62, 18, 19, N, 2) + b('coin'),
 'why-claims-are-rejected': doc() + b('x'), 'accident-insurance': p('M24 60C22 28 40 12 60 12s38 14 37 44l-1 6z', T) + p('M60 12c20 0 38 14 37 44l-1 6H60z', K) + p('M58 36h40v20H64q-6 0-6-6z', N) + p('M64 41h34v8H66z', M) + r(22, 60, 76, 11, G, 5) + l('M36 71q10 11 24 9', N, 4), 'yearly-insurance-check': shield() + b('cycle'),
 # cards and loans
 'credit-card-minimum-due': r(52, 14, 8, 16, F) + r(40, 8, 32, 8, G, 4) + p('M22 28h48q22 0 22 22v8H76v-6q0-8-8-8H22z', T) + p('M60 28h10q22 0 22 22v8H76v-6q0-8-8-8h-8z', K) + r(18, 23, 8, 26, N, 3) + r(73, 56, 22, 6, N, 2) + p('M84 66q8 10 0 15q-8-5 0-15z', G) + coin(40, 70, 11),
 'missed-card-payment': card(G, F) + b('clock'), 'close-credit-card': card() + b('scissors'),
 'check-credit-score': l('M28 66a33 33 0 0116-28', N, 11) + l('M49 35a33 33 0 0122 0', G, 11) + l('M76 38a33 33 0 0116 28', T, 11) + l('M60 66l15-19', N, 5) + c(60, 66, 7, N), 'personal-loan-or-card-loan': duo(sack(), card()),
 'prepay-home-loan': house() + b('coin'), 'emi-or-full-payment': p('M56 12h32a5 5 0 015 5v32L57 80a6 6 0 01-8 0L26 56a6 6 0 010-8z', G) + p('M93 17v32L57 80a6 6 0 01-8 0L37 68L90 13a5 5 0 013 4z', F) + c(80, 25, 5, W) + at(56, 49, 1.5, l('M5-7L-5 7', N, 3) + c(-5, -4, 3, N) + c(5, 4, 3, N)),
 'loan-guarantor': l('M24 76h52', N, 3, '3 6') + l('M28 66c8-16 14-12 11-3s8 3 12-4', K, 3.5) + '<g transform="translate(72 42) rotate(42)">' + r(-7, -40, 14, 52, T, 3) + r(0, -40, 7, 52, K) + p('M-7 12H7L0 27z', G) + r(-7, -32, 14, 5, G) + '</g>' + b('?', 94, 68),
 # PF, pension and retirement
 'how-much-to-retire': r(36, 12, 48, 44, T, 14) + p('M60 12h10a14 14 0 0114 14v30H60z', K) + r(26, 38, 16, 34, M, 7) + r(78, 38, 16, 34, N, 7) + r(38, 48, 44, 20, G, 5) + p('M60 48h17a5 5 0 015 5v10a5 5 0 01-5 5H60z', F) + l('M36 73v8M84 73v8', N, 5),
 'epf-nomination': vault() + b('heart'), 'transfer-old-pf': case() + b('go'), 'withdraw-pf-early': vault() + b('clock'), 'eps-pension': cane() + b('coin', 86, 62), 'check-epf-balance': phone(coin(60, 42, 12)) + b('tick'), 'ppf-or-fd': duo(sprout(), vault()),
 'nps-pension': c(60, 44, 20, G) + p('M60 24a20 20 0 010 40z', F) + l('M60 8v7M32 18l6 6M88 18l-6 6M22 44h8M90 44h8', G, 4.5) + p('M14 82q18-32 44-18q22-20 48 18z', T) + p('M58 64q22-20 48 18H58z', K),
 'track-retirement-savings': r(34, 8, 52, 74, N, 8) + r(41, 15, 38, 16, M, 3) + p('M60 15h16a3 3 0 013 3v10a3 3 0 01-3 3H60z', '#BFEFDB') + ''.join(r(x, y, 9, 9, f, 2.5) for y in (38, 51, 64) for x, f in ((41, W), (55.5, W), (70, G))),
 # investing and old money
 'forgotten-bank-account': bank() + b('find'), 'compound-interest': tree(),
 'mutual-funds': coin(44, 22, 10) + coin(62, 14, 10) + coin(78, 24, 10) + coin(60, 32, 10) + p('M26 40h68l-9 36a7 7 0 01-7 5H42a7 7 0 01-7-5z', T) + p('M60 40h34l-9 36a7 7 0 01-7 5H60z', K) + r(22, 36, 76, 9, N, 4) + l('M46 54l3 18M60 54v18M74 54l-3 18', M, 3.5),
 'find-old-mutual-funds': chart() + b('find'), 'unclaimed-insurance': umb() + b('find', 38, 68), 'one-investment-statement': doc(K) + b('pie'), 'unclaimed-dividends': chest(),
 'organise-investment-records': r(32, 8, 56, 74, T, 5) + p('M60 8h23a5 5 0 015 5v64a5 5 0 01-5 5H60z', K) + ''.join(r(38, y, 44, 19, C, 3) + r(53, y + 8, 14, 4, N, 2) for y in (13, 36, 59)),
 # tax
 'form-16-and-130': r(24, 14, 72, 50, C, 5) + l('M30 20h60v38H30z', G, 2.5) + l('M44 32h32M50 42h20', N, 3) + p('M54 62l-5 20 11-6 11 6-5-20z', K) + c(60, 60, 11, G) + c(60, 60, 6, F), 'tax-statement-26as-ais': laptop(''.join(l(f'M42 {y}h{w}', N, 2.8) for y, w in ((28, 20), (37, 26), (46, 14))) + l('M71 36l4 5 6-9', K, 3.5)),
 'tds-and-fd-interest': coin(58, 44, 34) + b('scissors'), 'missed-tax-return': l('M40 76l-6 7M80 76l6 7', N, 5) + c(38, 19, 9, G) + c(82, 19, 9, F) + c(60, 48, 33, T) + p('M60 15a33 33 0 010 66z', K) + c(60, 48, 25, W) + l('M60 31v17l12 8', N, 5),
 'old-or-new-tax': at(9, 6, .85, l('M60 86V60Q60 44 36 14M60 60Q60 44 84 14', N, 15) + l('M60 84V62Q60 44 37 16M60 60Q60 44 83 16', G, 2.5, '5 6') + p('M20 18L33 2l12 17z', M) + p('M100 18L87 2L75 19z', T)),
 'ctc-and-in-hand': coin(42, 36, 27) + l('M66 60l10 7M77 58v10H66', N, 4) + coin(92, 70, 13), 'tax-on-bonus': r(30, 38, 60, 43, M, 4) + p('M60 38h26a4 4 0 014 4v35a4 4 0 01-4 4H60z', T) + r(26, 27, 68, 13, K, 3) + r(55, 27, 10, 54, G) + l('M60 26C44 26 40 10 49 9s11 9 11 17C60 18 62 8 71 9s5 17-11 17', G, 5) + b('percent'),
 # home
 'before-you-buy-a-flat': tower() + b('find'), 'home-loan-balance-transfer': house(M, T) + b('go'), 'home-loan-insurance-or-term': at(28, 32, .54, house()) + l('M60 8v30', F, 4) + p('M60 8C32 8 16 22 14 42c8-6 15-6 23 0c7-6 15-6 23 0z', M) + p('M60 8c28 0 44 14 46 34c-8-6-15-6-23 0c-7-6-15-6-23 0z', T),
 'rent-or-buy': c(42, 34, 22, G) + p('M42 12a22 22 0 010 44z', F) + c(42, 34, 9, W) + l('M58 48l36 30M78 65l8-9M87 72l7-8', F, 7), 'encumbrance-certificate': r(24, 68, 72, 10, N, 4) + p('M52 40h16l4 14h12a6 6 0 016 6v8H30v-8a6 6 0 016-6h12z', T) + p('M60 40h8l4 14h12a6 6 0 016 6v8H60z', K) + c(60, 26, 16, G) + p('M60 10a16 16 0 010 32z', F),
 'joint-property-after-death': r(34, 40, 26, 41, M) + r(60, 40, 26, 41, C) + p('M60 8L24 42h36z', K) + p('M60 8v34h36z', F) + r(41, 54, 13, 27, N, 2) + r(66, 54, 13, 27, N, 2) + b('flower'),
 # schemes
 'sukanya-samriddhi': bag() + b('coin'), 'atal-pension': p('M52 16h16l3 10c16 5 23 17 23 29c0 16-14 27-34 27S26 71 26 55c0-12 7-24 23-29z', G) + p('M60 16h8l3 10c16 5 23 17 23 29c0 16-14 27-34 27z', F) + r(49, 10, 22, 8, N, 4) + r(50, 34, 20, 5, N, 2.5) + l('M36 56q6 6 12 0t12 0t12 0t12 0', C, 3.5),
 'pmjjby-pmsby': shield() + b('coin'), 'monthly-income-after-60': p('M36 30a24 22 0 0148 0v44H36z', G) + p('M60 8a24 22 0 0124 22v44H60z', F) + r(32, 26, 56, 6, N, 3) + r(44, 38, 32, 6, N, 3) + r(46, 50, 28, 17, C, 2) + l('M51 56h18M51 61h12', N, 2) + r(32, 74, 56, 8, N, 2) + b('coin'),
 'rbi-retail-direct': l('M60 20V4', N, 3) + p('M60 4h17l-5 5 5 5H60z', T) + p('M42 38a18 18 0 0136 0z', G) + p('M60 20a18 18 0 0118 18H60z', F) + r(24, 38, 72, 7, N, 2) + ''.join(r(x, 46, 8, 24, W) + r(x + 4, 46, 4, 24, P) for x in (29, 42, 55, 70, 83)) + r(22, 70, 76, 11, K, 2) + b('percent', 98, 68),
 'find-government-schemes': c(60, 45, 36, N) + c(60, 45, 29, C) + p('M60 45l-8-8 24-14z', K) + p('M60 45l8 8 8-30z', T) + p('M60 45l-8-8-8 30z', G) + p('M60 45l8 8-24 14z', F) + c(60, 45, 3.5, N),
}
GROUND = ('#BFEFDB', '#FFE3A8', '#CFE3EA')

if __name__ == '__main__':
    out = Path(__file__).resolve().parents[3] / 'apps/website/public/art/guide'
    out.mkdir(exist_ok=True)
    for i, (slug, art) in enumerate(ICONS.items()):
        ground = f'<path d="M60 3C90 0 112 18 112 46S92 88 60 88S8 74 8 46S30 6 60 3z" fill="{GROUND[i % 3]}"/>'
        (out / f'{slug}.svg').write_text(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 90">{ground}{art}</svg>\n')
    print(len(ICONS), 'icons')

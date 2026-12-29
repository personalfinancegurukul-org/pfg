#!/bin/zsh
# Check the current version: ./check.sh            every page at phone, tablet and desktop width, then all links
#                            ./check.sh lesson     one interaction test: lesson, budget, quiz, challenges, course, panel, learn, progress, account, health, finance, play, site (the website's own page: ./check.sh site http://localhost:3000) or video
#                            ./check.sh shot PAGE WIDTH HEIGHT OUT.png   take a picture of one page
cd "${0:A:h}"; V=../v9; T=$(mktemp -d); trap 'rm -rf $T' EXIT
[[ -x shot && shot -nt shot.swift ]] || swiftc -O shot.swift -o shot || exit 1
case $1 in
 shot) echo 0 > $T/o.js; ./shot $V/$2 $3 $4 $5 $T/o.js;;
 lesson) ./shot $V/10-first-lesson.html 1440 900 $T/a.png test_lesson.js;;
 budget) ./shot $V/13-budget-builder.html 1440 900 $T/a.png test_budget.js;;
 quiz) ./shot $V/14-module-test.html 1440 900 $T/a.png test_quiz.js;;
 challenges) ./shot $V/11-challenges.html 1440 900 $T/a.png test_challenges.js;;
 course) ./shot $V/16-course.html 1440 900 $T/a.png test_course.js;;
 panel) for w in 390 1440; do ./shot $V/01-dashboard.html $w 900 $T/a.png test_panel.js; done;;
 learn) for h in '' 'n=Riya&s=1&l=0' 'n=Riya&s=1&l=0&w=1' 'n=Riya&s=1&l=0&m=3' 'n=Riya&s=1&l=0&m=6' 'n=Riya&s=1&l=0&d=2'; do echo "--- ${h:-Arnav}"; H=${h//&/\\&}; sed "s|<body>|<body><script>history.replaceState(null,'','#$H')</script>|" $V/02-learning-path.html > $T/l.html; ./shot $T/l.html 1512 738 $T/a.png test_learn.js; done;;
 progress) for p in 08-my-progress 05a-simulator-library; do for h in '' 'n=Riya&s=1&l=0' 'n=Riya&s=2&l=0&m=3' 'n=Riya&s=1&l=0&m=6' 'n=Riya&s=1&l=0&d=2&r=90'; do echo "--- $p ${h:-Arnav}"; H=${h//&/\\&}; sed "s|<body>|<body><script>history.replaceState(null,'','#$H')</script>|" $V/$p.html > $T/l.html; ./shot $T/l.html 1512 738 $T/a.png test_progress.js; done; done;;
 health) ./shot $V/19-health-check.html 1440 900 $T/a.png test_health.js;;
 finance) for w in 390 1440; do echo "--- $w"; ./shot $V/My-Finance-Check.html $w 800 $T/a.png test_finance.js; done;;
 play) for s in "360 640" "390 740" "1440 800"; do (r=$(./shot $V/20-finance-check-play.html ${=s} $T/${s% *}.png test_play.js); print -r -- "--- $s
$r")& done; wait;;
 site) for s in "390 740" "1440 800"; do (r=$(./shot ${2:-http://localhost:3000}/finance-check ${=s} $T/${s% *}.png test_play.js); print -r -- "--- $s
$r")& done; wait;;
 video) for p in 17-video-template 17-video-welcome 17-video-who-we-are 17-video-seven-steps; do ./shot $V/$p.html 1440 900 $T/a.png test_video.js; done;;
 account) ./shot $V/17-profile.html 1440 900 $T/a.png test_profile.js; ./shot $V/18-change-password.html 1440 900 $T/b.png test_password.js;;
 *) for w in 360 768 1100 1440; do for f in $V/*.html; do (r=$(./shot $f $w 700 $T/${f:t}$w.png check_layout.js); [[ $r == "ov 0 hits 0"* ]] || echo "PROBLEM ${f:t} at $w: $r") & done; wait; done; echo "layout checked"
  python3 - <<'P'
import re,os
D='../v9/';c=b=0
for f in sorted(x for x in os.listdir(D) if x.endswith('.html')):
    for h in re.findall(r'''(?:\.\./[^"'#?]+/)?\b\d\d[a-d]?-[a-z][\w-]+\.html''',open(D+f).read()):
        c+=1
        if '..' in h or not os.path.exists(D+h):b+=1;print('BROKEN LINK',f,h)
print(c,'links checked,',b,'broken')
P
 ;; esac

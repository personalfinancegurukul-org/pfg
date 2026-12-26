# The seven icons of My Finance Check, shared by finance.py and play.py
from pages import *
ic=lambda b:svg('0 0 64 64',b)
SLIP=lambda x,c,d:f'<ellipse cx="{x}" cy="34" rx="10" ry="22" fill="{c}"/>'+ln(f'M{x-8} 30Q{x} 18 {x+8} 30',d,4)
ICON=dict(
 inc=re(6,18,52,38,T,8)+p('M32 18h18a8 8 0 018 8v22a8 8 0 01-8 8H32z',K)+p('M12 18L44 7l4 11z',G)+re(42,31,18,13,CR,5)+ci(50,37.5,3,F),
 exp=p('M10 22h44l-4 36H14z',G)+p('M32 22h22l-4 36H32z',F)+ln('M22 28V18a10 10 0 0120 0v10',K,5),
 fam=SLIP(21,G,N)+SLIP(43,F,N),
 em=re(10,14,44,44,M,8)+p('M32 14h14a8 8 0 018 8v28a8 8 0 01-8 8H32z',T)+re(20,6,24,8,G,3)+ln('M14 26h9M14 36h9M14 46h9',P,3),
 ins=ln('M32 10V50q0 8 -8 8t-8 -8',F,5)+p('M32 8C14 8 4 20 4 36c5-5 10-5 14 0c4-5 10-5 14 0z',M)+p('M32 8c18 0 28 12 28 28c-5-5-10-5-14 0c-4-5-10-5-14 0z',T),
 inv=re(29,38,6,20,F,2)+p('M32 4C14 14 10 30 16 42C22 50 28 50 32 50z',M)+p('M32 4C50 14 54 30 48 42C42 50 36 50 32 50z',T),
 goal=p('M32 3L12 26L32 50z',G)+p('M32 3L52 26L32 50z',F)+ln('M32 3V50M12 26H52',P,2.5)+ln('M32 50q7 5 0 11',T,4))

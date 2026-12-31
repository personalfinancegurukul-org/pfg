# The Hindi words of m01_2_boxes.py: names, captions and every word in the pictures. The spoken words are in m01_2_boxes_hi.json, made by hindi_voices.py.
import base64,re
SPK=dict(t='थॉमस',f='फ़रीदा',g='गुरप्रीत',a='अर्णव',m='मीरा',n='')
# captions: amounts as digits. Longest first
NUM=[('ई एम आई','EMI'),('पच्चीस हज़ार','₹25,000'),('पचास हज़ार','₹50,000'),('अस्सी हज़ार','₹80,000'),('बीस हज़ार','₹20,000'),('EMI, दस।','EMI, ₹10,000।'),('खाना, बारह।','खाना, ₹12,000।'),('आना-जाना, आठ।','आना-जाना, ₹8,000।')]+[(a+' लाख',f'₹{n} लाख') for a,n in (('पैंतीस',35),('पंद्रह',15),('सत्रह',17),('सोलह',16),('चालीस',40),('पचास',50),('तीस',30),('तीन',3),('पाँच',5),('दस',10),('दो',2),('एक',1))]
def cap(x):
    for a,b in NUM:x=x.replace(a,b)
    return x
two=lambda h,e:f'{h} <tspan font-size="46" font-weight="700" opacity=".7">{e}</tspan>'
W={'Income':'आमदनी','Expenses':'ख़र्चे','Assets':'संपत्ति','Liabilities':'देनदारी','Who is':'पैसों में','better off?':'आगे कौन?','a month':'हर महीने','net worth':'नेट वर्थ','The four':'पैसों के','money boxes':'चार डिब्बे','Let’s pretend':'मान लेते हैं',
 'A business':'बिज़नेस','Repair jobs':'मरम्मत का काम','Rent':'किराया','Interest':'ब्याज','Money in':'आने वाला पैसा','Money out':'जाने वाला पैसा','How much':'बचता','stays?':'कितना है?','One month':'एक महीना','Home loan EMI':'होम लोन EMI','Car EMI':'कार EMI','Food':'खाना','Travel':'आना-जाना',
 'Shopping and fun':'शॉपिंग, मस्ती','Out':'गए','₹20,000 left':'₹20,000 बचे','₹1 lakh in':'₹1 लाख आए','₹1 lakh out':'₹1 लाख गए','Getting richer?':'अमीर हो रहे हैं?','In. And out.':'आया। और गया।','You own it':'जो आपका है','Bank':'बैंक','Deposits':'डिपॉज़िट','Funds':'फ़ंड','Gold':'सोना',
 'You owe it':'जो चुकाना है','HOME':'घर','CAR':'कार','CARD':'कार्ड','FRIEND':'दोस्त','Still to pay':'अभी चुकाना है','These count too':'ये भी गिनो','₹40 lakh flat':'₹40 लाख का फ़्लैट','₹30 lakh loan':'₹30 लाख का लोन','₹10 lakh yours':'₹10 लाख आपका','Own':'अपना','Owe':'उधार',
 'Own − Owe = Net worth':'संपत्ति − देनदारी = नेट वर्थ','Arnav’s net worth':'अर्णव की नेट वर्थ','Gurpreet’s net worth':'गुरप्रीत की नेट वर्थ','Car and bike value left out':'कार और बाइक की कीमत नहीं जोड़ी','₹50,000 a month':'₹50,000 हर महीने','Keeps ₹15,000 a month':'₹15,000 हर महीने बचत','YEAR':'साल',
 'Salary isn’t everything':'सैलरी ही सब कुछ नहीं','Small salary isn’t weak':'छोटी सैलरी कमज़ोरी नहीं','EMI DAY':'EMI का दिन','Not the whole':'ये पूरी','picture':'तस्वीर नहीं','Bad-day savings':'बुरे दिनों की बचत','On time':'समय पर','You own':'जो आपका है','You owe':'जो चुकाना है','Net':'नेट','worth':'वर्थ',
 'Your 4 numbers?':'आपके 4 नंबर?','Don’t worry':'चिंता नहीं','Write them':'लिख लीजिए','Comes in':'आता है','Goes out':'जाता है','I own':'मेरा है','I owe':'चुकाना है','What matters more?':'ज़्यादा ज़रूरी क्या है?','Earn':'ज़्यादा','more':'कमाना','Manage':'सही से','better':'संभालना','Tell us below':'नीचे लिखकर बताइए'}
def words(js):
    for a,b in W.items():
        assert f"'{a}'" in js,a;js=js.replace(f"'{a}'",f"'{b}'")
    js=re.sub(r"'(\+ )?₹(\d+) lakh'",r"'\1₹\2 लाख'",js)
    a="tx(0,30,88,BN[n-1],c,'start')";assert js.count(a)==1
    js=js.replace(a,"tx(0,30,88,BN[n-1]+' <tspan font-size=\"46\" font-weight=\"700\" opacity=\".7\">'+['Income','Expenses','Assets','Liabilities'][n-1]+'</tspan>',c,'start')")
    a="380,190,100,'आने वाला पैसा'";assert a in js;js=js.replace(a,"330,190,84,'आने वाला पैसा'")
    left=[x for x in re.findall(r"'([^'\\\n]*)'",js) if re.search(r'[A-Z][a-z]+ [a-z]{2,}|lakh',x) and '=' not in x];assert not left,left
    return js
FACE=''.join(f'@font-face{{font-family:Mukta;font-weight:{w};font-display:block;src:url(data:font/woff2;base64,{base64.b64encode(open(f"mukta-{w}.woff2","rb").read()).decode()}) format("woff2");unicode-range:U+0900-097F,U+200C-200D,U+25CC,U+A830-A839,U+A8E0-A8FF}}' for w in (600,700,800)) # Mukta (SIL Open Font License), only its Hindi letters; kept here so a film never waits for the internet
CSS=FACE+'*,.stg text{font-family:Manrope,Mukta,sans-serif!important}.stg text{letter-spacing:0!important}.cp{letter-spacing:0!important;font-size:44px!important}'
def fonts(js):
    for a,b in (('style="letter-spacing:-.035em"','style="letter-spacing:0"'),('txt.length*s*.54',r'[...txt].filter(c=>!/\p{M}/u.test(c)).length*s*.64'),('Pretend money. Made-up example.','सिर्फ़ उदाहरण। असली रकम नहीं।')):
        assert js.count(a)==1,a;js=js.replace(a,b)
    return js
def body(b):
    assert 'Kirana Store' in b;return b.replace('Kirana Store','किराना स्टोर')

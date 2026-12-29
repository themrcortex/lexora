import json,random,collections,re
random.seed(1405)
bank=[]
def add(l,t,c,stem,key,why,choices=(),kind='choice',**extra):
 opts=[key,*choices] if choices else []
 random.shuffle(opts)
 bank.append(dict(id='qClay31_'+str(len(bank)+1),lesson=str(l),topicId=f'v2-{l}-{t}',category=c,stem=stem,correctAnswer=key,explanationFa=why,options=opts,acceptedVariants=[],type=kind if opts or kind!='choice' else 'blank',difficulty=random.choice(['basic','medium','advanced']),reviewStatus='author',sourceRefs=['111230'],maxScore=1,**extra))
def other(items,i):return [items[(i+j)%len(items)] for j in [1,3,7]]
words="""book|کتاب|bʊk|read a book|I left my book on the train.|bookcase
language|زبان|ˈlæŋɡwɪdʒ|foreign language|Our school offers a new language course.|bilingual
speaker|گوینده|ˈspiːkə|guest speaker|The speaker answered in French.|speak
country|کشور|ˈkʌntri|a distant country|Brazil is a large country.|countryside
letter|حرف الفبا|ˈletə|capital letter|Her name begins with the letter S.|lettering
world|جهان|wɜːld|around the world|The news spread across the world.|worldwide
dictionary|فرهنگ لغت|ˈdɪkʃənəri|use a dictionary|I checked the spelling in a dictionary.|dictionaries
number|عدد|ˈnʌmbə|even number|Eight is my favorite number.|numbered
price|قیمت|praɪs|low price|The price includes a bag.|pricey
meaning|معنی|ˈmiːnɪŋ|exact meaning|Can you explain the meaning of this sign?|mean
habit|عادت|ˈhæbɪt|break a habit|Walking after dinner is a habit now.|habitual
health|سلامتی|helθ|mental health|Rest is important for your health.|healthy
exercise|ورزش|ˈeksəsaɪz|daily exercise|Swimming is my favorite form of exercise.|exercises
sleep|خواب|sliːp|deep sleep|Noise disturbed my sleep.|sleepy
meal|وعدهٔ غذایی|miːl|light meal|We shared a meal by the river.|mealtime
water|آب|ˈwɔːtə|fresh water|I carry water in a glass bottle.|watery
heart|قلب|hɑːt|heart rate|My heart beats faster when I run.|heartbeat
energy|انرژی|ˈenədʒi|save energy|I have more energy in the morning.|energetic
stress|فشار روانی|stres|reduce stress|Music helps me deal with stress.|stressful
experience|تجربه|ɪkˈspɪəriəns|gain experience|Teaching gave me useful experience.|experienced
art|هنر|ɑːt|modern art|The library has a room for art.|artist
culture|فرهنگ|ˈkʌltʃə|local culture|Food is part of our culture.|cultural
carpet|فرش|ˈkɑːpɪt|weave a carpet|My aunt made this carpet by hand.|carpeting
clay|گل رس|kleɪ|soft clay|The artist shaped the clay into a bird.|clayey
gift|هدیه|ɡɪft|birthday gift|This bowl was a gift from my cousin.|gifted
museum|موزه|mjuˈziːəm|visit a museum|Our town has a small museum.|museums
painting|نقاشی|ˈpeɪntɪŋ|oil painting|A painting of the sea hangs here.|paint
design|طرح|dɪˈzaɪn|floral design|The tile has a simple design.|designer
skill|مهارت|skɪl|learn a skill|Drawing is a useful skill.|skillful
tradition|سنت|trəˈdɪʃən|family tradition|Making bread together is our tradition.|traditional"""
rows=[r.split('|') for r in words.splitlines()]
names,meanings=zip(*[(r[0],r[1]) for r in rows])
for i,(w,fa,ipa,coll,example,fam) in enumerate(rows):
 l=i//10+1;t=3 if i%10<5 else 5
 def word(stem,key,opts,**extra):add(l,t,'vocabulary',stem,key,f'{w} در این کاربرد یعنی «{fa}». ترکیب طبیعی آن {coll} است.',opts,**extra)
 word(f'«{w}» در جملهٔ زیر چه معنایی دارد؟\n'+example,fa,other(meanings,i),lemma=w,meaning=fa,ipa='/'+ipa+'/',pos='noun',example=example,teaching=coll+' · '+fam)
 word(f'Which word means «{fa}»?',w,other(names,i))
 word(example.replace(w,'___')+' ('+fa+')',w,[])
 word('Match the sound /'+ipa+'/ to its spelling.',w,other(names,i),kind='match')
 word('Complete this phrase using the noun related to '+fam+': '+coll.replace(w,'___'),w,other(names,i))
for i,noun in enumerate('maps pencils cities signs tickets students stories villages coins books questions lessons chairs bottles cards rice bread milk tea flour traffic advice homework information salt furniture sugar luggage equipment money'.split()):
 many=i<15
 add(1,6,'grammar',f'How ___ {noun} '+('are' if many else 'is')+' there?','many' if many else 'much',noun+(' جمع شمارش‌پذیر است و many می‌گیرد.' if many else ' در این کاربرد غیرشمارشی است و much می‌گیرد.'),['much' if many else 'many','a','an'])
nums='thirteen fourteen fifteen sixteen seventeen eighteen nineteen twenty thirty forty fifty sixty seventy eighty ninety'.split()
vals=list(range(13,20))+list(range(20,100,10))
for i,n in enumerate(nums):
 add(1,7,'grammar',f'The shop has {vals[i]} boxes. Spell the number.',n,f'{n} برابر {vals[i]} است. به تفاوت teen و ty دقت کن.',other(nums,i))
 add(1,7,'grammar',f'Write “{n} thousand” in digits without commas.',str(vals[i]*1000),f'عدد {vals[i]} برای بیان هزار در ۱۰۰۰ ضرب می‌شود.')
verbs="""see seen saw the exhibition
take taken took a photo
make made made a bowl
write written wrote a poem
eat eaten ate breakfast
drink drunk drank some water
speak spoken spoke to the guide
bring brought brought lunch
choose chosen chose a color
find found found a map
forget forgotten forgot the address
give given gave a speech
hear heard heard the news
buy bought bought a ticket
read read read this story
draw drawn drew a flower
send sent sent a message
swim swum swam across the lake
teach taught taught French
build built built a bridge
break broken broke a cup
wear worn wore a hat
sell sold sold three rugs
meet met met the artist
win won won a prize
sing sung sang a song
ride ridden rode a horse
do done did the dishes
paint painted painted the wall
finish finished finished the project"""
for i,r in enumerate(verbs.splitlines()):
 v,part,past,obj=r.split(' ',3);name=['Sara','Our friends','The coach','We','My sister','They'][i%6];aux=['has','have'][i%2]
 add(2,6,'grammar',f'{name} ___ already {part} {obj}.',aux,f'فاعل {name} با {aux} می‌آید. در حال کامل بعد از فعل کمکی، شکل سوم یعنی {part} قرار دارد.',['has' if aux=='have' else 'have','is','does'])
 add(3,7,'grammar',f'Give the past participle of “{v}” ({v} {obj}).',part,f'سه شکل فعل به‌ترتیب {v} / {past} / {part} است.')
 add(3,6,'grammar',f'First conditional: If you {v} {obj}, I ___ happy. (use will + be)','will be','در بخش نتیجه از will و شکل ساده be استفاده می‌کنیم. بعد از will فعل صرف نمی‌شود.',['will am','will to be','will being'])
phrases="""wake up|stop sleeping|I always ___ at six.
turn off|stop the power to|Please ___ the fan before leaving.
turn on|start a machine|Can you ___ the radio?
look after|care for|I ___ my little sister.
give up|quit|I will never ___ swimming.
put on|dress in|Please ___ your coat.
take off|remove|You can ___ your shoes here.
look for|try to find|Let us ___ the lost key.
find out|discover|We must ___ the reason.
pick up|collect|Can you ___ the package?
sit down|take a seat|Please ___ by the window.
stand up|rise to your feet|Everyone should ___ for a moment.
go back|return|I need to ___ home.
write down|record on paper|Please ___ your phone number.
grow up|become an adult|I want to be a nurse when I ___."""
ph=[x.split('|') for x in phrases.splitlines()]
for i,(v,d,e) in enumerate(ph):
 add(2,7,'grammar',e+' ('+d+')',v,'معنی کل عبارت '+v+' برابر '+d+' است. حرف دوم را با توجه به معنی کل انتخاب کن.',other([a[0] for a in ph],i))
 add(2,7,'grammar','Which meaning fits “'+v+'” here? '+e.replace('___',v),d,'در این موقعیت '+v+' به معنی '+d+' است.',other([a[1] for a in ph],i))
for i,row in enumerate(verbs.splitlines()[:20]):
 v,part,past,obj=row.split(' ',3)
 ger=['seeing','taking','making','writing','eating','drinking','speaking','bringing','choosing','finding','forgetting','giving','hearing','buying','reading','drawing','sending','swimming','teaching','building'][i]
 subj=['Ali','Mona','Reza','Kim','Sam'][i%5]
 sent=f'{subj} {past} {obj}.'
 add(1,10,'writing','Start with the name and reorder: '+' / '.join(reversed(sent.split())),sent,'فاعل پیش از فعل گذشته و سپس ادامهٔ جمله می‌آید.',kind='order')
 add(2,10,'writing',f'{subj} talked about ___ {obj}. ({v})',ger,'پس از حرف اضافهٔ about برای بیان عمل، صورت ing لازم است. شکل درست '+ger+' است.')
 add(3,10,'writing',f'{subj} decided ___ {obj}. ({v})','to '+v,'بعد از decide مصدر با to می‌آید و فعل اصلی ساده می‌ماند.')
stories="""Nila|library|French books|a map|Three new readers could not find the French shelf. She drew a map with colored arrows.|guide readers
Omid|station|train times|a list|Tourists kept missing the morning train. He made a list of times in two languages.|help travelers
Rose|school|sign language|a video|Her class wanted to greet a deaf visitor. She recorded a video of five useful signs.|welcome a visitor
Reza|market|food prices|a chart|The new students could not read local numbers. He drew a chart with prices and pictures.|explain prices
Emma|park|bird names|a notebook|A guide used local names for the birds. She kept a notebook with translations to study later.|remember new words
Arman|cafe|English menus|a photo|His grandfather could not read the small letters. He took a photo and enlarged it on his phone.|make reading easier
Mina|gym|drinking water|a bottle|She often felt thirsty after practice. Now she fills a bottle before leaving home.|stay hydrated
Ben|office|daily exercise|a timer|He used to sit for hours. Now a timer reminds him to stand and stretch.|move more often
Shadi|clinic|sleep habits|a diary|She was often tired in class. Her doctor asked her to record bedtime in a diary.|track sleep
Paul|garden|healthy meals|a basket|He wanted fresh vegetables for lunch. He filled a basket with tomatoes and beans.|prepare lunch
Leila|pool|swimming lessons|a calendar|She missed two classes last month. She marked every practice day on a calendar.|remember practice dates
Hadi|stadium|heart health|a watch|After each run he checks his pulse. A watch lets him compare the numbers over time.|monitor his heart
Kian|museum|ancient tiles|a sketch|Visitors could not see the original pattern on a broken tile. He made a sketch of the missing part.|show a complete design
Tina|studio|clay pots|a brush|Her new bowl looked plain. She used a brush to add tiny blue flowers.|decorate a bowl
Nora|workshop|carpet weaving|a camera|Her teacher worked too quickly for beginners. She used a camera to record each step for later viewing.|help beginners review
Sam|gallery|local art|a poster|Few neighbors knew about the show. He designed a poster and put copies in nearby shops.|attract visitors
Mary|theater|traditional music|a microphone|The people in the last row could not hear the singer. She brought a microphone to the stage.|improve the sound
Farid|castle|old paintings|a curtain|Strong sunlight was damaging the colors. He put up a curtain by the window.|protect the paintings
Ana|bookshop|language learning|a dictionary|She was confused by unfamiliar words. She bought a dictionary with clear examples.|check meanings
Tom|airport|travel phrases|a card|He was nervous about speaking Persian. He wrote three greetings on a card to practice.|prepare for a conversation
Sara|classroom|spelling|a game|Her pupils found spelling boring. She invented a game with letters and team prizes.|make learning fun
Owen|hotel|room numbers|a key|Guests sometimes entered the wrong hall. He attached a colored label to each key to match the hall.|prevent confusion
Yas|kitchen|breakfast|a blender|She had little time before school. A blender helped her make a fruit drink in seconds.|save time
Dan|beach|sun safety|a hat|He planned to walk at noon. He packed a hat with a wide edge to shade his face.|avoid direct sunlight
Lily|farm|fresh food|a box|Her family had more apples than they could eat. She packed a box for the neighbors.|share fruit
Navid|camp|running|a bell|The runners needed a clear signal to start. He rang a bell at the beginning of each race.|signal the start
Iris|festival|handmade gifts|a bag|Her friend ordered a glass bird. She lined a bag with soft cloth before carrying it home.|avoid breaking the gift
Ali|shop|wooden toys|a ruler|He needed two wheels of exactly the same size. He used a ruler before cutting the wood.|measure the pieces
Pari|village|local traditions|a recorder|Older villagers knew songs that few children remembered. She used a recorder to save the music.|preserve old songs
Max|college|sculpture|a model|His team wanted to test a design before buying stone. He made a model with cheap paper.|try an idea first"""
stories=[r.split('|') for r in stories.splitlines()]
for i,(name,loc,subject,tool,detail,goal) in enumerate(stories):
 audio=i>=18;l=(i-18)//4+1 if audio else i//6+1
 text=f'{name} gave a short talk at the {loc} about {subject}. {detail}'
 def ask(question,col,why):
  key=stories[i][col]
  add(l,8 if audio else 4,'listening' if audio else 'reading',(name+' · ' if audio else text+'\n\n')+question,key,why+' '+key+'؛ '+detail,other([x[col] for x in stories],i),**({'audioRef':text} if audio else {}))
 ask('Where did the talk take place?',1,'مکان پس از at the آمده است.')
 ask('Who gave the talk at the '+loc+'?',0,'نام گوینده در آغاز گزارش آمده است.')
 ask('What was the main topic?',2,'بعد از about موضوع معرفی می‌شود.')
 ask('Which object was used?',3,'وسیله‌ای که در متن به کار رفته است را پیدا کن.')
 ask('What was the likely purpose of using '+tool+'?',5,'از مسئلهٔ مطرح‌شده و راه‌حل می‌توان هدف را استنباط کرد.')
mixed="""Iran|Persian|France|French|Japan|Japanese|Italy|Italian|Brazil|Portuguese
What is your first language?|Persian.|Can you read English?|Yes, I can.|How many languages do you speak?|Two.|Where is the speaker from?|Italy.|How much is the blue book?|Five dollars.
13|thirTEEN|30|THIRty|14|fourTEEN|40|FORty|16|sixTEEN
a loaf of|bread|a glass of|milk|a kilo of|rice|a piece of|advice|a bottle of|water
sleeping enough|rest|cycling|exercise|eating fruit|nutrition|taking a deep breath|relaxation|washing hands|hygiene
Have you ever run a race?|Yes, twice.|How often do you swim?|Every Friday.|Why do you walk to school?|To stay active.|When did you start?|Last winter.|Who exercises with you?|My cousin.
Please switch OFF the light.|off|Write DOWN the address.|down|Wake UP now.|up|Go BACK home.|back|Put ON your shoes.|on
they / eat|have eaten|she / take|has taken|I / run|have run|we / swim|have swum|he / go|has gone
a potter|clay|a painter|paint|a weaver|thread|a photographer|camera|a musician|instrument
What is this cup made of?|Clay.|Who painted it?|A local artist.|How much does it cost?|Ten dollars.|Can I pay by card?|Yes, you can.|Where was it made?|In Shiraz.
If you call|I will answer|If it rains|we will stay dry indoors|If you get lost|the guide will show you the way|If the shop closes|we will return tomorrow|If the vase breaks|we will glue the pieces
paint|painted|break|broken|draw|drawn|sell|sold|choose|chosen"""
prompts=['Main national language of','Choose the reply','Read the number in isolation. Which spelling marks the usual stress?','Choose a matching expression from the shopping lesson','Which idea is most directly linked to','Choose the reply','Which particle is highlighted?','Use the present perfect','Choose the typical material or tool for','Choose the reply','Match the condition to its most relevant result','Give the past participle']
for j,row in enumerate(mixed.splitlines()):
 a=row.split('|')
 for i in range(0,10,2):
  opts=a[1::2];opts.remove(a[i+1])
  if j==3:opts=[['advice','water','milk'],['advice','bread','rice'],['water','advice','milk'],['rice','milk','water'],['advice','bread','rice']][i//2]
  add(j//4+1,[1,2,9,11][j%4],'mixed',prompts[j]+': '+a[i],a[i+1],['این دو در این موضوع به هم مربوط‌اند.','پاسخ باید متناسب با نوع پرسش و اطلاعات خواسته‌شده باشد.','برای خواندن، بخش برجسته یا مرز دو عبارت را پیدا کن.','صورت عبارت را با واژه و ساختار جمله تطبیق بده.'][j%4]+' '+a[i]+' → '+a[i+1],opts[:3])
assert len(bank)==600
for i,q in enumerate(bank):
 if q['category']=='grammar' and q['topicId']=='v2-3-6':
  v,part,past,obj=verbs.splitlines()[(i-240)//3].split(' ',3)
  q.update(stem=f'First conditional: If Mina ___ {obj}, I will be happy. ({v})',correctAnswer={'see':'sees','take':'takes','do':'does','go':'goes','teach':'teaches'}.get(v,v[:-1]+'ies' if v.endswith('y') and v[-2] not in 'aeiou' else v+'s'),explanationFa='در بند شرط، فاعل سوم شخص مفرد است. فعل حال ساده باید شناسهٔ سوم شخص بگیرد. will در بند نتیجه است.')
  q['options']=[q['correctAnswer'],v,'will '+v,'to '+v];random.shuffle(q['options'])
 if q['type']=='order':q['acceptedVariants']=[q['correctAnswer'].rstrip('.')]
# The second vocabulary objective is word relations, independent of the illustrated dictionary entry.
relations=[
[('small','little','کوچک'),('begin','start','شروع کردن'),('quick','fast','سریع'),('difficult','hard','دشوار'),('silent','quiet','ساکت')],
[('healthy','unhealthy','ناسالم'),('usual','unusual','غیرمعمول'),('happy','unhappy','ناراضی'),('active','inactive','غیرفعال'),('possible','impossible','ناممکن')],
[('ancient','modern','امروزی'),('soft','hard','سخت'),('cheap','expensive','گران'),('light','heavy','سنگین'),('wide','narrow','باریک')]]
contexts=[
['We need a ___ bag, not a large one.','When will the classes ___?','The train is very ___; it takes only ten minutes.','The final puzzle was ___ to solve.','The gallery was ___; nobody spoke.'],
['Skipping meals can be an ___ habit.','The desert had an ___ amount of rain this year.','He was ___ about losing the race.','After her injury she was physically ___.','Finishing a week of work in one second is ___.'],
['The gallery shows both ancient and ___ designs.','The soft clay became ___ after drying.','The small print was cheap but the original was ___.','This bag looks light, but it is actually ___.','The road is wide at first and then becomes ___.']]
for l,pack in enumerate(relations):
 for j,(a,b,fa) in enumerate(pack):
  offset=l*50+(5+j)*5
  mode=['synonym','negative form','opposite'][l]
  why=f'{a} و {b} '+['در این کاربرد مترادف‌اند.','با افزودن پیشوند منفی رابطهٔ معنایی متضاد دارند.','در این بافت متضادند.'][l]+' '+b+' یعنی «'+fa+'».'
  wrong=[r[1] for r in pack if r[1]!=b][:3]
  for k,(stem,key,opts,kind) in enumerate([
    (f'Choose the {mode} of {a}.',b,wrong,'choice'),
    (contexts[l][j]+f' ({mode} of {a})',b,[],'blank'),
    (f'Is “{wrong[0] if j%2 else b}” a {mode} of “{a}”?','False' if j%2 else 'True',['True' if j%2 else 'False'],'boolean'),
    (f'Match «{fa}» to the {mode} in the pair starting with {a}.',b,wrong,'match')]):
   random.shuffle(opts)
   q=bank[offset+k+1]
   q.update(stem=stem,correctAnswer=key,options=random.sample([key]+opts,len(opts)+1) if opts else [],explanationFa=why,type=kind)
for i,n in enumerate(nums):
 j=180+i*2
 thing=['paper bags','train tickets','new dictionaries','lunch boxes','English letters','classrooms','chairs','runners','village schools','maps','library cards','visitors','bus stops','ceramic tiles','kilograms of clay'][i]
 bank[j]['stem']=f'Write the quantity in words: {vals[i]} {thing}. Give only the number word.'
 bank[j+1]['stem']=f'The report mentions {n} thousand {thing}. Enter the quantity in digits, without commas.'
for i in range(12):
 j=480+i*5
 name,loc,subject,tool,detail,goal=stories[i+18]
 bank[j+1].update(stem=f'Listen for the speaker at the {loc}. Did {name if i%2 else stories[(i+2)%12+18][0]} give the talk?',correctAnswer='True' if i%2 else 'False',options=['True','False'],type='boolean',explanationFa=f'نام گوینده در آغاز فایل {name} است.')
 bank[j]['stem']=f'Listen to the report about {subject}. Which location did {name} mention?'
 bank[j+2]['stem']=f'What did {name} speak about at the {loc}?'
 bank[j+3]['stem']=f'Identify the object in the {subject} report by {name}.'
 bank[j+4]['stem']=f'Why did {name} use {tool} in this situation?'
for i in range(5):
 j=330+3*i
 q=bank[j]
 answer=q['correctAnswer']
 q.update(stem='Correct the word order. Start with the name: '+answer.split()[0]+' '+' '.join(answer[:-1].split()[2:])+' '+answer.split()[1]+'.',type='correct')
for i in range(3):
 for j in range(2):
  q=bank[330+(19-j)*3+i]
  ans=q['correctAnswer']
  example=[ans,['We talked about building a bridge.','I talked about teaching French.'][j],['They decided to build a bridge.','I decided to teach French.'][j]][i]
  goal=['a simple past sentence','a gerund after a preposition','an infinitive after decide'][i]
  q.update(type='open',stem='Write '+goal+' about '+['building a bridge','teaching French'][j]+'.',correctAnswer=example,acceptedVariants=[],rubric='یک امتیاز در صورت رعایت ساختار خواسته‌شده، ارتباط با موضوع و کامل بودن جمله. جملهٔ نمونه تنها پاسخ ممکن نیست.',explanationFa='خودارزیابی: جمله را با نمونه مقایسه کن. فاعل و فعل باید هماهنگ باشند و ساختار خواسته‌شده در جمله به کار رفته باشد.')
for q in bank:
 if q['topicId']=='v2-1-11':
  q['stem']=q['stem'].replace('Choose a matching expression from the shopping lesson: ','Complete: ')
  if q['correctAnswer']=='rice':q['options']=['rice','advice','news','information']
  if q['correctAnswer']=='water':q['options']=['water','advice','news','information']
 if q['topicId']=='v2-1-9':q['stem']=q['stem'].replace('Read the number in isolation. Which spelling marks the usual stress?','Isolated number stress')
 if q['topicId']=='v2-3-1':q['stem']=q['stem'].replace('Choose the typical material or tool for','Tool or material for')
 if q['topicId']=='v2-1-3' or q['topicId']=='v2-2-3' or q['topicId']=='v2-3-3':
  if q['stem'].startswith('Match the sound'):q['stem']='IPA → '+q['stem'].split('/')[1]
  if q['stem'].startswith('Complete this phrase'):q['stem']='Word family: '+q['stem'].split('related to ')[1]
 if q['category']=='listening' and q['correctAnswer'] not in ['True','False']:
  q['explanationFa']='پاسخ با سرنخ‌های گزارش صوتی تطبیق دارد. '+q['correctAnswer']+' — '+q['audioRef']
verbinfo="""دیدن siː
گرفتن teɪk
ساختن meɪk
نوشتن raɪt
خوردن iːt
نوشیدن drɪŋk
صحبت‌کردن spiːk
آوردن brɪŋ
انتخاب‌کردن tʃuːz
یافتن faɪnd
فراموش‌کردن fəˈɡet
دادن ɡɪv
شنیدن hɪə
خریدن baɪ
خواندن riːd
کشیدن drɔː
فرستادن send
شناکردن swɪm
تدریس‌کردن tiːtʃ
ساختن bɪld
شکستن breɪk
پوشیدن weə
فروختن sel
ملاقات‌کردن miːt
بردن wɪn
آوازخواندن sɪŋ
سوارشدن raɪd
انجام‌دادن duː
رنگ‌کردن peɪnt
تمام‌کردن ˈfɪnɪʃ"""
for i,r in enumerate(verbs.splitlines()):
 v,part,past,obj=r.split(' ',3);meaning,ipa=verbinfo.splitlines()[i].split()
 bank[240+3*i].update(lemma=v,meaning=meaning,ipa='/'+ipa+'/',pos='verb',example=f'I want to {v} {obj}.',teaching=f'{v} · {past} · {part}')
for i,(w,ipa,fa,ex) in enumerate([
('small','smɔːl','کوچک','Our town is small.'),('simple','ˈsɪmpl','ساده','Use a simple example.'),('quick','kwɪk','سریع','We had a quick chat.'),('difficult','ˈdɪfɪkəlt','دشوار','This exercise is difficult.'),('silent','ˈsaɪlənt','ساکت','The room was silent.'),
('healthy','ˈhelθi','سالم','We ordered a healthy lunch.'),('usual','ˈjuːʒuəl','معمول','She took her usual walk.'),('happy','ˈhæpi','خوشحال','He looks happy today.'),('active','ˈæktɪv','فعال','My grandparents are active.'),('possible','ˈpɒsəbl','ممکن','Another visit is possible.'),
('ancient','ˈeɪnʃənt','باستانی','They found an ancient vase.'),('soft','sɒft','نرم','This wool feels soft.'),('cheap','tʃiːp','ارزان','We bought a cheap frame.'),('light','laɪt','سبک','The new bag is light.'),('wide','waɪd','پهن','The gate is wide.')]):
 q=bank[26+(i//5)*50+i%5*5]
 q.update(lemma=w,meaning=fa,ipa='/'+ipa+'/',pos='adjective',example=ex,teaching='simple · simply' if i==1 else w+' · '+q['correctAnswer'])
levels=['basic']*180+['medium']*270+['advanced']*150
for q in sorted(bank,key=lambda q:(q['type']=='order' or 'likely purpose' in q['stem'],not q['options'],len(q['stem']))):q['difficulty']=levels.pop(0)
for q in bank:
 if q['category']=='listening':
  text=q.pop('audioRef')
  q['category']='reading'
  q['stem']=text+'\n'+q['stem'].split('. ')[-1]
  q['explanationFa']=q['explanationFa'].replace('گزارش صوتی','متن').replace('آغاز فایل','آغاز متن')
json.dump(bank,open('bank.json','w'),ensure_ascii=False,indent=1)
print(collections.Counter(q['category'] for q in bank),len(set(q['stem'] for q in bank)))
import runpy;runpy.run_path("build-tools/picture-bank.py")

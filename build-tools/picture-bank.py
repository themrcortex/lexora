import json
from pathlib import Path
lines="""book|کتاب|I read a book|من یک کتاب می‌خوانم|read به معنی خواندن است. a قبل از اسم مفرد book می‌آید.
pencil|مداد|I need a pencil|من به یک مداد نیاز دارم|در انگلیسی بعد از need مفعول را مستقیم می‌آوریم.
bag|کیف|My bag is blue|کیف من آبی است|My قبل از اسم می‌آید و blue پس از فعل is ویژگی کیف را بیان می‌کند.
letter|نامه|She writes a letter|او یک نامه می‌نویسد|فاعل She است. به همین دلیل write در حال ساده s می‌گیرد.
globe|کرهٔ جغرافیایی|This globe is small|این کرهٔ جغرافیایی کوچک است|برای اشاره به یک شیء نزدیک از This استفاده می‌کنیم.
clock|ساعت دیواری|The clock is new|ساعت دیواری نو است|clock با watch که ساعت مچی است فرق دارد. صفت new بعد از is می‌آید.
water|آب|We drink water|ما آب می‌نوشیم|water در این کاربرد غیرقابل‌شمارش است و a نمی‌گیرد.
apple|سیب|He eats an apple|او یک سیب می‌خورد|چون apple با صدای واکه شروع می‌شود از an استفاده می‌کنیم.
bread|نان|They buy fresh bread|آن‌ها نان تازه می‌خرند|صفت fresh قبل از bread می‌آید. برای bread در این معنا از a استفاده نمی‌شود.
milk|شیر خوراکی|I like cold milk|من شیر سرد دوست دارم|cold صفت است و قبل از milk می‌آید.
heart|قلب|Exercise helps your heart|ورزش به قلبت کمک می‌کند|Exercise در اینجا مفرد است و helps با آن هماهنگ می‌شود.
bike|دوچرخه|I ride my bike|من دوچرخه‌ام را می‌رانم|برای راندن دوچرخه فعل ride به کار می‌رود.
carpet|فرش|They sell carpets|آن‌ها فرش می‌فروشند|carpet قابل‌شمارش است. برای اشاره به فرش‌ها به طور کلی صورت جمع می‌آید.
brush|قلم‌مو|I use a brush|من از یک قلم‌مو استفاده می‌کنم|بعد از use مفعول مستقیم می‌آید و نیازی به حرف اضافه نیست.
vase|گلدان|She made this vase|او این گلدان را ساخت|made شکل گذشتهٔ make است. this قبل از اسم مفرد می‌آید.
drum|طبل|He plays the drum|او طبل می‌نوازد|برای نواختن ساز از play استفاده می‌کنیم. برای He به آن s اضافه می‌شود.
painting|تابلوی نقاشی|This painting is beautiful|این تابلو زیباست|painting اینجا نام یک اثر است. beautiful بعد از is می‌آید.
gift|هدیه|We bought a gift|ما یک هدیه خریدیم|bought شکل گذشتهٔ بی‌قاعدهٔ buy است."""
bank=[q for q in json.load(open('bank.json')) if not q['id'].startswith('qScene')]
data=[s.split('|') for s in lines.splitlines()]
for i,(k,fa,en,phrase,tip) in enumerate(data):
 lesson=i//6+1
 assert Path('public/art/'+k+'.svg').exists()
 words=[data[i//6*6+(i+j)%6][0] for j in range(4)]
 for mode in ['Pic','Build']:
  pic=mode=='Pic'
  bank.append(dict(id='qScene'+mode+k,lesson=str(lesson),topicId=f'v2-{lesson}-'+('3' if pic else '10'),category='vocabulary' if pic else 'writing',stem=('تصویر «'+fa+'» را پیدا کن.' if pic else 'با این واژه‌ها جمله بساز.\n'+phrase),correctAnswer=k if pic else en,options=words if pic else [],acceptedVariants=[],type='choice' if pic else 'order',difficulty='basic' if pic else 'medium',reviewStatus='author',sourceRefs=[],maxScore=1,explanationFa=(f'{k} یعنی {fa}. {en}. ' if pic else '')+tip))
json.dump(bank,open('bank.json','w'),ensure_ascii=False,indent=1)

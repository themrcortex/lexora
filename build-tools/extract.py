import fitz,re,sys,json,collections,unicodedata
books=[];words=collections.defaultdict(list);links=[]
for j,path in enumerate(sys.argv[1:]):
 d=fitz.open(path);assert len(d)==[112,64][j];pages=[]
 for p in d:
  n=p.number+1
  txt=unicodedata.normalize("NFKC",p.get_text()).replace('\u200c','').replace('\u200a','')
  pages.append(txt)
  for a in p.get_links():
   if '111230-' in a.get('uri',''):links.append([n,a['uri']])
  if not (15<=n<=107 if j==0 else 8<=n<=59):continue
  for w in set(re.findall("[a-z]+(?:[’'][a-z]+)?",txt.lower().replace("l e s s o n",""))):
   if len(w)>1 or w in ('a','i'):words[w].append(n+200*j)
 books.append(pages)
json.dump(books,open('../shared/downloads/Lexora-books.json','w'),ensure_ascii=False)
json.dump(dict(sorted(words.items())),open('src/content/words.json','w'))
json.dump(links,open('src/content/media.json','w'))
print(len(words),len(links))

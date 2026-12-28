import espeakng_loader as e,ctypes as c,json,os,wave
lib=e.load_library();sr=lib.espeak_Initialize(2,0,os.path.dirname(e.get_data_path()).encode(),0)
assert sr>0 and lib.espeak_SetVoiceByName(b'en-us')==0
lib.espeak_SetParameter(1,138,0)
@c.CFUNCTYPE(c.c_int,c.c_void_p,c.c_int,c.c_void_p)
def cb(buf,n,ev):
 if buf and n:out.writeframes(c.string_at(buf,n*2))
 return 0
lib.espeak_SetSynthCallback(cb)
os.makedirs('public/speech',exist_ok=True)
data={}
for q in json.load(open('bank.json')):
 if q['topicId'].endswith('-2'):data[q['stem'].split(': ')[-1]]=q['id']+'-dialog'
 for key in ['audioRef','lemma','example']:
  if key in q:data[q[key]]=q['id']+'-'+key
for i,t in enumerate(['thirteen, thirty, fourteen, forty, fifteen, fifty','Please turn off the light. Wake up now.','If you call, I will answer.']):data[t]='stress'+str(i)
for key,pos in [("readers",5),("dialogs",3)]:
 for i,row in enumerate(json.load(open("src/content/"+key+".json"))):data[row[pos]]=key+str(i)
for t,name in data.items():
 with wave.open('public/speech/'+name+'.wav','wb') as out:
  out.setparams((1,2,sr,0,'NONE',''));a=t.encode();assert lib.espeak_Synth(a,len(a)+1,0,1,0,1,None,None)==0
json.dump(data,open('src/content/speech.json','w'))

exec(open('build-tools/clay.py').read().split("for n in modes+")[0])
s.cycles.samples=10
for n in ['horizon','scholar','champion','planner']:
 for o in list(s.objects):
  if o.type not in ['CAMERA','LIGHT']:b.data.objects.remove(o,do_unlink=True)
 lexi('reading' if n=='scholar' else 'welcome' if n=='champion' else 'idle')
 if n=='horizon':
  ball(Y,1.67,.6,1.38,.49)
  for k in [-1,1]:
   for i in range(3):ball(W,k*(1.46+i*.4),.15,-.68+k*.35,.43,.33,.32 if i!=1 else .53)
   ball(M,k*1.72,.45,-1.47,.96,.58,.72)
 elif n=='scholar':
  for k in [-1,1]:
   box(B if k==1 else Y,k*1.78,-.3,k*.6,.9,.42,.9,.18,k*.2)
   label(W,'A' if k==1 else 'B',k*1.78,-.58,k*.6,.65)
  star(-1.7,-.25,1.15,.42)
 elif n=='champion':
  for k in [-1,1]:loop(Y,k*.43,-1,-.38,.26,.085)
  ball(Y,0,-1,-.4,.53,.42,.54);box(Y,0,-1,-.95,.26,.22,.52);box(T,0,-1,-1.18,.92,.6,.22);star(0,-1.42,-.33,.25,W)
 else:
  book(0,-1,-.65,M)
  box(Y,1.55,-.65,.24,.31,.33,2.1,.09,.38);star(-1.73,0,.7,.5,P)
  for i in range(3):ball([Y,V,M][i],-1.6+i*.13,-.1,-.07-i*.33,.11)
 cam.data.ortho_scale=5.5;s.render.resolution_x=660;s.render.resolution_y=540
 s.render.filepath=os.path.abspath('public/clay/'+n+'.webp');b.ops.render.render(write_still=True)

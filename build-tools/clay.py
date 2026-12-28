import bpy as b,math as m,os
from mathutils import Vector
b.ops.wm.read_factory_settings(use_empty=True)
s=b.context.scene;s.render.engine='CYCLES';s.cycles.samples=14;s.cycles.use_denoising=False;s.cycles.max_bounces=4
s.render.film_transparent=True;s.render.image_settings.file_format='WEBP';s.render.image_settings.color_mode='RGBA';s.render.image_settings.quality=94
s.view_settings.view_transform='Khronos PBR Neutral'
s.world=b.data.worlds.new('Studio');s.world.color=(.52,.47,.59)
def aim(o):o.rotation_euler=(-o.location).to_track_quat('-Z','Y').to_euler()
b.ops.object.camera_add(location=(2,-12,3.8));cam=b.context.object;s.camera=cam;cam.data.type='ORTHO';aim(cam)
for loc,power,size in [((-4,-5,7),700,5),((4,2,5),800,4),((4,-6,1),220,5)]:
 b.ops.object.light_add(type='AREA',location=loc);l=b.context.object;l.data.energy=power;l.data.shape='DISK';l.data.size=size;aim(l)
def mat(c):
 a=b.data.materials.new(c);a.diffuse_color=tuple((int(c[i:i+2],16)/255)**2.2 for i in [0,2,4])+(1,);a.roughness=.54;return a
V,L,M,P,Y,W,B,K,C,G,T=map(mat,'7351ed b398ff 30d9af ff668c ffb830 fff8ed 4098fc 241844 ff7543 197f85 5834b8'.split())
def finish(o,c):o.data.materials.append(c);return o
def ball(c,x,y,z,w,h=None,d=None,a=0):
 b.ops.mesh.primitive_uv_sphere_add(segments=48,ring_count=32,location=(x,y,z));o=b.context.object;o.scale=(w,h or w,d or w);o.rotation_euler.y=a;b.ops.object.shade_smooth();return finish(o,c)
def box(c,x,y,z,w,h,d,r=.12,a=0):
 b.ops.mesh.primitive_cube_add(size=1,location=(x,y,z));o=b.context.object;o.dimensions=(w,h,d);b.ops.object.transform_apply(location=False,rotation=False,scale=True);o.rotation_euler.y=a
 v=o.modifiers.new('Round','BEVEL');v.width=r;v.segments=8;v.harden_normals=True;o.modifiers.new('soft','WEIGHTED_NORMAL');return finish(o,c)
def loop(c,x,y,z,r,w):
 b.ops.mesh.primitive_torus_add(major_radius=r,minor_radius=w,major_segments=64,minor_segments=20,location=(x,y,z),rotation=(m.pi/2,0,0));b.ops.object.shade_smooth();return finish(b.context.object,c)
def line(c,points,w):
 d=b.data.curves.new('pipe','CURVE');d.dimensions='3D';d.bevel_depth=w;d.bevel_resolution=5;u=d.splines.new('BEZIER');u.bezier_points.add(len(points)-1)
 for p,co in zip(u.bezier_points,points):p.co=co;p.handle_left_type=p.handle_right_type='AUTO'
 o=b.data.objects.new('arc',d);s.collection.objects.link(o);finish(o,c)
 for p in (points[0],points[-1]):ball(c,*p,w)
def label(c,text,x,y,z,size):
 b.ops.object.text_add(location=(x,y,z),rotation=(m.pi/2,0,0));o=b.context.object;d=o.data;d.body=text;d.align_x='CENTER';d.align_y='CENTER';d.size=size;d.extrude=.034;d.bevel_depth=.022;d.bevel_resolution=5;finish(o,c)
def star(x,y,z,r,c=Y):
 for i in range(5):
  a=i*m.pi*.4;ball(c,x+r*.35*m.sin(a),y,z+r*.35*m.cos(a),r*.35,r*.26,r*.63,a)
 ball(c,x,y,z,r*.55,r*.33,r*.55)
def book(x,y,z,c):
 for k in (-1,1):
  box(c,x+k*.54,y,z,1.23,.52,1.55,.14,-k*.12)
  box(W,x+k*.53,y-.16,z+.04,1.06,.4,1.35,.1,-k*.12)
  for j in range(3):box(L,x+k*.54,y-.37,z+.32-j*.23,.67,.06,.07,.03,-k*.12)
 box(P,x+.77,y-.4,z+.54,.16,.09,.59,.04,-.12)
def headphones(x,y,z,c):
 line(c,[(x-.98,y,z),(x-.84,y,z+.84),(x,y,z+1.26),(x+.84,y,z+.84),(x+.98,y,z)],.145)
 for k in [-1,1]:
  ball(T,x+k*.91,y,z,.26,.45,.53);ball(c,x+k*1.1,y,z,.24,.41,.46)
def lexi(mode):
 ball(V,0,0,-.52,.94,.76,.93);ball(W,0,-.47,-.54,.71,.38,.77)
 for k in [-1,1]:
  ball(Y,k*.55,-.4,-1.23,.42,.55,.24)
  wave=k==-1 and mode in ['welcome','success','encouragement'];ball(V,k*1.02,-.16,.06 if wave else -.62,.31,.33,.68,.67 if wave else k*-.52)
 ball(V,0,0,.61,1.24,.98,1.11)
 for k in [-1,1]:
  ball(W,k*.36,-.62,.52,.71,.42,.79)
  x=k*.47
  if mode in ['rest','success']:line(K,[(x-.13,-1.04,.59),(x,-1.06,.65),(x+.13,-1.04,.59)],.039)
  else:
   ball(K,x,-1.035,.63,.124,.084,.173);ball(W,x-.03,-1.11,.7,.04)
  ball(P,k*.72,-.99,.34,.155,.05,.083)
 ball(C,0,-1.07,.3,.2,.17,.13);ball(Y,0,-1.11,.37,.24,.2,.13)
 headphones(0,.15,.51,M)
 for k in [-1,1]:ball(M,k*1.23,-.1,.53,.27,.54,.56);ball(G,k*1.38,-.16,.54,.15,.4,.36)
 ball(V,-.13,0,1.7,.16,.13,.34,-.6)
 if mode=='reading':book(0,-1.18,-.62,P)
 elif mode=='thinking':label(Y,'?',-1.6,-.2,1.2,1.15)
 elif mode=='listening':label(Y,'♪',-1.65,-.2,1.1,1)
 elif mode=='rest':label(L,'Z',-1.6,-.2,1.3,.8)
 else:star(.03,-.89,-.53,.39)
 if mode in ['welcome','success','encouragement']:
  star(-1.78,-.24,1.11,.42);star(1.7,-.3,-.56,.33,P)
  ball(Y,1.63,0,1.22,.14);ball(M,-1.66,0,-.87,.17)
 if mode=='success':star(0,0,2,.48)
def model(n):
 if n in modes:lexi(n)
 elif n in ['reading','dictionary']:book(0,0,0,V if n=='reading' else M)
 elif n in ['listening','pronunciation']:headphones(0,0,-.38,M if n=='listening' else P);label(V,'♪' if n=='listening' else 'A',0,-.35,-.18,.85)
 elif n in ['focus','settings','missions']:
  c={'focus':P,'settings':L,'missions':C}[n];ball(c,0,0,0,1.16,.51,1.16);loop(c,0,-.33,0,.94,.18);ball(W,0,-.32,0,.94,.26,.94)
  if n=='focus':box(Y,0,0,1.16,.59,.43,.33);line(K,[(0,-.62,.6),(0,-.64,0),(.46,-.62,-.18)],.075)
  elif n=='settings':
   for j in range(8):
    a=j*m.pi/4;box(c,1.15*m.sin(a),0,1.15*m.cos(a),.45,.49,.5,.13,a)
   ball(T,0,-.52,0,.54,.26,.54)
  else:loop(C,0,-.58,0,.54,.11);ball(C,0,-.61,0,.24)
 elif n in ['statistics','path']:
  for j in range(3):box([M,V,Y][j],(j-1)*.84,0,-.6+j*.35,.8,.86,1+j*.68,.2)
  if n=='path':star(.82,0,1.24,.37)
 elif n in ['achievements','XP','success','streak','completion']:
  if n=='achievements':
   for k in [-1,1]:loop(Y,k*.72,0,.51,.42,.11)
   ball(Y,0,0,.44,.84,.74,.86);box(Y,0,0,-.52,.35,.4,.86);box(V,0,0,-.98,1.44,.86,.43);star(0,-.77,.5,.44,W)
  elif n=='success':star(0,0,0,1.47);ball(K,-.29,-.47,.05,.083);ball(K,.29,-.47,.05,.083);line(K,[(-.13,-.51,-.08),(0,-.51,-.15),(.13,-.51,-.08)],.035)
  else:
   c={'XP':Y,'streak':C,'completion':M}[n];ball(c,0,0,0,1.13,.46,1.13);loop(c,0,-.29,0,.94,.14)
   if n=='completion':line(W,[(-.54,-.54,0),(-.21,-.54,-.37),(.56,-.54,.41)],.14)
   else:label(W,'XP' if n=='XP' else '7',0,-.52,0,.93)
 elif n=='games':
  box(V,0,0,0,2.64,.95,1.52,.47);box(W,-.65,-.53,0,.73,.18,.22);box(W,-.65,-.53,0,.22,.18,.73)
  for i,c in enumerate([M,P]):ball(c,.42+.4*i,-.5,-.17+i*.34,.19)
 elif n=='grammar':
  for i,c in enumerate([B,M,P]):
   x=[-.62,.62,0][i];z=[-.51,-.51,.64][i];box(c,x,0,z,1.21,.97,1.16,.2);label(W,'BCA'[i],x,-.55,z,.84)
 elif n in ['conversation','offline']:
  for i,c in enumerate([L,M]):
   x=(.5-i)*1.05;z=.42-i*.74;box(c,x,-i*.58,z,1.74,.61,1.23,.3);ball(c,x+.38,-i*.58,z-.54,.22)
   label(W,['Hi','...'][i] if n=='conversation' else ['!','?'][i],x,-i*.58-.33,z,.7)
 else:
  c={'notes':Y,'flashcards':V,'exams':B,'errors':P,'writing':M,'empty':L,'onboarding':C,'vocabulary':V}[n]
  box(c,-.22,.22,.09,1.78,.51,2.28,.19,-.24);box(W,.15,-.15,0,1.77,.42,2.14,.15,.11)
  if n in ['writing','notes','exams']:
   for j in range(4):box(c,.1,-.4,.53-j*.32,1.13,.093,.12,.04)
   if n=='writing':box(Y,.89,-.55,0,.34,.38,2.46,.11,.44)
   else:box(c,0,-.39,1,.96,.29,.41)
  else:label(c,{'flashcards':'A','vocabulary':'Aa','errors':'!','empty':'?','onboarding':'Hi'}[n],.15,-.44,0,1.06)
modes='welcome idle thinking reading-lexi listening-lexi success-lexi encouragement rest'.split()
for n in modes+'grammar vocabulary reading writing listening conversation dictionary flashcards exams focus statistics achievements notes errors settings missions XP streak success empty onboarding offline completion path games pronunciation'.split():
 for o in list(s.objects):
  if o.type not in ['CAMERA','LIGHT']:b.data.objects.remove(o,do_unlink=True)
 if n in modes:lexi(n.split('-')[0])
 else:model(n)
 cam.data.ortho_scale=4.8 if n in modes else 3.27
 s.render.resolution_x=s.render.resolution_y=640 if n in modes else 320
 s.render.filepath=os.path.abspath('public/clay/'+n+'.webp');b.ops.render.render(write_still=True)

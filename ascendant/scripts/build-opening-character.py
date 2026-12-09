"""Blender 4.3 offline build. Original clothed opening rig, CC0 anatomical surfaces.
Run: blender -b --python scripts/build-opening-character.py
No generation service, third-party code or unlicensed character is used.
"""
import bpy, json, math, pathlib, random, struct
from mathutils import Vector, Matrix, Quaternion

ROOT = pathlib.Path(__file__).resolve().parents[2]
SOURCE = json.loads((ROOT/'source-assets/visual-rebirth/character-surface.json').read_text())
OUT = ROOT/'ascendant/assets/characters'; OUT.mkdir(exist_ok=True)
random.seed(2204)
bpy.ops.object.select_all(action='SELECT'); bpy.ops.object.delete(use_global=False)
def B(p): return Vector((p[0],-p[2],p[1]))
def E(p): return Vector((p[0],p[2],-p[1]))
def mix(a,b,t): return Vector(a).lerp(Vector(b),t)
def mat(name,color,rough=.8,metal=0,texture=None):
    m=bpy.data.materials.new(name);m.use_nodes=True;p=m.node_tree.nodes.get('Principled BSDF');p.inputs['Base Color'].default_value=(*color,1);p.inputs['Roughness'].default_value=rough;p.inputs['Metallic'].default_value=metal
    if texture:
        image=bpy.data.images.load(str(ROOT/'ascendant/assets/art63'/texture));n=m.node_tree.nodes.new('ShaderNodeTexImage');n.image=image;mul=m.node_tree.nodes.new('ShaderNodeMixRGB');mul.blend_type='MULTIPLY';mul.inputs[0].default_value=1;mul.inputs[2].default_value=(*color,1);m.node_tree.links.new(n.outputs['Color'],mul.inputs[1]);m.node_tree.links.new(mul.outputs[0],p.inputs['Base Color'])
    return m
skin=mat('Skin',(0.62,.42,.29),.63);cloth=mat('Hoodie',(0.13,.15,.16),.94,texture='denim-neutral-diffuse.webp');denim=mat('Denim',(.20,.25,.29),.96,texture='denim_fabric-diffuse.webp');hair=mat('BlondHair',(.34,.24,.10),.76);rubber=mat('Shoe',(.065,.072,.075),.92);trim=mat('Stitch',(.50,.47,.38),.85);eyes=mat('Eyes',(.7,.76,.71),.20);iris=mat('Iris',(.12,.20,.17),.27);black=mat('Pupil',(.012,.016,.018),.18)
for m in [skin,hair,eyes,iris]:
    p=m.node_tree.nodes.get('Principled BSDF');n=m.node_tree.nodes.new('ShaderNodeVertexColor');n.layer_name='Tint';m.node_tree.links.new(n.outputs['Color'],p.inputs['Base Color'])

arm=bpy.data.armatures.new('OpeningSkeleton');rig=bpy.data.objects.new('TenkoshiOpeningRig',arm);bpy.context.collection.objects.link(rig);bpy.context.view_layer.objects.active=rig;rig.select_set(True);bpy.ops.object.mode_set(mode='EDIT')
j=SOURCE['joints']['teen'];rest={};parents={}
# Shape variants share the opening skeleton. Align their head and wrist anchors
# before creating morph deltas; whole-body age targets have different heights.
variants={'teen':SOURCE['vertices']['teen']}
for variant in ['adult','female']:
    sj=SOURCE['joints'][variant];out=[]
    for basis,p in zip(variants['teen'],SOURCE['vertices'][variant]):
        hand=abs(basis[0])>.30
        anchor=('joint-l-hand' if basis[0]>0 else 'joint-r-hand') if hand else 'joint-neck'
        end=anchor+'-2' if hand else 'joint-head-2'
        scale=(Vector(j[end])-Vector(j[anchor])).length/(Vector(sj[end])-Vector(sj[anchor])).length
        out.append(list(Vector(j[anchor])+(Vector(p)-Vector(sj[anchor]))*scale))
    variants[variant]=out
def bone(name,a,b,parent=None):
    a=Vector(a);b=Vector(b);bo=arm.edit_bones.new(name);bo.head=B(a);bo.tail=B(b);bo.use_deform=True
    if parent:bo.parent=arm.edit_bones[parent]
    rest[name]=(a,b);parents[name]=parent
bone('Root',[0,0,0],[0,.15,0]);bone('Hips',[0,.87,.015],[0,.99,.02],'Root');bone('Spine',[0,.99,.02],[0,1.16,.025],'Hips');bone('Chest',[0,1.16,.025],[0,1.34,.025],'Spine');bone('Neck',[0,1.34,.025],[0,1.44,.025],'Chest');bone('Head',[0,1.44,.025],[0,1.64,.035],'Neck')
for side,sgn in [('L',1),('R',-1)]:
    prefix='joint-'+side.lower()+'-';a=j[prefix+'shoulder'];b=j[prefix+'elbow'];c=j[prefix+'hand'];d=j[prefix+'hand-2']
    bone('UpperArm'+side,a,b,'Chest');bone('Forearm'+side,b,c,'UpperArm'+side);bone('Hand'+side,c,d,'Forearm'+side)
    bone('Thigh'+side,[sgn*.10,.87,.015],[sgn*.10,.47,.025],'Hips');bone('Calf'+side,[sgn*.10,.47,.025],[sgn*.10,.09,.015],'Thigh'+side);bone('Foot'+side,[sgn*.10,.09,.015],[sgn*.10,.045,.17],'Calf'+side)
bpy.ops.object.mode_set(mode='OBJECT')
objects=[]
def make(name,verts,faces,material,weights,uvs=None,colors=None):
    if material==hair and colors is None:colors=[(.23,.17,.075)]*len(verts)
    mesh=bpy.data.meshes.new(name);mesh.from_pydata([B(p) for p in verts],[],faces);mesh.update();o=bpy.data.objects.new(name,mesh);bpy.context.collection.objects.link(o);o.data.materials.append(material);objects.append(o)
    for f in mesh.polygons:f.use_smooth=True
    if uvs:
        layer=mesh.uv_layers.new(name='UVMap')
        for f,coords in zip(mesh.polygons,uvs):
            for loop,coord in zip(f.loop_indices,coords):layer.data[loop].uv=coord
    else:
        layer=mesh.uv_layers.new(name='UVMap')
        for f in mesh.polygons:
            for loop in f.loop_indices:
                p=verts[mesh.loops[loop].vertex_index];layer.data[loop].uv=(p[0]*5,p[1]*5)
    if colors:
        layer=mesh.color_attributes.new(name='Tint',type='FLOAT_COLOR',domain='POINT')
        for x,color in zip(layer.data,colors):x.color=(*color,1)
    groups={}
    for i,ws in enumerate(weights):
        for n,value in ws.items():
            if n not in groups:groups[n]=o.vertex_groups.new(name=n)
            groups[n].add([i],value,'REPLACE')
    mod=o.modifiers.new('Skin deformation','ARMATURE');mod.object=rig;o.parent=rig
    return o
def torso_weights(p):
    y=p[1]
    if y<.99:return {'Hips':1}
    if y<1.18:
        t=(y-.99)/.19;return {'Spine':1-t,'Chest':t}
    return {'Chest':1}
def segment_weights(p,names):
    distances=[];p=Vector(p)
    for name in names:
        a,b=rest[name];t=max(0,min(1,(p-a).dot(b-a)/(b-a).length_squared));d=(p-(a+(b-a)*t)).length;distances.append((name,1/max(.018,d)**4))
    best=sorted(distances,key=lambda x:-x[1])[:2];total=sum(v for n,v in best);return {n:v/total for n,v in best}

vs=SOURCE['vertices']['teen'];weights=[];colors=[]
for p in vs:
    if abs(p[0])>.30:
        side='L' if p[0]>0 else 'R';weights.append(segment_weights(p,['Forearm'+side,'Hand'+side]))
    else:
        t=max(0,min(1,(p[1]-1.415)/.065));weights.append({'Head':t,'Neck':1-t})
    lip=math.exp(-(p[0]/.025)**4-((p[1]-1.453)/.009)**2)*max(0,min(1,(p[2]-.10)*25));cheek=math.exp(-((abs(p[0])-.05)/.03)**2-((p[1]-1.49)/.025)**2)*max(0,min(1,p[2]*10));colors.append((.64+cheek*.035,.43-lip*.11,.30-lip*.035))
face=make('AnatomicalFaceHands',vs,SOURCE['faces'],skin,weights,SOURCE['uvs'],colors)
face.shape_key_add(name='Basis')
for name,key in [('Mature','adult'),('Feminine','female')]:
    block=face.shape_key_add(name=name)
    for p,target in zip(block.data,variants[key]):p.co=B(target)
blink=face.shape_key_add(name='Blink')
for i,p in enumerate(vs):
    if abs(p[0])>.10:continue
    eye=j['joint-l-eye' if p[0]>0 else 'joint-r-eye'];dx=abs(p[0]-eye[0]);dy=abs(p[1]-eye[1]);
    if dx<.019 and dy<.014 and p[2]>eye[2]:
        q=list(p);strength=max(0,1-(dx/.02)**3)*max(0,1-(dy/.015)**3);q[1]+=(eye[1]-p[1])*strength*.92;q[2]+=.004*strength;blink.data[i].co=B(q)

def loft(name,path,radii,material,weight_fn,segments=24,fold=.0):
    verts=[];faces=[];uv=[];steps=len(path)
    for k,(center,(rx,rz)) in enumerate(zip(path,radii)):
        center=Vector(center)
        if name.startswith('Sleeve'):
            tangent=Vector(path[min(k+1,steps-1)])-Vector(path[max(0,k-1)]);tangent.normalize();u=tangent.cross(Vector((0,0,1))).normalized();v=tangent.cross(u).normalized()
        else:u=Vector((1,0,0));v=Vector((0,0,1))
        for i in range(segments):
            a=i/segments*math.tau;wr=1+fold*math.sin(a*5+k*1.9)*math.sin(k/(steps-1)*math.pi);p=center+u*(math.cos(a)*rx*wr)+v*(math.sin(a)*rz*wr);verts.append(list(p))
            if k<steps-1:
                ni=(i+1)%segments;faces.append([k*segments+i,k*segments+ni,(k+1)*segments+ni,(k+1)*segments+i]);uv.append([[i/segments,k/(steps-1)],[(i+1)/segments,k/(steps-1)],[(i+1)/segments,(k+1)/(steps-1)],[i/segments,(k+1)/(steps-1)]])
    if not name.startswith('Sleeve') and path[-1][1]>path[0][1]:faces=[list(reversed(f)) for f in faces];uv=[list(reversed(f)) for f in uv]
    return make(name,verts,faces,material,[weight_fn(p) for p in verts],uv)
loft('HoodieBody',[[0,y,.025] for y in [.89,.92,.97,1.05,1.15,1.24,1.30,1.34,1.38,1.42]],[(.177,.12),(.181,.12),(.177,.125),(.184,.132),(.191,.126),(.20,.13),(.215,.12),(.207,.103),(.148,.085),(.067,.061)],cloth,torso_weights,40,.045)
loft('JeansWaist',[[0,y,.015] for y in [.85,.89,.93,.955]],[(.180,.112),(.183,.118),(.184,.12),(.182,.118)],denim,lambda p:{'Hips':1},40,.02)
for side,sgn in [('L',1),('R',-1)]:
    names=['UpperArm'+side,'Forearm'+side,'Hand'+side];a,b=rest[names[0]];_,c=rest[names[1]];path=[list(mix(a,b,t)) for t in [0,.2,.45,.7,1]]+[list(mix(b,c,t)) for t in [.2,.4,.6,.8,.90]];radii=[(.074,.075),(.074,.073),(.068,.071),(.067,.069),(.066,.071),(.065,.065),(.060,.061),(.056,.056),(.050,.052),(.047,.048)]
    loft('Sleeve'+side,path,radii,cloth,lambda p,n=names:segment_weights(p,n),24,.07)
    leg_names=['Thigh'+side,'Calf'+side,'Foot'+side];path=[[sgn*(.10+.008*math.sin(t*math.pi)),.91-.81*t,.015+.006*math.sin(t*math.pi)] for t in [0,.05,.12,.22,.35,.45,.5,.55,.62,.72,.82,.92,1]];radii=[(.099,.112),(.105,.115),(.104,.114),(.099,.108),(.092,.100),(.088,.095),(.089,.098),(.087,.097),(.082,.090),(.075,.083),(.068,.076),(.065,.071),(.063,.069)]
    loft('Jeans'+side,path,radii,denim,lambda p,n=leg_names:segment_weights(p,n),28,.055)
    # Curved skate shoes with a distinct midsole, toe cap and heel.
    loft('Shoe'+side,[[sgn*.10,y,.057] for y in [.015,.035,.065,.09,.115,.14]],[(.065,.13),(.066,.133),(.064,.131),(.060,.12),(.052,.09),(.041,.055)],rubber,lambda p,s=side:{'Foot'+s:1},32,.005)
    loft('Sole'+side,[[sgn*.10,y,.057] for y in [.008,.017,.032]],[(.064,.13),(.067,.135),(.067,.134)],trim,lambda p,s=side:{'Foot'+s:1},32,0)

def sphere(name,center,scale,material,bone_name,segments=24,rings=12,color=None):
    verts=[];faces=[]
    for j in range(rings+1):
        phi=math.pi*j/rings
        for i in range(segments):
            a=i/segments*math.tau;verts.append([center[0]+math.sin(phi)*math.cos(a)*scale[0],center[1]+math.cos(phi)*scale[1],center[2]+math.sin(phi)*math.sin(a)*scale[2]])
            if j<rings:faces.append([j*segments+i,j*segments+(i+1)%segments,(j+1)*segments+(i+1)%segments,(j+1)*segments+i])
    return make(name,verts,faces,material,[{bone_name:1} for p in verts],colors=[color or (.74,.78,.72)]*len(verts))
eye_objects=[]
for side in ['L','R']:sphere('ShoulderCap'+side,rest['UpperArm'+side][0],[.084,.080,.085],cloth,'UpperArm'+side,24,12)
for side in ['l','r']:
    center=j['joint-'+side+'-eye'];o=sphere('Eyes_'+side,center,[.0127,.0125,.0126],eyes,'Head',32,16,(.78,.80,.72));eye_objects.append(o)
    center=list(center);center[2]+=.0120;o=sphere('Iris_'+side,center,[.0064,.0064,.0012],iris,'Head',32,12,(.13,.22,.18));eye_objects.append(o)
    center[2]+=.0011;o=sphere('Pupil_'+side,center,[.0027,.0027,.0007],black,'Head',24,10);eye_objects.append(o)
for o in eye_objects:
    side=o.name.rsplit('_',1)[1];anchor='joint-'+side+'-eye'
    o.shape_key_add(name='Basis')
    for name,variant in [('Mature','adult'),('Feminine','female')]:
        sj=SOURCE['joints'][variant]
        scale=(Vector(j['joint-head-2'])-Vector(j['joint-neck'])).length/(Vector(sj['joint-head-2'])-Vector(sj['joint-neck'])).length
        aligned=Vector(j['joint-neck'])+(Vector(sj[anchor])-Vector(sj['joint-neck']))*scale
        offset=B(aligned-Vector(j[anchor]));block=o.shape_key_add(name=name)
        for point in block.data:point.co+=offset

def tube(name,points,radius,material,weight_fn,sides=8):
    verts=[];faces=[]
    for i,p in enumerate(points):
        p=Vector(p);d=Vector(points[min(i+1,len(points)-1)])-Vector(points[max(0,i-1)]);d.normalize();u=d.cross(Vector((0,0,1)))
        if u.length<.01:u=d.cross(Vector((1,0,0)))
        u.normalize();v=d.cross(u).normalized()
        for k in range(sides):
            a=k/sides*math.tau;verts.append(list(p+u*math.cos(a)*radius+v*math.sin(a)*radius))
            if i<len(points)-1:faces.append([i*sides+k,i*sides+(k+1)%sides,(i+1)*sides+(k+1)%sides,(i+1)*sides+k])
    return make(name,verts,faces,material,[weight_fn(p) for p in verts])
# Folded hood, drawstrings, pocket seams and cuff hems are geometry, not painted bars.
loft('Hood',[[0,y,-.02] for y in [1.34,1.37,1.41,1.45,1.48]],[(.095,.09),(.103,.093),(.099,.093),(.083,.078),(.062,.061)],cloth,lambda p:{'Chest':.6,'Neck':.4},32,.04)
for x in [-.043,.043]:tube('Drawstring',[[x,1.405,.085],[x,1.33,.145],[x*.8,1.25,.155]],.003,trim,torso_weights,6)
for x in [-.10,.10]:tube('PocketSeam',[[x,1.06,.146],[x*.65,.98,.151],[0,.97,.153]],.0018,trim,torso_weights,5)
for side,sgn in [('L',1),('R',-1)]:
    tube('TrouserSeam'+side,[[sgn*.19,.89,.025],[sgn*.19,.64,.022],[sgn*.17,.4,.022],[sgn*.16,.12,.022]],.0016,trim,lambda p,s=side:segment_weights(p,['Thigh'+s,'Calf'+s]),5)
    for z in [.02,.055,.085]:tube('Lace'+side,[[sgn*.10-.035,.122,z],[sgn*.10+.035,.122,z+.012]],.0022,trim,lambda p,s=side:{'Foot'+s:1},5)

# Scalp follows the anatomical surface; curved tapered locks give an actual silhouette.
headpoints=[Vector(p) for p in vs if abs(p[0])<.13 and p[1]>1.51]
hc=Vector((0,1.562,.025));hv=[];hf=[];colors=[]
scalp_faces=[f for f in SOURCE['faces'] if all(vs[i][1]>1.545 and (vs[i][2]<.080 or vs[i][1]>1.593) for i in f)];scalp_ids=sorted({i for f in scalp_faces for i in f});scalp_map={a:i for i,a in enumerate(scalp_ids)};scalp_v=[list(hc+(Vector(vs[i])-hc)*1.035+Vector((0,.002,0))) for i in scalp_ids]
scalp=make('HairScalp',scalp_v,[[scalp_map[i] for i in f] for f in scalp_faces],hair,[{'Head':1} for p in scalp_v],colors=[(.29,.205,.085)]*len(scalp_v))
for i in range(160):
    a=i*2.39996;vertical=-.36+random.random()*1.33
    if math.sin(a)>.35 and vertical<.30:continue
    rad=math.sqrt(1-vertical*vertical);root=hc+Vector((math.cos(a)*.086*rad,vertical*.102,math.sin(a)*.089*rad));direction=Vector((math.cos(a)*.55,.30+vertical*.5,math.sin(a)*.5-.15)).normalized();length=.014+random.random()*.028;width=.007+random.random()*.008;u=direction.cross(Vector((0,0,1))).normalized();v=direction.cross(u).normalized();base=len(hv)
    for step in range(5):
        t=step/4;center=root+direction*(length*t)+Vector((0,-t*t*.018,t*t*.012));r=width*(1-t*.93)
        for q in range(5):
            angle=q/5*math.tau;hv.append(list(center+u*math.cos(angle)*r+v*math.sin(angle)*r*.46));colors.append((.30+t*.18,.21+t*.14,.085+t*.07))
            if step<4:hf.append([base+step*5+q,base+step*5+(q+1)%5,base+(step+1)*5+(q+1)%5,base+(step+1)*5+q])
hair_o=make('HairShort',hv,hf,hair,[{'Head':1} for p in hv],colors=colors)
bv=[];bf=[];bc=[];segments=56;rings=15
for j in range(rings+1):
    t=j/rings;y=1.67-t*.29;radius=.095*math.sin(min(1,t*2)*math.pi*.5)
    for i in range(segments):
        a=i/segments*math.tau;front=math.sin(a);yy=y
        if front>.28 and y<1.585:yy=1.585+.008*math.sin(a*4)
        bv.append([math.cos(a)*radius*(1+.025*math.sin(i*2.2)),yy,.012+math.sin(a)*radius*.94]);bc.append((.33+.03*math.sin(a*12),.235,.11))
        if j<rings:bf.append([j*segments+i,(j+1)*segments+i,(j+1)*segments+(i+1)%segments,j*segments+(i+1)%segments])
make('HairBob',bv,bf,hair,[{'Head':1} for p in bv],colors=bc)
# Thin brows conform to the forehead rather than floating spheres.
for sgn in [-1,1]:
    pts=[]
    for i in range(7):
        x=sgn*(.012+i/6*.039);y=1.550+.006*math.sin(i/6*math.pi)-i/6*.004;near=[p[2] for p in vs if abs(p[0]-x)<.012 and abs(p[1]-y)<.01];z=max(near) if near else .126;pts.append([x,y,z+.002])
    tube('Brow',pts,.0023,hair,lambda p:{'Head':1},6)

beard_v=[];beard_f=[];beard_colors=[];beard_sources=[]
for i,p in enumerate(vs):
    if not (1.412<p[1]<1.473 and abs(p[0])<.075 and p[2]>.065):continue
    if random.random()>.63:continue
    base=len(beard_v);width=.0006;length=.002+random.random()*.0016
    for dx,dy in [(-width,0),(width,0),(0,-length)]:beard_v.append([p[0]+dx,p[1]+dy,p[2]+.0011]);beard_sources.append((i,dx,dy));beard_colors.append((.30,.23,.13))
    beard_f.append([base,base+1,base+2])
beard=make('Beard',beard_v,beard_f,hair,[{'Head':1} for p in beard_v],colors=beard_colors);beard.shape_key_add(name='Basis');mature=beard.shape_key_add(name='Mature')
for point,(index,dx,dy) in zip(mature.data,beard_sources):
    p=variants['adult'][index];point.co=B([p[0]+dx,p[1]+dy,p[2]+.0011])

# Merge matching material meshes; retain named eyes/face for blinking and expressions.
for material in [cloth,denim,rubber,trim,hair]:
    candidates=[o for o in list(bpy.data.objects) if o.type=='MESH' and o.data.materials[0]==material and o.name not in ['HairShort','HairScalp','HairBob','Beard']]
    if not candidates:continue
    bpy.ops.object.select_all(action='DESELECT')
    for o in candidates:o.select_set(True)
    bpy.context.view_layer.objects.active=candidates[0];bpy.ops.object.join();candidates[0].name=material.name+'Garment'

for pb in rig.pose.bones:pb.rotation_mode='QUATERNION'
def orient(a,b,name):
    ra,rb=rest[name];direction=(B(b)-B(a)).normalized();initial=(B(rb)-B(ra)).normalized();q=initial.rotation_difference(direction);m=q.to_matrix().to_4x4()@arm.bones[name].matrix_local;m.translation=B(a);return m
def leg(hip,foot,side):
    L1=.40;L2=.38;diff=Vector(foot)-Vector(hip);d=min(L1+L2-.001,max(.15,diff.length));axis=diff.normalized();toward=Vector((0,0,1));sideways=(toward-axis*axis.dot(toward)).normalized();along=(L1*L1-L2*L2+d*d)/(2*d);off=math.sqrt(max(0,L1*L1-along*along));knee=Vector(hip)+axis*along+sideways*off;return { 'Thigh'+side:(Vector(hip),knee),'Calf'+side:(knee,Vector(foot)),'Foot'+side:(Vector(foot),Vector(foot)+Vector((0,-.035,.15)))}
def pose(kind,t):
    phase=t*math.tau;walking=kind in ['walk','run'];skating=kind in ['skate','skate_idle','grind','ollie','fall','land','kickflip'];crouch=.07 if skating else 0
    if kind=='land':crouch=.03+.13*math.sin(math.pi*t)
    if kind=='seated':crouch=.07
    if kind in ['ollie','fall','kickflip']:crouch=.16
    bob=(math.cos(phase*2)*.012 if walking else math.sin(phase)*.004);hip_y=.87-crouch+bob
    points={n:(a.copy(),b.copy()) for n,(a,b) in rest.items()};points['Hips']=(Vector((0,hip_y,.015)),Vector((0,hip_y+.12,.02)));points['Spine']=(Vector((0,hip_y+.12,.02)),Vector((0,hip_y+.29,.045 if skating else .025)));points['Chest']=(points['Spine'][1],Vector((0,hip_y+.47,.055 if skating else .025)));points['Neck']=(points['Chest'][1],Vector((0,hip_y+.57,.05 if skating else .025)));points['Head']=(points['Neck'][1],Vector((0,hip_y+.77,.06 if skating else .035)))
    for side,sgn in [('L',1),('R',-1)]:
        f=phase+(0 if side=='L' else math.pi);stride=(.17 if kind=='walk' else .27)*math.sin(f) if walking else 0;lift=(.09 if kind=='walk' else .14)*max(0,math.cos(f)) if walking else 0
        if kind=='skate' and side=='R':stride=-.10-.20*math.sin(phase);lift=.07*max(0,math.cos(phase))
        if kind in ['ollie','fall','kickflip']:lift=.07+.035*math.sin(phase)
        if kind=='seated':points.update({'Thigh'+side:(Vector((sgn*.1,hip_y,.015)),Vector((sgn*.1,hip_y,.405))),'Calf'+side:(Vector((sgn*.1,hip_y,.405)),Vector((sgn*.1,hip_y-.38,.42))),'Foot'+side:(Vector((sgn*.1,hip_y-.38,.42)),Vector((sgn*.1,hip_y-.415,.57)))})
        else:points.update(leg([sgn*.1,hip_y,.015],[sgn*.1,.09+lift,.015+stride],side))
        shoulder=Vector((sgn*.1746,1.29335-crouch+bob,.02));swing=-stride*.65 if walking else 0;balance=.10 if skating else .025
        elbow=shoulder+Vector((sgn*balance,-.22,.045+swing));hand=elbow+Vector((sgn*.015,-.215,.015+swing*.30));points['UpperArm'+side]=(shoulder,elbow);points['Forearm'+side]=(elbow,hand);points['Hand'+side]=(hand,hand+Vector((sgn*.015,-.04,.015)))
    matrices={}
    for name,(a,b) in points.items():matrices[name]=orient(a,b,name)
    if skating:
        # Look along travel while the body faces across the deck.
        m=matrices['Head'];m=Matrix.Translation(m.translation)@Matrix.Rotation(-math.pi/2,4,'Z')@Matrix.Translation(-m.translation)@m;matrices['Head']=m
    for name in rest:
        pb=rig.pose.bones[name];parent=parents[name];kw={}
        if parent:kw=dict(parent_matrix=matrices[parent],parent_matrix_local=arm.bones[parent].matrix_local)
        pb.matrix_basis=arm.bones[name].convert_local_to_pose(matrices[name],arm.bones[name].matrix_local,invert=True,**kw)

bpy.context.scene.render.fps=30
for name,duration in [('idle',2),('walk',1),('run',.7),('skate',1.2),('skate_idle',2),('ollie',.35),('fall',1),('land',.28),('grind',1),('kickflip',.65),('seated',2)]:
    action=bpy.data.actions.new(name);rig.animation_data_create();rig.animation_data.action=action;frames=max(2,round(duration*30))
    for frame in range(0,frames+1,3):
        pose(name,frame/frames)
        for pb in rig.pose.bones:
            pb.keyframe_insert('location',frame=frame);pb.keyframe_insert('rotation_quaternion',frame=frame);pb.keyframe_insert('scale',frame=frame)
    action.frame_range=(0,frames);track=rig.animation_data.nla_tracks.new();track.name=name;strip=track.strips.new(name,0,action);strip.action_frame_start=0;strip.action_frame_end=frames;track.mute=True
rig.animation_data.action=None
for track in rig.animation_data.nla_tracks:track.mute=False
pose('idle',0);bpy.context.scene.frame_set(0)
bpy.ops.object.select_all(action='DESELECT');rig.select_set(True)
for o in rig.children:o.select_set(True)
bpy.context.view_layer.objects.active=rig
path=OUT/'opening-character.glb'
bpy.ops.export_scene.gltf(filepath=str(path),export_format='GLB',use_selection=True,export_yup=True,export_animations=True,export_nla_strips=True,export_force_sampling=True,export_skins=True,export_morph=True,export_apply=False,export_all_influences=False,export_def_bones=True)
# Preserve intended garment tint explicitly across exporter node-graph variants.
raw=path.read_bytes();length=struct.unpack_from('<I',raw,12)[0];gltf=json.loads(raw[20:20+length]);binary_chunk=raw[20+length:]
for m in gltf['materials']:
    if m['name']=='Hoodie':m['pbrMetallicRoughness']['baseColorFactor']=[.13,.15,.16,1]
    if m['name']=='Denim':m['pbrMetallicRoughness']['baseColorFactor']=[.50,.55,.60,1]
payload=json.dumps(gltf,separators=(',',':')).encode();payload+=b' '*((-len(payload))%4);path.write_bytes(struct.pack('<III',0x46546c67,2,20+len(payload)+len(binary_chunk))+struct.pack('<II',len(payload),0x4e4f534a)+payload+binary_chunk)
bpy.ops.wm.save_as_mainfile(filepath=str(ROOT/'source-assets/visual-rebirth/opening-character.blend'),compress=True)
print('OPENING_CHARACTER_EXPORTED',path,path.stat().st_size)

# Compares what the app drew with the values read from Figma. Prints only differences.
import json,os,re,sys
S=os.path.dirname(os.path.abspath(__file__))+'/'
plat,theme=sys.argv[1],sys.argv[2]; only=sys.argv[3:]
F=json.load(open(S+'figma.json'));C=json.load(open(f'{S}out/{plat}_{theme}.json')); ti=0 if theme=='light' else 1
W={'Regular':'400','Medium':'500','SemiBold':'600','Bold':'700'}
def col(v):
    if v is None or v=='transparent': return None
    v=str(v).lower()
    m=re.match(r'rgba?\(([^)]*)\)',v)
    if m:
        p=[float(x) for x in re.split(r'[ ,/]+',m[1].strip())]; a=p[3] if len(p)>3 else 1; r,g,b=p[:3]
    else:
        h=v.lstrip('#')
        if len(h) in(3,4): h=''.join(c*2 for c in h)
        try: r,g,b=[int(h[i:i+2],16) for i in(0,2,4)]
        except: return v
        a=int(h[6:8],16)/255 if len(h)==8 else 1
    return (round(r),round(g),round(b),round(a*100)) if a>0.004 else None
def fcol(s):
    s=s.rstrip('!');p=s.split('|');s=p[ti] if len(p)>1 else p[0]
    m=re.match(r'#(\w{6})(?:/(\d+))?$',s)
    if not m: return None
    h=m[1];a=int(m[2]) if m[2] is not None else 100
    return (int(h[:2],16),int(h[2:4],16),int(h[4:],16),a) if a else None
def fix(x):
    # The plugin read counted a light variable's own transparency twice.
    p=x.rstrip('!').split('|')
    if len(p)<2: return fcol(x)
    m=re.search(r'/(\d+)$',p[0]); c=fcol(x)
    if m and int(m[1])>0:
        k=(int(m[1])/100)**.5; c=c and (c[0],c[1],c[2],round(k*100) if ti==0 else min(100,round(c[3]/k)))
    return c
def paints(s): return [c for c in (fix(x) for x in s.split('+') if not x.startswith('IMAGE')) if c]
def over(b,t):
    a=t[3]/100; return tuple(round(b[i]*(1-a)+t[i]*a) for i in range(3))+(b[3],)
def same(a,b): 
    if a is None or b is None: return a==b
    return max(abs(x-y) for x,y in zip(a,b))<=3
def parse(b):
    res=[];lines=b.strip('\n').split('\n')[1:]
    for l in lines:
        m=re.match(r'\s*(.*?) (-?[\d.]+),(-?[\d.]+) ([\d.]+)x([\d.]+)(.*)$',l)
        n=dict(name=m[1],x=float(m[2]),y=float(m[3]),w=float(m[4]),h=float(m[5]));r=m[6]
        t=re.match(r' "(.*?)" (\S*?)(Regular|Medium|SemiBold|Bold|mix) ([\d.]+)/(\S+)',r)
        if t:
            n['text']=t[1];n['wt']=t[3];n['fs']=float(t[4]);lh=t[5];n['lh']=None if lh=='auto' else (float(lh[:-1])*n['fs']/100 if lh.endswith('%') else float(lh));r=r[t.end():]
        if n['name'].startswith('Icon /') : 
            m=re.search(r'(#\S+)$',r);n['icon']=m[1] if m else None
        for k,p in(('f',r'(?:^| )f(#\S+|IMAGE\S*)'),('s',r' s(#\S+)\*(\S+)'),('r',r' r([\d./]+)'),('o',r' o([\d.]+)'),('fx',r' fx(\S+)')):
            m=re.search(p,r)
            if m:n[k]=m.groups() if k=='s' else m[1]
        res.append(n)
    return res
tot=0
for id,cn in C.items():
    if id not in F or (only and not any(id==o for o in only)): continue
    title=F[id].split('\n')[0];fn=parse(F[id]);d=[]
    root=fn[0]; ch=max(n['y']+n['h'] for n in cn); cw=max(n['x']+n['w'] for n in cn)
    if abs(cw-root['w'])>1.1 or abs(ch-root['h'])>1.1: d.append(f"SIZE figma {root['w']}x{root['h']} code {cw:.1f}x{ch:.1f}")
    dy=(ch-root['h'])/2 if 8<=ch-root['h']<=20 and root['h']<=56 else 0
    ct=[n for n in cn if 'text' in n or 'placeholder' in n or ('TextInput' in n['tag'])];cb=[n for n in cn if 'Paragraph' not in n['tag'] and 'RNSVG' not in n['tag'] and 'TextInput' not in n['tag'] and (col(n.get('backgroundColor')) or any(k.startswith('border') and k.endswith('Width') and n[k] for k in n) or 'boxShadow' in n)]
    ci=[n for n in cn if n['tag'].endswith('SvgView')]
    used=set()
    def near(L,n,cond=lambda c:True):
        best=None
        for c in L:
            if id_(c) in used or not cond(c): continue
            s=abs(c['x']-n['x'])+abs(c['y']-n['y']-dy)+abs(c['w']-n['w'])+abs(c['h']-n['h'])
            if best is None or s<best[0]: best=(s,c)
        if best: used.add(id_(best[1])); return best[1]
    id_=id.__class__ and (lambda c:__import__('builtins').id(c))
    for n in fn:
        if 'text' in n:
            t=n['text'].split('⏎')[0]
            c=near(ct,n,lambda c:(str(c.get('text') or c.get('value') or c.get('placeholder') or c.get('defaultValue') or '')).startswith(t[:20]))
            if not c: c=near(ct,n,lambda c:'TextInput' in c['tag'])
            if not c: d.append(f"TEXT chýba {t!r}"); continue
            e=[]
            if abs(c['x']-n['x'])>1.1 and abs(c['x']+c['w']/2-n['x']-n['w']/2)>1.1: e.append(f"x {n['x']}→{c['x']:.1f}")
            if 'TextInput' in c['tag'] or True:
                if abs(c['y']+c['h']/2-n['y']-n['h']/2-dy)>1.1: e.append(f"midY {n['y']+n['h']/2+dy}→{c['y']+c['h']/2:.1f}")
            if c.get('fontSize')!=n['fs']: e.append(f"fs {n['fs']}→{c.get('fontSize')}")
            if n['lh'] and c.get('lineHeight') and abs(c['lineHeight']-n['lh'])>.6 and n['lh']/n['fs']>1.2: e.append(f"lh {n['lh']}→{c['lineHeight']}")
            if n['wt'] in W and W[n['wt']] not in str(c.get('fontFamily')): e.append(f"wt {n['wt']}→{c.get('fontFamily')}")
            isph='TextInput' in c['tag'] and not c.get('value') and not c.get('defaultValue')
            cc=col(c.get('placeholderTextColor') if isph else c.get('color'))
            ps=paints(n['f']) if 'f' in n else []
            if ps and not same(cc,ps[0]): e.append(f"col {ps[0]}→{cc}")
            if e: d.append(f"TEXT {t!r}: "+'; '.join(e))
        elif 'icon' in n:
            c=near(ci,n)
            if not c: d.append(f"ICON chýba {n['name']}"); continue
            e=[]
            if abs(c['w']-n['w'])>.6: e.append(f"size {n['w']}→{c['w']:.0f}")
            if abs(c['x']+c['w']/2-n['x']-n['w']/2)>1.1 or abs(c['y']+c['h']/2-n['y']-n['h']/2-dy)>1.1: e.append(f"mid {n['x']+n['w']/2},{n['y']+n['h']/2+dy}→{c['x']+c['w']/2:.1f},{c['y']+c['h']/2:.1f}")
            if n['icon'] and not same(col(c.get('stroke')),fcol(n['icon'])): e.append(f"col {fcol(n['icon'])}→{col(c.get('stroke'))}")
            if e: d.append(f"{n['name']}: "+'; '.join(e))
        else:
            fp=paints(n.get('f','')) ; sp=paints(n['s'][0]) if 's' in n else []
            if not fp and not sp: continue
            c=near(cb,n)
            if not c: d.append(f"BOX chýba {n['name']} {n['x']},{n['y']} {n['w']}x{n['h']} f{fp} s{sp}"); continue
            e=[]
            exp=lambda v:dy*2 if abs(n['h']-root['h'])<1 else 0
            for k in 'xywh':
                want=n[k]+((dy if n['y']>2 and abs(n['h']-root['h'])>1 else 0) if k=='y' else (exp(0) if k=='h' else 0))
                if abs(c[k]-want)>1.1: e.append(f"{k} {want}→{c[k]:.1f}")
            f=fp[0] if fp else None
            if len(fp)==2 and fp[1][:3] in((255,255,255),(10,10,10)) and same(col(c.get('backgroundColor')),fp[0][:3]+(100-fp[1][3],)): fp=[];f=col(c.get('backgroundColor'))
            for p in fp[1:]: f=over(f,p)
            cb_=col(c.get('backgroundColor'))
            if not same(cb_,f): e.append(f"bg {fp}→{cb_}")
            if 's' in n and sp:
                bc=next((col(c[k]) for k in('borderColor','borderTopColor','borderBottomColor','borderLeftColor') if k in c),None)
                if not same(bc,sp[0]): e.append(f"border {sp[0]}→{bc}")
                bw=[c.get(k,c.get('borderWidth',0)) for k in('borderTopWidth','borderRightWidth','borderBottomWidth','borderLeftWidth')]
                wv=n['s'][1].split('/');wv=[float(x) for x in(wv*4 if len(wv)==1 else wv)][:4]
                if bw!=wv and any(wv): e.append(f"bw {wv}→{bw}")
            if 'r' in n:
                rr=[c.get(k,c.get('borderRadius',0)) for k in('borderTopLeftRadius','borderTopRightRadius','borderBottomRightRadius','borderBottomLeftRadius')]
                wv=n['r'].split('/');
                if '' not in wv:
                    wv=[float(x) for x in(wv*4 if len(wv)==1 else wv)]
                    if any(abs(min(float(a),999)-min(b,999))>.6 for a,b in zip(rr,wv)): e.append(f"r {wv}→{rr}")
            elif any(c.get(k,c.get('borderRadius',0)) for k in('borderTopLeftRadius','borderTopRightRadius','borderBottomRightRadius','borderBottomLeftRadius')): e.append(f"r 0→{c['borderRadius']}")
            sh=[x.strip() for x in str(c.get('boxShadow','')).split(', ') if '#00000000' not in x and x.strip()]
            if 'fx' in n or sh:
                g=';'.join(sh);want=n.get('fx','—')
                def nrm(x): return sorted(tuple(int(float(v)) for v in re.findall(r'-?[\d.]+',re.sub(r'#\w+(/\d+)?','',q))) for q in x.split(';') if q and q!='—')
                if nrm(g)!=nrm(want): e.append(f"fx {want}→{g or '—'}")
            if n.get('o') and float(n['o'])!=c.get('opacity',1): e.append(f"opacity {n['o']}→{c.get('opacity',1)}")
            if e: d.append(f"BOX {n['name']} {n['w']}x{n['h']}: "+'; '.join(e))
    if d:
        tot+=1; print('##',id,title[len(id)+1:]); u=[]
        for x in d:
            k=re.sub(r'\d+\.?\d*','#',x)
            if sum(1 for y in u if y==k)<2: print('  ',x)
            u.append(k)
print(tot,'of',len(C))

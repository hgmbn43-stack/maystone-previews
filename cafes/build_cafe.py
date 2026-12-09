#!/usr/bin/env python3
"""Build a bespoke cafe preview page from cafes/<slug>.json (style base: coastal-coffee/index.html).
Usage: python3 cafes/build_cafe.py <slug>   -> writes <slug>/index.html  (photos go in <slug>/img/)"""
import json,re,sys,os
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
slug=sys.argv[1]; S=json.load(open(f'{ROOT}/cafes/{slug}.json'))
src=open(f'{ROOT}/coastal-coffee/index.html').read()
css=src[src.index('<style>')+7:src.index('</style>')]
P=S['palette']; F=S['fonts']
css=re.sub(r':root\{.*?\n\}',f''':root{{
  --green:{P['main']}; --green-deep:{P['deep']}; --green-soft:{P.get('mid',P['main'])}; --leaf:{P['tint']};
  --cream:{P['cream']}; --paper:{P['paper']}; --letter:{P['letter']}; --wood:{P['accent']}; --wood-deep:{P['accent_deep']};
  --sea:{P.get('em',P['accent'])}; --sea-soft:{P['tint']}; --ink:{P['ink']}; --soft:{P['muted']}; --line:{P['line']};
  --display:{F['display']}; --body:{F['body']};
  --ease:cubic-bezier(.22,.61,.25,1);
}}''',css,count=1,flags=re.S)
for a,b in [('#ffc4b3',P['on_dark']),('#17335a',P['xmas_bg']),('#0f2440',P['deep']),('#ffd58a',P.get('xmas_em','#ffd58a'))]: css=css.replace(a,b)
if F.get('serif'):
    css=css.replace("h1,h2,h3{font-family:var(--display);font-weight:650;line-height:1.02;margin:0;letter-spacing:-.025em}","h1,h2,h3{font-family:var(--display);font-weight:%s;line-height:1.05;margin:0;letter-spacing:-.01em}"%F.get('weight','500'))
    if F.get('italic_em'): css=css.replace("h2 em,h1 em{font-style:normal;color:var(--sea)}","h2 em,h1 em{font-style:italic;color:var(--sea)}")
css=css.replace(".hero-photo img{width:100%;height:112%;object-fit:cover;object-position:62% 30%}",".hero-photo img{width:100%;height:112%;object-fit:cover;object-position:"+S['hero'].get('pos','50% 40%')+"}")
css+="\n.window img.zoom{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;will-change:transform}\n.hours td:last-child{white-space:nowrap}\n"+S.get('css','')
ck=lambda t,who=None:(f'<div class="check"><b>For {who or S["owner"]} to check</b>{t}</div>' if t else '')
img=lambda n,alt,par='0.05',lazy=True:f'<img src="img/{n}.webp" alt="{alt}"{" loading=lazy" if lazy else " fetchpriority=high"} data-par="{par}">'
H=S['hero']; A=S['about']; FI=S['find']; contact=S['contact']
call=f'<a class="call" href="{contact["href"]}"{" target=_blank rel=noopener" if contact["href"].startswith("http") else ""}>{contact["label"]}</a>'
o=[]
o.append(f'''<div class="preview">Website preview for {S['name']}, made by Maystone. Anything in a dashed box is for {S['owner']} to check.</div>
<header><div class="wrap bar">
  <a class="logo" href="#top" aria-label="{S['name']}, home">{S['logo']}</a>
  <nav aria-label="Main"><a href="#find">Find us</a><a href="#about">About</a>{'<a href="#menu">Menu</a>' if S.get('menu') else ''}<a href="#photos">Photos</a><a href="#reviews">Reviews</a></nav>
  {call}
</div></header>
<main id="top">
<section class="hero" aria-label="Welcome">
  <div class="hero-bg" aria-hidden="true"><img src="img/{H['bg']}.webp" alt="" data-par="-0.06" fetchpriority="high"></div>
  <div class="wrap hero-in"><div>
    <span class="open" id="open"><i></i><span>{H['open_default']}</span></span>
    <h1>{H['h1']}</h1>
    <p class="lede">{H['lede']}</p>
    <div class="acts"><a class="btn btn-main" href="#find">Find us</a>{'<a class="btn btn-line" href="#menu">See the menu</a>' if S.get('menu') else '<a class="btn btn-line" href="#photos">See the photos</a>'}</div>
  </div>
  <figure class="hero-photo" style="margin:0">{img(H['photo'],H['alt'],'0.05',False)}<figcaption>{H['caption']}</figcaption></figure>
  </div>
</section>
<div class="facts"><div class="wrap"><ul>{''.join(f'<li>{x}</li>' for x in S['facts'])}</ul></div></div>''')
FM=S['film']
o.append(f'''<section class="film" id="film" aria-label="A slow look">
  <div class="film-track"><div class="film-pin">
    <div class="film-head"><h2>{FM['h2']}</h2></div>
    <div class="window"><span class="film-tag">Your own photo, gently moved</span><img class="zoom" id="zoom" src="img/{FM['photo']}.webp" alt="{FM['alt']}"></div>
    <div class="caps" id="caps">{''.join(f'<p{" class=on" if i==0 else ""}>{a}<small>{b}</small></p>' for i,(a,b) in enumerate(FM['caps']))}</div>
    <div class="film-bar" aria-hidden="true"><i id="bar"></i></div>
  </div></div>
</section>''')
o.append(f'''<section class="about" id="about"><div class="wrap grid">
  <div class="duo glide"><div class="frame">{img(A['photos'][0][0],A['photos'][0][1])}</div><div class="frame">{img(A['photos'][1][0],A['photos'][1][1],'0.08')}</div></div>
  <div class="glide d1"><span class="eyebrow">About us</span><h2>{A['h2']}</h2>
    <p class="big" style="margin-top:1.4rem">{A['big']}</p>{''.join(f'<p>{x}</p>' for x in A['paras'])}
    {f'<blockquote class="own">{A["quote"][0]}<cite>{A["quote"][1]}</cite></blockquote>' if A.get('quote') else ''}{ck(A.get('check'))}
  </div></div></section>''')
C=S['cards']
o.append(f'''<section class="things" id="things"><div class="wrap">
  <span class="eyebrow glide">What you'll find here</span><h2 class="glide">{C['h2']}</h2>
  <div class="cards">{''.join(f'<article class="card glide{" d"+str(i) if i else ""}"><div class="pic">{img(c["photo"],c["alt"],"0.06")}</div><div class="txt"><h3>{c["title"]}</h3><p>{c["text"]}</p>{ck(c.get("check")).replace("<div class=","<div style=margin-top:.9rem class=")}</div></article>' for i,c in enumerate(C['items']))}</div>
</div></section>''')
X=S.get('xmas')
if X: o.append(f'''<!-- XMAS START: delete from here to XMAS END in January -->
<section class="xmas" id="christmas">
  <div class="festoon" aria-hidden="true"><svg viewBox="0 0 1200 40" preserveAspectRatio="none"><path d="M0 4 Q150 30 300 6 T600 6 T900 6 T1200 6" fill="none" stroke="rgba(239,230,196,.45)" stroke-width="1.5"/><g id="bulbs"></g></svg></div>
  <div class="wrap grid"><div class="glide"><span class="eyebrow">{X['eyebrow']}</span><h2>{X['h2']}</h2>
    {''.join(f'<p style="margin-top:1rem;font-size:1.1rem">{x}</p>' for x in X['paras'])}{ck(X['check'])}</div>
    <div class="frame glide d1">{img(X['photo'],X['alt'])}</div></div>
</section>
<!-- XMAS END -->''')
rows=''.join(f'<tr data-d="{d}"{" class=shut" if t=="Closed" else ""}><td>{n}</td><td>{t}</td></tr>' for d,n,t in S['hours']['rows'])
o.append(f'''<section class="find" id="find"><div class="wrap">
  <div class="top"><div class="glide"><span class="eyebrow">Find us</span><h2>{FI['h2']}</h2></div><p class="addr glide d1">{FI['addr']}</p></div>
  <div class="grid"><ol class="steps glide">{''.join(f'<li><div><b>{a}</b><span>{b}</span></div></li>' for a,b in FI['steps'])}</ol>
    <iframe class="map glide d1" title="Map showing {S['name']}" loading="lazy" src="https://www.openstreetmap.org/export/embed.html?bbox={FI['lon']-0.0045:.5f}%2C{FI['lat']-0.0022:.5f}%2C{FI['lon']+0.0045:.5f}%2C{FI['lat']+0.0022:.5f}&amp;layer=mapnik&amp;marker={FI['lat']:.5f}%2C{FI['lon']:.5f}"></iframe></div>
  <div class="acts glide" style="margin-top:1.4rem"><a class="btn btn-main" href="https://www.google.com/maps/dir/?api=1&destination={FI['lat']}%2C{FI['lon']}" target="_blank" rel="noopener">Get directions</a>{''.join(f'<a class="btn btn-line" href="{h}"{" target=_blank rel=noopener" if h.startswith("http") else ""}>{l}</a>' for l,h in FI['links'])}</div>
  <div class="info"><div class="glide"><h3>Opening hours</h3>{'<table class="hours" id="hours">'+rows+'</table>' if rows else ''}{f'<div class="weather"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg><div>{S["hours"]["note"]}</div></div>' if S['hours'].get('note') else ''}{ck(S['hours']['check'])}</div>
  <div class="glide d1"><h3>Good to know</h3>{''.join(f'<p><b>{a}</b> {b}</p>' for a,b in FI['know'])}{ck(FI.get('check'))}</div></div>
</div></section>''')
M=S.get('menu')
if M:
    def col(c): return ''.join(f'<h3>{h}</h3>'+''.join(f'<div class="row"><b>{r[0]}</b><span class="p">{r[1]}</span>{f"<small>{r[2]}</small>" if len(r)>2 else ""}</div>' for r in rs) for h,rs in c)
    o.append(f'''<section class="menu" id="menu"><div class="wrap"><span class="eyebrow glide">{M.get('eyebrow','On the menu')}</span><h2 class="glide">{M['h2']}</h2>
  <div class="menu-grid"><div class="glide">{col(M['cols'][0])}</div><div class="glide d1">{col(M['cols'][1])}</div></div>
  <div class="note glide"><div class="plant"><b>{M['note'][0]}</b>{M['note'][1]}</div>{ck(M['check'])}</div></div></section>''')
G=S['gallery']
o.append(f'''<section class="gallery" id="photos"><div class="wrap"><span class="eyebrow glide">{G.get('eyebrow','A look round')}</span><h2 class="glide">{G['h2']}</h2>
  <div class="gal-grid">{''.join(f'<figure class="{"wide " if len(g)>3 and g[3] else ""}glide{" d"+str(i%3) if i%3 else ""}">{img(g[0],g[1])}{f"<figcaption>{g[2]}</figcaption>" if len(g)>2 and g[2] else ""}</figure>' for i,g in enumerate(G['items']))}</div>
  <div class="check glide" style="margin-top:1.4rem"><b>For {S['owner']} to check</b>{G['check']}</div></div></section>''')
RV=S['reviews']
star=lambda n:'★'*n+(f'<span style="opacity:.3">{"★"*(5-n)}</span>' if n<5 else '')
o.append(f'''<section class="reviews" id="reviews"><div class="wrap">
  <div class="head"><div class="glide"><span class="eyebrow">Kind words</span><h2>What people <em>say</em></h2></div>
  <div class="score glide d1"><b>{RV['rating']}</b><div><div class="stars" aria-label="{RV['rating']} out of 5">★★★★★</div>from {RV['count']} Google reviews<br><a href="{RV['url']}" target="_blank" rel="noopener">Read them all on Google</a></div></div></div>
  {f'<div class="check glide" style="margin-top:2rem">'+'<b>For '+S['owner']+' to check</b>'+RV['note']+'</div>' if RV.get('note') else ''}
  <div class="rv">{''.join(f'<blockquote class="glide{" d"+str(i%3) if i%3 else ""}"><div class="stars" aria-label="{r[2]} stars">{star(r[2])}</div><p>{r[1]}</p><cite>{r[0]} <span>· Google review</span></cite></blockquote>' for i,r in enumerate(RV['items']))}</div>
</div></section>
</main>
<footer><div class="wrap"><div class="logo">{S['logo']}</div><p style="margin:0">{S['footer'][0]}</p><p style="margin:.4rem 0 0">{S['footer'][1]}</p>
<p class="made">Preview made by Maystone. {S['credit']} The slow moving piece near the top is one of those photos with a gentle zoom, nothing generated.</p></div></footer>
<div class="dock"><a href="#find">Find us</a><a href="{contact['href']}"{" target=_blank rel=noopener" if contact['href'].startswith('http') else ''}>{contact['dock']}</a></div>''')
HJ=json.dumps({str(k):v for k,v in S['hours']['H'].items()})
js='''(function(){
  var calm=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;
  var bg=document.getElementById("bulbs");
  if(bg){var cols=["#f0c36a","#e07a5f","#9fd0c8","#efe6c4","#8fbf7a"],s="";for(var i=0;i<24;i++){var x=25+i*50,t=(x%300)/300,y=6+Math.sin(t*Math.PI)*((Math.floor(x/300)%2)?0:12);s+='<circle cx="'+x+'" cy="'+(y+9)+'" r="4.5" fill="'+cols[i%5]+'"/>';}bg.innerHTML=s;}
  try{
    var H=__H__;
    var p=new Intl.DateTimeFormat("en-GB",{timeZone:"Europe/London",weekday:"short",hour:"numeric",minute:"numeric",hour12:false}).formatToParts(new Date()),m={};
    p.forEach(function(x){m[x.type]=x.value});
    var d=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"].indexOf(m.weekday),now=(+m.hour%24)+(+m.minute)/60,el=document.getElementById("open"),lab=el.lastChild;
    var row=document.querySelector('#hours tr[data-d="'+d+'"]'); if(row)row.classList.add("today");
    function fmt(h){var hh=Math.floor(h),mm=Math.round((h-hh)*60),ap=hh>=12?"pm":"am";hh=hh%12||12;return hh+(mm?"."+(mm<10?"0":"")+mm:"")+ap}
    var names=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],t=H[d],any=false;for(var q in H)if(H[q])any=true;
    if(any){
      if(t&&now>=t[0]&&now<t[1]){lab.textContent="Open now until "+fmt(t[1]);}
      else{el.classList.add("shut");
        if(t&&now<t[0])lab.textContent="Opens today at "+fmt(t[0]);
        else{var k=1;while(!H[(d+k)%7])k++;lab.textContent="Closed now. Opens "+(k===1?"tomorrow":names[(d+k)%7])+" at "+fmt(H[(d+k)%7][0]);}
      }
    }
  }catch(e){}
  var gl=document.querySelectorAll(".glide");
  if(calm||!("IntersectionObserver" in window))gl.forEach(function(e){e.classList.add("is-in")});
  else{var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("is-in");io.unobserve(e.target)}})},{rootMargin:"0px 0px -10% 0px"});gl.forEach(function(e){io.observe(e)});}
  var film=document.getElementById("film"),track=film.querySelector(".film-track"),z=document.getElementById("zoom"),caps=document.querySelectorAll("#caps p"),bar=document.getElementById("bar"),K=__K__,capOn=0,cur=0,target=0;
  function setCap(k){if(k===capOn)return;capOn=k;caps.forEach(function(c,j){c.classList.toggle("on",j===k)});}
  function ss(t){return t*t*(3-2*t)}
  function pose(pr){var n=K.length-1,f=Math.min(n-1e-6,pr*n),i=Math.floor(f),t=ss(f-i),a=K[i],b=K[i+1],x=a[0]+(b[0]-a[0])*t,y=a[1]+(b[1]-a[1])*t,s=a[2]*Math.pow(b[2]/a[2],t);z.style.transformOrigin=x+"% "+y+"%";z.style.transform="scale("+s.toFixed(4)+")";}
  if(calm){film.classList.add("calm");}else pose(0);
  var pars=[].slice.call(document.querySelectorAll("[data-par]")),vis=new Set(),top0=0,len=1;
  function measure(){var r=track.getBoundingClientRect();top0=r.top+scrollY;len=Math.max(1,track.offsetHeight-innerHeight);}
  measure();addEventListener("resize",measure);addEventListener("load",measure);
  if(!calm&&"IntersectionObserver" in window){var po=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)vis.add(e.target);else vis.delete(e.target)})},{rootMargin:"20% 0px"});pars.forEach(function(e){po.observe(e)});}
  var tick=false;
  function frame(){tick=false;var vh=innerHeight;
    vis.forEach(function(e){var r=e.parentNode.getBoundingClientRect(),c=(r.top+r.height/2-vh/2),f=parseFloat(e.dataset.par);e.style.transform="translate3d(0,"+(c*f-(f>0?r.height*.06:0)).toFixed(1)+"px,0)";});
    target=Math.min(1,Math.max(0,(scrollY-top0)/len));cur+=(target-cur)*.1;if(Math.abs(target-cur)<.0005)cur=target;
    pose(cur);bar.style.transform="scaleX("+cur.toFixed(3)+")";setCap(cur<.3?0:cur<.72?1:2);
    if(cur!==target)req();}
  function req(){if(!tick){tick=true;requestAnimationFrame(frame)}}
  if(!calm){addEventListener("scroll",req,{passive:true});req();}
})();'''.replace('__H__',HJ).replace('__K__',json.dumps(FM['keys']))
html=f'''<!doctype html>
<html lang="en-GB"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex, nofollow">
<title>{S['title']}</title><meta name="description" content="{S['desc']}">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="{F['url']}" rel="stylesheet"><link rel="preload" as="image" href="img/{H['photo']}.webp">
<style>{css}</style></head><body>
{''.join(o)}
<script>{js}</script></body></html>'''
os.makedirs(f'{ROOT}/{slug}',exist_ok=True); open(f'{ROOT}/{slug}/index.html','w').write(html); print(slug,len(html))

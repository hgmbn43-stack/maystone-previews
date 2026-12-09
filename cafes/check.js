// node cafes/check.js <slug> <outdir>  (serve repo on :8768 first)
const {chromium}=require('playwright');const slug=process.argv[2],S=process.argv[3];
(async()=>{const b=await chromium.launch();
for(const [n,w,h] of [['m',390,844],['d',1440,900]]){const p=await b.newPage({viewport:{width:w,height:h}});
p.on('pageerror',e=>console.log(n,'ERR',e.message));p.on('response',r=>{if(r.status()>=400&&r.url().includes('8768'))console.log(n,r.status(),r.url())});
await p.goto(`http://localhost:8768/${slug}/`,{waitUntil:'load'});await p.waitForTimeout(1200);
console.log(n,'scrollW',await p.evaluate(()=>document.documentElement.scrollWidth),'broken',await p.evaluate(()=>[...document.images].filter(i=>i.complete&&!i.naturalWidth).length),'open:',await p.evaluate(()=>document.getElementById('open').innerText));
await p.screenshot({path:`${S}/${n}0.png`});
const ft=await p.evaluate(()=>{const t=document.querySelector('.film-track');return [t.getBoundingClientRect().top+scrollY,t.offsetHeight]});
await p.evaluate(y=>window.scrollTo(0,y),ft[0]+(ft[1]-h)*0.95);await p.waitForTimeout(2500);await p.screenshot({path:`${S}/${n}1.png`});
let k=2;for(const id of ['about','things','find','menu','photos','reviews']){const ok=await p.evaluate(i=>{const e=document.getElementById(i);if(e)e.scrollIntoView();return !!e},id);if(ok){await p.waitForTimeout(1700);await p.screenshot({path:`${S}/${n}${k}.png`});}k++;}
}
await b.close()})();

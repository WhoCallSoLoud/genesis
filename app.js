{
const $=i=>document.getElementById(i),E=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const PL=['cosmos','eden','ark','abraham','stars','wheat'];
const SITE={title:'Genesis in 29 days',announcement:'',lookahead:'yes'};
const mem=(k,v)=>{try{if(v===undefined)return JSON.parse(localStorage.getItem(k));localStorage.setItem(k,JSON.stringify(v))}catch(_){return null}};
const iso=t=>t.getFullYear()+'-'+String(t.getMonth()+1).padStart(2,'0')+'-'+String(t.getDate()).padStart(2,'0');
let done=mem('genesis29-done')||{},today=iso(new Date());
const now=()=>D.findIndex(d=>iso(d.t)===today),before=()=>today<iso(D[0].t),start=()=>before()?0:now()<0?D.length-1:now();
let sel=start();
const long=t=>t.toLocaleDateString('en-US',{weekday:'long',month:'long',day:'numeric'});
const mins=d=>d.eps.reduce((s,n)=>s+EP[n][1],0);
const shut=i=>/^no/i.test(SITE.lookahead)&&i>start();
const img=(k,alt)=>`<img src="art/${k}.jpg" alt="${alt?E(P[k][0]):''}" style="object-position:${P[k][1]}">`;
const mark=d=>{const dn=done[d.i],n=d.i===now();
 return`<button class="d${n?' now':''}${dn?' done':''}${d.i===sel?' sel':''}" data-go="${d.i}"${shut(d.i)?' disabled':''}${d.i===sel?' aria-current="true"':''} aria-label="${long(d.t)}, ${E(d.kind)}${dn?', done':''}${n?', today':''}"><b>${dn?'✓':d.t.getDate()}</b><span>${E(d.kind)}</span></button>`};
const row=a=>a.map((d,j)=>j?mark(d):mark(d).replace('<button',`<button style="grid-column:${(d.t.getDay()+6)%7+1}"`)).join('');
function draw(){
 const d=D[sel],pk=d.i===1||d.i===2?'sea':PL[d.w],n=now(),m=d.i-(d.t.getDay()+6)%7;
 document.title=SITE.title;
 $('root').innerHTML=`<header class="top"><div><h1>${E(SITE.title)}</h1><p id="status">${before()?'Starts '+long(D[0].t):n<0?'':'Today is day '+(n+1)+' of '+D.length}</p></div></header>
<main>${SITE.announcement?`<div class="news"><p>${E(SITE.announcement)}</p></div>`:''}
<article id="sheet"><figure class="plate">${img(pk,1)}<figcaption>${E(P[pk][0])}</figcaption></figure>
<div class="body"><div class="when"><span>${long(d.t)}</span><span>Day ${d.i+1} of ${D.length}</span></div>
<section><p><b>Listen, ${mins(d)} minutes</b></p><ul class="eps">${d.eps.map(n=>`<li>Episode ${n}: ${E(EP[n][0])}</li>`).join('')}</ul><a href="${POD}">Open Genesis in 50 Days</a></section>
<section class="act"><p class="k">${E(d.kind)}</p><h2>${E(d.title)}</h2><p class="txt">${E(d.text)}</p>${/^https:\/\//.test(d.url)?`<a href="${E(d.url)}">${E(d.label||'Open the link')}</a>`:''}</section>
${d.note?`<p class="note txt"><b>Note from the host.</b> ${E(d.note)}</p>`:''}
<div class="nav"><label class="tick"><input type="checkbox" id="done"${done[d.i]?' checked':''}>Done</label><button class="btn" data-go="${d.i-1}"${d.i?'':' disabled'}>Previous</button><button class="btn" data-go="${d.i+1}"${d.i<D.length-1&&!shut(d.i+1)?'':' disabled'}>Next</button></div>
<div class="week" role="group" aria-label="This week">${row(D.slice(Math.max(0,m),m+7))}</div></div></article>
<section id="index"><h2>All ${D.length} days</h2><div id="cal">${W.map((w,k)=>`<div class="wk">${img(PL[k])}<h3>${E(w.n)}</h3><p>${E(w.c)}</p><div class="days">${row(D.slice(w.a,w.b))}</div></div>`).join('')}</div>
<footer>Pictures from Wikimedia Commons. All are in the public domain except the map of Eden: Wellcome Collection, <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>, cropped and tinted. The wheat plate is tinted too.</footer></section></main>`;
}
const R=$('root');
R.addEventListener('click',ev=>{const b=ev.target.closest('[data-go]');if(!b||b.disabled)return;sel=+b.dataset.go;draw();
 const q=$('sheet').getBoundingClientRect();if(q.top<-80||q.top>innerHeight*.6)$('sheet').scrollIntoView({block:'start'})});
R.addEventListener('change',ev=>{if(ev.target.id!=='done')return;ev.target.checked?done[sel]=1:delete done[sel];mem('genesis29-done',done);draw()});
document.addEventListener('visibilitychange',()=>{const x=iso(new Date());if(!document.hidden&&x!==today){today=x;sel=start();draw()}});

// Host sheet: two tabs, "Days" (one row per day) and "Site" (setting, value). A cell left empty shows nothing;
// if the sheet can't be reached, or its Days tab
// doesn't have one row for each day of this schedule, the site keeps the words in content.js.
const id=(HOST_SHEET.match(/\/d\/([\w-]+)/)||[])[1];
function tab(name,use){
 const fn='sheet'+name,s=document.createElement('script');
 window[fn]=r=>{try{if(r.status==='error')return;const c=r.table.cols.map(c=>c.label.trim().toLowerCase());
  use(r.table.rows.map(x=>Object.fromEntries(c.map((n,j)=>[n,String(x.c[j]?.v??'').trim()]))));draw()}catch(_){}};
 s.src=`https://docs.google.com/spreadsheets/d/${id}/gviz/tq?headers=1&sheet=${name}&tqx=out:json;responseHandler:${fn}`;document.head.append(s);
}
if(id){
 tab('Days',rows=>{if(rows.filter(r=>r.day).length!==D.length)return;rows.forEach(r=>{const d=D[parseInt(r.day,10)-1];if(!d||!r.title)return;Object.assign(d,{kind:r.type,title:r.title,text:r['what to do'],label:r['link text'],url:r['link address'],note:r['note to the group']})});
  tab('Site',rows=>rows.forEach(r=>{const k=(r.setting||'').toLowerCase(),v=r.value,m=k.match(/^section (\d) (name|chapters)$/);
   if(k==='title'&&v)SITE.title=v;else if(k==='announcement')SITE.announcement=v;else if(k.startsWith('can people look ahead'))SITE.lookahead=v||'yes';
   else if(m&&v&&W[m[1]-1])W[m[1]-1][m[2]==='name'?'n':'c']=v}));
 });
}
draw();
}

{
const $=i=>document.getElementById(i),sin=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const ID=new Map(PZ.map(p=>[p.i.toLowerCase(),p]));let cara='a',sel=null,med=0,cir='',bus='',fallo=0;
const V=new Visor($('ma'),{max:16,toque(x,y){tocar(x*100,y*100)}});
const lista=()=>{const b=sin(bus.trim());return PZ.filter(p=>(!cir||(cir[0]==='t'?TI[cir.slice(2)][1].includes(p.t):p.g===cir.slice(2)))&&(!b||sin([p.i,p.n,p.m||'',p.o||'',CI[p.g].n,(FI[p.i]||{}).x||''].join(' ')).includes(b)))};
// ---- mapa
const marca=(p,c,t,d)=>`<div class="pn ${c}" style="left:${p[0]}%;top:${p[1]}%"><i></i><b style="--tx:${d[0]};--ty:${d[1]}"><em>${c==='r'?'+':'−'}</em>${t}</b></div>`;
function capas(){
  const act=new Set(lista()),hay=cir||bus,s=sel&&sel.l===cara?sel:null;let h='';
  for(const p of PZ)if(p.l===cara&&p!==s){const[a,b,c,d]=p.b;h+=`<rect x="${a}" y="${b}" width="${c-a}" height="${d-b}" class="${hay&&!sel?(act.has(p)?'fil':'no'):''}"/>`}
  let k='';if(s){const[a,b,c,d]=s.b;h+=`<rect class="sel" x="${a}" y="${b}" width="${c-a}" height="${d-b}"/>`;const m=s.ms[med];
    if(m){const[R,N]=m,hz=Math.abs(R[0]-N[0])*TAM[cara][0]>=Math.abs(R[1]-N[1])*TAM[cara][1],lado=(p,q)=>hz?(p[0]<q[0]?['calc(-100% - 15px)','-50%']:['15px','-50%']):(p[1]<q[1]?['-50%','calc(-100% - 15px)']:['-50%','15px']);borde=(p,q)=>{const v=lado(p,q);return !hz||(p[0]>14&&p[0]<86)?v:p[0]<=14&&p[0]<q[0]?['-14px','17px']:p[0]>=86&&p[0]>q[0]?['calc(-100% + 14px)','17px']:v};h+=`<path d="M${R[0]} ${R[1]}L${N[0]} ${N[1]}"/>`;k=marca(R,'r','Roja',borde(R,N))+marca(N,'n','Negra',borde(N,R))}}
  const o=V.h.querySelector('.cap');if(o)o.innerHTML=`<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">${h}</svg>${k}`;
}
function pon(l){cara=l;$('ca').setAttribute('aria-pressed',l==='a');$('cb').setAttribute('aria-pressed',l==='b');
  V.pon(`<img src="placa/${l}-mini.jpg" alt=""><img class="gr" alt="Placa, cara ${l.toUpperCase()}"><div class="cap" style="position:absolute;inset:0"></div>`,...TAM[l]);
  const g=V.h.querySelector('.gr'),c=$('car');fallo=0;c.hidden=false;c.textContent='Cargando la foto…';g.style.opacity=0;g.onload=()=>{g.style.opacity=1;c.hidden=true};g.onerror=()=>{c.textContent=fallo++<1?'Reintentando…':'No cargó la foto nítida. Revisa tu conexión y vuelve a abrir la página.';if(fallo<2)setTimeout(()=>g.src=`placa/${l}.jpg?2`,1200)};g.src=`placa/${l}.jpg`;capas()}
function tocar(x,y){const px=100/V.w,py=100/V.alto,r=16;let m=null,mejor=1e9;const act=(cir||bus)&&!sel?new Set(lista()):null;
  for(const p of PZ){if(p.l!==cara||(act&&!act.has(p)))continue;const[a,b,c,d]=p.b,dx=Math.max(a-x,0,x-c)/px,dy=Math.max(b-y,0,y-d)/py,q=Math.hypot(dx,dy);if(q>r)continue;const v=q*40+Math.sqrt((c-a)*(d-b)/(px*py));if(v<mejor){mejor=v;m=p}}
  if(m)abrir(m,0)}
const cercas=m=>Math.hypot(m[0][0]-m[1][0],m[0][1]-m[1][1])<22;
const ver=todo=>{if(!sel)return;const m=sel.ms[med],b=[...sel.b];if(m&&(todo||cercas(m)))for(const q of m.slice(0,2)){b[0]=Math.min(b[0],q[0]);b[1]=Math.min(b[1],q[1]);b[2]=Math.max(b[2],q[0]);b[3]=Math.max(b[3],q[1])}V.ir(b,b[2]-b[0]>30?.72:.4)};
// ---- fichas
const enl=a=>a.map(([t,u,s])=>`<li><a href="${u}" target="_blank" rel="noopener">${t}</a>${s?`. <span class="s">${s}</span>`:''}</li>`).join('');
const cerca=p=>{const c=q=>[(q.b[0]+q.b[2])/2,(q.b[1]+q.b[3])/2],[x,y]=c(p);return PZ.filter(q=>q!==p&&q.l===p.l&&q.g!=='otr'&&!['k','ra'].includes(q.t)).map(q=>[Math.hypot(c(q)[0]-x,c(q)[1]-y),q]).sort((a,b)=>a[0]-b[0])[0][1]};
function estado(p){const c=p.ms.filter(m=>m[5]||m[6]),d=c.filter(m=>m[5]&&m[6]&&m[5]!=='sin anotar'&&m[6]!=='sin anotar').length;
  if(d)return['',`Medida en los dos módulos (${d} ${d===1?'medida':'medidas'}). No quedó anotada ninguna diferencia importante.`];
  if(c.length)return['',`Medida, pero falta el número de uno de los dos módulos.`];return['am','Sin medir todavía. Compara el mojado con el bueno.']}
function ficha(p){const t=TP[p.t],f=FI[p.i]||{},c=CI[p.g],ex=[...(f.u||[]),...t.u,...(c.u||[])].filter(x=>x&&x[1].startsWith('http')),[ec,et]=estado(p),L=lista(),n=L.indexOf(p),q=p.g==='otr'?cerca(p):null,sm=['mp','x','da','xt','cu','xp'].includes(p.t)||(p.t==='k'&&!p.ms.length);
  $('pl').innerHTML=`<div class="na"><button id="an" type="button" aria-label="Pieza anterior">‹</button><button id="to" class="se tx" type="button">Ver la lista</button><button id="si" type="button" aria-label="Pieza siguiente">›</button></div>
<h2>${p.n}</h2><div class="cod"><b>${p.i}</b><span class="s">${n<0?'':`${n+1} de ${L.length}. `}Cara ${p.l.toUpperCase()}</span></div>
<button class="fo" id="fo" type="button" aria-label="Ampliar la foto de cerca"><img src="cerca/${p.i}.jpg" width="720" height="720" alt="Foto de cerca de ${p.i}, ${p.n.toLowerCase()}"></button><span class="s">Foto real. Tócala para ampliarla.</span>
<dl>${p.m?`<dt>Marca</dt><dd>${p.m}</dd>`:''}${p.o?`<dt>Valor</dt><dd>${p.o}</dd>`:''}<dt>Circuito</dt><dd>${c.n}</dd>${q?`<dt>Cerca de</dt><dd><a href="#${q.i}">${q.i}, ${q.n.toLowerCase()}</a></dd>`:''}<dt>Certeza</dt><dd>${f.c||t.c||(p.m?'Leída en su marca':'Por su forma')}</dd></dl>
${sm?'':`<p class="es ${ec}">${et}</p>`}
<h3>Qué es</h3>${f.x?`<p>${f.x}</p>`:''}<p>${t.x}</p><h3>Qué hace en tu módulo</h3><p>${f.h||c.h}</p>
<h3>Cómo medirla</h3><p>${f.d||t.d}</p>${p.ms.length?`<p class="s">Módulo fuera del auto y sin corriente. Toca una medida para ver las puntas en el mapa.</p><ul class="me">${p.ms.map((m,i)=>`<li><button type="button" data-i="${i}"><span class="pu"><em>+</em><span><b>Roja</b> en ${m[2]}</span></span><span class="pu n"><em>−</em><span><b>Negra</b> en ${m[3]}</span></span><span class="va">Correcto: <b>${m[4]}</b></span>${m[5]||m[6]?`<span class="va">Mojado: <b>${m[5]}</b>. Bueno: <b>${m[6]}</b></span>`:p.g==='ig'?'<span class="va">Ya medida: dio igual en los dos módulos. No se guardó el número.</span>':''}</button></li>`).join('')}</ul>`:''}
<h3>Si falla</h3><p>${f.f||t.f}</p><p>${c.f}</p><h3>Qué puedes hacer</h3><ul>${[...(f.a||[]),...t.a].map(a=>`<li>${a}</li>`).join('')}</ul>
<h3>Sigue con</h3><ul class="ir" style="margin-top:8px">${SI[p.g].map(([x,u])=>`<li><a href="${u}">${x}</a></li>`).join('')}</ul>${ex.length?`<h3>Para saber más</h3><ul>${enl(ex)}</ul>`:''}`;
  $('pl').querySelectorAll('.me button').forEach(b=>{b.setAttribute('aria-pressed',+b.dataset.i===med);b.onclick=()=>{med=+b.dataset.i;$('pl').querySelectorAll('.me button').forEach(x=>x.setAttribute('aria-pressed',x===b));$('mn').classList.remove('grande');capas();ver(1)}});
  $('to').onclick=()=>{const id=p.i;sel=null;indice();capas();V.todo();history.replaceState(null,'',location.pathname+(cir[0]==='g'?'#c-'+cir.slice(2):''));const b=$('pl').querySelector(`[data-p="${id}"]`);b?.scrollIntoView({block:'center'});b?.focus({preventScroll:true})};
  const pasa=d=>{const l=L.length?L:PZ;abrir(l[(l.indexOf(p)+d+l.length)%l.length],1)};$('an').onclick=()=>pasa(-1);$('si').onclick=()=>pasa(1);$('fo').onclick=()=>{$('dg').showModal();F.pon(`<img src="cerca/${p.i}.jpg" alt="Foto de cerca de ${p.i}">`,720,720)};$('pl').scrollTop=0;
}
function abrir(p,mueve=1){const id=document.activeElement?.id;sel=p;med=Math.max(0,p.ms.findIndex(cercas));if(p.l!==cara)pon(p.l);ficha(p);capas();if(mueve||V.z<2)ver();history.replaceState(null,'','#'+p.i);if(id==='an'||id==='si')$(id).focus({preventScroll:true});gran(0)}
function indice(){const L=lista(),op=(v,t)=>`<option value="${v}"${v===cir?' selected':''}>${t}</option>`,nu=f=>PZ.filter(f).length;
  if(!$('q'))$('pl').innerHTML=`<h1>Todas las piezas de la placa</h1><p>Toca una pieza en la foto o búscala aquí. Verás qué es, dónde van la Roja + y la Negra −, y qué hacer si falla.</p>
<label>Buscar<input id="q" type="search" placeholder="AR574, 103, diodo…" autocomplete="off"></label><label>Mostrar<select id="fi">${op('',`Todas (${PZ.length})`)}<optgroup label="Por circuito">${Object.entries(CI).map(([k,c])=>op('g:'+k,`${c.n} (${nu(p=>p.g===k)})`)).join('')}</optgroup><optgroup label="Por tipo">${Object.entries(TI).map(([k,c])=>op('t:'+k,`${c[0]} (${nu(p=>c[1].includes(p.t))})`)).join('')}</optgroup></select></label><div id="ls" aria-live="off"></div><p class="s" style="margin-top:22px">Esto no es el plano de Toyota. Las piezas se identificaron por su marca o por la foto, y las uniones se dedujeron de las pistas. Quedan fuera algunas piezas diminutas que no se distinguen bien.</p>`;
  $('q').value=bus;$('q').oninput=e=>{bus=e.target.value;pinta()};$('fi').onchange=e=>{cir=e.target.value;history.replaceState(null,'',location.pathname+(cir[0]==='g'?'#c-'+cir.slice(2):''));pinta();const l=lista();if(cir&&!l.some(p=>p.l===cara)&&l[0])pon(l[0].l)};pinta()}
function pinta(){const L=lista();$('ls').innerHTML=L.length?Object.entries(CI).map(([k,c])=>{const a=L.filter(p=>p.g===k);return a.length?`<h3 class="gt">${c.n}</h3><p class="s" style="margin:8px 0">${c.q}</p>${cir==='g:'+k?`<ul class="ir" style="margin:0 0 14px">${SI[k].map(([x,u])=>`<li><a href="${u}">${x}</a></li>`).join('')}</ul>`:''}<ul class="li">${a.map(p=>`<li><button type="button" data-p="${p.i}"><b>${p.i}</b><span style="color:inherit">${p.n}</span><span>${p.o||p.m||''}</span></button></li>`).join('')}</ul>`:''}).join(''):`<p class="es">No hay ninguna pieza con «${bus.replace(/[<>&]/g,'')}».</p><button id="li" type="button" style="margin-top:12px">Ver todas</button>`;if($('li'))$('li').onclick=()=>{bus=cir='';$('q').value='';$('fi').value='';pinta()};capas()}
$('pl').addEventListener('click',e=>{const b=e.target.closest('[data-p]');if(b)abrir(ID.get(b.dataset.p.toLowerCase()))});
const F=new Visor($('fv'),{max:8});$('fx').onclick=()=>$('dg').close();$('f+').onclick=()=>F.mas();$('f-').onclick=()=>F.menos();
$('ca').onclick=()=>pon('a');$('cb').onclick=()=>pon('b');$('z+').onclick=()=>V.mas();$('z-').onclick=()=>V.menos();$('z0').onclick=()=>V.todo();
const gran=v=>{$('mn').classList.toggle('grande',!!v);$('gr').textContent=v?'Ver la ficha':'Solo el mapa'};$('gr').onclick=()=>gran(!$('mn').classList.contains('grande'));
V.cambia=F.cambia=null;const hash=()=>{const g=location.hash.match(/^#c-(\w+)$/)?.[1];if(CI[g]){sel=null;bus='';cir='g:'+g;const q=PZ.find(p=>p.g===g);if(q.l!==cara)pon(q.l);$('pl').replaceChildren();indice();V.todo();gran(0);requestAnimationFrame(()=>{$('pl').scrollTop=$('fi').parentNode.offsetTop-$('pl').offsetTop-14});return true}const p=ID.get(decodeURIComponent(location.hash.slice(1)).toLowerCase());if(p&&p!==sel){pon(p.l);abrir(p)}return p};addEventListener('hashchange',hash);
pon('a');if(!hash())indice();
}

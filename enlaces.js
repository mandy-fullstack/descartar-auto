// Une las tres páginas: recuerda de dónde vienes y ofrece volver a ese punto exacto.
{
const K='vuelta',pag=u=>u.pathname.replace(/index\.html$/,''),aqui=pag(location);
const guarda=v=>{try{v?sessionStorage.setItem(K,JSON.stringify(v)):sessionStorage.removeItem(K)}catch{}};
const origen=a=>{const c=a.closest('[data-de]');if(c)return[c.dataset.de,c.dataset.k?'#caso-'+c.dataset.k:c.id?'#'+c.id:location.hash];
  const p=document.querySelector('#pl .cod b');if(p)return['la pieza '+p.textContent,'#'+p.textContent];
  const s=a.closest('section[id]'),h=s?.querySelector('h2');return h?.textContent?['«'+h.textContent+'»','#'+s.id]:null};
document.addEventListener('click',e=>{const a=e.target.closest('a[href]');if(!a||a.target==='_blank')return;const u=new URL(a.href);if(u.origin!==location.origin||pag(u)===aqui||a.classList.contains('vol'))return;
  const o=a.closest('.pag')?null:origen(a);guarda(o&&{a:pag(u),u:aqui+o[1],t:o[0]})},true);
let v=null;try{v=JSON.parse(sessionStorage.getItem(K))}catch{}
if(v&&v.a===aqui&&typeof v.u==='string'&&new URL(v.u,location.origin).origin===location.origin){const b=document.createElement('a');b.className='vol';b.href=v.u;b.textContent='‹ Volver a '+v.t;b.addEventListener('click',()=>guarda(null));document.querySelector('.pag').after(b);
  // se esconde si te alejas de donde llegaste, para no tapar la lectura
  setTimeout(()=>{const y=scrollY;addEventListener('scroll',()=>{b.hidden=Math.abs(scrollY-y)>innerHeight*1.5},{passive:true})},900)}
// alto real del menú fijo, para que cada salto caiga justo debajo
const n=document.querySelector('.pag'),s=document.querySelector('.nav,.sec'),r=document.documentElement,mide=()=>{const h=getComputedStyle(n).position==='sticky'?n.offsetHeight:0;r.style.setProperty('--pg',h+'px');r.style.scrollPaddingTop=h+(s&&getComputedStyle(s).position==='sticky'?s.offsetHeight:0)+14+'px'};mide();addEventListener('resize',mide);document.fonts?.ready.then(mide);
}

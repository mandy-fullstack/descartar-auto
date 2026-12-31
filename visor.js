// Visor con zoom: pellizco, arrastre, doble toque, rueda y teclas. Tamaño por ancho, para que la foto quede nítida.
class Visor{
  constructor(el,{max=14,toque}={}){
    this.el=el;this.max=max;this.toque=toque;this.z=1;this.x=0;this.y=0;this.d=new Map();
    this.h=document.createElement('div');this.h.className='hoja';el.append(this.h);
    el.addEventListener('pointerdown',e=>{if(e.target.closest('button'))return;el.setPointerCapture(e.pointerId);this.d.set(e.pointerId,[e.clientX,e.clientY]);if(this.d.size===1){this.ini=[e.clientX,e.clientY];this.mov=0}else this.mov=1;this.quieto()});
    el.addEventListener('pointermove',e=>{const p=this.d.get(e.pointerId);if(!p)return;const a=[...this.d.values()].map(v=>[...v]);this.d.set(e.pointerId,[e.clientX,e.clientY]);const b=[...this.d.values()];
      if(this.d.size===1){if(Math.hypot(e.clientX-this.ini[0],e.clientY-this.ini[1])>7)this.mov=1;if(this.mov){this.x+=b[0][0]-a[0][0];this.y+=b[0][1]-a[0][1];this.dib()}}
      else{const r=el.getBoundingClientRect(),m=v=>[(v[0][0]+v[1][0])/2-r.left,(v[0][1]+v[1][1])/2-r.top],t=v=>Math.hypot(v[0][0]-v[1][0],v[0][1]-v[1][1]),A=m(a),B=m(b);this.x+=B[0]-A[0];this.y+=B[1]-A[1];this.a(this.z*t(b)/(t(a)||1),...B)}});
    const fin=e=>{if(!this.d.delete(e.pointerId)||e.type!=='pointerup'||this.mov||this.d.size)return;const r=el.getBoundingClientRect(),X=e.clientX-r.left,Y=e.clientY-r.top,t=e.timeStamp,q=this.ul;
      if(q&&t-q[0]<320&&Math.hypot(X-q[1],Y-q[2])<30){this.ul=0;this.suave(()=>this.a(this.z>2.6?1:this.z*2.4,X,Y))}else{this.ul=[t,X,Y];this.toque?.((X-this.x)/this.w,(Y-this.y)/this.alto,this)}};
    for(const n of['pointerup','pointercancel'])el.addEventListener(n,fin);
    el.addEventListener('wheel',e=>{e.preventDefault();const r=el.getBoundingClientRect();this.quieto();this.a(this.z*Math.exp(-e.deltaY*(e.ctrlKey?.012:.0022)),e.clientX-r.left,e.clientY-r.top)},{passive:false});
    el.addEventListener('keydown',e=>{const k=e.key,p=70;if(k==='+'||k==='=')this.mas();else if(k==='-')this.menos();else if(k==='0')this.todo();else if(k.startsWith('Arrow')){this.x+=k==='ArrowLeft'?p:k==='ArrowRight'?-p:0;this.y+=k==='ArrowUp'?p:k==='ArrowDown'?-p:0;this.dib()}else return;e.preventDefault()});
    this.ro=new ResizeObserver(()=>{if(!this.W||!el.clientWidth)return;const c=this.centro(),a=this.b;this.cabe();if(a){this.x=el.clientWidth/2-c[0]*this.w;this.y=el.clientHeight/2-c[1]*this.alto}this.dib()});this.ro.observe(el);
  }
  pon(html,W,H){this.W=W;this.H=H;this.h.innerHTML=html;this.z=1;this.cabe();this.x=this.y=0;this.dib()}
  cabe(){this.b=Math.min(this.el.clientWidth/this.W,this.el.clientHeight/this.H)*this.W}
  get w(){return this.b*this.z} get alto(){return this.w*this.H/this.W}
  centro(){return this.b?[(this.el.clientWidth/2-this.x)/this.w,(this.el.clientHeight/2-this.y)/this.alto]:[.5,.5]}
  a(z,X,Y){z=Math.min(this.max,Math.max(1,z));const k=z/this.z;this.x=X-(X-this.x)*k;this.y=Y-(Y-this.y)*k;this.z=z;this.dib()}
  dib(){const f=(p,t,v)=>t<=v?(v-t)/2:Math.min(0,Math.max(v-t,p)),e=this.el;this.x=f(this.x,this.w,e.clientWidth);this.y=f(this.y,this.alto,e.clientHeight);this.h.style.width=this.w+'px';this.h.style.height=this.alto+'px';this.h.style.transform=`translate(${this.x}px,${this.y}px)`;this.cambia?.(this.z)}
  suave(f){this.h.classList.add('sua');f();clearTimeout(this.t);this.t=setTimeout(()=>this.quieto(),320)}
  quieto(){this.h.classList.remove('sua')}
  mas(){this.suave(()=>this.a(this.z*1.7,this.el.clientWidth/2,this.el.clientHeight/2))}
  menos(){this.suave(()=>this.a(this.z/1.7,this.el.clientWidth/2,this.el.clientHeight/2))}
  todo(){this.suave(()=>{this.z=1;this.dib()})}
  // lleva a una caja en %; parte = cuánto del visor ocupa
  ir([x0,y0,x1,y1],parte=.34){const e=this.el,cw=(x1-x0)/100*this.b,ch=(y1-y0)/100*this.b*this.H/this.W;this.suave(()=>{this.z=Math.min(this.max,Math.max(1,parte*Math.min(e.clientWidth/cw,e.clientHeight/ch)));this.x=e.clientWidth/2-(x0+x1)/200*this.w;this.y=e.clientHeight/2-(y0+y1)/200*this.alto;this.dib()})}
}

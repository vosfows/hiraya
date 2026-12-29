// Tileable value noise. Each octave wraps at the edge so drifting banks never reset.
function cloud(seed:number) {
 const tile=document.createElement('canvas')
 tile.width=512;tile.height=192
 const ctx=tile.getContext('2d')!, pixels=ctx.createImageData(512,192)
 const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 const mix=(a:number,b:number,f:number)=>a+(b-a)*f
 const ease=(x:number)=>x*x*(3-2*x)
 const field=new Float32Array(512*192)
 for(let j=0;j<6;j++){
  const w=6<<j,h=3<<j,grid=Float32Array.from({length:w*h},random)
  const at=(x:number,y:number)=>grid[(y%h)*w+x%w]
  for(let y=0;y<192;y++){
   const v=y*h/192,b=v|0,t=ease(v-b)
   for(let x=0;x<512;x++){
    const u=x*w/512,a=u|0,s=ease(u-a)
    field[y*512+x]+=(mix(mix(at(a,b),at(a+1,b),s),mix(at(a,b+1),at(a+1,b+1),s),t)-.42)*(.59**j)
   }
  }
 }
 for(let i=0;i<field.length;i++){
  const edge=Math.sin(Math.PI*(i>>9)/192)
  pixels.data.set([244,243,228,Math.max(0,field[i]+.16)*255*edge**2],i*4)
 }
 ctx.putImageData(pixels,0,0)
 return tile
}
export function weather(el:HTMLCanvasElement,progress:()=>number){
 const c=el.getContext('2d')
 if(!c)return
 const banks=[cloud(14),cloud(188)]
 let frame=0,last=0,clock=0
 const smooth=(a:number,b:number,x:number)=>{const n=Math.max(0,Math.min(1,(x-a)/(b-a)));return n*n*(3-2*n)}
 let w=el.clientWidth,h=el.clientHeight,dpr=1
 const resize=()=>{
  w=el.clientWidth;h=el.clientHeight
  dpr=Math.min(devicePixelRatio,1.5,Math.sqrt(1250000/Math.max(1,w*h)))
 }
 resize()
 const observer=new ResizeObserver(resize)
 observer.observe(el)
 function draw(now:number){
  frame=requestAnimationFrame(draw)
  const p=progress()*8
  if(document.hidden||now-last<31)return
  if(p>1.9&&p<4.1){if(last!==0)c!.clearRect(0,0,el.width,el.height);last=0;return}
  clock+=Math.min(70,now-last)/1000;last=now
  const t=clock
  if(el.width!==Math.round(w*dpr)||el.height!==Math.round(h*dpr)){
   el.width=Math.round(w*dpr);el.height=Math.round(h*dpr)
  }
  const ctx=c!
  ctx.setTransform(dpr,0,0,dpr,0,0)
  ctx.clearRect(0,0,w,h)
  const morning=1-smooth(.12,1.72,p),late=smooth(4.1,4.95,p),night=smooth(6.15,7.4,p)
  function bank(i:number,y:number,height:number,speed:number,alpha:number){
   if(alpha<.001)return
   const width=Math.max(770,w*1.18)
   const x=((speed*t+w*p*.055)%width+width)%width
   ctx.globalAlpha=alpha
   const top=(y+.015*Math.sin(t*.17+i))*h
   for(const offset of [x-width,x])ctx.drawImage(banks[i],offset,top,width+1,height*h)
  }
  bank(0,.08-.08*p,.28,8,.42*morning)
  bank(1,.22-.105*p,.30,-13,.33*morning)
  bank(0,.44-.17*p,.2,23,.18*morning)
  if(late){
   bank(1,.21+(p-5)*.036,.20,6,late*(.18-.1*night))
   bank(0,.39+(p-5)*.025,.21,-10,late*.09)
  }
  // Stagger wingbeats and glides, with the far flock passing higher and slower.
  const daylight=(morning+late)*(1-smooth(6,6.85,p))
  if(daylight>0)for(let flock=0;flock<2;flock++){
   const far=flock===1,span=far?11:19
   const phase=(t/(far?51:34)+(far?.77:.31)+p*.037)%1
   const lead=(far?1-phase:phase)*1.48-.24
   const height=(far?.185:.252)+.022*Math.sin(t*.33+flock)-.04*Math.min(p,1)
   for(let i=0;i<(far?4:6);i++){
    const x=w*lead+(far?1:-1)*span*i*1.55
    if(x< -24||x>w+24)continue
    const y=height*h+span*(Math.sin(i*2.2)*.88+(i%2?1:-1)*i*.29)+4*Math.sin(t*.85+i)
    const s=span*(.79+.21*Math.cos(i*3.8))*(w<650?.7:1)
    const glide=smooth(-.4,.4,Math.sin(t*1.8+i*3))
    const lift=-.26+.47*Math.sin(t*(12+i*.63)+i)*glide
    ctx.save();ctx.translate(x,y);ctx.rotate(.16*Math.sin(t*.8+i));ctx.scale(s,s)
    ctx.globalAlpha=daylight*(far?.57:.89);ctx.fillStyle='#101c19'
    ctx.beginPath();ctx.moveTo(0,.09)
    for(const side of [-1,1]){
     ctx.quadraticCurveTo(side*.16,lift*.8,side*.57,lift)
     ctx.quadraticCurveTo(side*.22,lift*.55,0,.17)
    }
    ctx.closePath();ctx.fill();ctx.restore()
   }
  }
  ctx.globalAlpha=1
 }
 frame=requestAnimationFrame(draw)
 return ()=>{observer.disconnect();cancelAnimationFrame(frame)}
}

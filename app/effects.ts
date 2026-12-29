export async function lights(canvas: HTMLCanvasElement, progress:()=>number){
 const T=await import('three')
 if(!canvas.isConnected||!canvas.getContext('webgl2'))return
 const r=new T.WebGLRenderer({canvas,alpha:true}),scene=new T.Scene(),cam=new T.OrthographicCamera(-1,1,1,-1,0,2)
 const g=new T.BufferGeometry(), count=innerWidth<700?65:165
 g.setAttribute('position',new T.Float32BufferAttribute(Array.from({length:count*3},(_,i)=>i%3===2?0:Math.random()*2-1),3))
 const m=new T.ShaderMaterial({transparent:true,uniforms:{t:{value:0}},vertexShader:`
 uniform float t; varying float a; varying float fly;
 void main(){
 vec2 p=position.xy;
 float seed=p.x*86.;
 fly=step(p.y,0.1); if(fly<0.5)p.y=.58+p.y*.42;
 p+=fly*.036*vec2(sin(t*.66+seed),cos(t*.92+seed));
 a=.55+.42*sin(t*1.8+seed);
 gl_Position=vec4(p,0.,1.);
 gl_PointSize=3.+fly*11.;
 }`,fragmentShader:`
 varying float a; varying float fly;
 void main(){
 float d=length(gl_PointCoord-.5);
 gl_FragColor=vec4(mix(vec3(1.),vec3(1.,.82,.34),fly),a*(1.-smoothstep(.0,.5,d))*(1.-.68*fly*smoothstep(.06,.2,d)));
 }`})
 scene.add(new T.Points(g,m))
 let frame=0,last=0
 function draw(t:number){
 frame=requestAnimationFrame(draw)
 if(document.hidden||progress()<.795||t-last<33)return
 last=t
 const w=canvas.clientWidth,h=canvas.clientHeight
 if(canvas.width!==w||canvas.height!==h)r.setSize(w,h,false)
 m.uniforms.t.value=t/1000
 r.render(scene,cam)
 }
 draw(0)
 return ()=>{cancelAnimationFrame(frame);g.dispose();m.dispose();r.dispose()}
}
export function atmosphere(progress:()=>number){
 const ctx=new AudioContext(),gain=ctx.createGain(),filter=ctx.createBiquadFilter(),noise=ctx.createBuffer(1,ctx.sampleRate*5,ctx.sampleRate),source=ctx.createBufferSource()
 gain.gain.value=.045
 const samples=noise.getChannelData(0)
 for(let i=0;i<samples.length;i++)samples[i]=Math.random()*2-1
 source.buffer=noise;source.loop=true;source.connect(filter).connect(gain).connect(ctx.destination);source.start()
 function chirp(start:number,hz:number,len:number){
 const o=ctx.createOscillator(),v=ctx.createGain()
 o.frequency.setValueAtTime(hz,start);o.frequency.exponentialRampToValueAtTime(hz*(progress()>.8?1.04:1.55),start+len)
 v.gain.setValueAtTime(0,start);v.gain.linearRampToValueAtTime(.09,start+len*.3);v.gain.linearRampToValueAtTime(0,start+len)
 o.connect(v).connect(gain);o.start(start);o.stop(start+len)
 }
 let tick=0
 const id=setInterval(()=>{
 const p=progress(),t=ctx.currentTime
 filter.frequency.setTargetAtTime(480+Math.sin(t)*140+Math.sin(p*3)*600,t,.45)
 if(p>.8){for(let j=0;j<3;j++)chirp(t+j*.09,3600,.06)}
 else if(p<.38&&tick%8===0){chirp(t,1600,.17);chirp(t+.23,2100,.1)}
 tick++
 },480)
 return ()=>{clearInterval(id);ctx.close()}
}

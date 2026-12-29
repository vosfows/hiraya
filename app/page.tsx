'use client'
import {useState,useRef,useEffect} from 'react'
import {Sunrise,Sun,CloudSun,Sunset,Moon,Stars,ArrowDown,ArrowUp,ArrowRight,ArrowUpRight,X,Menu,ChevronLeft,ChevronRight,Minus,Plus,Download} from 'lucide-react'
import {gsap} from 'gsap'
import {ScrollTrigger} from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import {weather} from './weather'
import {atmosphere,lights} from './effects'
import {menu} from './menu'
import MenuSection from './MenuSection'
const stages=['Morning mist','Sunrise','Mountain morning','Afternoon','Harvest','Golden hour','Sunset','Blue hour','Evening']
const hours=['05:30 AM','07:00 AM','10:00 AM','02:00 PM','04:00 PM','05:00 PM','06:00 PM','06:30 PM','07:30 PM']
const icons=[Sunrise,Sunrise,CloudSun,Sun,Sun,Sun,Sunset,Stars,Moon]
const links=['Our Story','Experience','Menu','Gallery','Visit Us','Reserve a Table']
const ids=['story','experience','menu','gallery','visit','reserve']
const photos=['batad','houses','women','kamayan','feast','view13','89','64','view14','rice']
const titles=['The terraces of Batad','Stilt houses of Bangaan','In the fields of Banaue','Kamayan, by hand','A shared feast','Stairways to heaven','First light in Banaue','Dusk over the valley','Banaue after dark','A handful of grains']
const panels=['The View','The Architecture','The People','The Tradition','The Table']
const dishes=menu.flat()
const img=(file:string|number)=>'/img/'+file+'.webp'
function Logo(){return <a href="#home" className="logo" aria-label="Hiraya home"><svg viewBox="0 0 70 31" fill="none" stroke="currentColor" strokeWidth="1.35" aria-hidden="true">
<path d="M23 17a12 12 0 0 1 24 0M2 15Q29 14 52 30M9 20Q31 21 43 31M17 26Q27 26 34 31M35 21Q52 12 68 14M43 24Q54 18 62 19M50 27L57 24"/>
{Array.from({length:11},(_,i)=><path key={i} transform={'rotate('+(i-5)*15+' 35 17)'} d="M35 0v3"/>)}</svg>HIRAYA</a>}
function Booking(){
 const [guests,G]=useState(2),[busy,B]=useState(false),[result,R]=useState('')
 const dialog=useRef<HTMLDialogElement>(null)
 const today=()=>new Date(Date.now()+8*3600000).toISOString().slice(0,10)
 const [date,D]=useState('')
 useEffect(()=>D(today()),[])
 return <><form onSubmit={e=>{
 e.preventDefault()
 const data=new FormData(e.currentTarget),time=String(data.get('time')),day=String(data.get('date'))
 if(new Date(day+'T'+time+':00+08:00').getTime()<Date.now()){R('Choose a future time in the Philippines.');dialog.current?.showModal();return}
 B(true);setTimeout(()=>{B(false);R(day+' · '+time+' PHT · '+guests+' guest'+(guests===1?'':'s')+' · '+data.get('area'));dialog.current?.showModal()},500)
 }}>
 <label>Full name<input required autoComplete="name" placeholder="Your name" pattern=".*\S.*"/></label>
 <label>Email address<input type="email" required placeholder="you@example.com"/></label>
 <label>Contact number<input type="tel" required pattern="[+0-9 \(\)\-]{7,22}" placeholder="+63"/></label>
 <label>Date<input required type="date" name="date" min={date}/></label>
 <label>Time · Manila<select name="time" defaultValue="17:00">{Array.from({length:27},(_,i)=>{let h=7+Math.floor(i/2),m=i%2?'30':'00';return <option key={i} value={String(h).padStart(2,'0')+':'+m}>{h%12||12}:{m} {h<12?'AM':'PM'}</option>})}</select></label>
 <div>Guests<div className="flex justify-between items-center counter"><button aria-label="Remove guest" type="button" disabled={guests===1} onClick={()=>G(guests-1)}><Minus/></button>{guests}<button aria-label="Add guest" type="button" onClick={()=>G(guests+1)}><Plus/></button></div></div>
 <label>Dining preference<select name="area">{['Terrace','Indoor','Sunset','Private'].map(a=><option key={a}>{a} dining</option>)}</select></label>
 <label>Special requests<input placeholder="Optional"/></label>
 <button className="btn" disabled={busy}>{busy?'Preparing…':'Preview reservation'}<ArrowRight/></button>
 </form><dialog ref={dialog}><button className="close" aria-label="Close" onClick={()=>dialog.current?.close()}><X/></button><div className="pad"><h3>Reservation preview</h3><p>{result}</p><p>Demo only. No booking was made or sent.</p></div></dialog></>
}
export default function Home(){
 const [stage,S]=useState(0),[open,O]=useState(false),[sound,A]=useState(false),[photo,P]=useState(0),[dish,F]=useState(-1),[slide,L]=useState(0)
 const gallery=useRef<HTMLDialogElement>(null),detail=useRef<HTMLDialogElement>(null),canvas=useRef<HTMLCanvasElement>(null),track=useRef<HTMLDivElement>(null),progress=useRef(0)
 const change=(n:number)=>P(i=>(i+n+photos.length)%photos.length)
 const start=useRef(0)
 useEffect(()=>{if(sound)return atmosphere(()=>progress.current)},[sound])
 useEffect(()=>{
 gsap.registerPlugin(ScrollTrigger)
 const reduced=matchMedia('(prefers-reduced-motion:reduce)').matches
 const root=document.documentElement
 const touch=matchMedia('(pointer:coarse)').matches
 const pin=matchMedia('(min-width:1025px) and (min-height:700px) and (pointer:fine) and (hover:hover)')
 const landscape=document.querySelector<HTMLElement>('.scene')!
 const opening=document.querySelector<HTMLElement>('.opening')!
 const menuMode=matchMedia('(max-width:960px), (max-height:540px)')
 const closeMenu=()=>O(false)
 menuMode.addEventListener('change',closeMenu)
 ScrollTrigger.config({ignoreMobileResize:true})
 const stopWeather=reduced?undefined:weather(document.querySelector<HTMLCanvasElement>('.weather')!,()=>progress.current)
 const cover=new Image()
 cover.src=img(80)
 cover.decode().catch(()=>{}).finally(()=>root.classList.add('ready'))
 const cursor=touch||reduced?()=>{}:elCursor()
 function elCursor(){
 const c=document.getElementById('pointer')!
 function follow(e:PointerEvent){
 const target=(e.target as HTMLElement).closest('.track,.mosaic button,a.btn,.plain')
 c.textContent=target?.matches('.track')?'Drag':target?.matches('.mosaic button')?'View':target?.matches('.btn')?'Reserve':'Explore'
 c.style.transform='translate('+ (e.clientX+14)+'px,'+(e.clientY+14)+'px)'
 c.style.opacity=target&&!reduced?'1':'0'
 }
 document.addEventListener('pointermove',follow)
 return ()=>document.removeEventListener('pointermove',follow)
 }
 const lenis=reduced||touch?null:new Lenis({autoRaf:true,anchors:true,lerp:.12,prevent:node=>node.tagName==='DIALOG'||node.classList.contains('mobileNav')||node.classList.contains('track')&&!pin.matches})
 let dispose:(()=>void)|undefined,active=true
 let started=false
 const setupLights=()=>{
  if(started||reduced)return
  started=true
  lights(canvas.current!,()=>progress.current).then(fn=>{if(active)dispose=fn;else fn?.()}).catch(()=>{})
 }
 const el=(id:string)=>document.getElementById(id)!
 const pos=(id:string)=>el(id).getBoundingClientRect().top+scrollY
 const clamp=(x:number)=>Math.max(0,Math.min(1,x))
 let marks:number[]=[]
 const measure=()=>{marks=[0,...['story','experience','menu','harvest','gold','sunset','blue','gallery'].map(pos)]}
 let lastY=-1,lastStage=-1
 const update=()=>{
 const y=scrollY
 const reel=track.current!
 if(!reduced&&pin.matches&&y>=marks[2]&&y<marks[3]&&lastY!==y){
 reel.scrollLeft=clamp((y-marks[2])/(marks[3]-marks[2]-innerHeight))*(reel.scrollWidth-reel.clientWidth)
 }
 lastY=y
 let k=0
 while(k<8&&y>=marks[k+1])k++
 const p=k+(k===8?0:clamp((y-marks[k])/(marks[k+1]-marks[k])))
 progress.current=p/8
 if(p>4.8)setupLights()
 const stage=Math.round(p)
 if(lastStage!==stage){lastStage=stage;S(stage)}
 const set=(key:string,x:number)=>{
  const style=(key==='lift'?opening:landscape).style
  const value=String(Math.round(x*10000)/10000)
  if(style.getPropertyValue('--'+key)!==value)style.setProperty('--'+key,value)
 }
 landscape.classList.toggle('covered',y>marks[3]+innerHeight&&y<marks[4]-innerHeight*1.2)
 const phase=(a:number,b:number)=>{const v=clamp((p-a)/(b-a));return v*v*(3-2*v)}
 const dawn=reduced?0:phase(0,1.05), push=reduced?0:phase(4.12,7.88)
 set('dawn',dawn);set('push',push)
 set('day',phase(.69,1.65));set('dusk',phase(3.98,4.85))
 set('amber',phase(4,5.35)*(1-phase(5.95,6.8)))
 set('rose',phase(5.18,6.18)*(1-phase(6.23,7.16)))
 set('night',phase(6.08,7.44));set('stars',phase(6.4,7.4))
 set('orbit',phase(4.58,6.68))
 set('glow',phase(4.28,4.96)*(1-phase(6.1,6.66)))
 set('lift',reduced?0:phase(0,.42))
 root.classList.toggle('heroGone',!reduced&&p>=.42)
 root.classList.toggle('scrolled',y>60)
 root.classList.toggle('paper',y>marks[3]-innerHeight*.48&&y<marks[4]-innerHeight*.48)
 root.classList.toggle('inside',y>marks[1]*.67&&y<marks[5]-innerHeight*.75||y>=marks[8]-innerHeight*.75)
 }
 measure();update()
 const scroll=ScrollTrigger.create({start:0,end:'max',onUpdate:update,onRefresh:()=>{measure();update()}})
 const ctx=gsap.context(()=>{
 if(reduced)return
 gsap.utils.toArray<HTMLElement>('.moment>div').forEach(node=>{
 const scene=node.parentElement!
 gsap.timeline({scrollTrigger:{trigger:scene,start:'top bottom',end:'bottom top',scrub:true}})
 .fromTo(node,{opacity:0,y:55},{opacity:1,y:0,duration:.36,ease:'sine.inOut'})
 .to(node,{opacity:1,duration:.28}).to(node,{opacity:0,y:-55,duration:.36,ease:'sine.inOut'})
 })
 gsap.utils.toArray<HTMLElement>('.reveal:not(.moment>div)').forEach(node=>gsap.from(node,{y:40,opacity:0,duration:1,ease:'power2.out',scrollTrigger:{trigger:node,start:'top 94%',once:true}}))
 })
 const refresh=()=>ScrollTrigger.refresh()
 let width=innerWidth,timer=0
 const realign=()=>{
  if(width===innerWidth)return
  width=innerWidth
  clearTimeout(timer)
  timer=window.setTimeout(()=>{
   lastY=-1
   refresh()
   if(!pin.matches){
    const strip=track.current!
    strip.scrollLeft=(strip.children[Number(strip.dataset.slide||0)] as HTMLElement).offsetLeft
   }
  },160)
 }
 window.addEventListener('resize',realign)
 document.fonts.ready.then(()=>{if(active)refresh()})
 let down=false,x=0,left=0
 const strip=track.current!
 strip.onpointerdown=e=>{if(e.pointerType==='touch')return;down=true;x=e.clientX;left=strip.scrollLeft;strip.setPointerCapture(e.pointerId)}
 strip.onpointermove=e=>{if(down)strip.scrollLeft=left+x-e.clientX}
 strip.onlostpointercapture=()=>{down=false}
 const esc=(e:KeyboardEvent)=>{if(e.key==='Escape')O(false)}
 document.addEventListener('keydown',esc)
 return ()=>{active=false;clearTimeout(timer);window.removeEventListener("resize",realign);menuMode.removeEventListener("change",closeMenu);stopWeather?.();cursor();dispose?.();document.removeEventListener('keydown',esc);lenis?.destroy();scroll.kill();ctx.revert()}
 },[])
 const Icon=icons[stage]
 const link=(i:number)=><a key={i} href={'#'+ids[i]} onClick={()=>O(false)}>{links[i]}</a>
 const move=(n:number)=>{const t=track.current!;t.scrollTo({left:(t.children[(slide+n+5)%5] as HTMLElement).offsetLeft,behavior:matchMedia("(prefers-reduced-motion:reduce)").matches?"instant":"smooth"})}
 function show(i:number){P(i);gallery.current?.showModal()}
 return <>
 <div className="loading" aria-hidden="true" inert><div><Logo/><p>Somewhere above the clouds…</p></div></div>
 <div id="pointer" aria-hidden="true"/>
 <div className="scene" aria-hidden="true">
 <div className="morning"/><div className="day"/>
 <div className="dusk"><div className="valley">
 <div className="horizon"><div className="sun"/></div><div className="afterglow"/>
 <div className="lamps">{[[5,38],[6,38],[9,39],[16,39],[19,42],[33,41],[34,41],[47,47],[51,47],[53,48],[55,48],[58,46],[68,43],[70,42],[72,42],[76,42],[79,45],[80,45],[82,44],[88,45],[90,44],[92,43]].map(([x,y],i)=><i key={x} style={{left:x+'%',top:y+'%',animationDelay:-i*.3+'s'}}/>)}</div>
 </div></div>
 <canvas className="weather"/><div className="foreground"/><div className="shade"/><canvas className="stars" ref={canvas}/></div>
 <header onClick={e=>{if((e.target as Element).closest("a"))O(false)}} className={open?'expanded':''}><nav>{[0,1,2].map(link)}</nav><Logo/><nav>{[3,4,5].map(link)}</nav><button className="mobile" aria-label="Toggle navigation" aria-expanded={open} onClick={()=>O(!open)}>{open?<X/>:<Menu/>}</button>
 {open&&<div className="mobileNav" data-lenis-prevent>{links.map((_,i)=>link(i))}<div className="jumps">{['home','gold','sunset','blue'].map((id,i)=>{const Glyph=[Sunrise,Sun,Sunset,Moon][i];return <a href={'#'+id} key={id} onClick={()=>O(false)}><Glyph/>{['Morning','Golden hour','Sunset','Blue hour'][i]}</a>})}</div></div>}</header>
 <aside aria-label="Journey through the day">{[0,2,3,5,6,8].map((i,j)=>{const Glyph=icons[i];return <a key={i} className={stage===i||stage===1&&i===0||stage===4&&i===3||stage===7&&i===6?'active':''} href={'#'+['home','experience','menu','gold','sunset','gallery'][j]} aria-label={stages[i]}><span>{hours[i]} · {stages[i]}</span><Glyph/></a>})}</aside>
 <div className="time"><Icon/><div>{hours[stage]}<small>{stages[stage]}</small></div></div>
 <button className={'audio '+(sound?'on':'')} aria-pressed={sound} onClick={()=>A(!sound)}><span>{[6,12,19,10,16,8,4].map((h,i)=><i key={i} style={{height:h,animationDelay:-i*.23+'s'}}/>)}</span>Sound {sound?'on':'off'}</button>
 <main>
 <div className="opening" id="home"><section className="heroPanel"><div className="hero">
 <div className="eyebrow">Banaue, Ifugao <b>✦</b> Philippines</div>
 <h1>A Taste Above<br/>the <em>Clouds.</em></h1>
 <p>Discover the soul of Filipino cuisine, embraced<br className="wide"/> by the mountains of Ifugao.</p>
 <div className="actions"><a className="btn" href="#reserve">Reserve a Table <ArrowUpRight/></a><a className="plain" href="#story">Explore the Journey <ArrowDown/></a></div></div>
 <a href="#story" className="discover">Scroll to discover<span/></a></section></div>
 <section id="story" className="split"><div className="reveal"><small>01 &nbsp; / &nbsp; Our Story</small><h2>Where the Mountains<br/>Meet the <em>Table.</em></h2><p>High above the valleys of Banaue, breakfast starts with the scent of garlic hitting a hot pan. A pot of rice steams by the window. Outside, the mist lifts one terrace at a time.</p><p>At Hiraya, we bring the warmth of a Filipino family meal to a table with a view of Ifugao. Pull up a chair. There’s always room for one more.</p><a className="plain" href="#experience">Discover the experience <ArrowDown/></a></div><figure className="reveal"><img src={img('women')} alt={titles[2]} loading="lazy"/><figcaption>In the fields of Banaue, Ifugao</figcaption></figure></section>
 <div id="experience"><section className="showcase"><div className="flex justify-between items-end"><div><small>02 &nbsp; / &nbsp; The experience</small><h2>A Table in the <em>Mountains.</em></h2></div><div className="arrows"><button aria-label="Previous experience" onClick={()=>move(-1)}><ChevronLeft/></button><button aria-label="Next experience" onClick={()=>move(1)}><ChevronRight/></button></div></div>
 <div className="track" ref={track} data-slide={slide} onScroll={e=>{const t=e.currentTarget;L(Math.round(t.scrollLeft/(t.children[1] as HTMLElement).offsetLeft))}}>{panels.map((title,i)=><figure key={title}><img draggable="false" loading="lazy" src={img(photos[i])} alt={titles[i]}/><figcaption><small>0{i+1} / 05</small><h3>{title}</h3></figcaption></figure>)}</div>
 <div className="bar"><div style={{width:(slide+1)*20+'%'}}/></div></section></div>
 <section id="menu"><div className="intro reveal"><small>03 &nbsp; / &nbsp; The menu</small><h2>From Our Land,<br/>To Your <em>Table.</em></h2><a href="/Hiraya-Menu.txt" download className="plain">Download menu <Download/></a></div>
 {menu.map((_,i)=><MenuSection key={i} index={i} onSelect={id=>{F(id);detail.current?.showModal()}}/>)}</section>
 <section className="split" id="harvest"><figure><img loading="lazy" src={img('rice')} alt="Different varieties of rice"/><figcaption>Rice in all its colors</figcaption></figure><div className="reveal"><small>04 &nbsp; / &nbsp; The harvest</small><h2>Every Grain<br/>Has a <em>Story.</em></h2><p>Look down the mountainside and trace the water’s path from one paddy to the next. The steps you see are fields, shaped and tended by generations of Ifugao farmers.</p><p>At our table, try the heirloom rice on its own before you spoon over the adobo. The first bite belongs to the grain.</p></div></section>
 {['gold','sunset','blue'].map((id,i)=><section key={id} id={id} className="moment"><div className="reveal"><small>{hours[i+5]} &nbsp; / &nbsp; {stages[i+5]}</small><h2>{['Some Moments','Stay for the','As the mountains fall silent,'][i]}<br/><em>{['Deserve to Last.','Sunset.','the table comes alive.'][i]}</em></h2>{i===1&&<a className="btn" href="#reserve">Reserve a Table <ArrowUpRight/></a>}</div></section>)}
 <section id="gallery"><small>05 &nbsp; / &nbsp; Gallery</small><h2>Memories in <em>the Making.</em></h2><div className="mosaic">{[8,4,5,1,3,7].map(i=><button className="reveal" key={i} onClick={()=>show(i)}><img loading="lazy" src={img(photos[i])} alt={titles[i]}/></button>)}</div></section>
 <section id="reserve"><small>06 &nbsp; / &nbsp; Reservations</small><h2>Your Table <em>Awaits.</em></h2><p>Try the booking form for this concept restaurant. No information is sent or saved.</p><Booking/></section>
 </main>
 <footer id="visit"><Logo/><p>Hiraya · Banaue, Ifugao, Philippines<br/>Sample dining hours · Daily, 7 AM – 9 PM</p><a href="https://www.google.com/maps/search/?api=1&query=Banaue+Rice+Terraces+Ifugao" target="_blank" rel="noreferrer" className="plain">Explore Banaue <ArrowUpRight/></a><h2><em>Hanggang sa muli.</em></h2><small>Until we meet again</small><div className="end"><span>© 2026 Hiraya</span><a href="/credits.txt">Photography credits</a><a href="#home">Return to sunrise <ArrowUp/></a></div></footer>
 <dialog ref={detail}><button className="close" aria-label="Close" onClick={()=>detail.current?.close()}><X/></button>{dish>=0&&<><img src={img(dish)} alt="Illustrative dish or ingredient"/><div className="pad"><small>₱{dishes[dish].price} · Illustrative photo</small><h3>{dishes[dish].name}</h3><p>{dishes[dish].desc}.</p></div></>}</dialog>
 <dialog className="lightbox" ref={gallery} onKeyDown={e=>{if(e.key==='ArrowLeft')change(-1);if(e.key==='ArrowRight')change(1)}} onTouchStart={e=>start.current=e.touches[0].clientX} onTouchEnd={e=>{let dx=e.changedTouches[0].clientX-start.current;if(Math.abs(dx)>35)change(dx<0?1:-1)}}>
 <button className="close" aria-label="Close" onClick={()=>gallery.current?.close()}><X/></button><img loading="lazy" src={img(photos[photo])} alt={titles[photo]}/><div className="flex items-center justify-between"><button aria-label="Previous photo" onClick={()=>change(-1)}><ChevronLeft/></button>{titles[photo]}<button aria-label="Next photo" onClick={()=>change(1)}><ChevronRight/></button></div></dialog>
 </>
}

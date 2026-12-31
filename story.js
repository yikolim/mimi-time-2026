const initialTitles=['Winter','Cancún','Westford','Montréal','Joshua Tree','Disneyland Christmas']
const $=q=>document.querySelector(q), all=q=>[...document.querySelectorAll(q)],
titles=['Winter in Philly','Cancún','Westford','Montréal','Joshua Tree','Disneyland Christmas'],
notes=['Dinner for two while the snow fell.','Two paddlers and a raccoon on shore.','Four cats sharing one patch of sun.','Our green car under the red maples.','A little blue Beetle on a winding road.','Two gingerbread friends, one last climb.'],
colors=[['#395773','#005954','#334e35','#87452d','#456179','#674f7b'],['#153735','#005149','#264333','#743f30','#825033','#564862']];
const dialog=$('dialog'),input=$('input[accept="image/*"]'),modes=all('nav button'),picture=$('#picture'),printEl=$('#print'),wash=$('#wash'),reduce=matchMedia('(prefers-reduced-motion:reduce)');
const standard=[{"k":0,"seconds":null,"ids":[44],"crops":[{"x":0.8214997900181474,"y":0.5214884518028978,"zoom":1.2317219782042117,"ratio":0.75}],"caption":"henlo who r ju"},{"k":0,"seconds":null,"ids":[45],"crops":[{"x":0.6312911844866986,"y":0.5258587110009622,"zoom":1.9576010406612192,"ratio":0.75}],"caption":"always dinner for two ☺️"},{"k":0,"seconds":null,"ids":[52],"crops":[null],"caption":"we <3 kim's"},{"k":0,"seconds":null,"ids":[46],"crops":[{"x":0.7200866455809793,"y":0.5246074246864404,"zoom":1.5950858156811547,"ratio":0.75}],"caption":""},{"k":0,"seconds":null,"ids":[41],"crops":[null],"caption":"claire becoming certified dentist!"},{"k":0,"seconds":null,"ids":[48],"crops":[{"x":0.3674533949126362,"y":0.7546970197443112,"zoom":1.675148211598328,"ratio":0.75}],"caption":"ny!"},{"k":0,"seconds":null,"ids":[43,47],"crops":[null,null],"caption":"turning green"},{"k":0,"seconds":null,"ids":[50],"crops":[null],"caption":""},{"k":0,"seconds":null,"ids":[51,19],"crops":[{"x":0.26661677936548717,"y":0.6506437814167726,"zoom":1.2666488841356027,"ratio":0.75},null],"caption":""},{"k":1,"seconds":null,"ids":[56],"crops":[{"x":0.84,"y":0.5,"zoom":1,"ratio":0.8}],"caption":""},{"k":1,"seconds":null,"ids":[66],"crops":[null],"caption":""},{"k":1,"seconds":null,"ids":[67],"crops":[{"x":0.1262307955189769,"y":0.8675927944298613,"zoom":1.7326842936906481,"ratio":0.75}],"caption":""},{"k":1,"seconds":null,"ids":[78],"crops":[null],"caption":""},{"k":1,"seconds":null,"ids":[79],"crops":[{"x":0.4999999999999993,"y":0.5000000000000012,"zoom":1.1759982143235017,"ratio":0.5625}],"caption":""},{"k":2,"seconds":null,"ids":[74],"crops":[null],"caption":"claire yu pre-tesla"},{"k":2,"seconds":null,"ids":[7],"crops":[null],"caption":"claire yu post-tesla"},{"k":2,"seconds":null,"ids":[0],"crops":[null],"caption":""},{"k":2,"seconds":null,"ids":[20],"crops":[null],"caption":"mimi car 1 + mimi car 2"},{"k":2,"seconds":null,"ids":[4,5],"crops":[null,null],"caption":"we love our jinjee · wagyu"},{"k":2,"seconds":null,"ids":[68],"crops":[null],"caption":"mimi bday mimi cake"},{"k":2,"seconds":null,"ids":[8,10,65,12],"crops":[null,null,null,{"x":0.49549522606836227,"y":0.785204016714799,"zoom":1.7759430492846853,"ratio":0.75}],"caption":"world cup in boston + mango beer"},{"k":2,"seconds":null,"ids":[11],"crops":[null],"caption":"summer in cambridge"},{"k":2,"seconds":null,"ids":[33],"crops":[{"x":0.5000000000000004,"y":0.7954666544021147,"zoom":1.2354355563579469,"ratio":1.3333333333333333}],"caption":"mimi car 2 turning british green"},{"k":2,"seconds":null,"ids":[84],"crops":[{"zoom":1,"x":0.5,"y":0.5,"ratio":0.7497069167643611}],"caption":"teethies"},{"k":2,"seconds":null,"ids":[22,24],"crops":[null,null],"caption":"<3"},{"k":2,"seconds":null,"ids":[26,27],"crops":[null,null],"caption":"in n out deliveries"},{"k":2,"seconds":null,"ids":[34,28,29,31],"crops":[null,null,null,null],"caption":""},{"k":3,"seconds":null,"ids":[32],"crops":[null],"caption":""},{"k":3,"seconds":null,"ids":[73],"crops":[null],"caption":""},{"k":3,"seconds":null,"ids":[15,13,16],"crops":[null,null,null],"caption":"jammy · camping in car"},{"k":3,"seconds":null,"ids":[17,18],"crops":[null,null],"caption":""},{"k":3,"seconds":null,"ids":[70],"crops":[null],"caption":"julep"},{"k":3,"seconds":null,"ids":[81],"crops":[null],"caption":"nat geo but omega park!"},{"k":3,"seconds":null,"ids":[83],"crops":[null],"caption":""},{"k":4,"seconds":null,"ids":[37],"crops":[null],"caption":""},{"k":4,"seconds":null,"ids":[36],"crops":[null],"caption":""},{"k":4,"seconds":null,"ids":[75],"crops":[null],"caption":"iphone duo and butterland"},{"k":4,"seconds":null,"ids":[38],"crops":[null],"caption":""},{"k":4,"seconds":null,"ids":[54,53],"crops":[null,null],"caption":""},{"k":4,"seconds":null,"ids":[85],"crops":[{"zoom":1,"x":0.5,"y":0.5,"ratio":0.7497069167643611}],"caption":""},{"k":4,"seconds":null,"ids":[55],"crops":[null],"caption":""},{"k":4,"seconds":null,"ids":[57],"crops":[null],"caption":""},{"k":4,"seconds":null,"ids":[3,58],"crops":[null,null],"caption":""},{"k":5,"seconds":null,"ids":[63],"crops":[null],"caption":""},{"k":5,"seconds":null,"ids":[60],"crops":[null],"caption":""},{"k":5,"seconds":null,"ids":[61,64],"crops":[null,null],"caption":""},{"k":5,"seconds":null,"ids":[62],"crops":[null],"caption":""},{"k":5,"seconds":null,"ids":[86],"crops":[null],"caption":""}]
const locals=new Map(),isVideo=id=>typeof id==='number'&&id!==79&&((id>=73&&id<=83)||id===86)
const media=id=>locals.get(id)?.url||'memories/'+id+'.jpg'+(id===22?'?v=full':'')
const thumb=id=>locals.get(id)?.url||'thumbs/'+id+'.jpg'+(id===22?'?v=full':'')
const materialize=row=>({...row,id:'album-'+row.ids[0],url:media(row.ids[0]),thumb:thumb(row.ids[0])})
const editor=$('#editor'),clip=$('#clip')
let clipNeedsTap=false,videoMuted=false
function showClipSound(){
 $('#soundClip').textContent=clip.muted?'Unmute':'Mute'
}
clip.addEventListener('volumechange',()=>{
 if(!clip.hidden){
  if(!clip.muted)clipNeedsTap=false
  if(!clipNeedsTap)videoMuted=clip.muted
  showClipSound()
 }
})
let clipGeneration=0,clipStarted=false,clipRetry
function clipAvailable(){
 return !clip.hidden&&!document.hidden&&!$('dialog[open]')&&!clip.ended
}
function retryClip(){
 if(!clipStarted&&clipAvailable()&&clip.paused)playStoryClip()
}
function playStoryClip(){
 if(!clipAvailable())return
 const generation=clipGeneration
 clip.play().catch(err=>{
  if(generation!==clipGeneration||!clipAvailable()||!clip.paused)return
  if(err.name==='NotAllowedError'&&!clip.muted){
   clipNeedsTap=true
   clip.muted=true
   showClipSound()
   clip.play().catch(()=>{})
  }
 })
}
clip.addEventListener('playing',()=>{clipStarted=true;clearTimeout(clipRetry)})
clip.addEventListener('canplay',retryClip)
document.addEventListener('visibilitychange',retryClip)
document.addEventListener('close',()=>requestAnimationFrame(retryClip),true)
const sheet=$('#sheet'),viewer=$('#viewer')
const focus={1:'46% 52%',4:'50% 44%',5:'48% 56%',8:'58% 55%',9:'50% 60%',10:'48% 57%',12:'50% 68%',13:'50% 66%',14:'45% 60%',15:'50% 63%',17:'50% 49%',18:'50% 48%',19:'50% 62%',23:'68% 60%',24:'50% 50%',25:'50% 58%',26:'50% 58%',27:'50% 29%',28:'50% 54%',29:'55% 60%',30:'72% 57%',31:'4% 35%',34:'42% 44%',35:'50% 58%',43:'50% 56%',45:'45% 54%',47:'50% 55%',49:'54% 52%',52:'50% 47%',54:'47% 61%',61:'50% 54%',65:'52% 51%',66:'48% 70%',79:'50% 43%',83:'50% 69%'}
const files=x=>x.end?[]:x.ids?x.ids.map(media):[src(x)]
const loadImages=x=>files(x).map(url=>{const im=new Image();im.src=url;return im})
let ahead=[]
function fitCollage(){
 if(!sheet.childElementCount)return
 const style=getComputedStyle(sheet)
 const cols=style.gridTemplateColumns.split(' ').map(parseFloat),rows=style.gridTemplateRows.split(' ').map(parseFloat)
 const wide=matchMedia('(min-aspect-ratio:3/4)').matches,n=sheet.children.length
 Array.from(sheet.children).forEach((b,i)=>{
  const img=b.querySelector('img')
  if(!img.naturalWidth)return
  const double=n===3&&i===0
  const w=double&&!wide?sheet.clientWidth:cols[wide&&n===3&&i?1:0]
  const h=double&&wide?sheet.clientHeight:rows[0]
  const css=getComputedStyle(b),x=2*parseFloat(css.paddingLeft),y=parseFloat(css.paddingTop)+parseFloat(css.paddingBottom)
  const scale=Math.min((w*.935-x)/img.naturalWidth,(h*.925-y)/img.naturalHeight)
  b.style.width=(img.naturalWidth*scale+x)+'px'
  b.style.height=(img.naturalHeight*scale+y)+'px'
 })
}
new ResizeObserver(fitCollage).observe(sheet)
function compose(x){
 const multi=x.ids?.length>1
 sheet.replaceChildren()
 sheet.className=multi?'tiles size'+x.ids.length:''
 if(!multi)return
 x.ids.forEach((id,i)=>{
  const b=document.createElement('button'),im=new Image()
  im.src=media(id);im.alt='Enlarge photo '+(i+1)
  im.onload=fitCollage
  const windowEl=document.createElement('span');windowEl.className='tileWindow';windowEl.append(im);b.append(windowEl)

  b.onclick=()=>{const full=$('#viewer img');full.src=im.src;full.alt='Photo '+(i+1);viewer.showModal()}
  sheet.append(b)
 })
}
viewer.onclick=()=>viewer.close()
let displayed,items=[],photos=standard.map(materialize),mode=1,current=0,shown='',busy=false,uploadChapter=0,db,noticeTimer;
const cover=k=>artAt(k)==null?'data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="320" height="560"><rect width="100%" height="100%" fill="'+tint(k)+'"/></svg>'):'art/'+(mode*6+artAt(k))+'.jpg'
function notice(msg){const o=$('output');o.hidden=false;o.textContent=msg;clearTimeout(noticeTimer);noticeTimer=setTimeout(()=>o.hidden=true,4000)}
for(let i=0;i<42;i++){
 const star=document.createElement('b')
 star.setAttribute('aria-hidden','true');star.textContent=i%4?'·':'✦'
 star.style.cssText='--x:'+((i*37+9)%99)+'%;--y:'+((i*23+7)%98)+'%;--sz:'+(i%4?12:9+i%10)+'px;--delay:'+(-i*.38)+'s'
 $('#ending').append(star)
}
const trips=['Philadelphia','New York','Greater Boston','Cancún','San Francisco','Montréal + Québec','LA + Joshua Tree','Portland','Providence','Burlington']
const regions=['Pennsylvania, USA','New York, USA','Massachusetts, USA','Quintana Roo, Mexico','California, USA','Québec, Canada','California, USA','Maine, USA','Rhode Island, USA','Vermont, USA']
const destinations=['Philadelphia','New York City','Greater Boston','Cancún','San Francisco','Montréal + Québec City','Los Angeles + Joshua Tree National Park','Portland','Providence','Burlington']
const totals=all('#yearNumbers li').map(row=>{
 const number=row.querySelector('span')
 row.setAttribute('aria-label',row.textContent)
 return {row,number,value:Number(number.textContent)}
})
let counting
function countYear(active){
 cancelAnimationFrame(counting)
 if(!active)return
 const start=performance.now()
 function step(now){
  const t=now-start
  totals.forEach(({row,number,value},i)=>{
   const p=reduce.matches?1:Math.max(0,Math.min(1,(t-300-i*800)/670))
   row.style.opacity=Math.min(1,p*2.5)
   row.style.transform='translateY('+(1-p)*(1-p)*10+'px)'
   const n=String(Math.round(value*(1-(1-p)**2)))
   if(number.textContent!==n)number.textContent=n
  })
  if(!reduce.matches&&t<4250)counting=requestAnimationFrame(step)
 }
 step(start)
}
const picks=[],choices=$('#choices'),submitPicks=$('#submitPicks')
function refreshPicks(){
 for(const [i,b] of Array.from(choices.children).entries()){
  const rank=picks.indexOf(i)+1
  b.firstChild.textContent=rank||''
  b.setAttribute('aria-pressed',String(!!rank))
  b.setAttribute('aria-label',destinations[i]+', '+regions[i]+(rank?', rank '+rank:''))
  b.disabled=!rank&&picks.length===3
 }
 submitPicks.disabled=picks.length!==3
}
trips.forEach((name,i)=>{
 const button=document.createElement('button')
 const text=document.createElement('div'),locationLine=document.createElement('small')
 text.textContent=destinations[i]
 locationLine.textContent=regions[i]
 text.append(locationLine)
 button.append(document.createElement('span'),text)
 button.onclick=()=>{
  if(picks.includes(i))picks.splice(picks.indexOf(i),1)
  else if(picks.length<3)picks.push(i)
  refreshPicks()
 }
 choices.append(button)
})
function resetPicks(){
 picks.length=0
 $('#rankResult').hidden=true;$('#rankForm').hidden=false
 $('#rankRows').replaceChildren();refreshPicks()
}
resetPicks()
submitPicks.onclick=()=>{
 if(picks.length!==3)return
 const yiko=[5,6,0]
 $('#rankRows').replaceChildren(...picks.map((id,i)=>{
  const pair=document.createElement('div')
  for(const name of [trips[id],trips[yiko[i]]]){
   const cell=document.createElement('span')
   cell.textContent=(i+1)+'. '+name;pair.append(cell)
  }
  return pair
 }))
 $('#rankForm').hidden=true;$('#rankResult').hidden=false
 $('#ranking').scrollTop=0;$('#rankHeading').focus({preventScroll:true});reschedule()
}

const backdrop=x=>x.end===4?'#e5f0e6':x.end===3?'#edf2ed':x.end===1?'#171d36':x.end===2?'#f5e7dc':tint(x.k)
function rebuild(k=0,id){
 const opening=current===0&&scrollY<$('#giftStop').offsetHeight*1.95
 k=Math.max(0,Math.min(titles.length-1,k))
 items=titles.flatMap((_,k)=>[{k},...photos.filter(x=>x.k===k)])
 for(let end of [1,4,3,2])items.push({id:'ending-'+end,k:titles.length-1,end,seconds:end===1?4:end===2?10:end===4?8:0})
 $('#pages').replaceChildren(...items.map(()=>document.createElement('section')))
 current=items.findIndex(x=>x.k===k&&x.id===id)
 if(current<0)current=items.findIndex(x=>x.k===k)
 if(!opening||current!==0)scrollTo({top:$('#pages').children[current].offsetTop,behavior:'instant'})
 if(shown===key()&&!busy){wash.style.background=backdrop(items[current]);update(items[current]);reschedule()}else render()
}
function go(i){if(i<0||i>=items.length)return;$('#pages').children[i].scrollIntoView({behavior:reduce.matches||Math.abs(current-i)>1?'instant':'smooth'})}
function choose(k){dialog.close();go(items.findIndex(x=>x.k===k))}

const next=$('#next'), src=x=>x.url||cover(x.k)
const pace=$('#pace')
let autoPaused=reduce.matches,advanceTimer,holding=false
try{const savedPace=localStorage.getItem('mimi-autoscroll');if(savedPace!==null)autoPaused=savedPace==='off'}catch{}
function autoTime(x){
 if(!x||current===items.length-1)return 0
 if(x.end===3)return $('#rankResult').hidden?0:8
 if(!x.id)return 3
 return x.seconds??(isVideo(x.ids[0])?-1:3)
}
function clearAdvance(){clearTimeout(advanceTimer)}
function canAdvance(){
 return !autoPaused&&!busy&&!holding&&!document.hidden&&!$('dialog[open]')&&displayed===items[current]&&Math.abs(scrollY-$('#pages').children[current].offsetTop)<2
}
function reschedule(){
 clearAdvance()
 const time=autoTime(displayed)
 pace.hidden=displayed?.end===2||(displayed?.end===3&&!time)
 pace.setAttribute('aria-checked',String(!autoPaused))
 clip.loop=time!==-1||autoPaused
 if(!time||!canAdvance())return
 if(time===-1){if(clip.ended)go(current+1);return}
 advanceTimer=setTimeout(()=>{if(canAdvance())go(current+1)},time*1000)
}
pace.onclick=()=>{autoPaused=!autoPaused;try{localStorage.setItem('mimi-autoscroll',autoPaused?'off':'on')}catch{}reschedule()}
clip.addEventListener('ended',reschedule)
document.addEventListener('visibilitychange',reschedule)
document.addEventListener('pointerdown',()=>{holding=true;clearAdvance()},true)
for(const ev of ['pointerup','pointercancel'])document.addEventListener(ev,()=>{holding=false;reschedule()},true)
for(const el of all('dialog'))new MutationObserver(reschedule).observe(el,{attributes:true,attributeFilter:['open']})
let scrollIdle
addEventListener('scroll',()=>{clearAdvance();clearTimeout(scrollIdle);scrollIdle=setTimeout(reschedule,130)},{passive:true})

function celebrate(x){
 $('#celebrate')?.remove()
 if(reduce.matches||!x.ids?.includes(41))return
 const layer=document.createElement('div')
 layer.id='celebrate';layer.setAttribute('aria-hidden','true');picture.append(layer)
 for(let i=0;i<62;i++){
  const bit=document.createElement('i'),side=i%2?1:-1
  bit.style.background=['#ffc45c','#f8929c','#f8f3db','#84c7c2','#a89bdf'][i%5]
  layer.append(bit)
  const drift=side*(6+Math.random()*49),spin=side*(240+Math.random()*650)
  const path=Array.from({length:22},(_,j)=>{
   const t=j/21
   return {transform:'translate('+drift*t+'vw,'+(95*t*t-64*t-16*Math.sin(t*Math.PI))+'dvh) rotate('+spin*t+'deg) rotateX('+spin*t*2+'deg)',opacity:Math.min(1,(1-t)*4)}
  })
  bit.animate(path,{duration:1550+Math.random()*900,delay:Math.random()*300,fill:'both'})
 }
 setTimeout(()=>layer.remove(),2850)
}
function update(x){
 countYear(x.end===4)
 celebrate(x)
 if(x.end)document.body.dataset.end=x.end
 else delete document.body.dataset.end
 const k=x.k,group=items.filter(y=>!y.end&&y.k===k),n=group.indexOf(x);
 document.body.toggleAttribute('data-poster',mode===0);document.body.toggleAttribute('data-photo',!!n)
 $('#note').textContent=x.caption||''
 document.body.classList.toggle('noted',!!x.caption)
 const movie=isVideo(x.ids?.[0])
 clearAdvance();clip.loop=autoTime(x)!==-1||autoPaused
 frameSlide(x,movie)
 clipGeneration++;clearTimeout(clipRetry);clipStarted=false
 clip.pause();clip.hidden=!movie
 if(movie){
 clip.src='clips/'+x.ids[0]+'.mp4';clip.poster=x.url
 clipNeedsTap=false
 clip.muted=videoMuted
 showClipSound()
 clip.autoplay=!$('dialog[open]')
 playStoryClip()
 clipRetry=setTimeout(retryClip,900)
 }else if(clip.hasAttribute('src')){clip.removeAttribute('src');clip.load()}
 compose(x);picture.className=x.ids?.length>1?'collage':n?'personal':mode===0||artAt(k)===1?'safe':''
 displayed=x; if(items[current+1])ahead=loadImages(items[current+1]);if(!x.end)printEl.src=src(x);printEl.alt=n?'Chapter '+(k+1)+', photo '+n:notes[artAt(k)]||titles[k]
 $('#echo').style.backgroundImage=x.end||x.ids?.length>1?'none':'url("'+src(x)+'")'
 const art=artAt(k),plain=!x.end&&!n&&art===null
 document.body.classList.toggle('titleCard',plain)
 document.body.classList.toggle('retitled',!n&&mode===0&&!plain&&titles[k]!==['Winter',...initialTitles.slice(1)][art])
 document.body.style.setProperty('--chapter-color',tint(k))
 $('h1').textContent=titles[k];$('h1').className=titles[k].length>12?'long':''
 $('h1').style.setProperty('--title-size',Math.max(5,Math.min(14,37/Math.sqrt(titles[k].length)))+'vmin')
 $('#number').textContent=x.end?'':'Chapter '+num(k+1)+(n?'  ·  '+n+' / '+(group.length-1):' / '+num(titles.length))
 $('#bars').replaceChildren(...titles.map((_,j)=>{let el=document.createElement('i');if(j<=k)el.className='on';return el}))
 $('#next span').textContent=current===items.length-1?'Back to start':x.end===1?'Our year':x.end===3?'One last note':x.end===4?'Rank your trips':items[current+1]?.id?(n?'Next':'View photos'):'Next chapter'
 $('#next svg').style.transform=current===items.length-1?'rotate(180deg)':''

}
const key=()=>mode+'-'+current+'-'+(items[current].id||items[current].k)
const play=(el,frames,duration,delay=0)=>el.animate(frames,{duration,delay,fill:'both',easing:'cubic-bezier(.32,0,.18,1)'})
async function render(){
 if(busy)return;busy=true
 const layers=[picture,$('#caption')]
 while(shown!==key()){
 if(!shown||reduce.matches){shown=key();wash.style.background=backdrop(items[current]);update(items[current]);break}
 const quick=()=>!displayed?.end&&!items[current].end&&displayed?.id && items[current].id && displayed.k===items[current].k
 const exit=layers.map(el=>play(el,[{opacity:1},{opacity:0}],quick()?120:205))
 await exit[0].finished
 do{
 shown=key()
 const x=items[current],images=loadImages(x)
 const bg=backdrop(x),fade=play(wash,[{backgroundColor:getComputedStyle(wash).backgroundColor},{backgroundColor:bg}],quick()?55:310)
 await Promise.all([fade.finished,...images.map(im=>im.decode().catch(()=>{}))])
 wash.style.backgroundColor=bg;fade.cancel()
 }while(shown!==key())
 update(items[current]);exit.forEach(a=>a.cancel())
 const enter=layers.map((el,i)=>play(el,[{opacity:0,transform:i?'translateY(15px)':'scale(1.04)'},{opacity:1,transform:'none'}],items[current].id?260:465,i*45))
 await enter[1].finished;enter.forEach(a=>a.cancel())
 }
 busy=false;retryClip();reschedule()
}
let width=innerWidth,height=innerHeight
function track(){
 const page=$('section');if(!page)return
 if(innerWidth!==width||innerHeight!==height){const atGift=!current&&scrollY<height*1.95;width=innerWidth;height=innerHeight;if(atGift)return;scrollTo({top:$('#pages').children[current].offsetTop,behavior:'instant'});return}
 const n=Math.max(0,Math.min(items.length-1,Math.round((scrollY-page.offsetTop)/page.getBoundingClientRect().height)))
 if(n!==current){current=n;render()}
}
addEventListener('scroll',track,{passive:true});addEventListener('resize',track)
$('#home').onclick=()=>go(0);const rewrap=()=>{resetPicks();scrollTo({top:0,behavior:current||reduce.matches?'instant':'smooth'})}
next.onclick=()=>current===items.length-1?rewrap():go(current+1)
addEventListener('keydown',e=>{if(e.target.closest?.('#ranking'))return;if((e.target===pace||e.target===$('#music'))&&[' ','Enter'].includes(e.key))return;if(viewer.open||e.target===clip||dialog.open||e.metaKey||e.altKey||e.ctrlKey)return;
 if(e.key==='Home'){e.preventDefault();rewrap();return}
 if(!current&&['ArrowUp','ArrowLeft'].includes(e.key)){e.preventDefault();if(scrollY>1.5*innerHeight)showTitle();else rewrap();return}
 if(scrollY<$('#giftStop').offsetHeight*1.95&&e.key!=='End'){
  if(['ArrowDown','ArrowRight',' ','PageDown'].includes(e.key)){e.preventDefault();if(scrollY<innerHeight*.5)showTitle();else go(0)}
  return
 }
 const n={ArrowDown:current+1,ArrowRight:current+1,ArrowUp:current-1,ArrowLeft:current-1,Home:0,End:items.length-1}[e.key];if(n!==undefined){e.preventDefault();go(n)}})
function panel(){
 clip.pause()
 const here=items[current].k
 modes.forEach((b,i)=>b.setAttribute('aria-pressed',i===mode))
 $('#chapters').replaceChildren(...titles.map((name,k)=>{
 const line=document.createElement('div');line.className='line'
 const count=photos.filter(p=>p.k===k).length
 line.innerHTML='<button><img alt=""></button>'
 line.firstChild.setAttribute('aria-current',here===k);line.querySelector('img').src=cover(k)
 line.firstChild.append(name+(count?' · '+count:''))
 line.firstChild.onclick=()=>choose(k);return line
 }))
 $('#library').replaceChildren(...photos.filter(p=>p.k===here).map((p,i)=>{
 const box=document.createElement('div')
 box.innerHTML='<button><img alt="View photo '+(i+1)+'" src="'+(p.thumb||p.url)+'"></button>'+(p.thumb?'':'<button>Remove</button>')
 box.firstChild.onclick=()=>{dialog.close();go(items.indexOf(p))}
 if(p.ids?.length>1){
  box.firstChild.className='mini'
  box.firstChild.setAttribute('aria-label','View collage of '+p.ids.length+' photos')
  box.firstChild.innerHTML=p.ids.map(id=>'<img alt="" src="'+thumb(id)+'">').join('')
 }
 return box
 }))
 if(!dialog.open)dialog.showModal()
}
$('#menu').onclick=panel;$('#close').onclick=()=>dialog.close()

modes.forEach((b,i)=>b.onclick=()=>{mode=i;dialog.close();render()})

const stillBox=$('#singleFrame'),movieBox=$('#videoFrame'),videoButtons=$('#videoButtons')
function paintCrop(el,c){
 const point=c.x*100+'% '+c.y*100+'%'
 Object.assign(el.style,{objectFit:'cover',objectPosition:point,transformOrigin:point,transform:'scale('+c.zoom+')'})
}
function frameSlide(x,movie){
 const c=x.ids?.length===1&&x.crops?.[0]
 stillBox.hidden=!c||movie;movieBox.hidden=videoButtons.hidden=!c||!movie
 stillBox.replaceChildren()
 if(!movieBox.hidden){
  if(clip.parentNode!==movieBox)movieBox.append(clip)
  clip.controls=false;paintCrop(clip,c)
  $('#soundClip').textContent='Unmute';$('#seekClip').value=0
 }else if(clip.parentNode===movieBox){
  picture.insertBefore(clip,sheet);clip.removeAttribute('style');clip.controls=true
 }
 if(!c)return
 const target=movie?movieBox:stillBox
 target.style.setProperty('--ratio',c.ratio||1)
 target.classList.toggle('fillScreen',!c.ratio)
 if(!movie){
  const img=new Image();img.src=x.url;img.alt=x.caption||'Cropped photo';paintCrop(img,c);stillBox.append(img)
 }
}
$('#playClip').onclick=()=>clip.paused?clip.play().catch(()=>{}):clip.pause()
$('#soundClip').onclick=()=>{clip.muted=!clip.muted;$('#soundClip').textContent=clip.muted?'Unmute':'Mute'}
clip.onplay=()=>$('#playClip').textContent='Pause'
clip.onpause=()=>$('#playClip').textContent='Play'
clip.ontimeupdate=()=>{if(Number.isFinite(clip.duration)&&clip.duration)$('#seekClip').value=clip.currentTime/clip.duration*100}
$('#seekClip').oninput=e=>{if(Number.isFinite(clip.duration))clip.currentTime=clip.duration*e.target.value/100}

const book={"name":"Mimi Time Exclusive | Claire & Yiko","label":"2026 Wrapped","sections":[{"title":"Winter in Philly & NY","art":0,"color":0},{"title":"Cancún","art":1,"color":1},{"title":"Cambridge & Westford","art":2,"color":2},{"title":"Montréal & Foliage","art":3,"color":3},{"title":"West Coast ft. Joshua Tree","art":4,"color":4},{"title":"Disneyland Christmas","art":5,"color":5}]}
const num=n=>String(n).padStart(2,'0')
const artAt=k=>book.sections[k]?.art
const tint=k=>colors[mode][book.sections[k]?.color??0]
const titleAt=k=>titles[k]||'Untitled'

 titles.splice(0,titles.length,...book.sections.map(s=>s.title))
 const home=$('#home'),tag=document.createElement('span'),name=document.createElement('b')
 name.textContent=book.name;tag.textContent=book.label
 home.replaceChildren(name,tag);home.setAttribute('aria-label',book.name+' — back to '+titles[0])
 document.title=[book.name,book.label].filter(Boolean).join(' — ')

rebuild()

function showTitle(){$('#titleStop').scrollIntoView({behavior:reduce.matches?'instant':'smooth'})}
;(()=>{
 history.scrollRestoration='manual'
 const gift=$('#present'),stop=$('#giftStop'),story=$('main'),prompt=$('#unwrap'),label=$('#giftLabel')
 const clamp=x=>Math.max(0,Math.min(1,x))
 let p=0,target=0,last=0,frame=0
 function draw(){
  gift.hidden=p===2
  story.inert=p<2
  const ease=(a,b)=>{const x=clamp((p-a)/(b-a));return x*x*(3-2*x)}
  story.style.opacity=p===2?'':ease(1.42,2)
  if(p===2)return
  const move=(s,t)=>$(s).style.transform=t
  const pull=ease(.02,.24),release=ease(.18,.39),fade=1-ease(1,1.36)
  const title=ease(.76,.96)
  label.style.opacity=fade;$("#giftTitle").style.opacity=title
  label.style.transform='translateY('+(-(1-fade)*5)+'dvh)'
  label.setAttribute('aria-hidden',String(p<.8))
  $('#giftTitle em').style.opacity=ease(.83,.96);$('.kisses').style.opacity=ease(.9,1)
  gift.classList.toggle('revealed',p>.6)
  prompt.firstChild.nodeValue=p<.5?'scroll to unwrap':'scroll to begin'
  prompt.style.opacity=1-ease(0,.12)+ease(.91,1)*fade
  const card=ease(.03,.38)
  move('#christmasNote','translate(-50%,-50%) translateY('+card*80+'dvh) rotate('+(-card*14)+'deg)')
  $('#christmasNote').style.opacity=1-ease(.2,.37)
  move('.knot','scale('+(1+.12*Math.sin(pull*Math.PI)-ease(.16,.29))+') rotate('+pull*18+'deg)')
  for(const d of [-1,1]){
   const side=d<0?'L':'R',delay=d<0?0:.045
   const loose=ease(.16+delay,.43+delay),bend=Math.sin(loose*Math.PI)
   move('.loop'+side,'translateX('+d*release*280+'px) rotate('+d*pull*24+'deg) scale('+(1-.42*pull)+','+(1-.87*pull)+')')
   move('.tail'+side,'translateX('+d*loose*340+'px) rotate('+(-d*pull*36)+'deg) scaleX('+(1+.2*bend)+')')
   move(d<0?'.leftBand':'.rightBand','translateX('+d*loose*110+'%) rotate('+d*bend*6+'deg)')
   const lift=ease(.26+delay,.51+delay)
   move(d<0?'.north':'.south','translateY('+d*lift*110+'%) rotate('+Math.sin(Math.PI*lift)*d*7+'deg)')
   const open=ease(.34-delay,.67-delay),unfold=ease(.46+delay,.76+delay)
   move(d<0?'.west':'.east','translateX('+d*open*12+'vw) rotateY('+d*open*94+'deg)')
   move(d<0?'.flapTop':'.flapBottom','translateY('+d*unfold*14+'dvh) rotateX('+(-d*unfold*94)+'deg)')
  }
  $('#bow').style.opacity=1-ease(.25,.4)
  gift.style.setProperty('--shade',Math.sin(Math.PI*ease(.32,.76))*.45)
 }
 function tick(now){
  const step=Math.min(50,now-last)/(p<1&&target>=p?1590:790)
  last=now
  p+=Math.max(-step,Math.min(step,target-p))
  if(Math.abs(p-target)<.0001)p=target
  draw()
  frame=p===target?0:requestAnimationFrame(tick)
 }
 function sync(){
  const y=scrollY/stop.getBoundingClientRect().height
  target=Math.min(2,Math.max(0,Math.abs(y-Math.round(y))<.003?Math.round(y):y))
  if(reduce.matches||y>2.5){target=p=Math.round(target);draw()}
  else if(!frame&&target!==p){last=performance.now();frame=requestAnimationFrame(tick)}
 }
 gift.onclick=()=>target<.5?showTitle():go(0)
 addEventListener('resize',sync)
 addEventListener('scroll',sync,{passive:true})
 draw();sync()
})()
if(['#fireworks','#rank','#numbers'].includes(location.hash)){
 const finale=()=>{const i=location.hash==="#numbers"?items.findIndex(x=>x.end===4):location.hash==="#rank"?items.findIndex(x=>x.end===3):items.findIndex(x=>x.ids?.[0]===86);if(i!==-1)go(i)}
 if(document.querySelector('#editor'))window.addEventListener('albumReady',finale,{once:true})
 else requestAnimationFrame(finale)
}

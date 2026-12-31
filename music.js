;(()=>{
 const track=$('#soundtrack'),toggle=$('#music')
 let muted=false,pending=false,context,gain,unlocked=false
 track.volume=.5
 // Use a gain node on devices where media volume is hardware-controlled.
 function enableMix(){
  if(track.volume===1&&!context){
   try{
    const Audio=window.AudioContext||window.webkitAudioContext
    context=new Audio()
    gain=context.createGain()
    gain.gain.value=.5
    gain.connect(context.destination)
    context.createMediaElementSource(track).connect(gain)
   }catch{gain=null}
  }
  if(context&&context.state!=='running')context.resume().catch(()=>{})
 }
 function update(){
  const playing=!track.paused&&!muted
  toggle.dataset.playing=String(playing)
  const name=playing?'Mute music':muted?'Unmute music':'Play music'
  toggle.setAttribute('aria-label',name)
  toggle.title=name+' · 做了一場夢'
 }
 function sync(){
  const lower=!clip.hidden&&!clip.paused&&!clip.ended&&!clip.muted&&clip.volume>0
  const level=lower ? .14 : .5
  if(gain)gain.gain.setTargetAtTime(level,context.currentTime,.08)
  else track.volume=level
  if(muted||document.hidden){track.pause();update();return}
  if(pending||!track.paused)return
  pending=true
  track.play().catch(()=>{}).finally(()=>{pending=false;update()})
 }
 toggle.onclick=()=>{
  muted=!track.paused&&!muted
  sync()
 }
 function start(e){
  if(e.target.closest?.('dialog')||e.metaKey||e.ctrlKey)return
  if(['touchend','click','keydown','pointerup'].includes(e.type)){
   enableMix()
   // Authorize the reusable video player during the opening gesture.
   if(!unlocked&&clip.hidden&&!clip.hasAttribute('src')){
    unlocked=true
    clip.src='data:audio/wav;base64,'+silentWave
    clip.play().catch(err=>{if(err.name==='NotAllowedError')unlocked=false})
    clip.pause()
    clip.removeAttribute('src')
    clip.load()
   }
   if(clipNeedsTap&&!clip.hidden&&!toggle.contains(e.target)&&e.target!==clip&&!e.target.closest?.('#videoButtons')){
    clipNeedsTap=false
    clip.muted=false
    playStoryClip()
   }
  }
  if(!toggle.contains(e.target))sync()
 }
 const silentWave='UklGRnQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YVAAAACAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgA=='
 for(const event of ['pointerdown','pointerup','click','touchend','keydown','wheel'])document.addEventListener(event,start,{passive:true,capture:true})
 for(const event of ['play','pause','volumechange','emptied','ended'])clip.addEventListener(event,sync)
 for(const event of ['playing','pause','error'])track.addEventListener(event,update)
 document.addEventListener('visibilitychange',sync)
 update()
 sync()
})()

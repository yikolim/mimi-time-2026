;(()=>{
 const track=$('#soundtrack'),toggle=$('#music')
 let muted=false,playing=false
 function update(){
  const audible=playing&&!track.paused&&!muted
  toggle.dataset.playing=String(audible)
  const name=audible?'Mute music':muted?'Unmute music':'Play music'
  toggle.setAttribute('aria-label',name)
  toggle.title=name+' · 做了一場夢'
 }
 function sync(gesture=false){
  const lower=!clip.hidden&&!clip.paused&&!clip.ended&&!clip.muted&&clip.volume>0
  try{track.volume=lower ? .14 : .5}catch{}
  if(muted||document.hidden){track.pause();playing=false;update();return}
  if(gesture===true&&track.error)track.load()
  if(!track.paused&&(!gesture||playing))return
  track.play().then(()=>{playing=!track.paused;update()}).catch(update)
 }
 toggle.onclick=()=>{
  muted=playing&&!track.paused&&!muted
  sync(true)
 }
 function start(e){
  if(toggle.contains(e.target)||e.target.closest?.('dialog')||e.metaKey||e.ctrlKey)return
  sync(true)
  if(clipNeedsTap&&e.type==='click'&&!clip.paused&&!clip.hidden&&e.target!==clip&&!e.target.closest?.('#videoButtons')){
   clipNeedsTap=false
   clip.muted=false
   playStoryClip()
  }
 }
 for(const event of ['pointerdown','pointerup','click','touchend','keydown'])document.addEventListener(event,start,{passive:true,capture:true})
 for(const event of ['play','pause','volumechange','emptied','ended'])clip.addEventListener(event,()=>sync())
 track.addEventListener('playing',()=>{playing=true;update()})
 for(const event of ['pause','error','ended'])track.addEventListener(event,()=>{playing=false;update()})
 document.addEventListener('visibilitychange',()=>sync())
 window.addEventListener('pageshow',()=>sync())
 update()
 sync()
})()

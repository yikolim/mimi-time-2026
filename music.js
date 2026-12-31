;(()=>{
 const track=$('#soundtrack'),toggle=$('#music')
 let muted=false,started=false,pending=false
 try{muted=localStorage.getItem('mimi-silent')==='1'}catch{}
 track.volume=.5
 function update(){
  const playing=!track.paused&&!muted
  toggle.dataset.playing=String(playing)
  const name=playing?'Mute music':muted?'Unmute music':'Play music'
  toggle.setAttribute('aria-label',name)
  toggle.title=name+' · 做了一場夢'
 }
 function sync(){
  if(muted||document.hidden||(!clip.paused&&!clip.muted&&!clip.hidden)){track.pause();update();return}
  if(!started||pending||!track.paused)return
  pending=true
  track.play().catch(()=>{}).finally(()=>{pending=false;update()})
 }
 toggle.onclick=()=>{
  if(!clip.paused&&!clip.muted){clip.muted=true;$('#soundClip').textContent='Unmute'}
  muted=!track.paused&&!muted
  try{localStorage.setItem('mimi-silent',muted?'1':'0')}catch{}
  started=true;sync()
 }
 function start(e){
  if(toggle.contains(e.target)||e.target.closest?.('dialog')||e.metaKey||e.ctrlKey)return
  started=true;sync()
 }
 for(const event of ['click','touchend','keydown','wheel','scroll'])document.addEventListener(event,start,{passive:true,capture:true})
 for(const event of ['play','pause','volumechange','emptied'])clip.addEventListener(event,sync)
 for(const event of ['playing','pause','error'])track.addEventListener(event,update)
 document.addEventListener('visibilitychange',sync)
 update()
})()

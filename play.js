const tracks=[...document.querySelectorAll('.song')],audio=document.querySelector('audio'),bar=document.querySelector('#player'),main=document.querySelector('.primary')
let index=-1
function update(){
 const playing=!audio.paused
 tracks.forEach((t,i)=>{
  t.closest('li').classList.toggle('current',i===index)
  t.querySelector('.num').textContent=i===index&&playing?'Ⅱ':String(i+1).padStart(2,'0')
  t.setAttribute('aria-label',(i===index&&playing?'Pause ':'Play ')+t.lastElementChild.textContent)
 })
 main.querySelector('span').textContent=playing?'Pause':index<0||audio.ended?'Play album':'Resume'
 main.querySelector('use').setAttribute('href',playing?'#pause':'#play')
}
function play(i){
 if(i!==index){
  index=i
  audio.src=tracks[i].closest('li').querySelector('a').href
  bar.hidden=false
  document.body.classList.add('active')
 }else if(!audio.paused){audio.pause();return}
 bar.querySelector('strong').textContent=tracks[i].lastElementChild.textContent
 audio.play().catch(e=>{if(e.name!=='AbortError')bar.querySelector('strong').textContent='Playback unavailable. Try the MP3 link.'})
 update()
}
tracks.forEach((t,i)=>t.onclick=()=>play(i))
main.onclick=()=>play(index<0||audio.ended?0:index)
document.querySelector('#prev').onclick=()=>play((index+tracks.length-1)%tracks.length)
document.querySelector('#next').onclick=()=>play((index+1)%tracks.length)
audio.onplay=audio.onpause=update
audio.onended=()=>{if(index+1<tracks.length)play(index+1);else update()}
update()

const button=document.querySelector('#surprise-btn'),surprise=document.querySelector('#surprise');
const closeSurprise=document.querySelector('#close-surprise');

function openSurprise(){
  surprise.classList.add('show');
  surprise.style.cssText='position:fixed;z-index:9999;right:50%;top:50%;transform:translate(50%,-50%);width:min(560px,calc(100vw - 24px));max-height:80vh;overflow-y:auto;padding:18px 16px 20px;margin:0;opacity:1;border:1px solid rgba(229,180,202,.55);border-radius:18px;background:linear-gradient(145deg,rgba(43,25,61,.99),rgba(20,11,32,.99));box-shadow:0 24px 100px #05030bee;color:white;backdrop-filter:blur(12px);';
  if(closeSurprise)closeSurprise.style.cssText='position:absolute;left:10px;top:8px;width:36px;height:36px;border:1px solid rgba(255,255,255,.2);border-radius:50%;background:rgba(255,255,255,.1);color:white;font-size:24px;cursor:pointer;z-index:10000';
  button.querySelector('b').textContent='قلب أخوك ياعم';
}

function hideSurprise(){
  surprise.classList.remove('show');
  surprise.style.cssText='max-height:0;opacity:0;overflow:hidden;margin:0';
  button.querySelector('b').textContent='رسالة خاصة ليك';
}

button.addEventListener('click',()=>surprise.classList.contains('show')?hideSurprise():openSurprise());
if(closeSurprise)closeSurprise.addEventListener('click',hideSurprise);const songButton=document.querySelector('#song-btn'),playIcon=songButton.querySelector('.play-icon'),songPlayer=document.querySelector('#song-player'),youtubePlayer=document.querySelector('#youtube-player');songButton.addEventListener('click',()=>{const open=songPlayer.classList.toggle('show');youtubePlayer.src=open?youtubePlayer.dataset.src:'';youtubePlayer.parentElement.setAttribute('aria-hidden',String(!open));playIcon.textContent=open?'■':'▶'});document.addEventListener('contextmenu',event=>event.preventDefault()),document.addEventListener('selectstart',event=>event.preventDefault()),document.addEventListener('dragstart',event=>event.preventDefault()),document.addEventListener('keydown',event=>{if(event.key==='F12'||(event.ctrlKey&&['u','U','s','S','p','P'].includes(event.key))||(event.ctrlKey&&event.shiftKey&&['i','I','j','J','c','C'].includes(event.key))||(event.metaKey&&['u','U','s','S'].includes(event.key)))event.preventDefault()});setInterval(()=>{const h=document.createElement('div');h.className='heart';h.textContent=['❤️','💜','✨','🌸'][Math.floor(Math.random()*4)];h.style.left=Math.random()*100+'vw';h.style.fontSize=(12+Math.random()*22)+'px';h.style.animationDuration=(5+Math.random()*4)+'s';document.body.appendChild(h);setTimeout(()=>h.remove(),9000)},600);

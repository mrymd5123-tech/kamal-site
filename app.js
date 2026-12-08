const button=document.querySelector('#surprise-btn'),surprise=document.querySelector('#surprise');
const closeSurprise=document.querySelector('#close-surprise');

function hideSurprise(){
  surprise.removeAttribute('style');
  surprise.classList.remove('show');
  if(closeSurprise)closeSurprise.style.display='none';
  button.querySelector('b').textContent='رسالة خاصة ليك';
}

function openSurprise(){
  surprise.removeAttribute('style');
  surprise.classList.add('show');
  if(closeSurprise)closeSurprise.style.display='none';
  button.querySelector('b').textContent='قلب أخوك ياعم';
}

button.addEventListener('click',()=>surprise.classList.contains('show')?hideSurprise():openSurprise());
if(closeSurprise)closeSurprise.addEventListener('click',hideSurprise);const songButton=document.querySelector('#song-btn'),playIcon=songButton.querySelector('.play-icon'),songPlayer=document.querySelector('#song-player'),youtubePlayer=document.querySelector('#youtube-player');songButton.addEventListener('click',()=>{const open=songPlayer.classList.toggle('show');youtubePlayer.src=open?youtubePlayer.dataset.src:'';youtubePlayer.parentElement.setAttribute('aria-hidden',String(!open));playIcon.textContent=open?'■':'▶'});document.addEventListener('contextmenu',event=>event.preventDefault()),document.addEventListener('selectstart',event=>event.preventDefault()),document.addEventListener('dragstart',event=>event.preventDefault()),document.addEventListener('keydown',event=>{if(event.key==='F12'||(event.ctrlKey&&['u','U','s','S','p','P'].includes(event.key))||(event.ctrlKey&&event.shiftKey&&['i','I','j','J','c','C'].includes(event.key))||(event.metaKey&&['u','U','s','S'].includes(event.key)))event.preventDefault()});setInterval(()=>{const h=document.createElement('div');h.className='heart';h.textContent=['❤️','💜','✨','🌸'][Math.floor(Math.random()*4)];h.style.left=Math.random()*100+'vw';h.style.fontSize=(12+Math.random()*22)+'px';h.style.animationDuration=(5+Math.random()*4)+'s';document.body.appendChild(h);setTimeout(()=>h.remove(),9000)},600);

const $=(sel,root=document)=>root.querySelector(sel);
const $$=(sel,root=document)=>Array.from(root.querySelectorAll(sel));
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const smooth=()=>reduced.matches?'instant':'smooth';
// Original images are viewed directly on the existing host.
const gallery=$('#gallery'), shelf=$('#art-list'), entries=$$('.art-link');
const all=$('.all-art'), viewer=$('#lightbox'), stage=$('.viewer-body');
const picture=$('.large'), msg=$('.photo-msg');
let current=-1, lastPick=-1, swipe;
const pad=n=>String(n).padStart(2,'0');
function scrollToArt(index){
  const x=entries[index].offsetLeft-entries[0].offsetLeft;
  shelf.scrollTo({left:x,behavior:smooth()});
}
function shiftShelf(step){
  const end=shelf.scrollWidth-shelf.clientWidth;
  const offsets=entries.map(e=>e.offsetLeft-entries[0].offsetLeft);
  const x=shelf.scrollLeft;
  // Snapping includes the small rotation of the printed frames. offsetLeft doesn't.
  const tolerance=20;
  if(step>0&&x>=end-tolerance)return scrollToArt(0);
  if(step<0&&x<=tolerance)return scrollToArt(entries.length-1);
  const index=step>0?offsets.findIndex(pos=>pos>x+tolerance):offsets.findLastIndex(pos=>pos<x-tolerance);
  scrollToArt(index<0?(step>0?0:entries.length-1):index);
}
$('.prev',gallery).addEventListener('click',()=>shiftShelf(-1));
$('.next',gallery).addEventListener('click',()=>shiftShelf(1));
all.addEventListener('click',()=>{
  const expanded=shelf.classList.toggle('expanded');
  all.setAttribute('aria-expanded',String(expanded));
  $('span',all).textContent=expanded?'一覧を閉じる':`全${entries.length}作品を見る`;
  $('.direction',gallery).hidden=expanded;
  $('.collapse').hidden=!expanded;
  if(expanded)entries[0].focus({preventScroll:true});
  else $('.lucky').focus({preventScroll:true});
  gallery.scrollIntoView({block:'start',behavior:smooth()});
});
$('.collapse').addEventListener('click',()=>all.click());
shelf.addEventListener('keydown',event=>{
  if(!['ArrowLeft','ArrowRight'].includes(event.key))return;
  const index=entries.indexOf(event.target);
  if(index<0)return;
  event.preventDefault();
  const next=(index+(event.key==='ArrowRight'?1:-1)+entries.length)%entries.length;
  entries[next].focus({preventScroll:true});
  if(!shelf.classList.contains('expanded'))scrollToArt(next);
  else entries[next].scrollIntoView({behavior:smooth(),block:'nearest'});
});
function setZoom(zoom){
  stage.classList.toggle('zoomed',zoom);
  picture.setAttribute('aria-pressed',String(zoom));
  stage.scrollLeft=zoom?(stage.scrollWidth-stage.clientWidth)/2:0;
  stage.scrollTop=0;
}
function show(index){
  current=index;
  const art=index===-1?$('#full'):entries[index];
  const full=current===-1;
  setZoom(false);
  $('.direction',viewer).hidden=full;
  $('#viewer-name').textContent=full?'Saori':'Fan Art';
  $('#count').textContent=full?'全身立ち絵':`${pad(index+1)} / ${pad(entries.length)}`;
  $('.original',viewer).href=art.href;
  picture.alt=full?'赤い髪に白と赤の衣装のさおり':$('img',art).alt;
  picture.setAttribute('aria-label',picture.alt+'を拡大・縮小');
  msg.textContent='読み込み中…';
  picture.hidden=true;
  picture.src=art.href;
  if(!viewer.open)viewer.showModal();
}
picture.addEventListener('load',()=>{picture.hidden=false;msg.textContent=''});
picture.addEventListener('error',()=>{picture.hidden=true;msg.textContent='画像を読み込めませんでした。'});
picture.tabIndex=0;
picture.setAttribute('role','button');
picture.addEventListener('click',()=>setZoom(!stage.classList.contains('zoomed')));
picture.addEventListener('keydown',event=>{
  if(['Enter',' '].includes(event.key)){event.preventDefault();picture.click()}
});
function stepPhoto(step){
  if(current!==-1)show((current+step+entries.length)%entries.length);
}
function openPhoto(event,index){
  if(event.metaKey||event.ctrlKey||event.shiftKey||event.altKey||event.button>0)return;
  event.preventDefault();
  show(index);
}
$('#full').addEventListener('click',event=>openPhoto(event,-1));
entries.forEach((entry,index)=>entry.addEventListener('click',event=>openPhoto(event,index)));
$('.prev',viewer).addEventListener('click',()=>stepPhoto(-1));
$('.next',viewer).addEventListener('click',()=>stepPhoto(1));
$('.lucky').addEventListener('click',()=>{
  let pick=Math.floor(Math.random()*entries.length);
  if(pick===lastPick)pick=(pick+1)%entries.length;
  lastPick=pick;
  show(pick);
});
viewer.addEventListener('keydown',event=>{
  if(!['ArrowLeft','ArrowRight'].includes(event.key)||stage.classList.contains('zoomed'))return;
  event.preventDefault();
  stepPhoto(event.key==='ArrowRight'?1:-1);
});
stage.addEventListener('touchstart',event=>{
  swipe=event.touches.length===1&&!stage.classList.contains('zoomed')?event.touches[0]:null;
},{passive:true});
stage.addEventListener('touchend',event=>{
  if(!swipe)return;
  const dx=event.changedTouches[0].clientX-swipe.clientX;
  const dy=event.changedTouches[0].clientY-swipe.clientY;
  if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)*1.3)stepPhoto(dx<0?1:-1);
  swipe=null;
},{passive:true});
stage.addEventListener('touchcancel',()=>{swipe=null});

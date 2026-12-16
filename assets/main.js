'use strict';
const $=(sel,root=document)=>root.querySelector(sel);
const $$=(sel,root=document)=>Array.from(root.querySelectorAll(sel));
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const menu=$('#menu');
$('.menu-btn').addEventListener('click',()=>menu.showModal());
$$('dialog').forEach(dialog=>{
  $('.close',dialog).addEventListener('click',()=>dialog.close());
  dialog.addEventListener('click',event=>{
    if(event.target!==dialog) return;
    const box=dialog.getBoundingClientRect();
    if(event.clientX<box.left||event.clientX>box.right||event.clientY<box.top||event.clientY>box.bottom)dialog.close();
  });
});
$$('a',menu).forEach(a=>a.addEventListener('click',()=>menu.close()));
let frame;
const sections=$$('.bar nav a').map(a=>[a,$(a.hash)]);
function highlightSection(){
  frame=0;
  let match=null;
  for(const [a,section] of sections)if(section.getBoundingClientRect().top<innerHeight*.39)match=a;
  if(scrollY+innerHeight>=document.documentElement.scrollHeight-3) match=sections.at(-1)[0];
  for(const [a] of sections){
    if(a===match)a.setAttribute('aria-current','location');
    else a.removeAttribute('aria-current');
  }
}
function scrollFrame(){if(!frame)frame=requestAnimationFrame(highlightSection)}
addEventListener('scroll',scrollFrame,{passive:true});
addEventListener('resize',scrollFrame);
highlightSection();

let toastTimer;
function notify(message){
  const toast=$('#toast');
  toast.textContent=message;
  clearTimeout(toastTimer);
  toastTimer=setTimeout(()=>{toast.textContent=''},2500);
}
$$('[data-tag]').forEach(button=>button.addEventListener('click',async()=>{
  const tag=button.dataset.tag;
  try{
    await navigator.clipboard.writeText(tag);
    button.classList.add('done');
    notify(`${tag} をコピーしました`);
    setTimeout(()=>button.classList.remove('done'),2200);
  }catch{
    const range=document.createRange();
    range.selectNodeContents($('strong',button));
    getSelection().removeAllRanges();
    getSelection().addRange(range);
    notify('選択したタグをコピーしてください');
  }
}));

$$('.change').forEach(change=>{
  const image=$('img',change.parentElement);
  const original=image.src;
  const alt=image.alt;
  change.addEventListener('click',async()=>{
    const showSecond=change.getAttribute('aria-pressed')==='false';
    const preload=new Image();
    preload.src=showSecond?image.dataset.alt:original;
    change.disabled=true;
    try{
      await preload.decode();
      image.src=preload.src;
      image.alt=alt+(showSecond?'（2枚目）':'');
      $('span',change).textContent=showSecond?'2 / 2':'1 / 2';
      change.setAttribute('aria-pressed',String(showSecond));
    }catch{
      notify('写真を読み込めませんでした');
    }finally{
      change.disabled=false;
    }
  });
});
function showFallback(img){
  if(img.classList.contains('portrait')){
    img.closest('.art').classList.add('missing');
    $('#full').hidden=true;
  }
}
const mainArt=$('.portrait');
mainArt.addEventListener('error',()=>showFallback(mainArt));
if(mainArt.complete&&!mainArt.naturalWidth)showFallback(mainArt);

if('IntersectionObserver' in window&&!reduced.matches){
  const observer=new IntersectionObserver(changes=>{
    for(const change of changes){
      if(!change.isIntersecting)continue;
      change.target.classList.add('arrive');
      observer.unobserve(change.target);
    }
  },{rootMargin:'0px 0px -5% 0px'});
  $$('.section').forEach(section=>observer.observe(section));
}

// Keep the original birthday greeting and secret command.
const today=new Intl.DateTimeFormat('en-US',{timeZone:'Asia/Tokyo',month:'2-digit',day:'2-digit'}).format(new Date());
if(today==='11/17')$('.birthday').hidden=false;
const sequence=['arrowup','arrowup','arrowdown','arrowdown','arrowleft','arrowright','arrowleft','arrowright','b','a'];
let keys=[];
addEventListener('keydown',event=>{
  if($('dialog[open]'))return;
  keys=[...keys,event.key.toLowerCase()].slice(-sequence.length);
  if(sequence.every((key,index)=>key===keys[index])){
    $('#secret').showModal();
    keys=[];
  }
});

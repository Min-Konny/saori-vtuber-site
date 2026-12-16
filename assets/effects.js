// Saori's lipstick cursor, sparkle trail and floating hearts.
(()=>{
  const root=document.documentElement;
  const button=document.querySelector('#hearts');
  const field=document.querySelector('.love-field');
  const rail=document.querySelector('.love-rail');
  const trail=document.querySelector('.love-trail');
  const cursor=document.querySelector('#custom-cursor');
  const glyph=cursor.querySelector('span');
  const icons=['💄','💋','🍬','❤️','✦'];
  const hearts=['♥','♡','💕','💗','💖','💝','♥','♡','♥','💕'];
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const small=matchMedia('(max-width:730px)');
  const storageKey='saori-hearts';
  const random=(min,max)=>min+Math.random()*(max-min);
  const choose=options=>options[Math.floor(Math.random()*options.length)];
  let active=false, onScreen=true, index=0, last=null, choice;
  try{choice=localStorage.getItem(storageKey)}catch{}
  if(!button||!Element.prototype.animate||!Element.prototype.getAnimations)return;
  const heightUnit=CSS.supports('height','1cqh')?'cqh':'vh';
  button.hidden=false;

  // Spread out both the starting heights and the lanes, so there are hearts
  // on the very first frame without waiting for them to drift in.
  function empty(layer){
    for(const animation of layer.getAnimations({subtree:true}))animation.cancel();
    layer.replaceChildren();
  }
  function populate(layer,count,edge){
    empty(layer);
    for(let n=0;n<count;n++){
      const el=document.createElement('span');
      const column=(n*.61803398875)%1;
      const side=n%2;
      let pos;
      if(edge){
        const gap=small.matches?random(2.1,3.2):random(1.4,4.6);
        pos=side?100-gap:gap;
      }else{
        pos=6+column*88;
      }
      const char=hearts[(n*3+(edge?1:0))%hearts.length];
      el.textContent=char;
      el.className='floating-heart tint-'+(n%4);
      const scale=small.matches?(edge ? .53 : .76):1;
      const size=Math.round(random(16,33)*scale);
      const strength=(char==='♡' ? .92 : random(.54,.81))*(edge ? .86 : 1);
      el.style.left=pos+'%';
      el.style.fontSize=size+'px';
      layer.append(el);
      const drift=edge?random(2,6):random(13,34);
      const direction=n%3===1?-1:1;
      const duration=random(10200,20600);
      const frames=[0,.1,.3,.53,.74,.89,1].map(t=>({
        transform:`translate3d(calc(-50% + ${Math.sin(t*Math.PI*3)*drift*direction}px), calc(-${t*100}${heightUnit} - ${t*48}px),0) rotate(${direction*(t*42-20)}deg) scale(${.78+.36*t})`,
        opacity:(t===0||t===1)?0:strength*(1-t*.25),
        offset:t
      }));
      const progress=edge?((Math.floor(n/2)+(side ? .75 : .25))/(count/2)):((n*.41421356237+.07)%1);
      el.animate(frames,{duration,iterations:Infinity,delay:-duration*progress});
    }
  }
  function refresh(){
    if(!active)return;
    populate(field,small.matches?20:30,false);
    populate(rail,small.matches?8:10,true);
    playback();
  }
  function playback(){
    for(const layer of [field,rail]){
      const pause=document.hidden||(layer===field&&!onScreen);
      for(const a of layer.getAnimations({subtree:true})){
        if(pause)a.pause();
        else if(a.playState==='paused')a.play();
      }
    }
  }
  if('IntersectionObserver' in window){
    new IntersectionObserver(([entry])=>{
      onScreen=entry.isIntersecting;
      playback();
    }).observe(field);
  }
  function resetPointer(){
    last=null;
    cursor.classList.remove('down','link');
    root.classList.remove('has-candy-pointer');
  }
  function toggle(next){
    active=next;
    root.classList.toggle('effects-off',!active);
    button.setAttribute('aria-pressed',String(active));
    button.title=active?'ハートとカーソルの演出をオフにする':'ハートとカーソルの演出をオンにする';
    if(active)refresh();
    else{
      resetPointer();
      empty(field);
      empty(rail);
      empty(trail);
    }
  }
  toggle(choice!=='off'&&!reduced.matches);
  button.addEventListener('click',()=>{
    toggle(!active);
    choice=active?'on':'off';
    try{localStorage.setItem(storageKey,choice)}catch{}
    if(active&&button.matches(':focus-visible')===false){
      const box=button.getBoundingClientRect();
      burst(box.left+box.width/2,box.top+box.height/2);
    }
  });
  reduced.addEventListener('change',()=>toggle(!reduced.matches&&choice!=='off'));
  small.addEventListener('change',refresh);
  document.addEventListener('visibilitychange',()=>{
    if(document.hidden){resetPointer();empty(trail)}
    playback();
  });
  // Keep particles out of the hit-testing and accessibility trees. Limit
  // the active set even on fast mice and remove each particle on completion.
  function emit(kind,icon,x,y,size,dx,dy,duration,delay=0){
    if(trail.childElementCount>=76)trail.firstElementChild.remove();
    const el=document.createElement('span');
    el.className=kind+' tint-'+Math.floor(Math.random()*4);
    el.textContent=icon;
    el.style.left=x+'px';
    el.style.top=y+'px';
    el.style.fontSize=size+'px';
    trail.append(el);
    const spin=random(-36,36);
    const flight=el.animate([
      {transform:'translate(-50%,-50%) scale(.35)',opacity:0},
      {transform:`translate(calc(-50% + ${dx*.46}px),calc(-50% + ${dy*.4}px)) rotate(${spin*.4}deg) scale(1)`,opacity:1,offset:.23},
      {transform:`translate(calc(-50% + ${dx*.86}px),calc(-50% + ${dy*.88}px)) rotate(${spin}deg) scale(.94)`,opacity:.88,offset:.66},
      {transform:`translate(calc(-50% + ${dx}px),calc(-50% + ${dy}px)) rotate(${spin*1.3}deg) scale(.6)`,opacity:0}
    ],{duration,delay,fill:'both'});
    flight.onfinish=()=>el.remove();
  }
  function burst(x,y){
    const amount=small.matches?8:11;
    const sign=y<115?1:-1;
    for(let j=0;j<amount;j++){
      const d=((j*3)%amount)/(amount-1)*2-1;
      const dx=d*random(84,116);
      const dy=sign*(random(97,161)-Math.abs(d)*49);
      emit('love-pop',choose(['💖','💕','💗','❤️','♥','♡','💋']),x,y,random(14,24),dx,dy,random(660,960),j*18);
    }
  }
  function move(e){
    if(!active||e.pointerType!=='mouse'||document.querySelector('dialog[open]')||e.clientX>=root.clientWidth){
      resetPointer();
      return;
    }
    const x=e.clientX,y=e.clientY;
    cursor.style.transform=`translate3d(${x}px,${y}px,0)`;
    cursor.classList.toggle('link',!!e.target.closest('a,button,summary'));
    if(!last)root.classList.add('has-candy-pointer');
    if(last&&Math.hypot(x-last.x,y-last.y)<12)return;
    if(last){
      for(let j=0;j<3;j++){
        emit('love-spark',j===0?'✦':choose(['✧','•','♥','✦']),x,y,random(9,17),random(-19,19),random(-43,-12),random(330,620));
      }
    }
    last={x,y};
  }
  document.addEventListener('pointermove',move,{passive:true});
  let touch=null;
  document.addEventListener('pointerdown',e=>{
    if(e.pointerType==='touch'){
      resetPointer();
      touch=active&&e.isPrimary&&!e.target.closest('dialog,#hearts')?{x:e.clientX,y:e.clientY,id:e.pointerId}:null;
      return;
    }
    if(!active||e.pointerType!=='mouse'||e.button!==0||e.target.closest('dialog'))return;
    move(e);
    index=(index+1)%icons.length;
    glyph.textContent=icons[index];
    cursor.classList.add('down');
  },{passive:true});
  document.addEventListener('pointerup',e=>{
    cursor.classList.remove('down');
    if(active&&touch?.id===e.pointerId&&Math.hypot(touch.x-e.clientX,touch.y-e.clientY)<10){
      burst(e.clientX,e.clientY);
    }
    touch=null;
  },{passive:true});
  document.addEventListener('click',e=>{
    if(!active||e.detail===0||e.pointerType==='touch'||e.sourceCapabilities?.firesTouchEvents||e.target.closest('dialog,#hearts')||document.querySelector('dialog[open]'))return;
    burst(e.clientX,e.clientY);
  },true);
  document.addEventListener('pointercancel',()=>{touch=null;resetPointer()});
  document.documentElement.addEventListener('pointerleave',resetPointer);
  window.addEventListener('blur',resetPointer);
  document.addEventListener('keydown',e=>{if(e.key==='Tab')resetPointer()});
  document.addEventListener('toggle',e=>{if(e.target.matches('dialog[open]'))resetPointer()},true);
})();

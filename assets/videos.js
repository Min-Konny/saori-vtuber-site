// Use the public channel feed. No API credentials or embedded players.
function movie(video){
  const a=document.createElement('a');
  a.href='https://www.youtube.com/watch?v='+video.id;
  a.target='_blank';
  a.rel='noopener noreferrer';
  a.className='movie';
  const frame=document.createElement('span');
  frame.className='movie-art';
  const img=document.createElement('img');
  img.loading='lazy';
  img.alt='';
  img.src='https://i.ytimg.com/vi/'+video.id+'/hqdefault.jpg';
  img.addEventListener('error',()=>{img.hidden=true});
  frame.append(img);
  const title=document.createElement('strong');
  title.textContent=video.title;
  const date=document.createElement('time');
  date.dateTime=video.publishedAt;
  date.textContent=new Intl.DateTimeFormat('ja-JP',{timeZone:'Asia/Tokyo',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date(video.publishedAt)).replaceAll('/','.')+(video.isArchive?'　配信アーカイブ':'');
  a.append(frame,date,title);
  return a;
}
async function loadMovies(){
  const list=document.getElementById('videos'),msg=document.getElementById('video-msg');
  const controller=new AbortController();
  const timeout=setTimeout(()=>controller.abort(),15000);
  msg.textContent='新着動画を読み込んでいます…';
  try{
    const response=await fetch('/api/videos',{signal:controller.signal,credentials:'omit'});
    if(!response.ok)throw Error();
    const {videos}=await response.json();
    if(!Array.isArray(videos))throw Error();
    const valid=videos.filter(v=>v&&typeof v.id==='string'&&/^[\w-]{11}$/.test(v.id)&&typeof v.title==='string'&&v.title.trim()&&Number.isFinite(Date.parse(v.publishedAt)));
    if(videos.length&&!valid.length)throw Error();
    list.replaceChildren(...valid.slice(0,3).map(movie));
    msg.textContent=valid.length?'':'現在、表示できる公開動画はありません。';
  }catch{
    msg.textContent='新着動画を取得できませんでした。YouTubeチャンネルでご覧ください。';
  }finally{
    clearTimeout(timeout);
    list.setAttribute('aria-busy','false');
  }
}
loadMovies();

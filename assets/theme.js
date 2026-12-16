// Apply the visitor's explicit choice before the first paint.
(()=>{
  const root=document.documentElement;
  let night=true;
  try{night=localStorage.getItem('saori-night')!=='no'}catch{}
  const themeParam=new URLSearchParams(location.search).get('theme');
  if(themeParam==='day'||themeParam==='night')night=themeParam==='night';
  const color=document.querySelector('meta[name="theme-color"]');
  function apply(){
    root.classList.toggle('night',night);
    color.content=night?'#281724':'#fffbf6';
  }
  apply();
  document.addEventListener('DOMContentLoaded',()=>{
    const button=document.getElementById('mood');
    function label(){
      button.setAttribute('aria-pressed',String(night));
      button.title=night?'昼のテーマに切り替え':'夜のテーマに切り替え';
    }
    label();
    button.addEventListener('click',()=>{
      night=!night;
      if(themeParam==='day'||themeParam==='night'){
        const next=new URL(location.href);
        next.searchParams.delete('theme');
        history.replaceState(history.state,'',next);
      }
      apply();
      label();
      try{localStorage.setItem('saori-night',night?'yes':'no')}catch{}
    });
  });
})();

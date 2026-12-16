import { readFileSync, writeFileSync } from 'node:fs';
import { icon as i } from './icon.mjs';
import { exhibition as arts } from '../assets/gallery-data.js';
const {works,guide}=JSON.parse(readFileSync('tools/content.json','utf8'));
const site='https://saori-vtuber-site.vercel.app/';
const portrait='assets/saori-keyvisual.png';
const yt='https://www.youtube.com/@s40r1';
const shop='https://s40r1.booth.pm/';
const account={
 youtube:['YouTube',yt,'@s40r1'],
 twitch:['Twitch','https://www.twitch.tv/s40r111','s40r111'],
 x:['X','https://x.com/s40r12525','@s40r12525'],
 sub:['X サブ','https://x.com/s40r1sub','@s40r1sub','x'],
 tiktok:['TikTok','https://www.tiktok.com/@s40r12525','@s40r12525'],
 instagram:['Instagram','https://www.instagram.com/s40r111/','@s40r111'],
 song:['歌ってみた','https://www.youtube.com/playlist?list=PL4dIBZWXXBjNc4_02_MCxvoFGkesfEVda','再生リスト','music'],
 member:['メンバーシップ',yt+'/join','YouTube','youtube'],
 club:['ファンクラブ','https://raidori.com/@s40r12525','ライドリ','heart'],
 gift:['Gipt','https://gi-pt.com/main/wishlist/fan-view/3a1f640d-ed77-5d7c-9c63-83f696ba0328','ほしいものリスト'],
 booth:['BOOTH',shop,'公式グッズ','bag']
};
const items=[
 ['7878403','さおりBIGアクスタ','140 × 190 mm','2,500','アクスタ.jpg','アクスタ2.jpg'],
 ['8033348','新モデル公開記念リースアクキー','70 mm','1,500','リースアクスタ.png','リースアクスタ2.jpg'],
 ['8033453','新モデル公開記念ステッカーセット（2種）','6 cm','300','ステッカーセット1.jpg','ステッカーセット2.png']
];
const tags=[['ファンネーム・巡回','散りナー'],['ファンアート','さおり見てくれ'],['切り抜き','ちょきちょきさおり']];
const pages=[
 ['profile','Profile','プロフィール'],['youtube','Movies','最近の動画'],['gallery','Gallery','ファンアート'],['shop','Goods','グッズ'],['works','Works','活動実績'],['information','Guide','ガイドライン'],['links','Links','SNS・リンク']
];
const list=(a,cb)=>a.map(cb).join('\n');
const ext='target="_blank" rel="noopener noreferrer"';
const btn=(href,copy,ico='',style='')=>`<a class="btn ${style}" href="${href}" ${ext}>${ico?i(ico):''}${copy}${i('out')}</a>`;
const logo=`<a class="logo" href="#hero" aria-label="さおり トップへ"><img src="assets/mark.svg" width="46" height="36" alt=""><img src="assets/saori.svg" width="100" height="49" alt=""></a>`;
const network=keys=>list(keys, key=>`<a class="network" href="${account[key][1]}" ${ext} aria-label="${account[key][0]} ${account[key][2]}">${i(key)}</a>`);
const heading=(n)=>`<h2 class="heading"><span lang="en">${pages[n][1]}</span><small>${pages[n][2]}</small></h2>`;
const num=n=>String(n).padStart(2,'0');
const workRows=rows=>`<ul class="records">${list(rows,([date,title,brand])=>`<li><time datetime="${date.replaceAll('.','-')}">${date}</time><strong>${title}</strong><span>${brand}</span></li>`)}</ul>`;
const photoButtons=(context)=>`<div class="direction"><button class="circle prev" aria-label="${context}を前に戻す">${i('arrow')}</button><button class="circle next" aria-label="${context}を次に進める">${i('arrow')}</button></div>`;
const html=`<!doctype html>
<html lang="ja" class="night">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="theme-color" content="#281724">
<title>さおり ─ Saori | 個人VTuber 公式サイト</title>
<meta name="description" content="個人VTuber・さおりの公式サイト。YouTubeとTwitchでゲーム・歌・雑談を配信中！最新動画、ファンアート、グッズ、活動実績、ガイドラインとSNSはこちら。">
<link rel="canonical" href="${site}">
<meta property="og:locale" content="ja_JP">
<meta property="og:url" content="${site}">
<meta property="og:title" content="さおり ─ Saori | 個人VTuber 公式サイト">
<meta property="og:description" content="ゲームと歌、ときどき雑談。YouTube・Twitchで配信中のさおりです💄🍬">
<meta property="og:type" content="website">
<meta property="og:image" content="${site}assets/saori-card.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="赤いリボンとキャンディに囲まれた、さおりのロゴ">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="assets/mark.svg" type="image/svg+xml">
<link rel="preload" as="image" href="${portrait}" fetchpriority="high">
<link rel="preload" as="font" type="font/woff2" href="assets/outfit.woff2" crossorigin>
<script src="assets/theme.js"></script>
<link rel="stylesheet" href="assets/style.css">
<script type="module" src="assets/main.js"></script>
<script type="module" src="assets/videos.js"></script>
<script type="module" src="assets/gallery.js"></script>
<script defer src="assets/effects.js"></script>
</head>
<body id="hero">
<a class="skip" href="#main">本文へ移動</a>
<header class="mast">
 <div class="bar">
 ${logo}
 <nav aria-label="メインメニュー">${list(pages,([key,name,title])=>`<a href="#${key}" aria-label="${name} ${title}">${name}</a>`)}</nav>
 <div class="networks">${network(['youtube','x','twitch'])}<button id="hearts" hidden aria-label="ハートとカーソルの演出" aria-pressed="false" title="ハートとカーソルの演出">${i('heart')}${i('star')}</button><button id="mood" aria-label="ナイトモード" aria-pressed="true" title="ナイトモード">${i('moon')}${i('sun')}</button></div>
 <button class="menu-btn" aria-label="メニューを開く" aria-haspopup="dialog" aria-controls="menu">${i('menu')}</button>
 </div>
</header>
<dialog id="menu" aria-label="サイトメニュー">
 <div class="menu-header">${logo}<button class="circle close" aria-label="メニューを閉じる">${i('close')}</button></div>
 <nav aria-label="サイト内リンク">${list(pages,([key,name,title])=>`<a href="#${key}"><em lang="en">${name}</em>${title}${i('arrow')}</a>`)}</nav>
 <div class="networks">${network(['youtube','x','twitch','tiktok','instagram'])}</div>
</dialog>
<main id="main">
<section class="hero" aria-labelledby="hero-title">
 <div class="love-field" aria-hidden="true"></div>
 <div class="hero-inside">
 <div class="art">
   <svg aria-hidden="true" class="backdrop" viewBox="0 0 760 710">
     <defs>
       <pattern id="plaid" width="38" height="38" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
         <rect width="38" height="38" fill="#ffdae0"/>
         <path d="M0 9.5h38M9.5 0v38" stroke="#ff9eaf" stroke-width="19" opacity=".33"/>
         <path d="M0 28h38M28 0v38" stroke="#fff" opacity=".58"/>
       </pattern>
       <path id="shape" d="M380 687C285 617 42 454 42 259C42 63 274 15 380 159C486 15 718 63 718 259C718 454 475 617 380 687Z"/>
     </defs>
     <g transform="rotate(10 380 340)">
       <use href="#shape" fill="#fffcf5" stroke="#fffdfa" stroke-width="27" stroke-linecap="round" stroke-dasharray="1 19"/>
       <use href="#shape" fill="url(#plaid)" stroke="#fff9f5" stroke-width="12"/>
       <use href="#shape" fill="none" stroke="#df7a86" stroke-width="1.4" stroke-dasharray="5 5"/>
     </g>
     <ellipse cx="380" cy="366" rx="365" ry="258" transform="rotate(-33 380 366)" fill="none" stroke="#d49a52" stroke-width="1.5" opacity=".8"/>
   </svg>
   <img src="${portrait}" fetchpriority="high" width="1448" height="2048" class="portrait" alt="白と赤の衣装を着た赤い髪のさおり">
 </div>
 <div class="ornaments" aria-hidden="true">
   <img class="ribbon left" alt="" src="assets/ribbon.svg">
   <img class="ribbon right" alt="" src="assets/ribbon.svg">
   <img class="lip" src="assets/lipstick.svg" alt="">
   <img class="sweet" src="assets/candy.svg" alt="">
   ${Array.from({length:10},(_,j)=>`<span class="glint g${j}">${i('star')}</span>`).join('')}
   ${i('heart')}${i('heart')}
 </div>
 <div class="intro">
   <p class="eyebrow">${i('star')} VIRTUAL STREAMER ${i('star')}</p>
   <h1 id="hero-title"><img src="assets/saori.svg" alt="Saori" width="520" height="255"><span>さおり</span></h1>
   <p class="tagline">ゲームと歌、ときどき雑談。</p>
   <div class="actions">${btn(yt,'YouTube','youtube','solid')}${btn(account.twitch[1],'Twitch','twitch')}</div>
   <p class="birthday" hidden>11月17日　Happy Birthday, Saori!</p>
 </div>
 <a class="full" id="full" href="${portrait}" ${ext}>${i('zoom')}全身を見る</a>
 <a class="scroll" href="#profile"><span>SCROLL</span>${i('down')}</a>
 </div>
 <div class="lace"></div>
</section>
<section id="profile" class="wrap section">
 <div class="profile-intro">
   <div class="vignette">
    <img src="icon.png" alt="さおりのアイコン" width="320" height="320" loading="lazy">
    <span>Saori ${i('heart')}</span>
   </div>
   <div class="about">${heading(0)}
    <p class="about-title">個人VTuberのさおりです<span>💄🍬</span></p>
    <p>YouTube・Twitchで配信中！<br>歌ってみた、ゲーム、雑談など幅広く活動中。<br>お気軽にフォロー＆チャンネル登録お願いします❤️</p>
    <dl><div><dt>誕生日</dt><dd>11月17日</dd></div><div><dt>ファンネーム</dt><dd>散りナー</dd></div></dl>
    <a class="line-link" href="#links">SNS・リンク一覧へ ${i('arrow')}</a>
   </div>
 </div>
 <div class="tags" id="tags">${list(tags,([type,tag])=>`<button data-tag="#${tag}" aria-label="${type} #${tag} をコピー"><small>${type}</small><strong>#${tag}</strong>${i('copy')}${i('check')}</button>`)}</div>
 <p class="tag-note">タップでタグをコピーできます。<a href="#information">投稿前にガイドラインを確認 ${i('arrow')}</a></p>
</section>
<section id="youtube" class="movies section">
 <div class="wrap">
  <div class="split">${heading(1)}
   ${btn(account.song[1],'歌ってみた','music')}
  </div>
  <noscript><p>最新の動画はYouTubeでご覧ください。</p></noscript><div id="videos" aria-busy="true"></div>
  <p id="video-msg" role="status"></p>
  <div class="center">${btn(yt,'YouTubeでもっと見る','youtube','solid')}</div>
 </div>
</section>
<section class="section" id="gallery">
 <div class="wrap split">${heading(2)}
 <div class="gallery-nav"><button class="collapse btn" hidden aria-controls="art-list">${i('close')}一覧を閉じる</button><button class="lucky btn"><img src="assets/candy.svg" width="36" height="25" alt="">おまかせで1枚</button>${photoButtons('作品')}</div>
 </div>
 <a class="skip" href="#shop">ギャラリーを飛ばしてグッズへ</a>
 <div class="shelf" id="art-list" role="group" aria-label="ファンアート ${arts.length}作品">
 ${list(arts,({id,image,preview,alt},j)=>`<a href="${image}" ${ext} class="art-link ${[14,8,7,6,17,18].includes(Number(id.slice(1)))?'landscape':''}"><img src="${preview}" alt="${alt}" loading="lazy"><span>No. ${num(j+1)}</span>${i('zoom')}</a>`)}
 </div>
 <div class="center"><button class="btn all-art" aria-expanded="false" aria-controls="art-list">${i('grid')}<span>全${arts.length}作品を見る</span></button></div>
</section>
<section id="shop" class="section">
 <div class="wrap">
 ${heading(3)}
 <div class="items">${list(items,([id,title,size,price,a,b],j)=>`<article>
  <div class="product">
   <a href="${shop}items/${id}" ${ext} aria-label="${title}をBOOTHで見る">
    <img loading="lazy" src="${a}" alt="${title}" data-alt="${b}">
   </a>
   <button class="change" aria-label="${title}の別の写真に切り替え" aria-pressed="false"><span>1 / 2</span>${i('arrow')}</button>
  </div>
  <div class="product-meta"><small>${size}</small><span>¥${price}</span></div>
  <h3><a href="${shop}items/${id}" ${ext}>${title} ${i('out')}</a></h3>
 </article>`)}
 </div>
 <div class="center">${btn(shop,'BOOTHでグッズを見る','bag','solid')}</div>
 </div>
</section>
`;

const rest=`<section id="works" class="section wrap info-section">
 ${heading(4)}
 <div>${workRows(works.slice(0,3))}
  <details class="other-works"><summary>過去の実績<span>（${works.length-3}件）</span> ${i('plus')}</summary>${workRows(works.slice(3))}</details>
 </div>
</section>
<section id="information" class="section wrap info-section">
 ${heading(5)}
 <div class="instructions">
  ${list(guide,([question,answer])=>`<details>
   <summary>${question}${i('plus')}</summary>
   <p>${list(answer.split('\n'),line=>line.startsWith('✕')?`<strong>${line}</strong>`:`<span>${line}</span>`)}</p>
  </details>`)}
  <p>上記内容は変更させていただく場合がございます。</p>
 </div>
</section>
<section id="links" class="section">
 <div class="wrap">
 ${heading(6)}
 <div class="directory">${list(Object.entries(account),([key,[name,url,handle,ico]])=>`<a href="${url}" ${ext}>${i(ico||key)}<span>${name}<small>${handle}</small></span>${i('out')}</a>`)}</div>
 </div>
</section>
</main>
<footer><div class="wrap">
 ${logo}
 <small>© 2026 Saori. All rights reserved.</small>
 <a class="circle" href="#hero" aria-label="先頭へ">${i('up')}</a>
</div></footer>
<dialog id="lightbox" aria-labelledby="viewer-name">
 <div class="viewer-top"><span id="viewer-name"></span><button autofocus class="circle close" aria-label="閉じる">${i('close')}</button></div>
 <div class="viewer-body"><img alt="" class="large"><p class="photo-msg" role="status"></p></div>
 <div class="viewer-bottom"><span id="count" aria-live="polite"></span>${photoButtons('展示')}<a class="original" ${ext}>原画を開く ${i('out')}</a></div>
</dialog>
<dialog id="secret" aria-label="隠しコマンド"><button class="circle close" aria-label="閉じる">${i('close')}</button><img src="assets/candy.svg" width="116" alt=""><p>💄 さおりだいすき 🍬</p></dialog>
<div id="toast" role="status"></div>
<div class="love-rail" aria-hidden="true"></div>
<div class="love-trail" aria-hidden="true"></div>
<div id="custom-cursor" aria-hidden="true"><span>💄</span></div>
</body></html>`;
const output=html+rest+'\n';
if(process.argv.includes('--check')){
  if(readFileSync('index.html','utf8').replaceAll('\r\n','\n')!==output){
    throw Error('Run npm run render to update index.html');
  }
}else writeFileSync('index.html',output);

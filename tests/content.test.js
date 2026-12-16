import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const html=readFileSync(new URL('../index.html',import.meta.url),'utf8');
const links=html.split('id="links"')[1].split('</section>')[0];
const works=html.split('id="works"')[1].split('</section>')[0];
test('existing social destinations and shop are present without removed entries',()=>{
 for(const dest of ['raidori.com/@s40r12525','instagram.com/s40r111/','youtube.com/@s40r1','twitch.tv/s40r111','x.com/s40r12525','x.com/s40r1sub','tiktok.com/@s40r12525','youtube.com/@s40r1/join','youtube.com/playlist?list=PL4dIBZWXXBjNc4_02_MCxvoFGkesfEVda','gi-pt.com/main/wishlist/fan-view/','s40r1.booth.pm/']){
   assert.ok(links.includes(dest),dest);
 }
 assert.match(links,/ファンクラブ/);
 assert.match(links,/Instagram/);
 assert.doesNotMatch(links,/FANBOX|自作MV|class="desc"/);
 assert.equal((links.match(/<a href=/g)||[]).length,11);
});
test('requested dated works and partners appear once while existing ten remain',()=>{
 for(const value of ['2026.06.12','ブロックブラストタイアップ配信','ブロックブラスト様','2026.07.11','８種入りクッキー缶　販促','osimo様','2026.12.12','ネットカフェ自遊空間 コラボグッズ販売','自遊空間様'])assert.equal(works.split(value).length-1,1);
 assert.equal((works.match(/<li>/g)||[]).length,13);
});
const css=readFileSync(new URL('../assets/style.css',import.meta.url),'utf8');
test('hero uses the supplied image with a direct link and an uncropped full portrait view',()=>{
 const hero=html.split('<section class="hero"')[1].split('</section>')[0];
 assert.match(hero,/<div class="art">/);
 assert.doesNotMatch(hero,/asset-draft-note|hero-asset-fallback/);
 assert.equal((hero.match(/<img src="assets\/saori-keyvisual.png"/g)||[]).length,1);
 assert.match(hero,/width="1448" height="2048"/);
 assert.match(hero,/id="full" href="assets\/saori-keyvisual.png"/);
 assert.match(css,/\.large\s*\{[^}]*object-fit:\s*contain/);
 assert.match(css,/\.portrait\s*\{[^}]*height:/);
 assert.match(css,/@media\(max-width:910px\)/);
 assert.match(css,/@media\(max-width:730px\)/);
});
test('three recent works and all ten past records are available without scripts',()=>{
 const [latest,past]=works.split('<details class="other-works">');
 assert.equal((latest.match(/<li>/g)||[]).length,3);
 assert.equal((past.match(/<li>/g)||[]).length,10);
 assert.match(past,/<summary>過去の実績/);
 const data=JSON.parse(readFileSync('tools/content.json','utf8'));
 for(const [date,title,brand] of data.works){
   assert.ok(works.includes(`>${date}</time><strong>${title}</strong><span>${brand}</span>`));
 }
 assert.equal(data.guide.length,6);
 for(const [title,body] of data.guide){
   assert.ok(html.includes(title));
   for(const line of body.split('\n'))assert.ok(html.includes(line),line);
 }
 assert.match(html,/<nav aria-label="メインメニュー">/);
});
test('responsive navigation reaches each section without a floating mobile shop overlay',()=>{
 assert.doesNotMatch(html,/id="float-shop"/);
 assert.match(html,/<a href="#shop"/);
 assert.match(html,/aria-controls="menu"/);
 for(const [,anchor] of html.matchAll(/href="#([a-z-]+)"/g))assert.ok(html.includes(`id="${anchor}"`),anchor);
 for(const tag of ['散りナー','さおり見てくれ','ちょきちょきさおり'])assert.ok(html.includes(`data-tag="#${tag}"`));
 assert.match(css,/\.directory\s*\{grid-template-columns:1fr\}/);
 assert.match(css,/\.art\s*\{[^}]*height:var\(--art-height\)/);
 assert.match(css,/@media\(prefers-reduced-motion:reduce\)/);
});

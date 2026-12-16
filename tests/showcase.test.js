import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const css=readFileSync(new URL('../assets/style.css',import.meta.url),'utf8');
const html=readFileSync(new URL('../index.html',import.meta.url),'utf8');
test('media and product shots stay accessible independently of scroll effects',()=>{
 assert.match(html,/assets\/style.css/);
 assert.match(css,/@media\(prefers-reduced-motion:no-preference\)/);
 assert.match(css,/\.items\s*\{grid-template-columns:1fr/);
 assert.match(css,/\.product img\s*\{[^}]*object-fit:\s*contain/);
 assert.doesNotMatch(css,/\.product img\s*\{[^}]*opacity:\s*0\b/);
 assert.equal((html.match(/class="change"/g)||[]).length,3);
 for(const id of ['7878403','8033348','8033453'])assert.ok(html.includes(`https://s40r1.booth.pm/items/${id}`));
 assert.match(html,/assets\/videos.js/);
});
test('mobile layouts, motion preference, hearts and keyboard navigation are preserved',()=>{
 assert.match(css,/@media\(max-width:730px\)[\s\S]*\.items\s*\{grid-template-columns:1fr/);
 assert.match(css,/@media\(prefers-reduced-motion:reduce\)[\s\S]*animation:none!important/);
 assert.match(css,/:focus-visible[^}]*outline:\s*3px/);
 assert.match(html,/id="hearts"/);
 assert.match(html,/id="custom-cursor" aria-hidden="true"/);
 assert.match(html,/src="assets\/effects.js"/);
 const effects=readFileSync('assets/effects.js','utf8');
 assert.match(effects,/prefers-reduced-motion: reduce/);
 assert.match(effects,/💄.*💋.*🍬.*❤️.*✦/);
});

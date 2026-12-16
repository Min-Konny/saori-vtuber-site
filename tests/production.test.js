import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import vm from 'node:vm';
const html=readFileSync('index.html','utf8');
const theme=readFileSync('assets/theme.js','utf8');
function runTheme(value,query='',blocked=false){
  const state={};
  const doc={
    documentElement:{classList:{toggle(name,on){state[name]=on}}},
    querySelector(){return state},
    getElementById(){return {
      setAttribute(key,val){state[key]=val},
      addEventListener(name,callback){state[name]=callback}
    }},
    addEventListener(name,callback){if(name==='DOMContentLoaded')callback()}
  };
  vm.runInNewContext(theme,{
    document:doc,URL,URLSearchParams,
    location:{search:query,href:'https://saori-vtuber-site.vercel.app/'+query},
    history:{replaceState(_,__,next){state.href=next.href}},
    localStorage:{
      getItem(){if(blocked)throw Error();return value},
      setItem(key,val){if(blocked)throw Error();state[key]=val}
    }
  });
  return state;
}
test('fresh visits start dark even without storage or scripts and remember subsequent choices',()=>{
  assert.match(html,/<html lang="ja" class="night">/);
  assert.match(html,/name="theme-color" content="#281724"/);
  assert.ok(html.indexOf('src="assets/theme.js"')<html.indexOf('rel="stylesheet"'));
  for(const blocked of [false,true]){
    const state=runTheme(null,'',blocked);
    assert.equal(state.night,true);
    assert.equal(state.content,'#281724');
    assert.equal(state['aria-pressed'],'true');
    state.click();
    assert.equal(state.night,false);
    assert.equal(state.content,'#fffbf6');
    if(!blocked)assert.equal(state['saori-night'],'no');
  }
  assert.equal(runTheme('no').night,false);
  assert.equal(runTheme('yes').night,true);
  const viaLink=runTheme('no','?theme=night');
  assert.equal(viaLink.night,true);
  viaLink.click();
  assert.equal(viaLink.href,'https://saori-vtuber-site.vercel.app/');
  assert.equal(runTheme('yes','?theme=day').night,false);
});
test('the committed static page is current and production URLs never refer to staging',()=>{
  execFileSync(process.execPath,['tools/render.mjs','--check']);
  assert.doesNotMatch(html,/design preview|プレビュー|リニューアル案|noindex|saori-ribbon-preview/i);
  assert.match(html,/<link rel="canonical" href="https:\/\/saori-vtuber-site.vercel.app\/">/);
  assert.match(html,/property="og:image" content="https:\/\/saori-vtuber-site.vercel.app\/assets\/saori-card.jpg"/);
  assert.ok(existsSync('assets/saori-card.jpg'));
  const cfg=JSON.parse(readFileSync('vercel.json','utf8'));
  assert.equal(cfg.functions['api/videos.js'].maxDuration,20);
  assert.equal(cfg.rewrites,undefined);
  assert.doesNotMatch(JSON.stringify(cfg),/noindex|saori-ribbon-preview/);
  for(const [,path] of html.matchAll(/\b(?:src|href|data-alt)="(?!https:|#)([^"]+)"/g)){
    assert.ok(existsSync(path),path);
  }
});

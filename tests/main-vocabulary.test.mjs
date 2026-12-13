import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {PUBLISHED_CATEGORY,PUBLISHED_WORDS,withPublishedVocabulary,isPublishedWord,isPublishedCategory,withPublishedEnvelope,prioritizePublishedCategory,orderPublishedWords} from '../main-vocabulary.js';

test('main curriculum matches Unit 4 source pack with stable IDs',()=>{
 const pack=JSON.parse(fs.readFileSync(new URL('../content/packs/unit-4-hobbies.json',import.meta.url),'utf8'));
 assert.equal(PUBLISHED_CATEGORY.id,pack.id);
 assert.equal(PUBLISHED_WORDS.length,20);
 assert.deepEqual(PUBLISHED_WORDS.map(w=>[w.id,w.word,w.meaning,w.emoji]),pack.words.map(w=>[w.id,w.word.toLowerCase(),w.meaning,w.emoji]));
 assert.equal(new Set(PUBLISHED_WORDS.map(w=>w.id)).size,20);
 assert.ok(PUBLISHED_WORDS.every(w=>w.base&&isPublishedWord(w.id)&&isPublishedCategory(w.categoryId)));
});
test('overlay preserves existing data, survives remote replacement, and is idempotent',()=>{
 const categories=[{id:'all',name:'전체'},{id:'old',name:'기존'}];
 const words=[{id:'old-cat',word:'cat',meaning:'고양이',categoryId:'old'}];
 const first=withPublishedVocabulary(categories,words);
 assert.equal(first.words.length,21);assert.equal(first.categories.length,3);
 assert.deepEqual(first.words.find(w=>w.id==='old-cat'),words[0]);
 assert.deepEqual(withPublishedVocabulary(first.categories,first.words),first);
 assert.equal(withPublishedVocabulary([],[]).words.length,20);
 assert.equal(words.length,1);assert.equal(categories.length,2);
 assert.deepEqual(withPublishedVocabulary(categories,words,true),{categories,words});
});
test('both main learning engines reapply published data after remote words load',()=>{
 const app=fs.readFileSync(new URL('../app.js',import.meta.url),'utf8');
 const s2=fs.readFileSync(new URL('../season2.js',import.meta.url),'utf8');
 assert.match(app,/loadLocalState\(\);\s*applyPublishedVocabulary\(\);/);
 assert.match(app,/mergeWords\(remoteWords\);\s*applyPublishedVocabulary\(\);/);
 assert.match(app,/mergeCategories\(remoteCategories\);\s*applyPublishedVocabulary\(\);/);
 assert.match(app,/seedWords = state.words.filter\(word => !isPublishedWord\(word.id\)\)/);
 assert.match(s2,/await loadBundledWords\(\);\s*applyPublishedVocabulary\(\);/);
 assert.match(s2,/app.words = mergeWords\(app.words, remoteWords\);\s*applyPublishedVocabulary\(\);/);
});

test('shell storage snapshot exposes curriculum even though base words are not saved',async()=>{
 const {deriveSnapshot}=await import('../ui-v9-core.js');
 const saved={player:{score:42,progress:{existing:{correct:3}}},categories:Array.from({length:8},(_,i)=>({id:'cat'+i,name:'주제 '+i})),words:Array.from({length:8},(_,i)=>({id:'w'+i,word:'apple'+i,meaning:'사과',categoryId:'cat'+i}))};
 const before=JSON.stringify(saved);
 const snapshot=deriveSnapshot(withPublishedEnvelope(saved));
 assert.equal(snapshot.wordCount,28);
 assert.equal(snapshot.categories.find(c=>c.id===PUBLISHED_CATEGORY.id).count,20);
 assert.equal(prioritizePublishedCategory(snapshot.categories.filter(c=>c.id!=='all'&&c.count>0))[0].id,PUBLISHED_CATEGORY.id);
 assert.equal(snapshot.score,42);
 assert.equal(JSON.stringify(saved),before);
 assert.equal(deriveSnapshot(withPublishedEnvelope(saved,true)).wordCount,8);
 assert.match(fs.readFileSync(new URL('../ui-v9.js',import.meta.url),'utf8'),/function readEnvelope\(\) \{ return withPublishedEnvelope/);
});

test('Unit 4 card and library preserve all 20 words in textbook photo order',async()=>{
 const expected=["knit","embroidery","chess","board game","draw","build models","card game","computer game","puzzle","listen to music","play sports","sing","watch tv","go see a movie","read books","play with dolls","photograph","surf the internet","shopping","collect miniature cars"];
 const {deriveSnapshot}=await import('../ui-v9-core.js');
 const {wordResults}=await import('../ui/components.js');
 const old=[{id:'z',word:'zebra',categoryId:'old'},{id:'a',word:'apple',categoryId:'old'}];
 const merged=withPublishedVocabulary([],old);
 assert.deepEqual(merged.words.filter(w=>w.categoryId===PUBLISHED_CATEGORY.id).map(w=>w.word),expected);
 assert.deepEqual(merged.words.filter(w=>w.categoryId==='old').map(w=>w.word),['apple','zebra']);
 assert.deepEqual(orderPublishedWords([...merged.words].reverse()),merged.words);
 const snapshot=deriveSnapshot(withPublishedEnvelope({words:old}));
 assert.deepEqual(wordResults(snapshot.words,'',PUBLISHED_CATEGORY.id).items.map(w=>w.word),expected);
 assert.match(fs.readFileSync(new URL('../app.js',import.meta.url),'utf8'),/state.words = orderPublishedWords\(\[\.\.\.map.values\(\)\]\)/);
});

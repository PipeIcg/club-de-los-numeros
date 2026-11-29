const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const storage=new Map();
const elements=new Map();
function element(selector){if(!elements.has(selector))elements.set(selector,{innerHTML:'',textContent:'',className:'',hidden:true,disabled:false,dataset:{},classList:{add(){}}});return elements.get(selector)}
const ctx={console,localStorage:{getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v),removeItem:k=>storage.delete(k)},main:element('main'),document:{querySelectorAll:()=>[]},location:{hash:''},$:element,historyShuffle:a=>[...a],focusMain(){},toast(){},playTone(){},speak(){}};
vm.createContext(ctx);
vm.runInContext(fs.readFileSync('lenguaje.js','utf8')+'\nthis.topics=languageTopics;this.ids=languageExamIds;this.teaching=languageTeaching;this.start=startLanguage;this.answer=languageAnswer;this.finish=finishLanguage;this.draft=languageDraftRead;this.current=()=>languageSession;this.setSession=s=>languageSession=s;',ctx);
assert.equal(ctx.topics.length,10);
for(const t of ctx.topics){assert.ok(ctx.teaching[t.id].length>=3);assert.ok(t.guide&&t.text&&t.title);assert.ok(t.questions.length>=4);for(const q of t.questions){assert.equal(q.length,6);assert.ok(q.every(Boolean));assert.equal(new Set(q.slice(1,5)).size,4);}}
ctx.start('ensayo');assert.equal(ctx.current().items.length,44);assert.equal(new Set(ctx.current().items.map(x=>x.id)).size,10);
ctx.answer(0);assert.equal(ctx.current().answers[0],ctx.topics[0].questions[0][1]);assert.ok(ctx.draft().solved);assert.equal(ctx.draft().index,0);
ctx.current().index=1;ctx.current().solved=false;ctx.answer(1);assert.equal(ctx.draft().index,1);assert.equal(ctx.draft().answers.length,44);
ctx.current().items.forEach((it,i)=>ctx.current().answers[i]=ctx.topics.find(t=>t.id===it.id).questions[it.qi][1]);ctx.finish();assert.equal(ctx.draft(),null);assert.match(element('main').innerHTML,/44 de 44/);assert.match(element('main').innerHTML,/Revisamos juntos/);
ctx.start('palabras');assert.equal(ctx.current().items.length,8);ctx.answer(0);assert.equal(ctx.current().answers[0],'perro');
console.log('OK · 10 actividades, ensayo de 44 preguntas, guardado, reanudación y revisión.');

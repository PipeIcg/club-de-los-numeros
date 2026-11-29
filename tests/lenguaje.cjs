const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const storage=new Map();
const elements=new Map();
function element(selector){if(!elements.has(selector))elements.set(selector,{innerHTML:'',textContent:'',className:'',hidden:true,disabled:false,dataset:{},classList:{add(){}}});return elements.get(selector)}
const ctx={console,localStorage:{getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v),removeItem:k=>storage.delete(k)},main:element('main'),document:{querySelectorAll:()=>[]},location:{hash:''},$:element,historyShuffle:a=>[...a],focusMain(){},toast(){},playTone(){},speak(){}};
vm.createContext(ctx);
vm.runInContext(fs.readFileSync('lenguaje-ensayo.js','utf8')+'\n'+fs.readFileSync('lenguaje.js','utf8')+'\nthis.topics=languageTopics;this.examTopics=languageExamTopics;this.teaching=languageTeaching;this.start=startLanguage;this.answer=languageAnswer;this.finish=finishLanguage;this.draft=languageDraftRead;this.current=()=>languageSession;this.setSession=s=>languageSession=s;',ctx);
assert.equal(ctx.topics.length,10);assert.equal(ctx.examTopics.length,10);
for(const t of ctx.topics){assert.ok(ctx.teaching[t.id].length>=3);assert.ok(t.guide&&t.text&&t.title);assert.ok(t.questions.length>=4);}
for(const t of ctx.examTopics){const practice=ctx.topics.find(x=>x.id===t.id);assert.ok(practice);assert.notEqual(t.title,practice.title);assert.notEqual(t.text,practice.text);assert.equal(t.questions.length,practice.questions.length);for(const q of t.questions){assert.equal(q.length,6);assert.ok(q.every(Boolean));assert.equal(new Set(q.slice(1,5)).size,4);assert.ok(!practice.questions.some(p=>p[0]===q[0]),'Repeated question: '+q[0]);}}
ctx.start('ensayo');assert.equal(ctx.current().items.length,44);assert.equal(new Set(ctx.current().items.map(x=>x.id)).size,10);assert.match(element('main').innerHTML,/Los colibríes/);
ctx.answer(0);assert.equal(ctx.current().answers[0],ctx.examTopics[0].questions[0][1]);assert.ok(ctx.draft().solved);assert.equal(ctx.draft().index,0);
ctx.current().index=1;ctx.current().solved=false;ctx.answer(1);assert.equal(ctx.draft().index,1);assert.equal(ctx.draft().answers.length,44);
ctx.current().items.forEach((it,i)=>ctx.current().answers[i]=ctx.examTopics.find(t=>t.id===it.id).questions[it.qi][1]);ctx.finish();assert.equal(ctx.draft(),null);assert.match(element('main').innerHTML,/44 de 44/);assert.match(element('main').innerHTML,/Los colibríes/);
// A saved pre-update exam must still resolve against the previous questions.
const legacyItems=ctx.topics.flatMap(t=>t.questions.map((q,qi)=>({id:t.id,qi,options:q.slice(1,5)})));
const legacy={id:'ensayo',exam:true,index:0,items:legacyItems,answers:Array(44).fill(null),attempts:Array(44).fill(0),solved:false};
storage.set('club-lenguaje-coef2-ensayo-v1',JSON.stringify(legacy));assert.ok(ctx.draft());ctx.setSession(ctx.draft());ctx.answer(0);assert.equal(ctx.current().answers[0],ctx.topics[0].questions[0][1]);
ctx.start('palabras');assert.equal(ctx.current().items.length,8);ctx.answer(0);assert.equal(ctx.current().answers[0],'perro');
console.log('OK · 44 preguntas nuevas, 10 temas, guardado y ensayos anteriores.');

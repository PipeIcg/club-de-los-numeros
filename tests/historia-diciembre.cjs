const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const storage=new Map(),elements=new Map();
function element(sel){if(!elements.has(sel))elements.set(sel,{innerHTML:'',textContent:'',className:'',hidden:true,disabled:false,dataset:{},classList:{add(){}}});return elements.get(sel);}
const ctx={console,localStorage:{getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v)},main:element('main'),document:{querySelectorAll:()=>[]},location:{hash:''},$:element,historyShuffle:a=>[...a],historyMap:()=>'<div>Mapa</div>',focusMain(){},toast(){},playTone(){},speak(){},session:null,historySession:null};
vm.createContext(ctx);
vm.runInContext(fs.readFileSync('historia-diciembre.js','utf8')+'\nthis.topics=decemberTopics;this.visual=decemberVisual;this.start=startDecember;this.answer=decemberAnswer;this.finish=finishDecember;this.current=()=>decemberSession;this.lesson=renderDecemberLesson;',ctx);
assert.equal(ctx.topics.length,10);assert.equal(new Set(ctx.topics.map(t=>t.id)).size,10);
for(const t of ctx.topics){assert.ok(t.learn.length>=2);assert.ok(t.questions.length>=4);for(const q of t.questions){assert.equal(q.length,6);assert.ok(q.every(Boolean));assert.equal(new Set(q.slice(1,5)).size,4);}}
const orientation=ctx.topics.find(t=>t.id==='orientacion');assert.match(ctx.visual(orientation),/baño arriba del dormitorio/);assert.ok(orientation.questions.some(q=>q[1]==='El océano Pacífico'));
assert.ok(ctx.topics.find(t=>t.id==='mapas').questions.some(q=>q[1]==='Un mapa político'));
assert.ok(ctx.topics.find(t=>t.id==='zonas').questions.some(q=>q[1]==='Hay zonas frías y lluviosas, y otras más secas'));
assert.ok(ctx.topics.find(t=>t.id==='pueblos').questions.some(q=>q[1]==='En la zona norte, especialmente el Norte Chico'));
for(const t of ctx.topics){ctx.lesson(t.id);assert.match(element('main').innerHTML,/PASO 1/);ctx.start(t.id);for(let i=0;i<t.questions.length;i++){const s=ctx.current();assert.equal(s.questions[s.index].q,t.questions[i]);ctx.answer(0);assert.ok(s.solved);element('#december-next').onclick();}assert.match(element('main').innerHTML,/Sección completada/);}
const saved=JSON.parse(storage.get('club-historia-diciembre-v1'));assert.equal(Object.keys(saved.completed).length,10);
console.log('OK · 10 secciones, explicaciones, preguntas, retroalimentación y avance.');

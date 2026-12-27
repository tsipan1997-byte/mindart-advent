{
// Addresses: /perevirka#a2 is the whole level, #a2-2-1a3f is variant 2 with only the topics in the mask, #r… is a finished result
const {L,D,questions,packTest,unpackTest,topics,esc}=MA,r=document.getElementById('r');let s,key,end=t=>result(t,true),home=n=>start(n);
const save=()=>{try{localStorage.setItem(key,JSON.stringify(s))}catch(e){}};
const hash=n=>{let x=n*2654435761>>>0;return()=>(x=(x*1664525+1013904223)>>>0)/4294967296};
const order=(n,seed)=>{const f=hash(seed*97+n+1),a=[1,2,3];for(let i=2;i>0;i--){const j=Math.floor(f()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const gap=(t,w)=>esc(t).replace('___',w);
const sent=(t,w)=>t.endsWith('? ___')?esc(t.slice(0,-4)):gap(t,w);
function lost(){r.innerHTML=`<div class="lost"><p class="logo">Mind.Art</p><h1>Тест не відкрився</h1><p>Відкрий посилання ще раз із повідомлення викладача. Якщо не допоможе, попроси надіслати його знову.</p></div>`}
function go(){
  const h=location.hash.slice(1);
  if(h[0]==='r'){const t=unpackTest(h.slice(1));return t?result(t,false):lost()}
  const m=(h||'a2').match(/^([abc][12])(?:-([12])-([0-9a-f]+))?$/),l=m?L.indexOf(m[1].toUpperCase()):-1;
  if(!m||!MA.TESTS[l])return lost();
  const n=MA.TESTS[l].g.length,mask=(m[3]?parseInt(m[3],16):0)&(1<<n)-1||(1<<n)-1;
  key='mindart-topics-'+[l,m[2]||1,mask].join('-');s=null;
  try{s=JSON.parse(localStorage.getItem(key))}catch(e){}
  if(!s)s={level:l,v:(m[2]||1)-1,mask,name:'',a:[],seed:Math.floor(Math.random()*1e4)};
  const q=questions(s);s.a.length>=q.length?result(s,true):start(q.length);
}
function start(n){
  const k=[...s.mask.toString(2)].filter(x=>x==='1').length;
  r.innerHTML=`<header class="full"><div class="in"><p class="logo">Mind.Art</p><h1>Тест за нашими темами</h1><p class="lead">${n} ${n%10>0&&n%10<5&&(n%100<11||n%100>14)?'питання':'питань'} рівня ${L[s.level]}: граматика, слова, короткий текст і аудіо. Наприкінці побачиш, що вже засвоєно, і розбір кожної помилки.</p>
  <p class="lead">Увімкни звук і відповідай без підказок. Можна зробити паузу: відповіді збережуться в цьому браузері. Якщо не знаєш, так і натискай: це чесно і допоможе нам обрати, що повторити.</p>
  <form id="f"><label for="nm">Як тебе звати?</label><input id="nm" maxlength="40" value="${esc(s.name)}" autocomplete="given-name"><p class="err" id="er" role="alert"></p><button class="btn">${s.a.length?'Продовжити':'Почати'}</button></form></div></header>`;
  document.getElementById('f').onsubmit=e=>{e.preventDefault();const v=document.getElementById('nm').value.trim();if(!v){document.getElementById('er').textContent='Впиши імʼя, щоб викладач знав, чий це результат.';return}s.name=v;save();ask()};
}
let busy=false;
const PART={g:'граматика',r:'читання',t:'слова',l:'слухання, увімкни звук'};
// The student's page runs the same questions: state, storage key, what to do at the end, and on Back at the first question
MA.quiz=(state,k,onEnd,onHome)=>{s=state;key=k;end=onEnd;home=onHome;questions(s).length>s.a.length?ask():end(s)};
MA.sections=t=>sections(t);
function ask(){
  busy=false;const qs=questions(s),i=s.a.length,q=qs[i],starts=qs.flatMap((x,j)=>!j||x.b!==qs[j-1].b?[j]:[]),part=starts.filter(j=>j<=i).length-1;scrollTo(0,0);
  r.innerHTML=`<div class="quiz"><div class="top"><button id="bk" aria-label="Назад"><svg width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M14 4l-7 7 7 7"/></svg></button><span class="pb"><i style="width:${i/qs.length*100}%"></i></span><span>${i+1} з ${qs.length}</span></div>
  <p class="part">Частина ${part+1} з ${starts.length}: ${PART[q.b]}</p><p class="task">${{g:'Обери правильний варіант',t:'Обери слово, яке підходить',r:'Прочитай текст і дай відповідь',l:'Послухай розмову і дай відповідь. Можна слухати кілька разів.'}[q.b]}</p>${q.b==='r'?`<p class="text" lang="en">${esc(q.x.text).replace(/\n+/g,'<br><br>')}</p>`:q.b==='l'?`<audio controls preload="auto" src="/progress/${q.x.src}.mp3"></audio>`:''}<h2 lang="en" tabindex="-1" id="q">${sent(q.q[0],'<span class="gap" role="img" aria-label="пропуск"></span>')}</h2>
  <div class="opts" lang="en">${order(i,s.seed).map(k=>`<button data-k="${k-1}">${esc(q.q[k])}</button>`).join('')}</div><button class="ln" data-k="3">Не знаю</button></div>`;
  document.getElementById('q').focus({preventScroll:true});
  document.getElementById('bk').onclick=()=>{if(busy)return;if(!s.a.length)return home(qs.length);s.a.pop();save();ask()};
  for(const b of r.querySelectorAll('[data-k]'))b.onclick=()=>{if(busy)return;busy=true;s.a.push(+b.dataset.k);save();b.classList.add('on');setTimeout(()=>s.a.length<qs.length?ask():end(s),+b.dataset.k===3?0:240)};
}
function sections(t){
  const {g,words,read,listen}=topics(t),list=n=>g.filter(x=>x.ok===n);
  const bad=x=>x.bad.map(({q,k})=>`<div class="miss"><p lang="en" class="en">${gap(q[0],`<b>${esc(q[1])}</b>`)}</p><p>${k===3?'Відповідь: не знаю':`Твоя відповідь: <s lang="en">${esc(q[k+1])}</s>`}</p><p>${esc(q[4])}</p></div>`).join('');
  const sec=(cls,h,p,a)=>a.length?`<section class="${cls}"><div class="in"><h2>${h}</h2><p class="lead">${p}</p>${a.map(x=>`<article><h3>${esc(x.n)}</h3><p>${esc(x.r)}</p>${bad(x)}</article>`).join('')}</div></section>`:'';
  return `${list(2).length?`<section class="can"><div class="in"><h2>Уже засвоєно</h2><ul class="big">${list(2).map(x=>`<li>${esc(x.n)}</li>`).join('')}</ul></div></section>`:''}
  ${sec('better','Майже','Одна відповідь правильна, одна ні. Прочитай пояснення, і цього може вистачити.',list(1))}
  ${sec('talk','Варто повторити','Ці теми розберемо на уроках ще раз.',list(0))}
  ${words.some(w=>w.k)?`<section class="gram"><div class="in"><h2>Слова, які варто повторити</h2>${words.filter(w=>w.k).map(w=>`<div class="miss"><p lang="en" class="en">${gap(w.q[0],`<b>${esc(w.q[1])}</b>`)}</p><p>${esc(w.q[4])}</p></div>`).join('')}</div></section>`:''}
  ${[['Читання',read],['Слухання',listen]].map(([h,a])=>a.some(x=>x.k)?`<section class="can"><div class="in"><h2>${h}: розбір</h2>${bad({bad:a.filter(x=>x.k)})}<details><summary>Текст ${h==='Читання'?'для читання':'аудіо'}</summary>${h==='Слухання'?`<audio controls preload="none" src="/progress/${a[0].x.src}.mp3"></audio>`:''}<p class="text" lang="en">${esc(a[0].x.text).replace(/\n+/g,'<br><br>')}</p></details></div></section>`:'').join('')}`;
}
function result(t,mine){
  scrollTo(0,0);const {g,words,read,listen,ts,right,total}=topics(t),V=MA.TESTS[t.level].voice,full=t.mask===(1<<MA.TESTS[t.level].g.length)-1,pc=right/total,list=n=>g.filter(x=>x.ok===n);
  const url=location.origin+'/zriz#t'+packTest(t),msg=`Мій тест за темами ${L[t.level]}: ${right} з ${total}. Результат для форми прогресу:\n${url}`;
  document.title='Результат тесту: '+t.name+' · Mind.Art';
  r.innerHTML=`<header><div class="in"><p class="logo">Mind.Art</p><p class="who">${esc(t.name)}<span>Тест за темами, рівень ${L[t.level]}</span></p><h1>${right} з ${total}</h1>
  ${full?`<p class="lead vd">${pc>=.75?`Рівень ${L[t.level]} засвоєно`:pc>=.5?`Більша частина рівня ${L[t.level]} вже твоя`:`Рівень ${L[t.level]} ще в роботі`}</p>`:''}
  <div class="tb">${ts.map(([a,b],i)=>`<div><span>${MA.TP[i]}</span><span class="tr"><i style="width:${a/b*100}%"></i></span><b>${a} з ${b}</b></div>`).join('')}</div>
  ${mine?`<div class="row"><button class="btn" id="cp">Скопіювати для викладача</button>${navigator.share?'<button class="btn ghost" id="sh">Поділитися</button>':''}</div><p class="lead" id="nt" role="status">Надішли результат викладачу, і він потрапить у твій звіт про прогрес.</p>`:''}</div></header>
  ${mine?`<section class="voice"><div class="in"><h2>Ще одне: голосове</h2><p class="lead">Запиши голосове на 1 хвилину просто в чат із викладачем. Не пиши текст заздалегідь, говори як виходить.</p><ul class="big" lang="en">${V.task.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div></section>`:''}
  ${sections(t)}
  <section class="next"><div class="in"><button class="btn" id="pdf">Зберегти як PDF</button>${mine?'<button class="ln" id="again">Пройти ще раз</button>':''}</div></section>`;
  const $=i=>document.getElementById(i);$('pdf').onclick=()=>print();if(!mine)return;
  $('cp').onclick=async()=>{let ok=true;try{await navigator.clipboard.writeText(msg)}catch(e){const a=document.createElement('textarea');a.value=msg;document.body.append(a);a.select();ok=document.execCommand('copy');a.remove()}
    $('cp').textContent=ok?'Скопійовано':'Скопіювати для викладача';$('nt').textContent=ok?'Встав повідомлення в чат із викладачем.':'Не вдалося скопіювати. Зроби скрин цієї сторінки й надішли викладачу.'};
  if($('sh'))$('sh').onclick=()=>navigator.share({text:msg}).catch(()=>{});
  $('again').onclick=()=>{s={...s,a:[],seed:Math.floor(Math.random()*1e4)};save();start(questions(s).length)};
}
if(document.body.dataset.page==='test'){addEventListener('hashchange',go);go()}
}

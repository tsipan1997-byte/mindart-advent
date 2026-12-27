{
const {L,D,B,STR,IMP,TESTS,TP,esc,mName,topics,voice}=MA,r=document.getElementById('r');let key=location.hash.slice(1);const demo=key==='demo',OWN='mindart-school-key';
let list=[],now=Date.now(),logic,who='',note='';
if(!demo){try{if(key){localStorage.setItem(OWN,key);history.replaceState(null,'',location.pathname)}else key=localStorage.getItem(OWN)||''}catch(e){}}
try{who=localStorage.getItem('mindart-teacher')||''}catch(e){}
const url=s=>location.origin+'/u#'+s.id,ask=b=>MA.call(demo,{...b,key}),$=i=>document.getElementById(i);
const ST={rate:['Твій хід','Тест пройдено. Послухай голосове і створи звіт.'],due:['Час перевірки','Минуло достатньо часу. Надішли запрошення.'],test:['Чекаємо учня','Ще не пройшов тест або ще не надіслано посилання.'],ok:['Готово','Звіт у учня.']};
const msg=s=>{const st=logic.status(s,now);return(st==='due'?'Привіт! Час подивитися, що змінилось в англійській. Потрібен тест, близько 20 хвилин, і голосове на 1 хвилину. Потім побачиш поруч минулий результат і новий.':st==='ok'?'Привіт! Твій звіт про прогрес готовий, відкривай:':'Привіт! Це твоя особиста сторінка прогресу в Mind.Art. Там перша перевірка: тест, близько 20 хвилин, і голосове на 1 хвилину. Посилання завжди те саме, збережи його:')+'\n'+url(s)};
const stop=(h,p)=>{r.innerHTML=`<section><h2>${h}</h2><p>${p}</p></section>`};
async function load(){
  logic=logic||await import('/progress/logic.mjs');
  if(!key)return stop('Відкрий посилання школи','Посилання для викладачів дає керівник школи. Після першого відкриття цей браузер його запамʼятає.');
  const x=await ask({a:'list'});
  if(x.code===403){try{localStorage.removeItem(OWN)}catch(e){}return stop('Посилання не підходить','Попроси в керівника школи актуальне посилання для викладачів.')}
  if(x.code!==200)return stop('Немає звʼязку','Перевір інтернет і онови сторінку.');
  list=x.list;now=x.now;home();
}
function home(){
  const T=[...new Set(list.map(s=>s.teacher))].sort((a,b)=>a.localeCompare(b,'uk'));if(who&&!T.includes(who))who='';
  const mine=list.filter(s=>!who||s.teacher===who).sort((a,b)=>a.name.localeCompare(b.name,'uk')),by=k=>mine.filter(s=>logic.status(s,now)===k);
  r.innerHTML=`${demo?'<p class="demo in2">Приклад: учні вигадані, зміни бачиш тільки ти. <button class="ln" id="rs">Почати приклад спочатку</button></p>':''}
  <section class="tot">${Object.keys(ST).map(k=>`<div><b>${by(k).length}</b><span>${ST[k][0]}</span></div>`).join('')}</section>
  <div class="row bar2"><button class="btn" id="add">Додати учня</button>${T.length>1?`<label class="pick">Викладач <select id="who"><option value="">Усі</option>${T.map(t=>`<option${t===who?' selected':''}>${esc(t)}</option>`).join('')}</select></label>`:''}</div>
  <p class="msg" role="status" id="nt">${note}</p>
  ${Object.keys(ST).map(k=>by(k).length?`<section><h2>${ST[k][0]}</h2><ul class="ppl">${by(k).map(s=>`<li><div class="nm"><b>${esc(s.name)}</b><small>${L[s.level]}, ${esc(s.teacher)}. ${k==='ok'?'Наступна перевірка: '+mName(s.next):k==='rate'&&!s.checks.at(-1).voiceAt?'Тест пройдено, голосове ще не позначено.':ST[k][1]}</small></div>
   <div class="row">${k==='rate'?`<button class="btn" data-a="rate" data-id="${s.id}">Створити звіт</button>`:k==='ok'?`<a class="btn ghost" href="${url(s)}" target="_blank">Відкрити звіт</a>`:`<button class="btn" data-a="copy" data-id="${s.id}">Скопіювати запрошення</button>`}<button class="ln" data-a="more" data-id="${s.id}">Ще</button></div>
   <div class="row extra" hidden>${k==='rate'||k==='ok'?`<button class="ln" data-a="copy" data-id="${s.id}">Скопіювати посилання</button>`:''}${k!=='ok'?`<a class="ln" href="${url(s)}" target="_blank">Сторінка учня</a>`:`<button class="ln" data-a="rate" data-id="${s.id}">Змінити звіт</button><button class="ln" data-a="now" data-id="${s.id}">Почати нову перевірку зараз</button>`}<button class="ln" data-a="edit" data-id="${s.id}">Змінити дані</button><button class="ln" data-a="del" data-id="${s.id}">Видалити</button></div></li>`).join('')}</ul></section>`:'').join('')}
  ${list.length?'':'<p class="hint">Поки порожньо. Додай першого учня: це займе пів хвилини.</p>'}`;note='';
  $('add').onclick=()=>edit(null);if($('who'))$('who').onchange=e=>{who=e.target.value;try{localStorage.setItem('mindart-teacher',who)}catch(e){}home()};
  if($('rs'))$('rs').onclick=()=>{MA.demoReset();load()};
}
const replace=s=>{list=list.filter(x=>x.id!==s.id);list.push(s)};
const fail=x=>x.code===409?'Дані щойно змінилися. Онови сторінку і спробуй ще раз.':x.code===404?'Цього учня вже видалено.':'Не вдалося зберегти. Перевір інтернет і спробуй ще раз.';
r.addEventListener('click',async e=>{
  const b=e.target.closest('[data-a]');if(!b)return;const s=list.find(x=>x.id===b.dataset.id),a=b.dataset.a;if(!s)return;
  if(a==='copy'){const ok=await MA.toClip(msg(s));b.textContent=ok?'Скопійовано, встав у чат':'Не вдалося скопіювати'}
  else if(a==='more'){const x=b.closest('li').querySelector('.extra');x.hidden=!x.hidden}
  else if(a==='rate')rate(s);else if(a==='edit')edit(s);
  else if(a==='now'){const x=await ask({a:'now',id:s.id});if(x.code===200){replace(x.s);note=esc(s.name)+': нова перевірка відкрита. Надішли запрошення.'}else note=fail(x);home()}
  else if(a==='del'){if(!b.classList.contains('sure')){b.classList.add('sure');b.textContent='Видалити назавжди з усіма звітами?';return}
    const x=await ask({a:'del',id:s.id});if(x.code===200){list=list.filter(y=>y.id!==s.id);note='Видалено: '+esc(s.name)}else note=fail(x);home()}
});
const months=(i,v,a,z)=>`<select id="${i}">${Array.from({length:z-a+1},(_,k)=>a+k).map(m=>`<option value="${m}"${m===v?' selected':''}>${mName(m)}${m===0?' або раніше':''}</option>`).join('')}</select>`;
const seg=(i,v,only)=>`<div class="seg" id="${i}">${L.map((l,k)=>`<button type="button" data-v="${k}" aria-pressed="${k===v}"${only&&!TESTS[k]?' disabled':''}>${l}</button>`).join('')}</div>`;
const segs=(i,f)=>{$(i).onclick=e=>{const b=e.target.closest('button');if(!b)return;for(const x of $(i).children)x.setAttribute('aria-pressed',x===b);f(+b.dataset.v)}};
function edit(s){
  const m=logic.month(now),o=s?{...s}:{name:'',teacher:who||'',begin:'',start:null,level:null,since:Math.max(0,m-3)};
  r.innerHTML=`<section><h2>${s?'Дані учня':'Новий учень'}</h2><div class="grid"><p><label for="nm">Імʼя учня</label><input id="nm" maxlength="40" value="${esc(o.name)}" autocomplete="off"></p><p><label for="te">Викладач</label><input id="te" maxlength="40" value="${esc(o.teacher)}" autocomplete="off"></p>
   <p><label for="si">Вчиться в нас з</label>${months('si',o.since,0,m)}</p><p><label for="be">З чого починали <i>необовʼязково</i></label><input id="be" maxlength="160" value="${esc(o.begin)}" placeholder="Наприклад: відповіді одним словом" autocomplete="off"></p></div>
   <fieldset><legend>Рівень на початку</legend>${seg('st',o.start)}</fieldset><fieldset><legend>Рівень тесту</legend>${seg('lv',o.level,true)}<p class="tip" id="tip"></p></fieldset>
   <p class="err" id="er" role="alert"></p><div class="row act"><button class="btn" id="ok">${s?'Зберегти':'Додати і отримати посилання'}</button><button class="ln" id="no">Скасувати</button></div></section>`;scrollTo(0,0);
  const tip=()=>{const ready=Object.keys(TESTS).map(i=>L[i]).join(', ');$('tip').textContent=(o.start==null?'':`За програмою зараз це ${L[MA.advise({start:o.start,since:o.since,to:m})]}. `)+`Готові тести: ${ready}.`};tip();
  segs('st',v=>{o.start=v;tip()});segs('lv',v=>{o.level=v});$('si').onchange=e=>{o.since=+e.target.value;tip()};$('no').onclick=home;
  $('ok').onclick=async()=>{
    o.name=$('nm').value.trim();o.teacher=$('te').value.trim();o.begin=$('be').value;
    const er=!o.name?'Впиши імʼя учня.':!o.teacher?'Впиши імʼя викладача.':o.start==null?'Обери рівень на початку.':o.level==null?'Обери рівень тесту.':'';$('er').textContent=er;if(er)return;
    $('ok').disabled=true;const x=await ask({...o,a:s?'edit':'add',id:s&&s.id});if(x.code!==200){$('ok').disabled=false;$('er').textContent=fail(x);return}
    replace(x.s);if(s){note='Збережено.';return home()}
    r.innerHTML=`<section class="out"><h2>${esc(x.s.name)}: сторінка готова</h2><p>Надішли це повідомлення учневі. Далі сторінка сама проведе по кроках, а тут зʼявиться «Твій хід».</p><textarea readonly rows="6" id="ms" aria-label="Повідомлення учневі">${esc(msg(x.s))}</textarea><div class="row act"><button class="btn" data-a="copy" data-id="${x.s.id}">Скопіювати повідомлення</button><button class="ln" id="bk">До списку</button></div></section>`;$('bk').onclick=home;scrollTo(0,0);
  };
}
function rate(s){
  const n=s.checks.length-1,c=s.checks[n],p=s.checks[n-1],t=MA.unpackTest(c.test),a=topics(t),V=TESTS[c.level].voice,dk=`mindart-draft-${s.id}-${n}`,m=logic.month(now);
  let d=null;try{d=JSON.parse(localStorage.getItem(dk))}catch(e){}
  if(!d){d=c.rep?structuredClone({...c.rep,level:s.level,next:Math.max(s.next,m+1)}):{vo:[0,0,0,0],str:0,imp:0,words:'',goal:'',level:s.level,next:m+3,it:p&&p.level===c.level&&p.rep?Object.fromEntries(B.map(b=>[b,p.rep.it[b].map(v=>v===2?3:v)])):Object.fromEntries(B.map(b=>[b,D[c.level][b].map(()=>0)]))};
    // the test decides about grammar; the teacher can correct it below
    if(!c.rep)for(const g of a.g)d.it.g[g.i]=g.ok===2?Math.max(d.it.g[g.i],2):1}
  const keep=()=>{try{localStorage.setItem(dk,JSON.stringify(d))}catch(e){}};
  const chips=(k,l)=>`<div class="chips" data-c="${k}">${l.map((x,i)=>`<button type="button" data-i="${i}" aria-pressed="${!!(d[k]>>i&1)}">${x[0]}</button>`).join('')}</div>`;
  r.innerHTML=`<section><h2>${esc(s.name)}, ${L[c.level]}</h2><div class="tb">${a.ts.map(([x,y],i)=>`<div><span>${TP[i]}</span><span class="tr"><i style="width:${x/y*100}%"></i></span><b>${x} з ${y}</b></div>`).join('')}</div>
   ${a.g.some(g=>g.ok<2)?`<p class="hint aft">Повторити: ${a.g.filter(g=>g.ok<2).map(g=>esc(g.n)).join('; ')}.</p>`:''}</section>
  <section><h2>1. Послухай голосове</h2><p class="hint">Воно в чаті з учнем. Завдання: ${V.task.map(esc).join(' ')}</p><ul class="vo">${V.crit.map((x,i)=>`<li><span>${x}</span><span class="tri">${['Ні','Частково','Так'].map((w,k)=>`<button type="button" data-o="${i},${k+1}" aria-pressed="${d.vo[i]===k+1}">${w}</button>`).join('')}</span></li>`).join('')}</ul><p class="msg" id="vv" role="status"></p></section>
  <section><h2>2. Напиши кілька слів</h2><p><label for="wo">Що вийшло, чого раніше не виходило <i>необовʼязково</i></label><textarea id="wo" rows="4" maxlength="600">${esc(d.words)}</textarea></p><p><label for="go">Ціль до наступної перевірки <i>необовʼязково</i></label><textarea id="go" rows="2" maxlength="240">${esc(d.goal)}</textarea></p>
   <details><summary>Відмітити, що покращилось, і сильні сторони</summary><h3 class="hh">Що покращилось</h3>${chips('imp',IMP)}<h3 class="hh">Сильні сторони</h3>${chips('str',STR)}</details>
   <details><summary>Уточнити теми вручну</summary><p class="hint">Граматику вже відмічено за тестом. Говоріння й теми для розмови можеш додати.</p>${[['f','Говоріння'],['t','Теми для розмови'],['g','Граматика']].map(([b,h])=>`<div class="blk"><div class="hd"><h3>${h}</h3></div><ul>${D[c.level][b].map((x,i)=>`<li><span>${esc(x[0])}</span><span class="two"><button type="button" data-t="${b},${i},1" aria-pressed="${d.it[b][i]===1}">Вчимо</button><button type="button" data-t="${b},${i},2" aria-pressed="${d.it[b][i]>1}">Вміє</button></span></li>`).join('')}</ul></div>`).join('')}</details></section>
  <section><h2>3. Наступна перевірка</h2><div class="grid"><p><label for="ne">Коли</label>${months('ne',d.next,m+1,m+6)}</p><div><p class="lb">Рівень тесту</p>${seg('l2',d.level,true)}</div></div><p class="hint aft">Лиши той самий рівень, якщо він ще не засвоєний: тоді учень побачить порівняння.</p></section>
  <p class="err" id="er" role="alert"></p><div class="row act"><button class="btn" id="ok">${c.repAt?'Зберегти зміни':'Показати звіт учневі'}</button><button class="ln" id="no">До списку</button></div>`;scrollTo(0,0);
  const vv=()=>{const v=voice({level:c.level,vo:d.vo});$('vv').textContent=v?'Говоріння: '+v:''};vv();
  r.onclick=e=>{const b=e.target.closest('button');if(!b)return;
    if(b.dataset.o){const[i,v]=b.dataset.o.split(',').map(Number);d.vo[i]=v;for(const x of b.parentNode.children)x.setAttribute('aria-pressed',x===b);vv();keep()}
    else if(b.parentNode.dataset.c){const k=b.parentNode.dataset.c;d[k]^=1<<+b.dataset.i;b.setAttribute('aria-pressed',!!(d[k]>>+b.dataset.i&1));keep()}
    else if(b.dataset.t){const[k,i,v]=b.dataset.t.split(','),w=d.it[k][i];d.it[k][i]=(v==='2'?w>1:w===1)?0:+v;const q=b.parentNode.children;q[0].setAttribute('aria-pressed',d.it[k][i]===1);q[1].setAttribute('aria-pressed',d.it[k][i]>1);keep()}};
  $('wo').oninput=e=>{d.words=e.target.value;keep()};$('go').oninput=e=>{d.goal=e.target.value;keep()};$('ne').onchange=e=>{d.next=+e.target.value;keep()};segs('l2',v=>{d.level=v;keep()});
  $('no').onclick=()=>{r.onclick=null;home()};
  $('ok').onclick=async()=>{if(d.vo.some(v=>!v)){$('er').textContent='Дай відповідь на всі 4 питання про голосове.';return}
    $('ok').disabled=true;const {level,next,...rep}=d,x=await ask({a:'report',id:s.id,rep,level,next});if(x.code!==200){$('ok').disabled=false;$('er').textContent=fail(x);return}
    try{localStorage.removeItem(dk)}catch(e){}r.onclick=null;replace(x.s);const ok=await MA.toClip(msg(x.s));note=`Звіт готовий: ${esc(s.name)}. `+(ok?'Повідомлення для учня скопійовано, встав його в чат.':'Напиши учневі, що звіт на його сторінці.');home();scrollTo(0,0)};
}
load();
}

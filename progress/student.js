{
const {esc,mName,L}=MA,r=document.getElementById('r');let id=location.hash.slice(1),demo=id.startsWith('demo-'),s,now,logic;
const banner=()=>demo?'<p class="demo">Приклад: учні вигадані. <a href="/vykladach#demo">Сторінка викладача</a></p>':'';
const say=(h,p,b='')=>{r.innerHTML=`${banner()}<div class="lost"><p class="logo">Mind.Art</p><h1>${h}</h1><p>${p}</p>${b}</div>`};
async function load(){
  if(!id)return say('Відкрий своє посилання','Особисте посилання на цю сторінку є в чаті з твоїм викладачем.');
  logic=logic||await import('/progress/logic.mjs');const x=await MA.call(demo,{a:'me',id});
  if(x.code===404)return say('Сторінку не знайдено','Відкрий посилання ще раз із чату з викладачем: можливо, воно скопіювалося не повністю.');
  if(x.code!==200)return offline(load);
  s=x.s;now=x.now;show();
}
const offline=again=>{say('Немає звʼязку','Перевір інтернет і спробуй ще раз. Твої відповіді збережено на цьому пристрої.','<p><button class="btn" id="re">Спробувати ще раз</button></p>');document.getElementById('re').onclick=again};
const step=(n,cur,h,p)=>`<li class="${n<cur?'done':n===cur?'cur':''}"${n===cur?' aria-current="step"':''}><b>${n<cur?'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-label="Зроблено"><path d="M5 13l4.5 4.5L19 7"/></svg>':n}</b><div><h2>${h}</h2><p>${p}</p></div></li>`;
const steps=cur=>`<ol class="steps">${step(1,cur,'Тест','Близько 20 хвилин. Можна зупинитися і продовжити пізніше.')}${step(2,cur,'Голосове','Одна хвилина англійською в чат із викладачем.')}${step(3,cur,'Звіт','Зʼявиться на цій сторінці, коли викладач послухає голосове.')}</ol>`;
const past=()=>{const d=s.checks.map((c,i)=>[c,i]).filter(([c])=>c.repAt);return d.length?`<section class="hist"><div class="in"><h2>Твої перевірки</h2><ul class="plain">${d.reverse().map(([c,i])=>`<li><button class="ln" data-n="${i}">${mName(logic.month(c.testAt))}, рівень ${L[c.level]}</button></li>`).join('')}</ul></div></section>`:''};
const wire=()=>{for(const b of r.querySelectorAll('[data-n]'))b.onclick=()=>report(+b.dataset.n)};
const head=(h,p,more)=>`${banner()}<header class="hub"><div class="in"><p class="logo">Mind.Art</p><p class="who">${esc(s.name)}</p><h1>${h}</h1><p class="lead">${p}</p>${more}</div></header>`;
function show(){
  scrollTo(0,0);const st=logic.status(s,now),n=s.checks.length,c=s.checks[n-1];document.title=s.name+' · мій прогрес · Mind.Art';
  if(st==='ok')return report(n-1);
  if(st==='test'||st==='due'){
    const k=logic.nextCheck(s),key=`mindart-check-${id}-${n}`;let q=null;try{q=JSON.parse(localStorage.getItem(key))}catch(e){}
    if(!MA.TESTS[k.level])return say('Тест ще готується','Викладач напише тобі, коли він буде готовий.');
    if(!q||q.level!==k.level||q.v!==k.v)q={...k,mask:MA.full(k.level),name:s.name,a:[],seed:Math.floor(Math.random()*1e4)};
    r.innerHTML=head(n?'Подивимось, що змінилось':'Твоя перша перевірка',n?'Той самий рівень тесту, але нові питання. Потім побачиш поруч минулий результат і новий.':'Побачиш, що вже вмієш, а що варто повторити. Це не іспит: оцінок немає, помилки нам допомагають.',
      `${steps(1)}<button class="btn" id="go">${q.a.length?'Продовжити тест':'Почати тест'}</button><p class="tiny">Відповідай без підказок. Якщо не знаєш, натискай «Не знаю».</p>`)+past();
    wire();document.getElementById('go').onclick=()=>MA.quiz(q,key,send,show);
    if(q.a.length>=MA.questions(q).length)send(q);return;
  }
  const t=MA.unpackTest(c.test),V=MA.TESTS[c.level].voice;
  r.innerHTML=(c.voiceAt?head('Твоя частина готова',`Викладач послухає голосове, і тут зʼявиться твій звіт. Відкрий це саме посилання завтра або коли викладач напише.`,steps(3)):
    head('Тест готовий','Лишилося голосове. Відкрий чат із викладачем і запиши одну хвилину англійською.',`${steps(2)}<div class="say2"><p>Розкажи про це:</p><ul lang="en">${V.task.map(x=>`<li>${esc(x)}</li>`).join('')}</ul><p>Не пиши текст заздалегідь, говори як виходить.</p></div><button class="btn" id="vo">Голосове надіслано</button>`))
    +`<section class="hist"><div class="in"><details><summary>Подивитися розбір тесту</summary></details></div></section><div id="an" hidden>${MA.sections(t)}</div>`;
  r.querySelector('.hist details').ontoggle=e=>{document.getElementById('an').hidden=!e.target.open};
  const b=document.getElementById('vo');if(b)b.onclick=async()=>{b.disabled=true;const x=await MA.call(demo,{a:'voice',id});if(x.code!==200)return offline(load);s=x.s;now=x.now;show()};
}
async function send(q){
  say('Зберігаємо…','Кілька секунд.');const x=await MA.call(demo,{a:'test',id,code:MA.packTest(q)});
  if(x.code===409){try{localStorage.removeItem(`mindart-check-${id}-${s.checks.length}`)}catch(e){}return load()}
  if(x.code!==200)return offline(()=>send(q));
  s=x.s;now=x.now;show();
}
function report(n){
  scrollTo(0,0);const [st,x]=MA.stateOf(s,n,logic.month),c=s.checks[n];
  x.tail=(s.checks.filter(k=>k.repAt).length>1?past():'')+`<section class="hist"><div class="in"><details><summary>Розбір тесту: ${mName(logic.month(c.testAt))}</summary></details><p class="note">Ця сторінка завжди за тим самим посиланням. Збережи його: наступна перевірка буде тут.</p></div></section><div id="an" hidden>${MA.sections(MA.unpackTest(c.test))}</div>`;
  MA.report(r,st,false,x);r.insertAdjacentHTML('afterbegin',banner());wire();
  const d=[...r.querySelectorAll('.hist details')].pop();d.ontoggle=()=>{document.getElementById('an').hidden=!d.open};
}
addEventListener('hashchange',()=>location.reload());load();
}

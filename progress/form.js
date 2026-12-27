{
const {D,L,SK,STR,IMP,empty,items,mNow,mName,pack,unpack,follow,topics,unpackTest,voice,advise,esc}=MA,KEY='mindart-progress-1',$=i=>document.getElementById(i),f=$('f');
let db={cur:null,list:{},teacher:''},kept=true,view=1;
try{db=Object.assign(db,JSON.parse(localStorage.getItem(KEY)))}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(db));kept=true}catch(e){kept=false}};
const rec=()=>db.list[db.cur],st=()=>rec().s;
const add=(s,prev)=>{const id=Date.now().toString(36)+Math.floor(Math.random()*1e3);db.list[id]={s,done:false,prev};db.cur=id;save()};
const blank=()=>{const s=empty(),m=mNow();s.to=m;s.from=s.since=Math.max(0,m-3);s.next=m+3;s.teacher=db.teacher;return s};
if(!rec())add(blank());
const BL={f:['Говоріння','Що вміє в розмові'],g:['Граматика',''],t:['Теми для розмови','']};
const changed=()=>{rec().done=false;$('err').textContent='';$('out').hidden=true;save();bar()};
const months=(id,v)=>{const m=mNow();let o='';for(let i=id==='since'?0:Math.min(v,m-24);i<=Math.max(v,m+6);i++)if(i>=0)o+=`<option value="${i}"${i===v?' selected':''}>${mName(i)}${i===0&&id==='since'?' або раніше':''}</option>`;return`<select id="${id}">${o}</select>`};
const chips=(id,list,m)=>`<div class="chips" id="${id}">${list.map((x,i)=>`<button type="button" data-i="${i}" aria-pressed="${!!(m>>i&1)}">${x[0]}</button>`).join('')}</div>`;

function draw(){
  const s=st();view=s.level;
  const others=Object.entries(db.list).filter(([,r])=>r.s.name).sort((a,b)=>a[1].s.name.localeCompare(b[1].s.name,'uk'));
  f.innerHTML=`
<section class="mine"><h2>Мої учні</h2>
 ${others.length?`<ul>${others.map(([id,r])=>`<li${id===db.cur?' class="on"':''}><button type="button" data-open="${id}">${esc(r.s.name)}<small>${L[r.s.level]}, ${r.done?'звіт готовий, '+mName(r.s.to):'чернетка'}</small></button>${r.done?`<button type="button" class="ln" data-next="${id}">Нова перевірка</button>`:''}${r.prev?`<a class="ln" href="/progres#${r.prev}" target="_blank">Минулий звіт</a>`:''}<button type="button" class="ln" data-del="${id}">Видалити</button></li>`).join('')}</ul>`:'<p class="hint">Тут зʼявляться учні, яких ти заповниш. Список бачиш тільки ти, у цьому браузері.</p>'}
 <div class="row">${s.name?'<button type="button" class="btn ghost" id="new">Додати учня</button>':''}
 <details><summary>Є посилання на минулий звіт</summary><label for="old">Встав його, і форма заповниться сама. Лишиться відмітити нове.</label><div class="row"><input id="old" placeholder="https://…/progres#…" autocomplete="off"><button type="button" class="btn ghost" id="load">Відкрити</button></div><p class="err" id="olderr" role="alert"></p></details></div>
</section>
<section><h2>Учень</h2><div class="grid">
 <p><label for="name">Імʼя учня</label><input id="name" maxlength="40" value="${esc(s.name)}" autocomplete="off"></p>
 <p><label for="teacher">Імʼя викладача</label><input id="teacher" maxlength="40" value="${esc(s.teacher)}" autocomplete="off"></p>
 <p><label for="since">Вчиться в нас з</label>${months('since',s.since??s.from)}</p>
 <p><label for="begin">З чого починали <i>необовʼязково</i></label><input id="begin" maxlength="160" value="${esc(s.begin)}" placeholder="Наприклад: відповіді одним словом" autocomplete="off"></p></div>
 <fieldset><legend>Рівень на початку</legend><div class="seg" id="start">${L.map((l,i)=>`<button type="button" data-i="${i}" aria-pressed="${i===s.start}">${l}</button>`).join('')}</div></fieldset>
 <fieldset><legend>Рівень зараз</legend><div class="seg" id="level">${L.map((l,i)=>`<button type="button" data-i="${i}" aria-pressed="${i===s.level}">${l}</button>`).join('')}</div></fieldset>
 <div class="grid more"><p><label for="from">Звіт за період: від</label>${months('from',s.from)}</p>
 <p><label for="to">до</label>${months('to',s.to)}</p>
 <p><label for="lessons">Скільки було уроків <i>необовʼязково</i></label><input id="lessons" type="number" inputmode="numeric" min="0" max="250" value="${s.lessons||''}"></p>
 <p><label for="next">Наступна перевірка</label>${months('next',s.next)}</p></div>
</section>
<section id="topics"><h2>Що проходили</h2><p class="hint"><b>Вміє</b>: користується без підказок. <b>Вчимо</b>: проходили, але ще плутає. Чого ще не було, просто пропусти.</p>
 <p class="msg" id="gotmsg" role="status"></p><div class="seg" id="view"></div><div id="lists"></div><div class="give" id="give"></div></section>
<section><h2>Навички від 1 до 5 <i>необовʼязково</i></h2><p class="hint">1: поки дуже важко, 3: виходить з помилками, 5: легко для свого рівня. Різницю між «було» і «зараз» учень побачить як свій прогрес.</p>
 <div id="skills">${SK.map((n,i)=>`<fieldset><legend>${n}</legend>${['Було','Зараз'].map((w,k)=>`<div class="five"><span>${w}</span>${[1,2,3,4,5].map(v=>`<button type="button" data-s="${i},${k},${v}" aria-label="${n}, ${w.toLowerCase()}: ${v}" aria-pressed="${s.sk[i][k]===v}">${v}</button>`).join('')}</div>`).join('')}</fieldset>`).join('')}</div>
</section>
<section id="voice"></section>
<section><h2>Тест рівня <i>необовʼязково</i></h2><p class="hint">Це окремий тест, який визначає рівень від A1 до B2. Учень проходить <a href="/test" target="_blank">тест на сайті школи</a>, це близько 10 хвилин, і надсилає тобі скрин результату. Впиши кількість правильних відповідей із 30.</p>
 <div class="grid"><p><label for="t0">Минулого разу</label><input id="t0" type="number" inputmode="numeric" min="0" max="30" value="${s.test[0]??''}"></p><p><label for="t1">Зараз</label><input id="t1" type="number" inputmode="numeric" min="0" max="30" value="${s.test[1]??''}"></p></div></section>
<section><h2>Що покращилось</h2>${chips('imp',IMP,s.imp)}</section>
<section><h2>Сильні сторони</h2>${chips('str',STR,s.str)}</section>
<section><h2>Особисті слова</h2>
 <p><label for="words">Кілька речень учневі</label><textarea id="words" rows="4" maxlength="320" placeholder="Згадай конкретний момент: що вийшло на уроці, чого раніше не виходило">${esc(s.words)}</textarea></p>
 <p><label for="goal">Ціль на наступні 2–3 місяці</label><textarea id="goal" rows="2" maxlength="160" placeholder="Наприклад: говорити 3 хвилини про роботу без підказок">${esc(s.goal)}</textarea></p></section>
<p class="err" id="err" role="alert"></p>
<section class="out" id="out" hidden tabindex="-1"></section>
<div class="bar"><span id="cnt"></span><button type="button" class="btn" id="make">Створити звіт</button></div>`;
  lists();voiceBox();bar();wire();if(rec().done)out(false);
}
function lists(){
  const s=st(),t=items(s,view);
  $('view').innerHTML=L.map((l,i)=>`<button type="button" data-i="${i}" aria-pressed="${i===view}">${l}</button>`).join('');
  $('lists').innerHTML=['f','g','t'].map(b=>`<div class="blk"><div class="hd"><h3>${BL[b][0]}</h3><button type="button" class="ln" data-all="${b}">Все вміє</button></div>
   <ul>${D[view][b].map((x,i)=>`<li><span>${esc(x[0])}${t[b][i]===3?' <small>засвоєно раніше</small>':''}</span><span class="two"><button type="button" data-t="${b},${i},1" aria-pressed="${t[b][i]===1}">Вчимо</button><button type="button" data-t="${b},${i},2" aria-pressed="${t[b][i]>1}">Вміє</button></span></li>`).join('')}</ul></div>`).join('');
}
function voiceBox(){
  const s=st(),V=MA.TESTS[s.level]?.voice;$('voice').hidden=!V;if(!V)return $('voice').innerHTML='';
  $('voice').innerHTML=`<h2>Голосове повідомлення</h2><p class="hint">Після тесту сторінка просить учня надіслати тобі голосове на 1 хвилину. Послухай його і відміть, що почуєш.</p>
  <ul class="vo">${V.crit.map((c,i)=>`<li><span>${c}</span><span class="tri">${['Ні','Частково','Так'].map((w,k)=>`<button type="button" data-o="${i},${k+1}" aria-pressed="${s.vo[i]===k+1}">${w}</button>`).join('')}</span></li>`).join('')}</ul><p class="msg" id="vv" role="status"></p>`;verdict();
}
function verdict(){const v=voice(st());$('vv').textContent=v?'Говоріння: '+v:''}
// A test asks only about the grammar marked in the form; with nothing marked it covers the whole level
function give(){
  const s=st(),T=MA.TESTS[view],g=$('give'),v=rec().v||0;
  const tip=s.start==null?'Відміть рівень на початку, і тут зʼявиться порада, який тест обрати.':`Старт з ${L[s.start]}, навчання ${s.to-(s.since??s.from)} міс.: за програмою це тест ${L[advise({...s,since:s.since??s.from})]}. Якщо учень іде швидше чи повільніше, обери інший рівень угорі.`;
  if(!T){g.innerHTML=`<h3>Тест для учня</h3><p class="tip">${tip}</p><p>Для ${L[view]} тесту ще немає. Готовий поки тільки ${Object.keys(MA.TESTS).map(i=>L[i]).join(', ')}.</p>`;return}
  const a=items(s,view).g,m=a.reduce((x,c,i)=>c?x|1<<i:x,0),n=a.filter(Boolean).length,url=location.origin+'/perevirka#'+L[view].toLowerCase()+'-'+(v+1)+'-'+(m||(1<<a.length)-1).toString(16);
  g.innerHTML=`<h3>Тест для учня</h3><p class="tip">${tip}</p><p>${n?`Тест ${L[view]} буде за відмічену граматику (тем: ${n}), плюс слова, читання і слухання.`:`Граматику ще не відмічено, тому тест буде за весь рівень ${L[view]}, з читанням і слуханням.`} Учень побачить розбір помилок і надішле тобі посилання: воно саме відмітить граматику.</p>
  <div class="seg two2">${[0,1].map(i=>`<button type="button" data-v="${i}" aria-pressed="${i===v}">Варіант ${i+1}</button>`).join('')}</div>
  <div class="row"><button type="button" class="btn" id="gc" data-url="${url}">Скопіювати посилання на тест</button><a class="ln" href="${url}" target="_blank">Подивитися тест</a></div>`;
}
const copy=async(t,b)=>{try{await navigator.clipboard.writeText(t)}catch(e){const a=document.createElement('textarea');a.value=t;document.body.append(a);a.select();document.execCommand('copy');a.remove()}b.textContent='Скопійовано'};
// A result sent by a student opens the form with a banner; the teacher chooses whom to add it to
let got=null;
function inbox(){
  const h=location.hash;if(!h.startsWith('#t'))return;got=unpackTest(h.slice(2));$('got')?.remove();
  const d=document.createElement('section');d.id='got';d.className='out';
  if(!got){d.innerHTML='<h2>Результат не прочитався</h2><p>Схоже, посилання скопіювалося не повністю. Попроси учня надіслати його ще раз.</p>';return f.before(d)}
  const {g,ts,right,total}=topics(got),low=x=>x.trim().toLowerCase(),named=Object.entries(db.list).filter(([,r])=>r.s.name),hit=named.find(([,r])=>low(r.s.name)===low(got.name));
  d.innerHTML=`<h2>${esc(got.name)}: ${right} з ${total}</h2><p>Тест за темами ${L[got.level]}, варіант ${got.v+1}. ${MA.TP.map((n,i)=>n+': '+ts[i].join(' з ')).join(', ')}. <a href="/perevirka#r${h.slice(2)}" target="_blank">Розбір помилок</a></p>
  <label for="who">Кому додати результат</label><select id="who"><option value="">Новий учень: ${esc(got.name)}</option>${named.map(([i,r])=>`<option value="${i}"${hit&&hit[0]===i?' selected':''}>${esc(r.s.name)}, ${L[r.s.level]}</option>`).join('')}</select>
  <div class="row"><button type="button" class="btn" id="put">Відмітити у формі</button></div>`;
  f.before(d);d.className='out in got';
  $('put').onclick=()=>{
    let id=$('who').value;
    if(!id){for(const [i,r] of Object.entries(db.list))if(!r.s.name)delete db.list[i];const s=blank();s.name=got.name;s.level=got.level;add(s)}
    else{const r=db.list[id];if(r.done&&r.s.to<mNow()){add(follow(r.s),pack(r.s));delete db.list[id]}else db.cur=id}
    const s=st(),a=items(s,got.level).g;
    // both answers right: mastered; one right keeps the teacher's own «Вміє»; none: still practising
    for(const x of g)a[x.i]=x.ok===2?Math.max(a[x.i],2):x.ok===1&&a[x.i]>1?a[x.i]:1;
    s.ts=ts;rec().v=got.v;rec().done=false;save();
    const lv=got.level;d.remove();history.replaceState(null,'',location.pathname);draw();view=lv;lists();$('topics').scrollIntoView();
    $('gotmsg').textContent='Граматику відмічено за результатом тесту. Перевір і додай говоріння та теми.';
  };
}
const count=v=>Object.values(st().it).reduce((n,l)=>n+['f','g','t'].reduce((m,b)=>m+l[b].filter(x=>v.includes(x)).length,0),0);
function bar(){give();$('cnt').textContent=`Вміє: ${count([2,3])}, вчимо: ${count([1])}`}
const num=(v,max)=>v===''||isNaN(v)?null:Math.max(0,Math.min(max,Math.round(+v)));
function wire(){
  for(const k of ['name','teacher','words','goal','begin'])$(k).oninput=e=>{st()[k]=e.target.value;if(k==='teacher')db.teacher=e.target.value;changed()};
  for(const k of ['since','from','to','next'])$(k).onchange=e=>{const s=st();s[k]=+e.target.value;
    if(k==='since'&&!rec().prev)s.from=Math.min(s.since,s.to);
    if(k==='to'){s.next=s.to+3;if(s.from>s.to)s.from=s.to}if(k==='from'&&s.from>s.to)s.to=s.from;if(s.next<=s.to)s.next=s.to+3;
    for(const x of ['since','from','to','next'])$(x).outerHTML=months(x,s[x]??s.from);changed();wire()};
  $('lessons').oninput=e=>{st().lessons=num(e.target.value,250)||0;changed()};
  $('t0').oninput=e=>{st().test[0]=num(e.target.value,30);changed()};$('t1').oninput=e=>{st().test[1]=num(e.target.value,30);changed()};
  $('make').onclick=make;
}
const press=(box,b)=>{for(const x of box.querySelectorAll('button'))x.setAttribute('aria-pressed',x===b)};
f.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;const d=b.dataset,s=st();
  if(d.open){db.cur=d.open;save();draw();$('name').closest('section').scrollIntoView()}
  else if(d.next){add(follow(db.list[d.next].s),pack(db.list[d.next].s));rec().v=1-(db.list[d.next].v||0);delete db.list[d.next];save();draw();$('topics').scrollIntoView()}
  else if(d.del){if(!b.classList.contains('sure')){b.classList.add('sure');b.textContent='Точно видалити?';return}
    delete db.list[d.del];if(!rec())add(blank());save();draw()}
  else if(b.id==='new'){for(const [i,r] of Object.entries(db.list))if(!r.s.name)delete db.list[i];add(blank());draw();$('name').focus()}
  else if(b.id==='load'){const o=unpack(($('old').value.split('#')[1]||'').trim());
    if(!o)return $('olderr').textContent='Не вдалося прочитати посилання. Скопіюй його повністю, разом з усім після #.';
    add(follow(o),pack(o));draw();$('topics').scrollIntoView()}
  else if(d.t){const[k,i,v]=d.t.split(','),a=items(s,view)[k],was=a[i],n=+v;
    a[i]=(n===2?was>1:was===1)?0:n;
    const p=b.parentNode.children;p[0].setAttribute('aria-pressed',a[i]===1);p[1].setAttribute('aria-pressed',a[i]>1);b.closest('li').querySelector('small')?.remove();changed()}
  else if(d.all){const a=items(s,view)[d.all],full=a.every(x=>x>1);a.forEach((x,i)=>{a[i]=full?0:x>1?x:2});lists();changed()}
  else if(d.s){const[i,k,v]=d.s.split(',').map(Number);s.sk[i][k]=s.sk[i][k]===v?0:v;press(b.parentNode,s.sk[i][k]?b:null);changed()}
  else if(b.parentNode.id==='level'){s.level=view=+d.i;press(b.parentNode,b);lists();voiceBox();changed()}
  else if(b.parentNode.id==='start'){s.start=+d.i;press(b.parentNode,b);changed()}
  else if(d.o){const[i,v]=d.o.split(',').map(Number);s.vo[i]=s.vo[i]===v?0:v;press(b.parentNode,s.vo[i]?b:null);verdict();changed()}
  else if(b.parentNode.id==='view'){view=+d.i;lists();give()}
  else if(d.v){rec().v=+d.v;save();give()}
  else if(b.id==='gc')copy('Привіт! Ось тест за нашими темами. Наприкінці буде розбір помилок, надішли мені, будь ласка, результат.\n'+d.url,b)
  else if(b.parentNode.id==='imp'||b.parentNode.id==='str'){const k=b.parentNode.id;s[k]^=1<<+d.i;b.setAttribute('aria-pressed',!!(s[k]>>+d.i&1));changed()}
});
function make(){
  const s=st(),err=(t,el)=>{$('err').textContent=t;el.scrollIntoView({block:'center'});el.focus?.({preventScroll:true})};
  if(!s.name.trim())return err('Впиши імʼя учня.',$('name'));
  if(!count([1,2,3]))return err('Відміть хоча б одну тему, яку проходили.',$('topics'));
  $('err').textContent='';rec().done=true;save();out(true);
}
function out(go){
  const s=st(),url=location.origin+'/progres#'+pack(s),msg=`Привіт! Це твій прогрес з англійської: що ти вже вмієш, що покращилось і що далі.\n${url}`,o=$('out');
  o.hidden=false;
  o.innerHTML=`<h2>Звіт готовий</h2><p>Відкрий його, перевір і надішли учневі. Звіт зберігається в самому посиланні, тому відкриється в кожного, у кого воно є.</p>
  <div class="row"><a class="btn" href="${url}" target="_blank">Відкрити звіт</a><button type="button" class="btn ghost" id="cp">Скопіювати повідомлення</button>${navigator.share?'<button type="button" class="btn ghost" id="sh">Поділитися</button>':''}</div>
  <textarea readonly rows="4" id="ms" aria-label="Повідомлення для учня">${esc(msg)}</textarea>${kept?'':'<p class="err">Цей браузер не зберігає дані. Збережи посилання: з нього почнеш наступну перевірку.</p>'}`;
  $('cp').onclick=async()=>{try{await navigator.clipboard.writeText(msg)}catch(e){$('ms').select();document.execCommand('copy')}$('cp').textContent='Скопійовано'};
  if($('sh'))$('sh').onclick=()=>navigator.share({text:msg}).catch(()=>{});
  if(go){o.scrollIntoView({block:'center'});o.focus({preventScroll:true})}
}
draw();inbox();addEventListener('hashchange',inbox);
}

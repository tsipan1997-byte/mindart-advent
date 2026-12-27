{
const {D,L,SK,STR,IMP,empty,items,mNow,mName,pack,unpack,follow,esc}=MA,KEY='mindart-progress-1',$=i=>document.getElementById(i),f=$('f');
let db={cur:null,list:{},teacher:''},kept=true,view=1;
try{db=Object.assign(db,JSON.parse(localStorage.getItem(KEY)))}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(db));kept=true}catch(e){kept=false}};
const rec=()=>db.list[db.cur],st=()=>rec().s;
const add=(s,prev)=>{const id=Date.now().toString(36)+Math.floor(Math.random()*1e3);db.list[id]={s,done:false,prev};db.cur=id;save()};
const blank=()=>{const s=empty(),m=mNow();s.to=m;s.from=Math.max(0,m-3);s.next=m+3;s.teacher=db.teacher;return s};
if(!rec())add(blank());
const BL={f:['Говоріння','Що вміє в розмові'],g:['Граматика',''],t:['Теми для розмови','']};
const changed=()=>{rec().done=false;$('err').textContent='';$('out').hidden=true;save();bar()};
const months=(id,v)=>{const m=mNow();let o='';for(let i=Math.min(v,m-24);i<=Math.max(v,m+6);i++)if(i>=0)o+=`<option value="${i}"${i===v?' selected':''}>${mName(i)}</option>`;return`<select id="${id}">${o}</select>`};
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
 <p><label for="from">Період: від</label>${months('from',s.from)}</p>
 <p><label for="to">до</label>${months('to',s.to)}</p>
 <p><label for="lessons">Скільки було уроків <i>необовʼязково</i></label><input id="lessons" type="number" inputmode="numeric" min="0" max="250" value="${s.lessons||''}"></p>
 <p><label for="next">Наступна перевірка</label>${months('next',s.next)}</p></div>
 <fieldset><legend>Рівень зараз</legend><div class="seg" id="level">${L.map((l,i)=>`<button type="button" data-i="${i}" aria-pressed="${i===s.level}">${l}</button>`).join('')}</div></fieldset>
</section>
<section id="topics"><h2>Що проходили</h2><p class="hint"><b>Вміє</b>: користується без підказок. <b>Вчимо</b>: проходили, але ще плутає. Чого ще не було, просто пропусти.</p>
 <div class="seg" id="view"></div><div id="lists"></div></section>
<section><h2>Навички від 1 до 5 <i>необовʼязково</i></h2><p class="hint">1: поки дуже важко, 3: виходить з помилками, 5: легко для свого рівня. Різницю між «було» і «зараз» учень побачить як свій прогрес.</p>
 <div id="skills">${SK.map((n,i)=>`<fieldset><legend>${n}</legend>${['Було','Зараз'].map((w,k)=>`<div class="five"><span>${w}</span>${[1,2,3,4,5].map(v=>`<button type="button" data-s="${i},${k},${v}" aria-label="${n}, ${w.toLowerCase()}: ${v}" aria-pressed="${s.sk[i][k]===v}">${v}</button>`).join('')}</div>`).join('')}</fieldset>`).join('')}</div>
</section>
<section><h2>Тест рівня <i>необовʼязково</i></h2><p class="hint">Учень проходить <a href="/test" target="_blank">тест на сайті школи</a>, це близько 10 хвилин, і надсилає тобі скрин результату. Впиши кількість правильних відповідей із 30.</p>
 <div class="grid"><p><label for="t0">Минулого разу</label><input id="t0" type="number" inputmode="numeric" min="0" max="30" value="${s.test[0]??''}"></p><p><label for="t1">Зараз</label><input id="t1" type="number" inputmode="numeric" min="0" max="30" value="${s.test[1]??''}"></p></div></section>
<section><h2>Що покращилось</h2>${chips('imp',IMP,s.imp)}</section>
<section><h2>Сильні сторони</h2>${chips('str',STR,s.str)}</section>
<section><h2>Особисті слова</h2>
 <p><label for="words">Кілька речень учневі</label><textarea id="words" rows="4" maxlength="320" placeholder="Згадай конкретний момент: що вийшло на уроці, чого раніше не виходило">${esc(s.words)}</textarea></p>
 <p><label for="goal">Ціль на наступні 2–3 місяці</label><textarea id="goal" rows="2" maxlength="160" placeholder="Наприклад: говорити 3 хвилини про роботу без підказок">${esc(s.goal)}</textarea></p></section>
<p class="err" id="err" role="alert"></p>
<section class="out" id="out" hidden tabindex="-1"></section>
<div class="bar"><span id="cnt"></span><button type="button" class="btn" id="make">Створити звіт</button></div>`;
  lists();bar();wire();if(rec().done)out(false);
}
function lists(){
  const s=st(),t=items(s,view);
  $('view').innerHTML=L.map((l,i)=>`<button type="button" data-i="${i}" aria-pressed="${i===view}">${l}</button>`).join('');
  $('lists').innerHTML=['f','g','t'].map(b=>`<div class="blk"><div class="hd"><h3>${BL[b][0]}</h3><button type="button" class="ln" data-all="${b}">Все вміє</button></div>
   <ul>${D[view][b].map((x,i)=>`<li><span>${esc(x[0])}${t[b][i]===3?' <small>засвоєно раніше</small>':''}</span><span class="two"><button type="button" data-t="${b},${i},1" aria-pressed="${t[b][i]===1}">Вчимо</button><button type="button" data-t="${b},${i},2" aria-pressed="${t[b][i]>1}">Вміє</button></span></li>`).join('')}</ul></div>`).join('');
}
const count=v=>Object.values(st().it).reduce((n,l)=>n+['f','g','t'].reduce((m,b)=>m+l[b].filter(x=>v.includes(x)).length,0),0);
function bar(){$('cnt').textContent=`Вміє: ${count([2,3])}, вчимо: ${count([1])}`}
const num=(v,max)=>v===''||isNaN(v)?null:Math.max(0,Math.min(max,Math.round(+v)));
function wire(){
  for(const k of ['name','teacher','words','goal'])$(k).oninput=e=>{st()[k]=e.target.value;if(k==='teacher')db.teacher=e.target.value;changed()};
  for(const k of ['from','to','next'])$(k).onchange=e=>{const s=st();s[k]=+e.target.value;
    if(k==='to'){s.next=s.to+3;if(s.from>s.to)s.from=s.to}if(k==='from'&&s.from>s.to)s.to=s.from;if(s.next<=s.to)s.next=s.to+3;
    for(const x of ['from','to','next'])$(x).outerHTML=months(x,s[x]);changed();wire()};
  $('lessons').oninput=e=>{st().lessons=num(e.target.value,250)||0;changed()};
  $('t0').oninput=e=>{st().test[0]=num(e.target.value,30);changed()};$('t1').oninput=e=>{st().test[1]=num(e.target.value,30);changed()};
  $('make').onclick=make;
}
const press=(box,b)=>{for(const x of box.querySelectorAll('button'))x.setAttribute('aria-pressed',x===b)};
f.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;const d=b.dataset,s=st();
  if(d.open){db.cur=d.open;save();draw();$('name').closest('section').scrollIntoView()}
  else if(d.next){add(follow(db.list[d.next].s),pack(db.list[d.next].s));delete db.list[d.next];save();draw();$('topics').scrollIntoView()}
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
  else if(b.parentNode.id==='level'){s.level=view=+d.i;press(b.parentNode,b);lists();changed()}
  else if(b.parentNode.id==='view'){view=+d.i;lists()}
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
draw();
}

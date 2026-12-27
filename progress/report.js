{
const {D,L,B,SK,STR,IMP,items,mName,period,unpack,example,esc}=MA,r=document.getElementById('r');
const word=(n,a,b,c)=>n%10===1&&n%100!==11?a:n%10>1&&n%10<5&&(n%100<12||n%100>14)?b:c;
const pick=(m,list)=>list.filter((_,i)=>m>>i&1).map(x=>x[1]||x[0]);
function show(){
const demo=location.hash==='#pryklad',s=demo?example():unpack(location.hash.slice(1));
if(!s){r.innerHTML=`<div class="lost"><p class="logo">Mind.Art</p><h1>Звіт не відкрився</h1><p>Схоже, посилання скопіювалося не повністю. Відкрий його ще раз із повідомлення або попроси викладача надіслати знову.</p></div>`;return}
const all=(b,v)=>L.flatMap((_,l)=>s.it[l]?s.it[l][b].flatMap((x,i)=>v.includes(x)?[D[l][b][i]]:[]):[]).map(x=>x[1]||x[0]);
const cur=items(s,s.level),tot=B.reduce((n,b)=>n+cur[b].length,0),got=B.reduce((n,b)=>n+cur[b].filter(x=>x>1).length,0),pc=Math.round(got/tot*100);
const fresh=B.reduce((n,b)=>n+all(b,[2]).length,0);
const li=a=>a.map(x=>`<li>${esc(x)}</li>`).join('');
const before=b=>{const o=all(b,[3]);return o.length?`<details><summary>Засвоєно раніше: ${o.length}</summary><ul class="plain">${li(o)}</ul></details>`:''};
const block=(cls,b,h,ul,note='')=>{const n=all(b,[2]),o=before(b);return n.length||o?`<section class="${cls}"><div class="in"><h2>${h}</h2>${n.length?`${note}<ul class="${ul}">${li(n)}</ul>`:''}${o}</div></section>`:''};
const imp=pick(s.imp,IMP),str=pick(s.str,STR),sk=s.sk.map((v,i)=>[SK[i],...v]).filter(v=>v[2]);
const work=B.flatMap(b=>all(b,[1]));
const [t0,t1]=s.test;
const stats=[[fresh,word(fresh,'нова тема чи навичка','нові теми й навички','нових тем і навичок')]];
if(s.lessons)stats.push([s.lessons,word(s.lessons,'урок','уроки','уроків')]);
if(t1!=null)stats.push([(t0!=null?t0+'<i>→</i>':'')+t1,'правильних із 30 у тесті рівня']);
const vo=MA.voice(s);
document.title=s.name+' · прогрес з англійської · Mind.Art';
r.innerHTML=`${demo?'<p class="demo">Приклад звіту з вигаданими даними</p>':''}
<header><div class="in">
 <p class="logo">Mind.Art</p>
 <p class="who">${esc(s.name)}<span>${period(s)}</span></p>
 <h1>Твій прогрес</h1>
 <ol class="path" aria-label="Рівень зараз: ${L[s.level]}, засвоєно ${pc}%">${L.map((l,i)=>`<li class="${i===s.level?'now':''}"><span class="tr"><i style="width:${i<s.level?100:i===s.level?pc:0}%"></i></span><b>${l}</b></li>`).join('')}</ol>
 <p class="lead">${s.start!=null?`Старт: ${s.since!=null?mName(s.since)+', ':''}рівень ${L[s.start]}. `:''}Зараз ти на рівні ${L[s.level]}. Засвоєно ${got} з ${tot} тем і навичок цього рівня.</p>
 <dl class="stats">${stats.map(([n,t])=>`<div><dt>${t}</dt><dd>${n}</dd></div>`).join('')}</dl>
</div></header>
${block('can','f','Ти вже це вмієш','big')}
${imp.length||sk.length||s.begin?`<section class="better"><div class="in"><h2>${imp.length||sk.length?'Що покращилось':'З чого починали'}</h2>${s.begin?`<p class="begin">${imp.length||sk.length?'<b>На початку:</b> ':''}${esc(s.begin)}</p>`:''}${imp.length?`<ul class="big">${li(imp)}</ul>`:''}
 ${sk.length?`<div class="sk">${sk.map(([n,a,b])=>`<div><span>${n}</span><span class="dots" role="img" aria-label="${a?`було ${a}, `:''}зараз ${b} з 5">${[1,2,3,4,5].map(k=>`<i class="${k<=b?(a&&k>a?'new':'on'):''}"></i>`).join('')}</span></div>`).join('')}</div>
 <p class="key">${sk.some(v=>v[1]&&v[2]>v[1])?'<i class="on"></i> було <i class="new"></i> додалося за цей час. ':''}Оцінка викладача від 1 до 5.</p>`:''}</div></section>`:''}
${s.ts||vo?`<section class="res"><div class="in"><h2>Результат тесту</h2><div class="tb">${(s.ts||[]).map(([a,b],i)=>b?`<div><span>${MA.TP[i]}</span><span class="tr"><i style="width:${a/b*100}%"></i></span><b>${a} з ${b}</b></div>`:'').join('')}</div>${vo?`<p class="say"><b>Говоріння:</b> ${vo}</p><p class="key">Говоріння оцінює викладач за голосовим повідомленням.</p>`:''}</div></section>`:''}
${block('talk','t','Про це ти можеш поговорити','tags')}
${block('gram','g','Граматика, яка вже твоя','cols')}
${str.length?`<section class="strong"><div class="in"><h2>Твої сильні сторони</h2><ul class="big">${li(str)}</ul></div></section>`:''}
${s.words?`<section class="words"><div class="in"><h2>Слова від викладача</h2><blockquote>${esc(s.words).replace(/\n+/g,'<br>')}</blockquote>${s.teacher?`<p>${esc(s.teacher)}, Mind.Art</p>`:''}</div></section>`:''}
<section class="next"><div class="in"><h2>Що далі</h2>${s.goal?`<p class="goal">${esc(s.goal)}</p>`:''}
 ${work.length?`<h3>Ще закріплюємо</h3><ul class="plain">${li(work)}</ul>`:''}
 <p class="when">Наступна перевірка прогресу: <b>${mName(s.next)}</b></p>
 <button class="btn" id="pdf">Зберегти як PDF</button></div></section>`;
document.getElementById('pdf').onclick=()=>print();
}
addEventListener('beforeprint',()=>document.querySelectorAll('details').forEach(d=>d.open=true));
addEventListener('hashchange',show);show();
}

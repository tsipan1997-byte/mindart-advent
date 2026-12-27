// Shared by the teacher's form (/zriz) and the student's report (/progres).
// A report lives only in its link, after the #: the site never receives or stores it.
// Links refer to items by position, so lists below may only grow at the end.
const MA=(()=>{
const D=[{"l":"A1","f":[["Представляє себе 30 сек без підготовки","Представляєш себе 30 секунд без підготовки"],["Відповідає на прості питання про себе одним реченням","Відповідаєш на прості питання про себе"],["Ставить прості питання співрозмовнику","Ставиш прості питання співрозмовнику"],["Замовляє в кафе / купує в магазині за готовою схемою","Замовляєш у кафе й купуєш у магазині"],["Розуміє повільне чітке мовлення вчителя без перекладу","Розумієш повільне чітке мовлення без перекладу"],["Говорить на уроці англійською від 30% часу","Говориш на уроці англійською щонайменше 30% часу"]],"g":[["to be (am / is / are)"],["Особові і присвійні займенники (I / my, he / his)"],["a / an / the, множина іменників"],["this / that / these / those"],["there is / there are"],["have got / has got"],["can / can't (вміння)"],["Present Simple: + / − / ?"],["Прислівники частоти (always, usually, never)"],["Present Continuous (що відбувається зараз)"],["Прийменники місця (in, on, under, next to)"],["Прийменники часу (in, on, at)"],["like / love / hate + -ing"],["some / any, злічувані і незлічувані"],["was / were, Past Simple правильних дієслів"],["Питальні слова (what, where, who, when, how much)"]],"t":[["Знайомство: імʼя, вік, звідки, контакти"],["Сімʼя і друзі"],["Професії та робота"],["Мій дім і кімнати"],["Розпорядок дня"],["Їжа і напої, у кафе"],["Покупки, ціни, числа"],["Одяг і кольори"],["Хобі і вільний час"],["Місто: місця і як дійти"],["Погода і пори року"],["Дні, місяці, дати, час"]]},{"l":"A2","f":[["Говорить 1 хв на знайому тему (паузи нормальні)","Говориш хвилину на знайому тему"],["Розповідає про минулу подію по порядку (first, then, after that)","Розповідаєш про минулу подію по порядку"],["Підтримує діалог 3-5 хв на побутову тему","Підтримуєш розмову 3–5 хвилин на побутову тему"],["Перепитує і просить пояснити (Sorry, could you repeat?)","Перепитуєш і просиш пояснити, коли щось незрозуміло"],["Розуміє головне в короткому діалозі на побутову тему","Розумієш головне в короткому діалозі"],["Говорить на уроці англійською від 50% часу","Говориш на уроці англійською щонайменше половину часу"]],"g":[["Past Simple: правильні і неправильні дієслова, + / − / ?"],["Past Continuous"],["Present Continuous для планів"],["be going to"],["will (рішення, обіцянки, прогноз)"],["Порівняння: bigger / more interesting / the best"],["too / enough"],["much / many / a lot of / a few / a little"],["some- / any- / no- + body / thing / where"],["Present Perfect: ever / never, just / already / yet"],["must / have to / should"],["could (прохання, минуле вміння), would like"],["First conditional (If it rains, I will…)"],["Прислівники способу дії (quickly, well)"],["Дієслово + to / -ing (want to, enjoy -ing)"],["who / which / that (відносні речення)"],["Фразові дієслова базові (get up, look for, turn on)"]],"t":[["Минулі вихідні і відпустка"],["Подорожі: транспорт, готель, аеропорт"],["Покупки і гроші"],["Ресторан, рецепти, улюблена їжа"],["Здоровʼя: у лікаря, самопочуття"],["Робота і навчання"],["Свята і події"],["Зовнішність і характер людей"],["Дім, переїзд, сусіди"],["Спорт і дозвілля"],["Природа і погода"],["Технології і телефон у житті"],["Плани на майбутнє"]]},{"l":"B1","f":[["Говорить 2 хв на тему з прикладами і поясненням чому","Говориш 2 хвилини на тему з прикладами й поясненнями"],["Висловлює думку і ввічливо не погоджується","Висловлюєш думку і ввічливо не погоджуєшся"],["Переказує фільм / книгу / подію з деталями","Переказуєш фільм, книгу чи подію з деталями"],["Виходить з ситуації, коли не знає слова (перефразовує)","Викручуєшся іншими словами, коли забуваєш потрібне"],["Розуміє головне в подкасті / відео на знайому тему","Розумієш головне в подкасті чи відео на знайому тему"],["Говорить на уроці англійською майже весь час","Говориш на уроці англійською майже весь час"]],"g":[["Present Perfect vs Past Simple"],["Present Perfect Continuous"],["Past Perfect"],["used to / would (минулі звички)"],["Усі способи говорити про майбутнє (will / going to / Present Continuous / Present Simple)"],["Zero, first, second conditional"],["Підрядні часу (when, as soon as, until, before)"],["Пасив: Present і Past Simple"],["Модальні ймовірності: might / may / could, must / can't"],["have to / don't have to / mustn't"],["Непряма мова: твердження і питання"],["Відносні речення: who / which / whose / where"],["Герундій vs інфінітив"],["Question tags"],["so / such, too / enough"],["Словотвір: -tion, -ness, -ful, un-, dis-"],["make vs do, колокації"]],"t":[["Робота і карʼєра, співбесіда"],["Освіта і навчання протягом життя"],["Медіа, новини, соцмережі"],["Довкілля і екологія"],["Технології: плюси і мінуси"],["Стосунки, почуття, дружба"],["Гроші, шопінг, реклама"],["Подорожі: проблеми і рішення"],["Здоровий спосіб життя"],["Кіно, книги, музика: переказ і думка"],["Культура різних країн, традиції"],["Місто vs село, житло"],["Мрії, цілі, досвід (have you ever…)"]]},{"l":"B2","f":[["Говорить 3-4 хв спонтанно без довгих пауз","Говориш 3–4 хвилини спонтанно, без довгих пауз"],["Аргументує і відповідає на контраргумент у дискусії","Аргументуєш і відповідаєш на контраргументи в дискусії"],["Пояснює плюси і мінуси кількох варіантів","Пояснюєш плюси й мінуси кількох варіантів"],["Сам помічає і виправляє більшість своїх помилок","Помічаєш і виправляєш більшість своїх помилок"],["Розуміє фільми / серіали зі стандартною мовою","Розумієш фільми й серіали зі стандартною мовою"],["Підлаштовує стиль: формально vs неформально","Підлаштовуєш стиль: формально чи неформально"]],"g":[["Наративні часи разом (Past Simple / Continuous / Perfect / Perfect Continuous)"],["Future Continuous і Future Perfect"],["Third і mixed conditionals"],["wish / if only (тепер і минуле)"],["Пасив у всіх часах, have something done"],["Reporting verbs (suggest, deny, admit, warn)"],["Модальні в минулому: should have / must have / might have"],["Non-defining relative clauses, participle clauses"],["Інверсія: Never have I…, Not only…"],["Герундій / інфінітив зі зміною значення (stop, remember, try)"],["Cleft sentences: What I need is…"],["Звʼязки: although, despite, whereas, however"],["Фразові дієслова (~150 поширених)"],["Колокації і сталі вирази"],["Hedging: tend to, it seems that, arguably"]],"t":[["Суспільні проблеми і рішення"],["Наука і майбутнє технологій, ШІ"],["Бізнес, лідерство, переговори"],["Психологія, емоції, мотивація"],["Мистецтво і креативність"],["Глобалізація і культура"],["Освіта: системи і реформи"],["Здоровʼя і медицина: дилеми"],["Медіа: фейки, реклама, вплив"],["Етичні питання"],["Кар'єрні рішення і баланс життя"],["Подорожі і туризм: вплив на світ"]]},{"l":"C1","f":[["Говорить вільно і спонтанно, майже не шукаючи слів","Говориш вільно і спонтанно, майже не шукаючи слів"],["Будує довгий структурований виступ 5+ хв","Будуєш довгий структурований виступ на 5+ хвилин"],["Гнучко переформульовує думку різними способами","Гнучко переформульовуєш думку різними способами"],["Розуміє довге мовлення, ідіоми, різні акценти","Розумієш довге мовлення, ідіоми й різні акценти"],["Веде дебати і переговори","Ведеш дебати й переговори"],["Помилки рідкісні і не заважають розумінню","Помиляєшся рідко, і це не заважає розумінню"]],"g":[["Інверсія повністю (Hardly had…, Should you need…)"],["Cleft sentences і емфаза"],["Складний пасив (It is said that…, He is thought to…)"],["Subjunctive (I suggest he be…, It's vital that…)"],["Еліпсис і заміна (so, do so, one)"],["Номіналізація для академічного стилю"],["Відтінки модальних (needn't have vs didn't need to)"],["Просунуті умовні (Were I to…, But for…, Otherwise)"],["Дискурсивні маркери (Admittedly, That said, On balance)"],["Ідіоми і сталі вирази в розмові"]],"t":[["Політика і суспільство: складні дискусії"],["Наука, дослідження, академічні теми"],["Філософські і етичні питання"],["Економіка і фінанси"],["Мова, ідентичність, культура"],["Професійна сфера учня: презентації, переговори"],["Література і мистецтво: аналіз"],["Глобальні виклики: клімат, міграція, технології"]]}];
const L=D.map(x=>x.l),B=['f','g','t'];
const SK=['Говоріння','Розуміння на слух','Граматика','Словниковий запас','Впевненість'];
const STR=[['Не боїться говорити','Не боїшся говорити'],['Хороша вимова','Маєш хорошу вимову'],['Швидко запамʼятовує слова','Швидко запамʼятовуєш слова'],['Добре розуміє на слух','Добре розумієш на слух'],['Відчуває граматику','Відчуваєш граматику'],['Ставить багато питань','Ставиш багато питань'],['Робить домашнє','Стабільно робиш домашнє'],['Не пропускає уроки','Не пропускаєш уроки'],['Вживає нові слова в розмові','Вживаєш нові слова в розмові'],['Не здається, коли важко','Не здаєшся, коли важко'],['Жартує англійською','Жартуєш англійською'],['Говорить розгорнуто','Говориш розгорнуто']];
const IMP=[['Менше пауз у розмові'],['Речення стали довшими'],['Рідше переходить на українську','Рідше переходиш на українську'],['Менше помилок у часах'],['Краще розуміє співрозмовника','Краще розумієш співрозмовника'],['Вимова стала чіткішою'],['Більше слів у запасі'],['Сам(а) виправляє помилки','Виправляєш свої помилки без підказки'],['Сміливіше починає розмову','Сміливіше починаєш розмову'],['Менше перекладає в голові','Менше перекладаєш у голові']];
const TP=['Граматика','Слова','Читання','Слухання'];
const MON=['січень','лютий','березень','квітень','травень','червень','липень','серпень','вересень','жовтень','листопад','грудень'];
const empty=()=>({name:'',teacher:'',level:1,from:0,to:0,next:0,lessons:0,sk:SK.map(()=>[0,0]),test:[null,null],ts:null,vo:[0,0,0,0],start:null,since:null,begin:'',str:0,imp:0,it:{},goal:'',words:''});
// it: {levelIndex:{f:[..],g:[..],t:[..]}}, 0 not covered, 1 still practising, 2 mastered in this period, 3 mastered before
const items=(s,l)=>s.it[l]||(s.it[l]=Object.fromEntries(B.map(b=>[b,D[l][b].map(()=>0)])));
// months are counted from January 2024
const mNow=()=>{const d=new Date();return (d.getFullYear()-2024)*12+d.getMonth()};
const mName=m=>MON[m%12]+' '+(2024+Math.floor(m/12));
// how long a level takes in the school programme at two lessons a week, in months
const LONG=[6,6,9,9,99];
const advise=s=>{let m=s.to-s.since,l=s.start;while(m>=LONG[l]&&l<L.length-1)m-=LONG[l++];return l};
const voice=s=>{if(s.vo.some(v=>!v))return null;const n=s.vo.reduce((a,v)=>a+v-1,0);return(n>5?'упевнено на рівні ':n>3?'майже на рівні ':'ще ростемо до рівня ')+L[s.level]};
const period=s=>{const y=m=>Math.floor(m/12);return s.from===s.to?mName(s.to):(y(s.from)===y(s.to)?MON[s.from%12]:mName(s.from))+' – '+mName(s.to)};
// text: one byte for ASCII and Cyrillic, which halves the link
const X='ЄІЇҐєіїґʼ’«»–—…№“”„';
const enc=t=>{const o=[];for(const ch of t){const c=ch.codePointAt(0),x=X.indexOf(ch);
  if(c===10||c>31&&c<127)o.push(c);else if(c>=0x410&&c<=0x44f)o.push(c-0x410+128);else if(x>=0)o.push(192+x);else o.push(1,c>>16,c>>8&255,c&255)}return o};
const dec=a=>{let r='';for(let i=0;i<a.length;i++){const c=a[i];if(c===1){r+=String.fromCodePoint(Math.min(0x10ffff,a[i+1]<<16|a[i+2]<<8|a[i+3]));i+=3}else if(c<128)r+=String.fromCharCode(c);else r+=c<192?String.fromCharCode(c-128+0x410):X[c-192]||''}return r};
const sum=a=>a.reduce((x,y)=>(x*31+y)&255,7);
function pack(s){
  const o=[2,s.level,s.from,s.to,s.next,s.lessons,...s.sk.map(([a,b])=>a<<4|b),s.test[0]??255,s.test[1]??255,...(s.ts||TP.map(()=>[0,0])).flat(),s.vo.reduce((m,v,i)=>m|v<<i*2,0),s.start??255,s.since??255,s.str>>8,s.str&255,s.imp>>8,s.imp&255];
  const ls=L.map((_,i)=>i).filter(i=>s.it[i]&&B.some(b=>s.it[i][b].some(Boolean)));
  o.push(ls.reduce((m,i)=>m|1<<i,0));
  for(const i of ls)for(const b of B){const a=s.it[i][b];o.push(a.length);for(let k=0;k<a.length;k+=4)o.push(a[k]|(a[k+1]||0)<<2|(a[k+2]||0)<<4|(a[k+3]||0)<<6)}
  for(const t of [s.name,s.teacher,s.goal,s.words,s.begin]){const e=enc(t.trim());o.push(e.length>>8,e.length&255,...e)}
  o.push(sum(o));
  return b64(o);
}
// messengers may cut a link's last - or _, so it ends in a letter
const b64=o=>btoa(String.fromCharCode(...o)).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')+'x';
const bytes=str=>{if(!str.endsWith('x'))return null;const o=[...atob(str.slice(0,-1).replace(/-/g,'+').replace(/_/g,'/'))].map(c=>c.charCodeAt(0));return sum(o.slice(0,-1))===o[o.length-1]?o:null};
// Topic test: t={level,v:variant 0/1,mask:grammar topics asked,name,a:[0 right,1 or 2 wrong,3 "Не знаю"]}
// Grammar first round, reading, words, listening, then grammar second round, so the two questions on a topic are far apart
function questions(t){
  const T=MA.TESTS[t.level],on=T.g.map((_,i)=>i).filter(i=>t.mask>>i&1),g=n=>on.map(i=>({b:'g',i,q:T.g[i].q[t.v*2+n]}));
  const e=(b,x)=>x[t.v].q.map(q=>({b,i:0,q,x:x[t.v]}));
  return[...g(0),...e('r',T.read),...T.t.map((x,i)=>({b:'t',i,q:x[t.v]})),...e('l',T.listen),...g(1)];
}
function topics(t){
  const qs=questions(t).map((x,j)=>({...x,k:t.a[j]})),T=MA.TESTS[t.level];
  const g=T.g.flatMap((x,i)=>{const m=qs.filter(y=>y.b==='g'&&y.i===i);return m.length?[{i,n:D[t.level].g[i][0],r:x.r,ok:m.filter(y=>!y.k).length,bad:m.filter(y=>y.k)}]:[]});
  const p=b=>qs.filter(x=>x.b===b);
  return{g,words:p('t'),read:p('r'),listen:p('l'),ts:['g','t','r','l'].map(b=>[p(b).filter(x=>!x.k).length,p(b).length]),right:qs.filter(x=>!x.k).length,total:qs.length};
}
function packTest(t){
  const o=[1,t.level,t.v,t.mask>>16&255,t.mask>>8&255,t.mask&255],e=enc(t.name.trim());
  for(let k=0;k<t.a.length;k+=4)o.push(t.a[k]|(t.a[k+1]||0)<<2|(t.a[k+2]||0)<<4|(t.a[k+3]||0)<<6);
  o.push(...e);o.push(sum(o));return b64(o);
}
function unpackTest(str){
  try{const o=bytes(str);if(!o||o[0]!==1||!MA.TESTS[o[1]]||o[2]>1)return null;
    const t={level:o[1],v:o[2],mask:o[3]<<16|o[4]<<8|o[5],a:[]},n=questions(t).length,b=Math.ceil(n/4);
    for(let j=0;j<n;j++)t.a.push(o[6+(j>>2)]>>2*(j%4)&3);t.name=dec(o.slice(6+b,-1));return t}catch(e){return null}
}
function unpack(str){
  try{
    const o=bytes(str);if(!o)return null;
    if(o[0]!==1&&o[0]!==2)return null;
    let p=1;const n=()=>o[p++],s=empty();
    s.level=Math.min(n(),L.length-1);s.from=n();s.to=n();s.next=n();s.lessons=n();
    s.sk=SK.map(()=>{const b=n();return[Math.min(b>>4,5),Math.min(b&15,5)]});
    s.test=[n(),n()].map(v=>v>30?null:v);if(o[0]===2){ // version 1 links had no test, voice or starting point
      const t=TP.map(()=>[n(),n()]);s.ts=t.some(x=>x[1])?t:null;const v=n();s.vo=s.vo.map((_,i)=>v>>i*2&3);const a=n(),b=n();s.start=a<L.length?a:null;s.since=b===255?null:b}
    s.str=n()<<8|n();s.imp=n()<<8|n();
    const m=n();L.forEach((_,i)=>{if(!(m>>i&1))return;const t=items(s,i);for(const b of B){const c=n();for(let k=0;k<c;k+=4){const v=n();for(let j=0;j<4&&k+j<c;j++)if(k+j<t[b].length)t[b][k+j]=v>>2*j&3}}});
    for(const f of ['name','teacher','goal','words',...(o[0]===2?['begin']:[])]){const c=n()<<8|n();s[f]=dec(o.slice(p,p+c));p+=c}
    return s;
  }catch(e){return null}
}
// The next check starts where the last one ended
function follow(s){
  const r=structuredClone(s);r.from=s.to;r.to=Math.max(mNow(),s.to);r.next=r.to+3;r.lessons=0;r.ts=null;r.vo=[0,0,0,0];r.goal=r.words='';r.str=r.imp=0;
  r.sk=s.sk.map(([a,b])=>[b||a,0]);r.test=[s.test[1]??s.test[0],null];
  for(const l in r.it)for(const b of B)r.it[l][b]=r.it[l][b].map(v=>v===2?3:v);
  return r;
}
function example(){
  const s=empty();Object.assign(s,{name:'Аліна',teacher:'Вікторія',level:1,from:32,to:35,next:38,lessons:24,sk:[[2,4],[2,3],[2,3],[3,4],[1,4]],test:[9,14],ts:[[28,34],[10,13],[3,3],[2,3]],vo:[3,2,3,3],start:0,since:26,begin:'Розуміння простих фраз, відповіді одним словом і страх говорити.',str:0b1000000001|1<<8,imp:0b100000011,
   goal:'Говорити 3 хвилини про подорожі й роботу без підказок і впевнено вживати Present Perfect.',words:'У вересні ти відповідала одним словом і вибачалася за кожну помилку. У грудні ти сама розповіла мені про відпустку, і ми сміялися з твоєї історії про загублену валізу. Я тобою пишаюся!'});
  const t=items(s,1);t.f=[2,2,1,2,2,1];t.g=[2,1,2,2,2,2,1,2,0,1,2,0,0,2,0,0,2];t.t=[2,2,2,2,0,2,2,1,0,2,0,0,2];
  return s;
}
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
return{TP,voice,advise,D,L,B,SK,STR,IMP,MON,empty,items,mNow,mName,period,pack,unpack,follow,example,questions,topics,packTest,unpackTest,esc};
})();

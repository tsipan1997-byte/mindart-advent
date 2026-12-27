// Talks to the school's storage, or to invented students in this browser when the address says demo
{
const {packTest,topics,items,empty}=MA,FULL=l=>(1<<MA.TESTS[l].g.length)-1;
const fake=async()=>{
  const {month}=await import('/progress/logic.mjs'),K='mindart-demo-1',now=Date.now(),ago=m=>{const d=new Date(now);d.setUTCDate(1);d.setUTCMonth(d.getUTCMonth()-m);return+d};
  let db;try{db=JSON.parse(localStorage.getItem(K))}catch(e){}
  if(!db){
    const code=(name,v,every)=>{const t={level:1,v,mask:FULL(1),name,a:[]};t.a=MA.questions(t).map((x,i)=>every(x,i)?0:1+i%2);return packTest(t)};
    const weak=(x,i)=>x.b==='g'?![2,5,6,9,10,12,14].includes(x.i)||(x.i%4===2&&i<17):i%3>0,good=(x,i)=>x.b==='g'?![6,12].includes(x.i)||i<17:i%9!==4;
    const rep=(t,vo,w)=>{const s=empty(),a=items(s,1);topics(t).g.forEach(x=>a.g[x.i]=x.ok===2?2:1);a.f=[2,2,1,2,2,1];a.t=[2,2,2,2,1,2,2,0,0,2,0,0,1];return{vo,it:a,str:513,imp:257,words:w,goal:'Говорити 3 хвилини про подорожі й роботу без підказок.'}};
    const mk=(n,name,o)=>({id:'demo-'+n,name,teacher:'Вікторія',start:0,since:month(ago(8)),level:1,begin:'Відповіді одним словом і страх говорити.',next:month(now),at:ago(3),checks:[],...o});
    const chk=(c,v,m,r)=>({level:1,v,test:c,testAt:ago(m),voiceAt:ago(m),rep:r||null,repAt:r?ago(m):null}),un=c=>MA.unpackTest(c);
    const a0=code('Аліна',0,weak),a1=code('Аліна',1,good),s0=code('Соломія',0,weak),i0=code('Ірина',0,weak);
    db=Object.fromEntries([
      mk('taras-1','Тарас',{teacher:'Олег'}),
      mk('iryna-1','Ірина',{checks:[chk(i0,0,0)]}),
      mk('solomiia','Соломія',{checks:[chk(s0,0,3,rep(un(s0),[2,1,2,3],'Перший крок зроблено. Далі говоримо більше!'))]}),
      mk('alina-1','Аліна',{next:month(now)+3,checks:[chk(a0,0,3,rep(un(a0),[2,1,2,3],'Гарний старт!')),chk(a1,1,0,rep(un(a1),[3,3,2,3],'У вересні ти вибачалася за кожну помилку. У грудні ти сама розповіла мені про відпустку, і ми сміялися з історії про загублену валізу. Я тобою пишаюся!'))]})
    ].map(s=>[s.id,s]));
    const p=db['demo-alina-1'].checks[1].rep.it,q=db['demo-alina-1'].checks[0].rep.it;for(const b of ['f','g','t'])p[b]=p[b].map((v,i)=>v===2&&q[b][i]===2?3:v);p.f[2]=p.t[4]=p.t[8]=2;
  }
  const put=()=>localStorage.setItem(K,JSON.stringify(db));put();
  return{id:()=>'demo-'+Math.random().toString(36).slice(2,12),get:async i=>db[i]?{v:structuredClone(db[i]),etag:1}:null,put:async(i,v)=>{db[i]=v;put()},del:async i=>{delete db[i];put()},list:async()=>Object.values(structuredClone(db)),allowed:async()=>true};
};
let store;
MA.demoReset=()=>{localStorage.removeItem('mindart-demo-1');for(const k of Object.keys(localStorage))if(k.startsWith('mindart-check-demo')||k.startsWith('mindart-draft-demo'))localStorage.removeItem(k);store=null};
MA.call=async(demo,body)=>{
  if(demo){store=store||await fake();const {handle}=await import('/progress/logic.mjs');return handle(store,body)}
  try{const r=await fetch('/api/progress',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(body)});return{code:r.status,...await r.json()}}catch(e){return{code:0,error:'net'}}
};
MA.full=FULL;
// Everything the report needs for check number n of student s
MA.stateOf=(s,n,month)=>{
  const c=s.checks[n],p=s.checks[n-1],r=empty(),t=MA.unpackTest(c.test);
  Object.assign(r,{name:s.name,teacher:s.teacher,level:c.level,start:s.start,since:s.since,begin:s.begin,from:p?month(p.repAt):s.since,to:month(c.repAt||Date.now()),ts:t&&topics(t).ts,...c.rep});
  r.next=n===s.checks.length-1?s.next:month(s.checks[n+1].testAt);r.it={};
  for(const q of s.checks.slice(0,n))if(q.rep&&q.level!==c.level)r.it[q.level]=Object.fromEntries(MA.B.map(b=>[b,q.rep.it[b].map(v=>v===2?3:v)]));
  if(c.rep)r.it[c.level]=c.rep.it;
  let back=n-1;while(back>=0&&s.checks[back].level!==c.level)back--;
  const x={first:n===0};
  if(back>=0){const o=s.checks[back],a=topics(MA.unpackTest(o.test)),b=topics(t),was=Object.fromEntries(a.g.map(g=>[g.i,g.ok]));
    x.cmp={when:MA.mName(month(o.testAt)),ts:a.ts,vo:o.rep&&MA.voice({level:o.level,vo:o.rep.vo}),up:b.g.filter(g=>g.ok===2&&was[g.i]<2).map(g=>g.n),down:b.g.filter(g=>g.ok<2&&was[g.i]===2).map(g=>g.n)}}
  return[r,x];
};
MA.toClip=async t=>{try{await navigator.clipboard.writeText(t);return true}catch(e){const a=document.createElement('textarea');a.value=t;document.body.append(a);a.select();const ok=document.execCommand('copy');a.remove();return ok}};
}

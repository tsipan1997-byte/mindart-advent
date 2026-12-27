// Rules of the progress checks. Runs on the server (api/progress.mjs) and, for the demo, in the browser.
// A student: {id,name,teacher,start,since,level,begin,next,at,checks:[{level,v,test,testAt,voiceAt,rep,repAt}]}. Months are counted from January 2024.
export const month=ms=>{const d=new Date(ms);return(d.getUTCFullYear()-2024)*12+d.getUTCMonth()};
const last=s=>s.checks[s.checks.length-1];
// due: a check is open and the test is not done; rate: the teacher's turn; ok: the report is out
export const status=(s,now)=>{const c=last(s);return!c||!c.repAt?(c&&c.test?'rate':'test'):month(now)>=s.next?'due':'ok'};
export const nextCheck=s=>({level:s.level,v:s.checks.filter(c=>c.level===s.level).length%2});
const text=(v,n)=>typeof v==='string'?v.replace(/[\u0000-\u0009\u000b-\u001f\u007f]+/g,' ').trim().slice(0,n):'';
const int=(v,a,b)=>Number.isInteger(v)&&v>=a&&v<=b;
const CODE=/^[A-Za-z0-9_-]{8,160}x$/;
const head=code=>{try{const b=atob(code.slice(0,-1).replace(/-/g,'+').replace(/_/g,'/'));return[b.charCodeAt(1),b.charCodeAt(2)]}catch(e){return[]}};
function info(b,now){
  const o={name:text(b.name,40),teacher:text(b.teacher,40),begin:text(b.begin,160),start:b.start,level:b.level,since:b.since};
  return o.name&&o.teacher&&int(o.start,0,4)&&int(o.level,0,4)&&int(o.since,0,month(now))?o:null;
}
function report(r){
  if(!r||typeof r!=='object'||!Array.isArray(r.vo)||r.vo.length!==4||!r.vo.every(v=>int(v,1,3)))return null;
  const it={};for(const k of ['f','g','t']){const a=r.it&&r.it[k];if(!Array.isArray(a)||a.length>40||!a.every(v=>int(v,0,3)))return null;it[k]=a}
  return{vo:r.vo,it,str:int(r.str,0,65535)?r.str:0,imp:int(r.imp,0,65535)?r.imp:0,words:text(r.words,600),goal:text(r.goal,240)};
}
export async function handle(store,b,now=Date.now()){
  const no=(code,error)=>({code,error}),ok=x=>({code:200,...x});
  const load=async id=>typeof id==='string'&&/^[A-Za-z0-9-]{8,40}$/.test(id)?store.get(id):null;
  // the student's side: whoever has the personal link
  if(b.a==='me'){const r=await load(b.id);if(!r)return no(404,'none');return ok({s:r.v,now})}
  if(b.a==='test'){
    const r=await load(b.id);if(!r)return no(404,'none');const s=r.v,st=status(s,now);
    if(st!=='test'&&st!=='due')return ok({s,now}); // sent twice: the first answers stay
    if(typeof b.code!=='string'||!CODE.test(b.code))return no(400,'code');
    const n=nextCheck(s),[l,v]=head(b.code);if(l!==n.level||v!==n.v)return no(409,'changed');
    s.checks.push({...n,test:b.code,testAt:now,voiceAt:null,rep:null,repAt:null});await store.put(s.id,s,r.etag);return ok({s,now});
  }
  if(b.a==='voice'){const r=await load(b.id);if(!r)return no(404,'none');const s=r.v,c=last(s);if(c&&c.test&&!c.voiceAt){c.voiceAt=now;await store.put(s.id,s,r.etag)}return ok({s,now})}
  // the teachers' side: whoever has the school link
  if(!await store.allowed(b.key))return no(403,'key');
  if(b.a==='list')return ok({list:await store.list(),now});
  if(b.a==='add'){const i=info(b,now);if(!i)return no(400,'fields');const s={id:store.id(),...i,next:month(now),at:now,checks:[]};await store.put(s.id,s,null);return ok({s,now})}
  const r=await load(b.id);if(!r)return no(404,'none');const s=r.v;
  if(b.a==='edit'){const i=info(b,now);if(!i)return no(400,'fields');Object.assign(s,i)}
  else if(b.a==='now'){if(status(s,now)==='ok')s.next=month(now)}
  else if(b.a==='report'){
    const c=last(s),rep=report(b.rep);if(!c||!c.test)return no(409,'test');
    if(!rep||!int(b.level,0,4)||!int(b.next,month(now)+1,month(now)+12))return no(400,'fields');
    c.rep=rep;c.repAt=c.repAt||now;c.voiceAt=c.voiceAt||now;s.level=b.level;s.next=b.next;
  }
  else if(b.a==='del'){await store.del(s.id);return ok({})}
  else return no(400,'action');
  await store.put(s.id,s,r.etag);return ok({s,now});
}

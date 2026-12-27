// Saves a contact left under the test result to the school's Notion table.
// The key lives only in Vercel (NOTION_TOKEN). Contacts are never logged and never stored in this repository.
const TABLE='443982e2-2829-817f-8271-000b86a2099b';
const WHERE=['Instagram','Telegram','Телефон'],LEVELS=['Початківець','A1','A2','B1','B2'];
const seen=new Map();
const reply=(status,body)=>Response.json(body,{status,headers:{'cache-control':'no-store'}});
const clean=(v,max)=>typeof v==='string'?v.replace(/[\u0000-\u001f\u007f]+/g,' ').trim().slice(0,max):'';
const text=v=>({rich_text:v?[{text:{content:v}}]:[]});

// The page shows the form only when this says that saving is set up
export const GET=()=>reply(200,{ready:!!process.env.NOTION_TOKEN});

export async function POST(request){
  if(!process.env.NOTION_TOKEN)return reply(503,{error:'off'});
  const origin=request.headers.get('origin'),host=request.headers.get('x-forwarded-host')||request.headers.get('host');
  let from='';try{from=new URL(origin).host}catch{}
  if(from!==host)return reply(403,{error:'origin'});
  const raw=await request.text();
  if(raw.length>4000)return reply(413,{error:'size'});
  let b;try{b=JSON.parse(raw)}catch{}
  if(!b||typeof b!=='object')return reply(400,{error:'body'});
  if(b.site)return reply(200,{ok:true}); // hidden field: only bots fill it in
  const name=clean(b.name,80),contact=clean(b.contact,100),where=WHERE.includes(b.where)?b.where:'',level=LEVELS.includes(b.level)?b.level:'';
  const score=Number.isInteger(b.score)&&b.score>=0&&b.score<=30?b.score:null;
  if(!name||contact.length<3||!where||!level||score===null||b.consent!==true)return reply(400,{error:'fields'});
  const ip=(request.headers.get('x-forwarded-for')||'').split(',')[0],now=Date.now(),hits=(seen.get(ip)||[]).filter(t=>now-t<600000);
  if(hits.length>=5)return reply(429,{error:'often'});
  if(seen.size>1000)seen.clear();
  seen.set(ip,[...hits,now]);
  const day=new Intl.DateTimeFormat('uk-UA',{dateStyle:'short',timeStyle:'short',timeZone:'Europe/Kyiv'}).format(now);
  try{
    const r=await fetch('https://api.notion.com/v1/pages',{method:'POST',signal:AbortSignal.timeout(8000),
      headers:{authorization:`Bearer ${process.env.NOTION_TOKEN.trim()}`,'content-type':'application/json','notion-version':'2026-03-11'},
      body:JSON.stringify({parent:{data_source_id:TABLE},properties:{
        "Ім'я":{title:[{text:{content:name}}]},'Контакт':text(contact),'Де писати':{select:{name:where}},
        'Рівень':{select:{name:level}},'Правильно з 30':{number:score},'Що підтягнути':text(clean(b.topics,600)),
        'Стан':{select:{name:'Нова'}},'Згода':text(`Так, ${day} (Київ)`)}})});
    if(r.ok)return reply(200,{ok:true});
    console.error('notion',r.status,(await r.json().catch(()=>({}))).code);
  }catch(e){console.error('notion',e.name)}
  return reply(502,{error:'save'});
}

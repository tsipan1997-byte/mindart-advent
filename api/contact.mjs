// Sends a contact left under the test result to the school's private Telegram chat, through the school's own bot.
// TELEGRAM_TOKEN and TELEGRAM_CHAT live only in Vercel. Contacts are never logged and never stored in this repository.
const WHERE=['Instagram','Telegram','Телефон'],LEVELS=['Початківець','A1','A2','B1','B2'];
const seen=new Map();
const reply=(status,body)=>Response.json(body,{status,headers:{'cache-control':'no-store'}});
const clean=(v,max)=>typeof v==='string'?v.replace(/[\u0000-\u001f\u007f]+/g,' ').trim().slice(0,max):'';
const bot=async(method,body)=>{
  const r=await fetch(`https://api.telegram.org/bot${process.env.TELEGRAM_TOKEN.trim()}/${method}`,{method:'POST',signal:AbortSignal.timeout(8000),headers:{'content-type':'application/json'},body:JSON.stringify(body)});
  return r.json();
};
const ready=()=>!!(process.env.TELEGRAM_TOKEN&&process.env.TELEGRAM_CHAT);

// The page shows the form only when this says that saving is set up
export async function GET(request){
  // One-time setup: the bot tells whoever pressed Start their chat number, in that chat only
  if(new URL(request.url).searchParams.has('setup')&&process.env.TELEGRAM_TOKEN&&!process.env.TELEGRAM_CHAT){
    try{
      const u=await bot('getUpdates',{limit:50}),ids=[...new Set((u.result||[]).filter(x=>x.message?.chat?.type==='private').map(x=>x.message.chat.id))].slice(0,3);
      for(const id of ids)await bot('sendMessage',{chat_id:id,text:`Номер цього чату: ${id}\nВстав його у Vercel як TELEGRAM_CHAT.`});
      return reply(200,{ready:false,bot:!!u.ok,told:ids.length});
    }catch(e){return reply(200,{ready:false,bot:false})}
  }
  return reply(200,{ready:ready()});
}

export async function POST(request){
  if(!ready())return reply(503,{error:'off'});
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
  const topics=clean(b.topics,600);
  const text=[`Нова заявка з тесту: ${name}`,`${where}: ${contact}`,`Рівень: ${level}, правильно ${score} з 30`,topics&&`Що підтягнути: ${topics}`,`Згода: так, ${day} (Київ)`].filter(Boolean).join('\n');
  try{
    const r=await bot('sendMessage',{chat_id:process.env.TELEGRAM_CHAT.trim(),text,link_preview_options:{is_disabled:true}});
    if(r.ok)return reply(200,{ok:true});
    console.error('telegram',r.error_code);
  }catch(e){console.error('telegram',e.name)}
  return reply(502,{error:'save'});
}

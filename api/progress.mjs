// Students' progress checks. Records live in the school's private Vercel Blob store, never in this repository, and are never logged.
import{put,get,list,del,BlobPreconditionFailedError}from'@vercel/blob';
import{createHash,randomUUID,randomBytes,timingSafeEqual}from'node:crypto';
import{handle}from'../progress/logic.mjs';
const reply=(status,body)=>Response.json(body,{status,headers:{'cache-control':'no-store'}});
const on=()=>!!(process.env.BLOB_STORE_ID||process.env.BLOB_READ_WRITE_TOKEN);
const read=async p=>{const r=await get(p,{access:'private',useCache:false});return r&&r.statusCode===200?{v:await new Response(r.stream).json(),etag:r.blob.etag}:null};
const write=(p,v,etag)=>put(p,JSON.stringify(v),{access:'private',contentType:'application/json',addRandomSuffix:false,cacheControlMaxAge:60,...(etag?{allowOverwrite:true,ifMatch:etag}:{allowOverwrite:false})});
const hash=k=>createHash('sha256').update(k).digest();
const file=id=>`s/${id}.json`;
const store={
  id:()=>randomUUID(),
  get:id=>read(file(id)),put:(id,v,etag)=>write(file(id),v,etag),del:id=>del(file(id)),
  async list(){const out=[];let cursor;do{const p=await list({prefix:'s/',limit:1000,cursor});out.push(...p.blobs);cursor=p.hasMore?p.cursor:null}while(cursor);
    const all=[];for(let i=0;i<out.length;i+=20)all.push(...await Promise.all(out.slice(i,i+20).map(b=>read(b.pathname))));return all.filter(Boolean).map(r=>r.v)},
  async allowed(key){if(typeof key!=='string'||key.length<20||key.length>80)return false;const k=await read('config/key.json');return!!k&&timingSafeEqual(Buffer.from(k.v.hash,'hex'),hash(key))}
};
export async function GET(){return reply(200,{ready:on()})}
export async function POST(request){
  if(!on())return reply(503,{error:'off'});
  const host=request.headers.get('x-forwarded-host')||request.headers.get('host');let from='';try{from=new URL(request.headers.get('origin')).host}catch{}
  if(from!==host)return reply(403,{error:'origin'});
  const raw=await request.text();if(raw.length>12000)return reply(413,{error:'size'});
  let b;try{b=JSON.parse(raw)}catch{}if(!b||typeof b!=='object')return reply(400,{error:'body'});
  try{
    // First start only: makes the school key and shows it once. Afterwards the file exists and this answers 409.
    if(b.a==='setup'){const key=randomBytes(24).toString('base64url');if(await read('config/key.json'))return reply(409,{error:'exists'});await write('config/key.json',{hash:hash(key).toString('hex')},null);return reply(200,{key})}
    const{code,...rest}=await handle(store,b);return reply(code,rest);
  }catch(e){if(e instanceof BlobPreconditionFailedError)return reply(409,{error:'again'});console.error('progress',e.name);return reply(502,{error:'save'})}
}

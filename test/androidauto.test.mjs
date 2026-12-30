// Android Auto: the page must leave a fitting session alone, and must never "repair" its fixed picture sizes.
import fs from 'fs';
const src=fs.readFileSync(new URL('../src/www/js/app.js',import.meta.url),'utf8');
const code=src.slice(src.indexOf('  function sessionSignature(ss)'),src.indexOf('  /* --------------------------------------------------------- bluetooth */'));
let bad=0;
const SIG='1072x720x214x144', AA={sig:SIG,boot:'b1'};
async function run(name,{link:l=0,pixel=1,mem={},boot='b1',steps=[]},want){
  let now=100000,q=[],id=0; const sent=[];
  const setTimeout=(f,ms)=>{q.push({id:++id,t:now+ms,f});return id};
  const D={now:()=>now};
  const state={pixel,link:-1,sessWanted:null,sessSig:'',sessRestartAt:0,sessNew:false,sessMismatch:0,sessHeld:false};
  const link={open:true,setKey:(k,v)=>sent.push('P'+v),setSessionOverride:(w,h)=>sent.push('O'+w+'x'+h)};
  const mk=m=>({get:(k,d)=>k in m?m[k]:d,set:(k,v)=>{m[k]=v}});
  const androidAutoSeen=()=>{},presenter={stretch:null,setForceFill(v){this.stretch=v}};
  const b={id:boot};
  const fetch=async()=>{if(b.id===null)throw new Error('x');return{ok:b.id!==404,text:async()=>b.id+'\n'}};
  const wanted={w:1072,h:720,mmw:214,mmh:144};
  const api=new Function('setTimeout','Date','state','link','store','session','presenter','fetch','computeSession','KEY','$','logEvent','reload','androidAutoSeen','console',
    code+';return{applySession,verifySession,restartSession}')(setTimeout,D,state,link,mk(mem),mk({}),presenter,fetch,()=>wanted,{PIXEL:2},()=>({}),()=>{},()=>sent.push('RELOAD'),androidAutoSeen,{warn(){}});
  const flush=async()=>{for(let i=0;i<8;i++)await new Promise(r=>setImmediate(r))};
  const run1=async ms=>{for(const e=now+ms;now<e;){now+=500;for(const x of q.filter(x=>x.t<=now)){q=q.filter(y=>y!==x);x.f()}}await flush()};
  for(const s of steps){await s({linkAtInit:l,api,state,wanted,presenter,b,wait:run1,newSession(){state.link=2;state.sessNew=true}});await flush()}
  const got=sent.join(' '),ok=want(got,{mem,presenter,state}); if(!ok)bad++; console.log(ok?'ok  ':'FEHL',name,'|',got);
}
const load=o=>{const l=o.linkAtInit;o.api.applySession(false,l);o.state.link=l}, pic=(w,h)=>o=>o.api.verifySession(w,h), fresh=o=>o.newSession(), wait=ms=>o=>o.wait(ms);
const O='O1072x720';
// CarPlay: unchanged
await run('CarPlay: Seite öffnen schickt die Größe',{link:2,steps:[load,pic(1072,720)]},(g,o)=>g===O&&o.presenter.stretch===false);
await run('CarPlay: falsche Größe -> neu, dann Auto',{steps:[load,fresh,wait(6000),pic(1376,928),wait(11000),fresh,pic(1376,928)]},(g,o)=>g===`${O} ${O} P0 P3`&&o.mem.sessAuto===true);
await run('CarPlay: Preset Auto wird verlassen',{pixel:3,steps:[load]},g=>g===O+' P0');
// Android Auto
for(const [w,h] of [[1920,1080],[1920,1072],[1920,1088],[1280,720],[800,480],[720,1280],[1080,1920]])
  await run(`AA ${w}x${h}: kein Neustart, gestreckt, gemerkt`,{steps:[load,fresh,wait(6000),pic(w,h),wait(20000),fresh,pic(w,h),wait(20000),fresh,pic(w,h)]},(g,o)=>g===O&&o.presenter.stretch===true&&!o.mem.sessAuto&&o.mem.aa?.sig===SIG&&o.mem.aa?.boot==='b1');
await run('AA: Seite neu öffnen lässt Sitzung laufen',{link:2,mem:{aa:AA},steps:[load,pic(1920,1072)]},g=>g==='');
await run('AA: dito nach WebSocket-Abriss ohne neues Bild',{link:2,mem:{aa:AA},steps:[load,pic(1920,1072),load]},g=>g==='');
await run('AA: T2C neu gestartet -> Größe schicken',{link:2,mem:{aa:AA},boot:'b2',steps:[load]},g=>g===O);
await run('AA: altes Image ohne Startkennung -> schicken',{link:2,mem:{aa:AA},boot:404,steps:[load]},g=>g===O);
await run('AA: Startkennung nicht lesbar -> schicken',{link:2,mem:{aa:AA},boot:null,steps:[load]},g=>g===O);
await run('AA: ohne Startkennung nichts merken',{boot:404,steps:[load,fresh,pic(1920,1080)]},(g,o)=>g===O&&!o.mem.aa);
await run('AA: anderes Fenster -> schicken',{link:2,mem:{aa:{sig:'x',boot:'b1'}},steps:[load]},g=>g===O);
await run('AA: keine Sitzung -> schicken',{link:0,mem:{aa:AA},steps:[load]},g=>g===O);
await run('AA: Qualität geändert -> Neustart',{link:2,mem:{aa:AA},steps:[load,pic(1920,1072),o=>{o.wanted.w=1440;o.wanted.h=960;o.api.applySession(true)}]},g=>g==='O1440x960 P0');
// switching phones
await run('nach AA nun CarPlay passend: nichts schicken',{link:2,mem:{aa:AA},steps:[load,pic(1072,720)]},(g,o)=>g===''&&o.presenter.stretch===false);
await run('nach AA nun CarPlay falsch: Größe einmal schicken',{link:2,mem:{aa:AA},steps:[load,pic(1376,928)]},(g,o)=>g===O&&!o.mem.sessAuto);
await run('Preset Auto + AA gemerkt: wie bisher',{link:2,pixel:3,mem:{aa:AA},steps:[load]},g=>g===O+' P0');
process.exit(bad?1:0)

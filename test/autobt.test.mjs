import fs from 'fs';
const src=fs.readFileSync(new URL('../src/www/js/app.js',import.meta.url),'utf8');
const code=src.slice(src.indexOf('  var AUTO_BT_FIRST'),src.indexOf('  function btDisconnect(mac)'));
const A='AAAAAAAAAAAA',B='BBBBBBBBBBBB'; let bad=0;
async function run(name,{last='',auto=true,at={},list=['1'+A+'Eins','2'+B+'Zwei'],failFetch=false,secs=260,init={}},want){
  let now=0,q=[],id=0,sent=[],mem=last?{btLast:last}:{};
  const setTimeout=(f,ms)=>{q.push({id:++id,t:now+ms,f});return id},clearTimeout=i=>{q=q.filter(x=>x.id!==i)};
  const state=Object.assign({btconn:null,btdelay:null,btdel:null,phone:false,linking:false,link:0,elsewhere:false,updating:false,page:'home'},init);
  const document={hidden:false},box={checked:auto};
  const link={open:true,btConnect:m=>sent.push([now/1000,m[0]]),btDisconnect(){}};
  const store={get:(k,d)=>k in mem?mem[k]:d,set:(k,v)=>mem[k]=v};
  const fetch=async()=>{if(failFetch)throw new Error('x');return{ok:true,json:async()=>list}};
  const api=new Function('setTimeout','clearTimeout','state','document','$','link','store','fetch','logEvent','updateBtList','btForget','console',code+';return{autoBtStart,autoBtStop,btChanged}')(setTimeout,clearTimeout,state,document,()=>box,link,store,fetch,()=>{},()=>{},()=>{},{warn(){}});
  api.autoBtStart();
  for(;now<=secs*1000;now+=500){ if(at[now/1000])at[now/1000]({state,document,box,link,api}); for(const x of q.filter(x=>x.t<=now)){q=q.filter(y=>y!==x);x.f()} await new Promise(r=>setImmediate(r)); }
  const got=sent.map(x=>x.join('')).join(' '),ok=want(got,mem,q); if(!ok)bad++; console.log(ok?'ok  ':'FEHL',name,'|',got);
}
const eq=w=>g=>g===w;
await run('zuletzt genutztes zuerst, dann reihum, Ende nach 9',{last:B},(g,m,q)=>g==='6B 26B 46A 66B 86A 106B 126A 146B 166A'&&q.length===0);
await run('ohne Merkzettel: Listenreihenfolge',{},g=>g.startsWith('6A 26B 46A'));
await run('iPhone kommt selbst (Link)',{at:{3:o=>o.state.phone=true}},eq(''));
await run('verbunden nach 1. Versuch: Schluss + gemerkt',{last:B,at:{9:o=>o.api.btChanged(B)}},(g,m)=>g==='6B'&&m.btLast===B);
await run('nach Trennen nicht neu anrufen',{at:{9:o=>o.api.btChanged(A),12:o=>o.api.btChanged('')}},eq('6A'));
await run('Schalter aus',{auto:false},eq(''));
await run('Update läuft',{init:{updating:true}},eq(''));
await run('andere Seite aktiv',{init:{elsewhere:true}},eq(''));
await run('Verbindung zum T2C weg, später zurück',{at:{1:o=>o.link.open=false,40:o=>o.link.open=true},secs:60},eq('46A'));
await run('Nutzer tippt selbst',{at:{10:o=>o.api.autoBtStop()}},eq('6A'));
await run('keine gekoppelten Geräte',{list:[]},eq(''));
await run('Liste nicht lesbar',{failFetch:true},eq(''));
process.exit(bad?1:0)

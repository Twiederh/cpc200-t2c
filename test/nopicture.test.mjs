// The adapter's transcoder cannot do Android Auto (SetCrop fails, no JPEG ever comes): the page has to change to Video.
import fs from 'fs';
const src=fs.readFileSync(new URL('../src/www/js/app.js',import.meta.url),'utf8');
const cut=(a,b)=>src.slice(src.indexOf(a),src.indexOf(b,src.indexOf(a)));
const code='var keySentAt=0;'+cut('  var H264_ERROR_TTL','  /* The browser cannot decode this many')+cut('  var KEY_BOUNCE = 1500','  function setLinking(v)');
let bad=0;
function run(name,{can=true,broken=false,transport='picture',mem={},vid=false,steps},want){
  let now=1e6,q=[],id=0; const Date={now:()=>now}; const log=[];
  const setTimeout=(f,ms)=>{q.push({id:++id,t:now+ms,f});return id},clearTimeout=i=>{q=q.filter(x=>x.id!==i)};
  const state={link:-1,vid,pixel:1},presenter={broken,frameW:0,surface:'canvas',clear(){}},document={hidden:false};
  const link={open:true,setKey:(k,v)=>log.push('M'+v),cmd(){}};
  const store={get:(k,d)=>k in mem?mem[k]:d,set:(k,v)=>{mem[k]=v}};
  const VideoPresenter={canH264:()=>can};
  const api=new Function('setTimeout','clearTimeout','state','presenter','document','link','store','VideoPresenter','prefs','KEY','CMD','restartSession','logEvent','toast','t','startVideo','stopVideo','showPage','requestKeyframe','setLinking','renderHomeStatus','console','Date',
    code+';return{switchVideo,applyTransport,wantVideo,androidAutoSeen,key(){keySentAt=Date.now()}}')(setTimeout,clearTimeout,state,presenter,document,link,store,VideoPresenter,{transport},{MODE:11},{},()=>log.push('R'),()=>{},k=>log.push(k),k=>k,()=>{},()=>{presenter.frameW=0},()=>{},()=>{},()=>{},()=>{},console,Date);
  const wait=s=>{for(const e=now+s*1000;now<e;){now+=500;for(const x of q.filter(x=>x.t<=now)){q=q.filter(y=>y!==x);x.f()}}};
  for(const s of steps)s({api,state,presenter,document,wait});
  const got=log.join(' '),ok=want(got,mem); if(!ok)bad++; console.log(ok?'ok  ':'FEHL',name,'|',got);
}
const L=n=>o=>o.api.switchVideo(n), W=s=>o=>o.wait(s), F=o=>{o.presenter.frameW=1072}, eq=w=>g=>g===w;
run('kein Bild -> Video + Neustart, gemerkt',{steps:[L(0),L(2),W(12)]},(g,m)=>g==='M1 R'&&m.aaVideo===true);
run('Bild kommt -> nichts',{steps:[L(0),L(2),W(2),F,W(20)]},(g,m)=>g===''&&!m.aaVideo);
run('schon Video -> nichts',{vid:true,transport:'video',steps:[L(0),L(2),W(20)]},eq(''));
run('Verbindung bricht vorher ab -> nichts',{steps:[L(0),L(2),W(5),L(0),W(20)]},eq(''));
run('zurück vom Menü, stehendes Bild -> nichts',{steps:[L(0),L(2),F,W(12),L(1),o=>{o.presenter.frameW=0},L(2),W(20)]},eq(''));
run('Seite verdeckt -> nichts',{steps:[L(0),L(2),o=>{o.document.hidden=true},W(20)]},eq(''));
run('Browser kann kein Video -> Hinweis',{can:false,steps:[L(0),L(2),W(12)]},(g,m)=>g==='video.nopicture'&&!m.aaVideo);
run('nur einmal je Verbindung',{steps:[L(0),L(2),W(60)]},eq('M1 R'));
run('gemerkt: gleich Video',{mem:{aaVideo:true},steps:[o=>o.api.applyTransport(false)]},eq('M1'));
run('nicht gemerkt: Wunsch gilt',{steps:[o=>o.api.applyTransport(false)]},eq(''));
run('CarPlay nach AA: Wunsch gilt wieder',{mem:{aaVideo:true},vid:true,steps:[L(0),L(2),o=>o.api.androidAutoSeen(false)]},(g,m)=>g==='M0 R'&&!m.aaVideo);
run('CarPlay, Automatik: kein Neustart',{mem:{aaVideo:true},transport:'auto',vid:true,steps:[L(0),L(2),o=>o.api.androidAutoSeen(false)]},(g,m)=>g===''&&!m.aaVideo);
run('CarPlay ohne AA davor: nichts',{steps:[L(0),L(2),o=>o.api.androidAutoSeen(false)]},eq(''));
// The vendor UI reboots the adapter on every change of the transport: two browsers must not take turns.
run('eben umgestellt -> bleibt',{mem:{modeAt:1e6-60000},vid:true,steps:[o=>o.api.applyTransport(false)]},eq(''));
run('lange her -> stellt um',{mem:{modeAt:1e6-200000},vid:true,steps:[o=>o.api.applyTransport(false)]},(g,m)=>g==='M0'&&m.modeAt===1e6);
run('eben umgestellt, Klick -> stellt um',{mem:{modeAt:1e6-1000},vid:true,steps:[o=>o.api.applyTransport(true)]},eq('M0 R'));
run('eben umgestellt, Browser kann kein Video -> stellt um',{can:false,mem:{modeAt:1e6-1000},vid:true,steps:[o=>o.api.applyTransport(false)]},eq('M0'));
run('eben umgestellt, Android Auto schwarz -> stellt um',{mem:{modeAt:1e6-1000},steps:[L(0),L(2),W(12)]},eq('M1 R'));
// Android Auto: a key frame request restarts the video; the page must not react to that.
const st=n=>o=>{if(o.state.link!==n)throw Error('link '+o.state.link+' statt '+n)}, K=o=>o.api.key();
const aa={mem:{aa:{sig:'x'}},vid:true,transport:'video'};
run('AA Startbild: 2->1->2 ohne Folgen',{...aa,steps:[L(0),L(2),F,K,L(1),st(2),L(2),st(2),o=>{if(!o.presenter.frameW)throw Error('Decoder geleert')},W(5),st(2)]},eq(''));
run('AA wirklich weg: nach 1,5 s Menü',{...aa,steps:[L(0),L(2),K,L(1),W(3),st(1)]},eq(''));
run('AA getrennt während der Wartezeit',{...aa,steps:[L(0),L(2),K,L(1),L(0),st(0),W(3),st(0)]},eq(''));
run('AA Menü ohne Anforderung: sofort',{...aa,steps:[L(0),L(2),W(5),L(1),st(1)]},eq(''));
run('CarPlay: Menü sofort',{vid:true,transport:'video',steps:[L(0),L(2),K,L(1),st(1)]},eq(''));
process.exit(bad?1:0)

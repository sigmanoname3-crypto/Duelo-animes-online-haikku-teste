const http=require('http'),fs=require('fs'),path=require('path'),{WebSocketServer}=require('ws'),Game=require('./game.js');
const FILES={'/':'index.html','/index.html':'index.html','/game.js':'game.js','/manifest.json':'manifest.json','/sw.js':'sw.js','/icon-192.png':'icon-192.png','/icon-512.png':'icon-512.png','/galick-ho.mp3':'galick-ho.mp3','/made-in-heaven.mp3':'made-in-heaven.mp3','/mh-facas.mp3':'mh-facas.mp3','/muda-giorno.mp3':'muda-giorno.mp3','/muda-dio.mp3':'muda-dio.mp3','/ora-ora.mp3':'ora-ora.mp3','/c-moon-barrage.mp3':'c-moon-barrage.mp3','/intro-dd.mp4':'intro-dd.mp4','/intro-dd.webm':'intro-dd.webm','/intro-dd.mp3':'intro-dd.mp3','/za-warudo.mp3':'za-warudo.mp3','/road-roller.mp3':'road-roller.mp3','/muda-requiem.mp3':'muda-requiem.mp3','/map-mansao.jpg':'map-mansao.jpg','/map-arena.jpg':'map-arena.jpg','/kore-ga-requiem-da.mp3':'kore-ga-requiem-da.mp3','/muda-requiem-final.mp3':'muda-requiem-final.mp3','/killer-queen-barrage.mp3':'killer-queen-barrage.mp3','/killer-queen-first-bomb.mp3':'killer-queen-first-bomb.mp3','/kamehameha_swf.mp3':'kamehameha_swf.mp3','/girino-spin.mp3':'girino-spin.mp3','/sound-of-the-spin.mp3':'sound-of-the-spin.mp3','/gyro-hahaha-nyoho.mp3':'gyro-hahaha-nyoho.mp3','/ippu-beatdown.mp3':'ippu-beatdown.mp3','/sopro-gigantesco.mp3':'sopro-gigantesco.mp3','/agarrao-rasante.mp3':'agarrao-rasante.mp3','/steel-ball-run.mp3':'steel-ball-run.mp3','/golden-wind-op.mp3':'golden-wind-op.mp3','/sbr-spin-op.mp3':'sbr-spin-op.mp3','/jotaro-time-stop.mp3':'jotaro-time-stop.mp3','/star-finger.mp3':'star-finger.mp3','/white-snake-barrage.mp3':'white-snake-barrage.mp3','/white-snake-tiro.mp3':'white-snake-tiro.mp3','/disc-steal.mp3':'disc-steal.mp3','/pucci-saying-14-phrases.mp3':'pucci-saying-14-phrases.mp3'};
const T={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.json':'application/json','.png':'image/png','.mp3':'audio/mpeg','.mp4':'video/mp4','.webm':'video/webm','.jpg':'image/jpeg'};
const server=http.createServer((req,res)=>{
 const f=FILES[req.url.split('?')[0]];
 if(!f){res.writeHead(404);return res.end('404')}
 fs.readFile(path.join(__dirname,f),(e,d)=>{if(e){res.writeHead(404);return res.end('404')}
  res.writeHead(200,{'Content-Type':T[path.extname(f)]});res.end(d)})});
const wss=new WebSocketServer({server});
const waits={};const matches=new Set();
function leave(ws,notify){const m=ws.m;if(!m)return;ws.m=null;
 m.p.forEach(w=>{if(w!==ws&&w.m===m){w.m=null;if(notify&&w.readyState===1)w.send('{"t":"left"}')}});matches.delete(m)}
function pair(a,b,t2){
 const m={t2,p:[a,b],pick:t2?[[],[]]:[0,0],rdy:[false,false],S:null,end:0,o:{map:0,mus:1}};
 a.m=b.m=m;a.inp={};b.inp={};matches.add(m);
 [a,b].forEach((w,i)=>w.send(JSON.stringify({t:'match',me:i})))}
const teamQ=[];
function tqSend(){teamQ.forEach(w=>{if(w.readyState===1)w.send(JSON.stringify({t:'tq',n:teamQ.length}))})}
function pairTeam(list){const m={team:true,t2:false,p:list,pick:[0,0,0,0],rdy:[false,false,false,false],S:null,end:0,o:{map:0,mus:1}};
 list.forEach(w=>{w.m=m;w.inp={};w.q=null});matches.add(m);
 list.forEach((w,i)=>w.send(JSON.stringify({t:'match',me:i<2?0:1,team:true})))}
function teamOpp(m){m.p.forEach((w,i)=>tell(w,m,i<2?2:0))}
function teamIn(m,side){const c=m.p[m.S.f[side].own];const x=Object.assign({},c.inp);delete x.tg;delete x.fu;return x}
function beginTeam(m){const P=m.pick,f=[Game.mkP(182,1,P[0],0),Game.mkP(490,-1,P[2],1)],bn=[Game.mkP(182,1,P[1],0),Game.mkP(490,-1,P[3],1)];
 f[0].own=0;bn[0].own=1;f[1].own=2;bn[1].own=3;
 m.S={f,bn,pr:[],over:0,team:true};Game.icInit(m.S);
 m.p.forEach((w,i)=>{w.inp={};w.send(JSON.stringify({t:'start',me:i<2?0:1,S:m.S,o:m.o}))})}
function begin(m){if(m.team)return beginTeam(m);
 m.S=m.t2?{f:[Game.mkP(182,1,m.pick[0][0],0),Game.mkP(490,-1,m.pick[1][0],1)],bn:[Game.mkP(182,1,m.pick[0][1],0),Game.mkP(490,-1,m.pick[1][1],1)],pr:[],over:0}:{f:[Game.mkP(182,1,m.pick[0],0),Game.mkP(490,-1,m.pick[1],1)],pr:[],over:0};
 Game.icInit(m.S);m.p.forEach((w,i)=>{w.inp={};w.send(JSON.stringify({t:'start',me:i,S:m.S,o:m.o}))})}
function tell(o,m,i){if(o&&o.readyState===1)o.send(JSON.stringify({t:'opp',ch:m.pick[i],ready:m.rdy[i]}))}
function unq(ws){if(ws.q==='T'){const k=teamQ.indexOf(ws);if(k>=0){teamQ.splice(k,1);tqSend()}}if(ws.q&&waits[ws.q]===ws)waits[ws.q]=null;ws.q=null}
wss.on('connection',ws=>{
 ws.inp={};
 ws.on('message',raw=>{let d;try{d=JSON.parse(raw)}catch{return}
  const m=ws.m,i=m?m.p.indexOf(ws):-1,o=m&&m.p[1-i];
  if(d.t==='find'&&d.team){leave(ws,false);unq(ws);ws.q='T';teamQ.push(ws);if(teamQ.length>=4){const l=teamQ.splice(0,4);l.forEach(w=>w.q=null);pairTeam(l)}else{ws.send('{"t":"queued"}');tqSend()}return}
  if(d.t==='find'){leave(ws,false);unq(ws);const q=d.t2?'2':'1',w=waits[q];ws.q=q;
   if(w&&w.readyState===1){waits[q]=null;pair(w,ws,!!d.t2)}else{waits[q]=ws;ws.send('{"t":"queued"}')}}
  else if(d.t==='cancel'){unq(ws);leave(ws,true)}
  else if(d.t==='pick'&&m&&!m.S&&m.team){m.pick[i]=Number.isInteger(d.ch)&&d.ch>=0&&d.ch<=13?d.ch:0;m.rdy[i]=false;teamOpp(m)}
  else if(d.t==='pick'&&m&&!m.S){m.pick[i]=m.t2?(Array.isArray(d.ch)?[...new Set(d.ch.filter(c=>Number.isInteger(c)&&c>=0&&c<=13))].slice(0,2):[]):(d.ch===1?1:d.ch===2?2:d.ch===3?3:d.ch===4?4:d.ch===5?5:d.ch===6?6:d.ch===7?7:d.ch===8?8:d.ch===9?9:d.ch===10?10:d.ch===11?11:d.ch===12?12:d.ch===13?13:0);m.rdy[i]=false;tell(o,m,i)}
  else if(d.t==='opts'&&m&&!m.S&&i===0){m.o={map:d.map>=0&&d.map<=3?d.map|0:0,mus:d.mus>=0&&d.mus<=3?d.mus|0:0};if(o&&o.readyState===1)o.send(JSON.stringify({t:'opts',map:m.o.map,mus:m.o.mus}))}
  else if(d.t==='unready'&&m&&!m.S){m.rdy[i]=false;if(m.team)teamOpp(m);else tell(o,m,i)}
  else if(d.t==='ready'&&m&&!m.S&&m.team){m.rdy[i]=true;teamOpp(m);if(m.rdy.every(Boolean))begin(m)}
  else if(d.t==='ready'&&m&&!m.S&&(!m.t2||m.pick[i].length===2)){m.rdy[i]=true;tell(o,m,i);if(m.rdy[0]&&m.rdy[1])begin(m)}
  else if(d.t==='in'&&m&&m.S&&d.i){const x=d.i;ws.inp.l=!!x.l;ws.inp.r=!!x.r;ws.inp.g=!!x.g;
   for(const k of ['jb','hv','d','pw','sp','sp2','nk','ju','tg','fu','sp3','sp4','sp5','awk'])if(x[k])ws.inp[k]=1;
   if(x.qn){ws.inp.qn=x.qn|0;ws.inp.qk=x.qk|0}
   if(x.cl&&(m.S.cl||m.S.dc||m.S.bc))ws.inp.cl=Math.min(4,(ws.inp.cl||0)+1)}});
 ws.on('close',()=>{unq(ws);leave(ws,true)})});
setInterval(()=>{for(const m of matches){
 if(!m.S)continue;
 const[a,b]=m.p;
 if(!m.S.over){if(m.team)Game.tick(m.S,teamIn(m,0),teamIn(m,1),1/60);else Game.tick(m.S,a.inp,b.inp,1/60);for(const w of m.p)w.inp.jb=w.inp.hv=w.inp.d=w.inp.pw=w.inp.sp=w.inp.sp2=w.inp.nk=w.inp.ju=w.inp.tg=w.inp.fu=w.inp.sp3=w.inp.sp4=w.inp.sp5=w.inp.awk=w.inp.cl=0}
 const s=JSON.stringify({t:'st',S:m.S});m.p.forEach(w=>w.readyState===1&&w.send(s));
 if(m.S.over&&!m.end)m.end=Date.now();
 if(m.end&&Date.now()-m.end>1500){m.p.forEach(w=>{if(w.m===m)w.m=null});matches.delete(m)}}},1000/60);
server.listen(process.env.PORT||3000,()=>console.log('Duelo Dourado rodando'));

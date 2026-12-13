const {JSDOM,VirtualConsole}=require('jsdom'),fs=require('fs');
const html=fs.readFileSync(require('path').join(__dirname,'..','index.html'),'utf8');
const errs=[];const vc=new VirtualConsole();vc.on('jsdomError',e=>errs.push('jsdomError: '+(e.detail&&e.detail.stack||e.message).split('\n').slice(0,3).join(' | ')));vc.on('error',(...a)=>errs.push('console.error: '+a.join(' ').slice(0,200)));
const dom=new JSDOM(html,{runScripts:'dangerously',pretendToBeVisual:true,url:'https://example.com/',virtualConsole:vc,beforeParse(w){
 const node=()=>new Proxy(function(){},{get:(t,p)=>p==='frequency'||p==='gain'||p==='detune'?node():(p==='value'?0:()=>node()),set:()=>true,apply:()=>node()});
 const ctx=new Proxy(function(){},{get:(t,p)=>p==='measureText'?()=>({width:100}):(typeof p==='string'&&p.startsWith('create'))?()=>({addColorStop(){}}):()=>{},set:()=>true});
 w.HTMLCanvasElement.prototype.getContext=()=>ctx;
 w.HTMLCanvasElement.prototype.toBlob=function(cb){cb(new w.Blob(['x']))};
 w.AudioContext=w.webkitAudioContext=class{constructor(){this.currentTime=0;this.state='running';this.destination={}}resume(){}createOscillator(){return node()}createGain(){return node()}createBiquadFilter(){return node()}};
 w.addEventListener('error',e=>errs.push('window.error: '+e.message+' @'+(e.filename||'').slice(-20)+':'+e.lineno));
 w.CanvasRenderingContext2D=function(){};
}});
const w=dom.window,E=s=>w.eval(s),sleep=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{
 await sleep(300);
 console.log('Distrik:',E('D.length'),'TUNE:',E('TUNE.length'),'state:',E('S'));
 // ---- geometri: keterjangkauan lampu / gerbang / pintu keluar ----
 const geo=E(`D.map((M,i)=>{
  const all=M.walk.concat(M.g2walk||[]),n=all.length,par=[...Array(n).keys()],f=x=>par[x]===x?x:(par[x]=f(par[x])),
   ov=(a,b)=>a[0]<=b[0]+b[2]+1&&a[0]+a[2]>=b[0]-1&&a[1]<=b[1]+b[3]+1&&a[1]+a[3]>=b[1]-1;
  for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)if(ov(all[a],all[b]))par[f(a)]=f(b);
  const sIdx=all.findIndex(r=>M.start[0]>=r[0]&&M.start[0]<=r[0]+r[2]&&M.start[1]>=r[1]&&M.start[1]<=r[1]+r[3]),root=sIdx<0?-1:f(sIdx);
  const dr=(r,x,y)=>Math.hypot(Math.max(r[0]-x,0,x-r[0]-r[2]),Math.max(r[1]-y,0,y-r[1]-r[3]));
  const lampInfo=M.lamps.map((l,k)=>{let best=1e9,bi=-1;all.forEach((r,j)=>{const d=dr(r,l.x,l.y);if(d<best){best=d;bi=j}});return{k,d:Math.round(best),conn:bi>=0&&f(bi)===root,x:l.x}});
  const ex=all.some((r,j)=>f(j)===root&&r[0]+r[2]>=M.W-45&&M.exitY>=r[1]&&M.exitY<=r[1]+r[3]);
  const pre1=M.gate?M.lamps.filter(l=>l.x<M.gate.x).length:null,pre2=M.gate2?M.lamps.filter(l=>l.x<M.gate2.x).length:null;
  return{d:i+1,startOk:root>=0,exitOk:ex,maxLampDist:Math.max(...lampInfo.map(l=>l.d)),unreach:lampInfo.filter(l=>!l.conn||l.d>=58).map(l=>l.k),gate1:M.gate&&[M.gate.need,pre1],gate2:M.gate2&&[M.gate2.need,pre2],lamps:M.lamps.length}})`);
 console.log('GEOMETRI'); geo.forEach(g=>console.log(JSON.stringify(g)));
 // ---- bot: selesaikan tiap distrik lewat logika game ----
 for(let i=0;i<5;i++){
  E(`go(${i})`);await sleep(150);
  E('AI.dr.length=0;AI.grace=999');
  const st=E('S'),nItems=E('CFitems().length'),nL=E('LAMPS.length');
  for(let k=0;k<nItems;k++){E(`(()=>{const it=CFitems()[${k}];P.x=it.x;P.y=it.y;setEn(100)})()`);await sleep(30)}
  const got=E('CFitems().filter(i=>i.got).length'),stockTot='-';
  const order=E('LAMPS.map((l,i)=>i).sort((a,b)=>LAMPS[a].x-LAMPS[b].x)');
  let okLamps=0;
  for(const li of order){
   E(`(()=>{const l=LAMPS[${li}];P.x=l.x;P.y=l.y+10;cd=0;en=100;setEn(0)})()`);await sleep(30);
   E('scan()');await sleep(20);
   E('interact()');await sleep(20);
   if(E('S')!=='repair'){console.log(`  D${i+1} lampu ${li}: panel tidak terbuka (S=${E('S')})`);continue}
   const needs=E(`LAMPS[${li}].need`);
   needs.forEach((n,j)=>{E(`pick(${n})`);E(`put(${j})`)});
   E('activate()');await sleep(30);
   if(E(`lit[${li}]`))okLamps++;else console.log(`  D${i+1} lampu ${li}: gagal menyala (S=${E('S')})`);
   if(E('S')==='repair')E('closePanel&&closePanel()');
  }
  E(`(()=>{P.x=D[dist].W-30;P.y=D[dist].exitY})()`);await sleep(250);
  console.log(`D${i+1}: items ${got}/${nItems} stockTotal=${stockTot} lampu ${okLamps}/${nL} gerbang2open=${E('!!D[dist].g2o')} akhir S=${E('S')}`);
 }
 // ---- drone berjalan 4 detik tanpa error (D3) + playtest mode ----
 E('go(2)');await sleep(100);E('AI.grace=0;AI.invul=9999');await sleep(4000);console.log('drone D3: jumlah',E('AI.dr.length'),'state',E('AI.dr.map(d=>d.s).join(",")'));
 E('ptOpen()');E("$('pgo').disabled=false;$('pid').value='QA1';ptGo()");await sleep(80);
 E('go(0)');await sleep(100);E('AI.dr.length=0');await sleep(1200);E('setEn(-999)');await sleep(100);E('ptEnd()');await sleep(100);
 const rec=JSON.parse(w.localStorage.getItem('cityfix_pt')||'[]');console.log('playtest log tersimpan:',rec.length,'run; terakhir:',rec.length?JSON.stringify({pid:rec[rec.length-1].pid,res:rec[rec.length-1].res,deaths:rec[rec.length-1].deaths,dur:rec[rec.length-1].dur}):'-');
 try{E('dashOpen(0)');console.log('dashboard render OK, panjang HTML',E("$('ptd').innerHTML.length"))}catch(e){console.log('dashboard ERROR',e.message)}
 console.log('\nERROR TERTANGKAP:',errs.length);[...new Set(errs)].slice(0,12).forEach(e=>console.log(' -',e));
 process.exit(0)})();

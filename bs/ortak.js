/* Zajednički podaci i crtanje. U primjeru se sve čuva u ovom pregledniku. */
const HY=(()=>{
const ANAHTAR='primjer-tepih-bs-1';
const DURUM=['Za preuzimanje','Na pranju','Na sušenju','U dostavi','Isporučeno'];
const gun=n=>{const d=new Date();d.setDate(d.getDate()+n);return d.toLocaleDateString('sv')};
const tohum=()=>({
 ayar:{ad:'Primjer Tepih Servis',slogan:'Tepih preuzmemo na vratima, operemo, osušimo i vratimo.',alt:'Pranje tepiha na Ilidži i u cijelom Sarajevu. Prvo vidite cijenu, pa sami birate dan preuzimanja.',
  tel:'033 000 000',wp:'061 000 000',mail:'info@primjertepih.example',adres:'Primjerna ulica 1, 71210 Ilidža, Sarajevo',saat:'ponedjeljak - subota, 8:00 - 19:00',
  sure:'3-5 dana',enaz:20,ilce:['Ilidža','Novi Grad','Novo Sarajevo','Centar','Stari Grad','Vogošća'],
  tur:[{ad:'Mašinski tepih',f:4,p:0},{ad:'Čupavi tepih',f:5,p:1},{ad:'Vuneni tepih',f:6,p:2},{ad:'Ručno tkani tepih',f:8,p:3},{ad:'Svileni tepih',f:12,p:4},{ad:'Ćilim',f:5,p:5}],
  ek:[{ad:'Tretman tvrdokornih mrlja',f:10},{ad:'Uklanjanje mirisa kućnih ljubimaca',f:15},{ad:'Pranje i ravnanje resa',f:8}],
  logo:'',foto:[]},
 siparis:[
  {kod:'TS-1042',ad:'Amra Primjer',tel:'061 000 001',ilce:'Ilidža',adres:'Primjerna ulica 4',hali:[{t:'Mašinski tepih',en:200,boy:300},{t:'Vuneni tepih',en:160,boy:230}],ek:[],tutar:46.1,odendi:false,durum:'Na sušenju',alim:gun(-2),teslim:gun(1),not:'Zvono ne radi, nazvati.'},
  {kod:'TS-1043',ad:'Kenan Primjer',tel:'061 000 002',ilce:'Novi Grad',adres:'Probna ulica 12',hali:[{t:'Čupavi tepih',en:200,boy:290}],ek:['Uklanjanje mirisa kućnih ljubimaca'],tutar:44,odendi:false,durum:'Na pranju',alim:gun(-1),teslim:gun(3),not:''},
  {kod:'TS-1044',ad:'Selma Primjer',tel:'061 000 003',ilce:'Centar',adres:'Primjerna ulica 7',hali:[{t:'Mašinski tepih',en:240,boy:340}],ek:[],tutar:32.6,odendi:false,durum:'Za preuzimanje',alim:gun(0),teslim:gun(4),not:'Može poslije 14 sati.'},
  {kod:'TS-1041',ad:'Haris Primjer',tel:'061 000 004',ilce:'Ilidža',adres:'Primjerna ulica 19',hali:[{t:'Ručno tkani tepih',en:150,boy:220}],ek:['Pranje i ravnanje resa'],tutar:34.4,odendi:true,durum:'U dostavi',alim:gun(-4),teslim:gun(0),not:''},
  {kod:'TS-1039',ad:'Amra Primjer',tel:'061 000 001',ilce:'Ilidža',adres:'Primjerna ulica 4',hali:[{t:'Ćilim',en:140,boy:200}],ek:[],tutar:20,odendi:true,durum:'Isporučeno',alim:gun(-41),teslim:gun(-37),not:''}]});
let v=null;
const oku=()=>{if(v)return v;try{v=JSON.parse(localStorage.getItem(ANAHTAR))}catch{}return v=v&&v.ayar?v:tohum()};
const yaz=()=>{try{localStorage.setItem(ANAHTAR,JSON.stringify(v));return true}catch{return false}};
const sifirla=()=>{v=tohum();yaz()};
addEventListener('storage',e=>{if(e.key===ANAHTAR){v=null;dispatchEvent(new Event('veri'))}});
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const tl=n=>{n=Math.round(n*100)/100;return n.toLocaleString('de-DE',{minimumFractionDigits:n%1?2:0,maximumFractionDigits:2})+' KM'};
const GUN=['nedjelja','ponedjeljak','utorak','srijeda','četvrtak','petak','subota'],AY=['januara','februara','marta','aprila','maja','juna','jula','augusta','septembra','oktobra','novembra','decembra'];
const duz=s=>String(s??'').toLowerCase().replace(/đ/g,'d').normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const m2=h=>h.en*h.boy/1e4;
const say=n=>n.toLocaleString('de-DE',{maximumFractionDigits:1});
const tarih=t=>{if(!t)return'';const d=new Date(t+'T12:00');return`${GUN[d.getDay()]}, ${d.getDate()}. ${AY[d.getMonth()]}`};
const hesap=(hali,ek)=>{const a=oku().ayar;let ara=0;for(const h of hali)ara+=m2(h)*(a.tur.find(t=>t.ad===h.t)?.f||0);for(const e of ek||[])ara+=a.ek.find(x=>x.ad===e)?.f||0;return Math.round(Math.max(ara,hali.length?a.enaz:0)*10)/10};
const kod=()=>'TS-'+(Math.max(1000,...oku().siparis.map(s=>+s.kod.slice(3)||0))+1);
const ekle=s=>{const y={kod:kod(),odendi:false,durum:'Za preuzimanje',not:'',ek:[],...s};if(!y.tutar)y.tutar=hesap(y.hali,y.ek);oku().siparis.unshift(y);yaz();return y};

/* Uzorak tepiha: geometrijski crtež napravljen za ovaj primjer */
const RENK=[
 {z:'#b4232f',k:'#1c2f5f',a:'#f4ead6',v:'#e2a32e',s:'#0f7a78'},
 {z:'#e9e1d3',k:'#8a7a68',a:'#fbf7ef',v:'#c9b9a2',s:'#a89680'},
 {z:'#1f3b73',k:'#8e1f2b',a:'#f2e8d2',v:'#d9982b',s:'#5a8f8a'},
 {z:'#8f1d2a',k:'#14233f',a:'#efe0c0',v:'#cf7f2a',s:'#2f6a55'},
 {z:'#0e6e78',k:'#5b1730',a:'#f6eddb',v:'#dcb04a',s:'#b34a4f'},
 {z:'#d8702a',k:'#23315a',a:'#f7ecd4',v:'#f0b93c',s:'#a5262f'}];
const mod=(a,b)=>((a%b)+b)%b;
function ilmek(x,y,W,H,r,seri){
 const d=Math.min(x,y,W-1-x,H-1-y);
 if(d<2)return r.k;if(d<3)return r.a;
 if(d<11){const yatay=Math.min(y,H-1-y)<=Math.min(x,W-1-x),p=yatay?Math.abs(x-(W-1)/2):Math.abs(y-(H-1)/2),q=Math.abs(mod(p,14)-7),u=d-3;
  if(q+Math.abs(u-3.5)<2.2)return r.a;if(q+Math.abs(u-3.5)<4.4)return r.v;if(u<1||u>6)return r.z;return r.k}
 if(d<12)return r.a;if(d<13)return r.v;
 const cx=(W-1)/2,cy=(H-1)/2,ic=H-26,adim=Math.max(24,ic*.92),n=Math.max(1,Math.round((W-30)/adim));
 let en=1e9,sx=0;for(let i=0;i<n;i++){const c=cx+(i-(n-1)/2)*adim,m=Math.abs(x-c);if(m<en){en=m;sx=m}}
 const ay=Math.abs(y-cy),b=Math.floor((Math.floor(sx/2)*2+Math.floor(ay/2)*2)),R=ic/2-1;
 if(b<R*.16)return r.v;if(b<R*.3)return r.k;if(b<R*.42)return r.a;
 if(b<R*.72)return mod(Math.floor(sx/2)+Math.floor(ay/2)*3,5)===0?r.v:r.s;
 if(b<R*.82)return r.a;if(b<R*.95)return r.k;
 const gx=mod(x-cx+6,12)-6,gy=mod(y-cy+6,12)-6,g=Math.abs(gx)+Math.abs(gy);
 if(g<1.5)return r.a;if(g<3.2)return r.v;return r.z}
function hali(cv,{w=96,h=64,p=0,px=8,sacak=true,yumusak=false}={}){
 const s=sacak?Math.round(px*3.4):0;cv.width=w*px+s*2;cv.height=h*px;const c=cv.getContext('2d'),r=RENK[p%RENK.length];let t=7;const ras=()=>(t=t*16807%2147483647)/2147483647;
 c.clearRect(0,0,cv.width,cv.height);
 if(s){c.strokeStyle=r.a;c.lineWidth=Math.max(1,px*.34);for(let i=0;i<h*1.25;i++){const y=(i+.5)*px/1.25;for(const k of[0,1]){c.beginPath();const x0=k?cv.width-s-1:s+1,x1=k?cv.width-ras()*px*.8:ras()*px*.8;c.moveTo(x0,y);c.quadraticCurveTo((x0+x1)/2,y+ras()*px*.9-px*.45,x1,y+ras()*px*.7-px*.35);c.stroke()}}}
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){c.fillStyle=ilmek(x,y,w,h,r);c.fillRect(s+x*px,y*px,px+.5,px+.5);const o=ras();c.fillStyle=o<.5?`rgba(0,0,0,${o*.16})`:`rgba(255,255,255,${(o-.5)*.2})`;c.fillRect(s+x*px,y*px,px,px)}
 c.fillStyle='rgba(0,0,0,.09)';for(let y=0;y<h;y++)c.fillRect(s,y*px+px*.78,w*px,px*.22);
 if(yumusak){for(let i=0;i<w*h*1.3;i++){const x=s+ras()*w*px,y=ras()*h*px;c.strokeStyle=ras()<.5?'rgba(255,255,255,.35)':'rgba(70,55,40,.16)';c.lineWidth=px*.22;c.beginPath();c.moveTo(x,y);c.lineTo(x+(ras()-.5)*px*1.6,y+px*(.6+ras()));c.stroke()}}
 return cv}
function kirlet(kaynak,hedef){hedef.width=kaynak.width;hedef.height=kaynak.height;const c=hedef.getContext('2d'),W=hedef.width,H=hedef.height;c.drawImage(kaynak,0,0);c.globalCompositeOperation='source-atop';
 c.fillStyle='rgba(96,84,66,.62)';c.fillRect(0,0,W,H);c.fillStyle='rgba(58,48,36,.22)';c.fillRect(0,0,W,H);
 let t=99;const ras=()=>(t=t*16807%2147483647)/2147483647;
 for(let i=0;i<900;i++){c.fillStyle=`rgba(${ras()<.5?'40,32,22':'150,138,116'},${ras()*.3})`;const b=ras()*W*.006+1;c.fillRect(ras()*W,ras()*H,b,b)}
 for(const[x,y,b,k]of[[.24,.3,.12,'62,32,14'],[.63,.68,.15,'70,44,18'],[.8,.26,.09,'84,18,26'],[.42,.8,.08,'40,40,30'],[.52,.2,.06,'62,32,14']]){for(let i=0;i<9;i++){const a=i/9*6.28,rr=W*b*(.35+ras()*.35);c.fillStyle=`rgba(${k},.17)`;c.beginPath();c.ellipse(W*x+Math.cos(a)*W*b*.28,H*y+Math.sin(a)*W*b*.24,rr,rr*.8,a,0,7);c.fill()}}
 c.globalCompositeOperation='source-over';return hedef}
return{DURUM,GUN,AY,duz,gun,oku,yaz,sifirla,esc,tl,m2,say,tarih,hesap,ekle,hali,kirlet,RENK}})();

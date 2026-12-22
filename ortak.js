/* Ortak veri ve çizim. Taslakta her şey bu tarayıcıda saklanır. */
const HY=(()=>{
const ANAHTAR='ornek-hali-taslak-1';
const DURUM=['Alınacak','Yıkamada','Kurumada','Dağıtımda','Teslim edildi'];
const gun=n=>{const d=new Date();d.setDate(d.getDate()+n);return d.toLocaleDateString('sv')};
const tohum=()=>({
 ayar:{ad:'Örnek Halı Yıkama',slogan:'Halınızı kapıdan alır, yıkar, kurutur, getiririz.',alt:'Kartal ve çevresinde halı yıkama. Fiyatı önce görün, alım gününü siz seçin.',
  tel:'0216 000 00 00',wp:'0555 000 00 00',mail:'bilgi@ornekhali.example',adres:'Örnek Mahallesi, Deneme Sokak No: 1, Kartal, İstanbul',saat:'Pazartesi - Cumartesi, 08.30 - 19.00',
  sure:'3-5 gün',enaz:500,ilce:['Kartal','Maltepe','Pendik','Ataşehir','Sancaktepe','Tuzla'],
  tur:[{ad:'Makine halısı',f:120,p:0},{ad:'Shaggy',f:170,p:1},{ad:'Yün halı',f:220,p:2},{ad:'El dokuma',f:280,p:3},{ad:'İpek halı',f:450,p:4},{ad:'Kilim',f:130,p:5}],
  ek:[{ad:'Zor leke uygulaması',f:150},{ad:'Evcil hayvan kokusu giderme',f:200},{ad:'Saçak yıkama ve düzeltme',f:120}],
  logo:'',foto:[]},
 siparis:[
  {kod:'HY-1042',ad:'Ayşe Örnek',tel:'0555 000 00 01',ilce:'Kartal',adres:'Örnek Sokak No: 4',hali:[{t:'Makine halısı',en:200,boy:300},{t:'Yün halı',en:160,boy:230}],ek:[],tutar:1530,odendi:false,durum:'Kurumada',alim:gun(-2),teslim:gun(1),not:'Kapı zili çalışmıyor, aransın.'},
  {kod:'HY-1043',ad:'Kemal Örnek',tel:'0555 000 00 02',ilce:'Maltepe',adres:'Deneme Caddesi No: 12',hali:[{t:'Shaggy',en:200,boy:290}],ek:['Evcil hayvan kokusu giderme'],tutar:1186,odendi:false,durum:'Yıkamada',alim:gun(-1),teslim:gun(3),not:''},
  {kod:'HY-1044',ad:'Selin Örnek',tel:'0555 000 00 03',ilce:'Pendik',adres:'Taslak Sokak No: 7',hali:[{t:'Makine halısı',en:240,boy:340}],ek:[],tutar:979,odendi:false,durum:'Alınacak',alim:gun(0),teslim:gun(4),not:'14.00 sonrası uygun.'},
  {kod:'HY-1041',ad:'Hasan Örnek',tel:'0555 000 00 04',ilce:'Kartal',adres:'Örnek Sokak No: 19',hali:[{t:'El dokuma',en:150,boy:220}],ek:['Saçak yıkama ve düzeltme'],tutar:1044,odendi:true,durum:'Dağıtımda',alim:gun(-4),teslim:gun(0),not:''},
  {kod:'HY-1039',ad:'Ayşe Örnek',tel:'0555 000 00 01',ilce:'Kartal',adres:'Örnek Sokak No: 4',hali:[{t:'Kilim',en:140,boy:200}],ek:[],tutar:500,odendi:true,durum:'Teslim edildi',alim:gun(-41),teslim:gun(-37),not:''}]});
let v=null;
const oku=()=>{if(v)return v;try{v=JSON.parse(localStorage.getItem(ANAHTAR))}catch{}return v=v&&v.ayar?v:tohum()};
const yaz=()=>{try{localStorage.setItem(ANAHTAR,JSON.stringify(v));return true}catch{return false}};
const sifirla=()=>{v=tohum();yaz()};
addEventListener('storage',e=>{if(e.key===ANAHTAR){v=null;dispatchEvent(new Event('veri'))}});
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const tl=n=>Math.round(n).toLocaleString('tr-TR')+' TL';
const m2=h=>h.en*h.boy/1e4;
const say=n=>n.toLocaleString('tr-TR',{maximumFractionDigits:1});
const tarih=t=>t?new Date(t+'T12:00').toLocaleDateString('tr-TR',{day:'numeric',month:'long',weekday:'long'}):'';
const hesap=(hali,ek)=>{const a=oku().ayar;let ara=0;for(const h of hali)ara+=m2(h)*(a.tur.find(t=>t.ad===h.t)?.f||0);for(const e of ek||[])ara+=a.ek.find(x=>x.ad===e)?.f||0;return Math.max(ara,hali.length?a.enaz:0)};
const kod=()=>'HY-'+(Math.max(1000,...oku().siparis.map(s=>+s.kod.slice(3)||0))+1);
const ekle=s=>{const y={kod:kod(),odendi:false,durum:'Alınacak',not:'',ek:[],...s};if(!y.tutar)y.tutar=Math.round(hesap(y.hali,y.ek));oku().siparis.unshift(y);yaz();return y};

/* Halı deseni: ilmek ilmek çizilen, bu taslağa özgü geometrik desen */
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
return{DURUM,gun,oku,yaz,sifirla,esc,tl,m2,say,tarih,hesap,ekle,hali,kirlet,RENK}})();

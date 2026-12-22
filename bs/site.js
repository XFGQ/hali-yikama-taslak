{
const $=i=>document.getElementById(i),{esc,tl,m2,say,tarih,hesap,gun}=HY,sakin=matchMedia('(prefers-reduced-motion:reduce)').matches;
const bekle=ms=>new Promise(r=>setTimeout(r,ms));
let bz;const bil=t=>{$('bil').textContent=t;$('bil').classList.add('on');clearTimeout(bz);bz=setTimeout(()=>$('bil').classList.remove('on'),4200)};
let A=HY.oku().ayar;
for(const b of document.querySelectorAll('[data-wp]'))b.onclick=()=>bil('U ovom primjeru WhatsApp nije povezan. Na pravoj stranici otvara se broj vaše firme.');

/* Postavke na stranicu */
function doldur(){A=HY.oku().ayar;for(const e of document.querySelectorAll('[data-a]'))e.textContent=A[e.dataset.a]||'';
 $('logo').innerHTML=A.logo?`<img src="${esc(A.logo)}" alt="">`:'<canvas id="lc" aria-hidden="true"></canvas>';if(!A.logo)HY.hali($('lc'),{w:27,h:27,px:3,sacak:false});
 $('ilc').innerHTML=A.ilce.map(x=>`<li>${esc(x)}</li>`).join('');$('filce').innerHTML=A.ilce.map(x=>`<option>${esc(x)}</option>`).join('');
 const S=[['Kako se računa cijena pranja tepiha?',`Širina i dužina se pomnože, a dobijeni kvadrati se množe s cijenom za tu vrstu tepiha. Na primjer, ${A.tur[0].ad.toLowerCase()} 2 x 3 metra ima 6 m² i pranje košta ${tl(Math.max(6*A.tur[0].f,A.enaz))}. Najmanji iznos narudžbe je ${tl(A.enaz)}.`],
 ['Za koliko dana je tepih gotov?',`Većinu tepiha vraćamo za ${A.sure}. Vuneni i svileni tepisi se suše sporije, pa može trajati dan-dva duže.`],
 ['Da li se preuzimanje i dostava plaćaju?','Ne. U općinama u kojima radimo preuzimanje i dostava se ne naplaćuju posebno.'],
 ['Perete li svilene i ručno tkane tepihe?','Da. Prvo na malom uglu provjerimo pušta li tepih boju, a zatim ga peremo ručno, hladnom vodom.'],
 ['Može li se ukloniti svaka mrlja?','Ne može. Stara boja, izbjeljivač i tragovi paljenja nekad ostanu trajno. Ako mislimo da mrlja neće izaći, reći ćemo vam prije pranja.']];
 $('sss').innerHTML=S.map(([s,c],i)=>`<details${i?'':' open'}><summary>${esc(s)}</summary><p>${esc(c)}</p></details>`).join('');
 $('ld')?.remove();const l=document.createElement('script');l.type='application/ld+json';l.id='ld';l.textContent=JSON.stringify({'@context':'https://schema.org','@graph':[{'@type':'LocalBusiness',name:A.ad,description:A.alt,telephone:A.tel,email:A.mail,address:A.adres,areaServed:A.ilce,openingHours:'Mo-Sa 08:00-19:00',makesOffer:A.tur.map(t=>({'@type':'Offer',name:'Pranje: '+t.ad.toLowerCase(),price:t.f,priceCurrency:'BAM'}))},{'@type':'FAQPage',mainEntity:S.map(([s,c])=>({'@type':'Question',name:s,acceptedAnswer:{'@type':'Answer',text:c}}))}]}).replace(/</g,'\\u003c');document.head.append(l)}

/* Pranje prljavog tepiha */
{const T=$('temiz'),K=$('kir'),P=$('kopuk'),W=132,H=88,px=innerWidth<700?6:8;HY.hali(T,{w:W,h:H,px});HY.kirlet(T,K);P.width=T.width;P.height=T.height;$('hali').style.setProperty('--o',T.width+'/'+T.height);
const k=K.getContext('2d'),p=P.getContext('2d'),R=T.height*.115,GX=30,GY=20,g=new Uint8Array(GX*GY);let say=0,bub=[],son=null,don=false,bitti=false,oto=0;
const sil=(x,y)=>{k.globalCompositeOperation='destination-out';const q=k.createRadialGradient(x,y,R*.45,x,y,R);q.addColorStop(0,'#000');q.addColorStop(1,'transparent');k.fillStyle=q;k.beginPath();k.arc(x,y,R,0,7);k.fill();
 for(let i=0;i<GX;i++)for(let j=0;j<GY;j++)if(!g[j*GX+i]&&Math.hypot((i+.5)/GX*K.width-x,(j+.5)/GY*K.height-y)<R*.8){g[j*GX+i]=1;say++}
 if(!sakin)for(let i=0;i<4&&bub.length<260;i++)bub.push({x:x+(Math.random()-.5)*R*1.7,y:y+(Math.random()-.5)*R*1.7,r:R*(.06+Math.random()*.17),o:1,h:.012+Math.random()*.02});
 $('olc').style.transform=`scaleX(${Math.min(1,say/g.length/.9)})`;if(!don&&!sakin){don=true;requestAnimationFrame(ciz)}if(say/g.length>.88&&!bitti)bitir()};
const cizgi=(x,y)=>{if(!son)son=[x,y];const[a,b]=son,n=Math.ceil(Math.hypot(x-a,y-b)/(R*.35))||1;for(let i=1;i<=n;i++)sil(a+(x-a)*i/n,b+(y-b)*i/n);son=[x,y]};
function ciz(){p.clearRect(0,0,P.width,P.height);bub=bub.filter(b=>(b.o-=b.h)>0);for(const b of bub){b.y-=.5;p.globalAlpha=Math.min(1,b.o*1.5);p.fillStyle='#fff';p.beginPath();p.arc(b.x,b.y,b.r,0,7);p.fill();p.fillStyle='#bfe6e6';p.beginPath();p.arc(b.x+b.r*.2,b.y+b.r*.25,b.r*.62,0,7);p.fill();p.fillStyle='#fff';p.beginPath();p.arc(b.x-b.r*.12,b.y-b.r*.1,b.r*.6,0,7);p.fill()}p.globalAlpha=1;if(bub.length)requestAnimationFrame(ciz);else don=false}
function bitir(){bitti=true;oto++;K.style.transition='opacity 500ms ease';K.style.opacity=0;$('ipm').textContent='Čisto! Sad je red na vaš tepih.';$('yika').textContent='Isprljaj ponovo'}
const yol=async(nok,hiz)=>{const no=++oto;son=null;for(let i=0;i<nok.length-1;i++){const[a,b]=nok[i],[c,d]=nok[i+1],n=Math.max(2,Math.round(Math.hypot(c-a,(d-b)*.66)*hiz));for(let s=0;s<=n;s++){if(no!==oto)return;const e=s/n;cizgi((a+(c-a)*e)*K.width,(b+(d-b)*e)*K.height);await new Promise(requestAnimationFrame)}}son=null};
const yer=e=>{const r=K.getBoundingClientRect(),a=4*Math.PI/180,cx=r.left+r.width/2,cy=r.top+r.height/2,dx=e.clientX-cx,dy=e.clientY-cy;return[(dx*Math.cos(a)-dy*Math.sin(a))/K.offsetWidth*K.width+K.width/2,(dx*Math.sin(a)+dy*Math.cos(a))/K.offsetHeight*K.height+K.height/2]};
let bas=false;K.onpointerdown=e=>{oto++;bas=true;son=null;try{K.setPointerCapture(e.pointerId)}catch{}cizgi(...yer(e))};K.onpointermove=e=>{if(bas||e.pointerType==='mouse')if(bas)cizgi(...yer(e))};K.onpointerup=K.onpointercancel=()=>{bas=false;son=null};
$('yika').onclick=()=>{if(bitti){bitti=false;say=0;g.fill(0);K.style.transition='none';k.globalCompositeOperation='source-over';HY.kirlet(T,K);K.style.opacity=1;$('olc').style.transform='scaleX(0)';$('ipm').textContent='Prevucite preko tepiha i sami ga operite.';$('yika').textContent='Operi umjesto mene';return}
 if(sakin){k.clearRect(0,0,K.width,K.height);return bitir()}const n=[];for(let i=0;i<7;i++)n.push(i%2?[1,i/6]:[0,i/6],i%2?[0,i/6]:[1,i/6]);yol(n,34)};
if(sakin){k.globalCompositeOperation='destination-out';k.beginPath();k.moveTo(0,0);k.lineTo(K.width*.6,0);k.lineTo(K.width*.4,K.height);k.lineTo(0,K.height);k.fill()}else setTimeout(()=>{if(!oto)yol([[.02,.2],[.46,.16],[.42,.4],[.05,.44],[.05,.68],[.38,.64]],52)},650)}

/* Računanje cijene */
let H=[{t:A.tur[0].ad,en:200,boy:300}],aktif=0,ek=new Set();
function kontroller(){$('turler').innerHTML=A.tur.map((t,i)=>`<label><input type="radio" name="tur" value="${esc(t.ad)}"${t.ad===H[aktif].t?' checked':''}><canvas data-p="${i}"></canvas><span>${esc(t.ad)}<small>${tl(t.f)} / m²</small></span></label>`).join('');for(const c of $('turler').querySelectorAll('canvas')){const t=A.tur[c.dataset.p];HY.hali(c,{w:31,h:31,px:3,p:t.p||0,sacak:false,yumusak:t.p===1})}
 $('ekler').innerHTML=A.ek.map((e,i)=>`<label><input type="checkbox" value="${esc(e.ad)}"${ek.has(e.ad)?' checked':''}>${esc(e.ad)}<span>${tl(e.f)}</span></label>`).join('')}
let gos=0,an=0;function sayac(v){cancelAnimationFrame(an);if(sakin||!gos||document.hidden){gos=v;$('tutar').textContent=tl(v);return}const b=gos,t0=performance.now();const f=t=>{const e=Math.min(1,(t-t0)/320);gos=b+(v-b)*(1-(1-e)**3);$('tutar').textContent=tl(e<1?Math.round(gos):v);if(e<1)an=requestAnimationFrame(f)};an=requestAnimationFrame(f)}
function olc(){const h=H[aktif],t=A.tur.find(x=>x.ad===h.t)||A.tur[0];$('en').value=h.en;$('boy').value=h.boy;$('eno').textContent=say(h.en/100)+' m';$('boyo').textContent=say(h.boy/100)+' m';
 $('sek').innerHTML=H.map((x,i)=>`<button data-i="${i}" aria-pressed="${i===aktif}">${i+1}. tepih</button>`).join('')+(H.length<6?'<button data-i="yeni">Dodaj tepih</button>':'')+(H.length>1?'<button data-i="sil">Ukloni ovaj</button>':'');
 const z=$('zemin'),gw=z.clientWidth-8,gh=Math.max(300,z.clientHeight)-34,o=Math.min(gw/640,gh/500),bw=h.boy*o,bh=h.en*o,c=$('olcu'),cw=Math.max(27,Math.round(h.boy/6.2)),ch=Math.max(27,Math.round(h.en/6.2));HY.hali(c,{w:cw,h:ch,px:5,p:t.p||0,yumusak:t.p===1,sacak:false});c.style.width=bw+'px';c.style.height=bh+'px';c.style.maxWidth='none';
 const k=$('kanepe');k.style.width=220*o+'px';k.style.height=90*o+'px';
 $('olyazi').textContent=`${say(h.en/100)} x ${say(h.boy/100)} m, ${say(m2(h))} m². Kauč je dug 2,2 metra.`;const top=H.reduce((a,x)=>a+m2(x),0),f=hesap(H,[...ek]);$('ozet').textContent=`${H.length} ${H.length===1?'tepih':'tepiha'}, ukupno ${say(top)} m²${f===A.enaz?', najmanja narudžba':''}`;sayac(f);
 $('rozet').textContent=`Odabrali ste: ${H.map(x=>`${x.t} ${say(x.en/100)} x ${say(x.boy/100)} m`).join(', ')}. Okvirna cijena je ${tl(f)}.`}
$('turler').onchange=e=>{H[aktif].t=e.target.value;olc()};$('en').oninput=e=>{H[aktif].en=+e.target.value;olc()};$('boy').oninput=e=>{H[aktif].boy=+e.target.value;olc()};
$('ekler').onchange=e=>{ek[e.target.checked?'add':'delete'](e.target.value);olc()};
$('sek').onclick=e=>{const i=e.target.dataset.i;if(i===undefined)return;if(i==='yeni'){H.push({t:A.tur[0].ad,en:160,boy:230});aktif=H.length-1}else if(i==='sil'){H.splice(aktif,1);aktif=0}else aktif=+i;kontroller();olc()};
{let g=0;new ResizeObserver(()=>{const w=$('zemin').clientWidth;if(w!==g){g=w;olc()}}).observe($('zemin'))}

/* Staza od prljavog do čistog */
{const y=document.createElement('canvas');HY.hali(y,{w:360,h:42,px:4,p:3,sacak:false});const d=document.createElement('canvas');HY.kirlet(y,d);const c=$('yolc');c.width=y.width;c.height=y.height;const x=c.getContext('2d'),W=c.width,HH=c.height,b=W/6;x.drawImage(y,0,0);
 const m=document.createElement('canvas');m.width=W;m.height=HH;const q=m.getContext('2d');q.drawImage(d,0,0);q.globalCompositeOperation='destination-in';const l=q.createLinearGradient(0,0,W,0);l.addColorStop(0,'#000');l.addColorStop(.17,'#000');l.addColorStop(.22,'#0009');l.addColorStop(.34,'#0008');l.addColorStop(.46,'#0000');q.fillStyle=l;q.fillRect(0,0,W,HH);x.drawImage(m,0,0);
 let t=5;const r=()=>(t=t*16807%2147483647)/2147483647;for(let i=0;i<460;i++){const u=r(),X=b*2+u*b*1.08,Y=r()*HH,R=3+r()*15*(1-Math.abs(u-.5));x.fillStyle='#ffffffe6';x.beginPath();x.arc(X,Y,R,0,7);x.fill();x.fillStyle='#bfe6e6b0';x.beginPath();x.arc(X+R*.25,Y+R*.3,R*.5,0,7);x.fill()}
 const s=x.createLinearGradient(b*3,0,b*4.1,0);s.addColorStop(0,'#0a7f9000');s.addColorStop(.3,'#0a7f9099');s.addColorStop(.7,'#0a7f9080');s.addColorStop(1,'#0a7f9000');x.fillStyle=s;x.fillRect(b*3,0,b*1.1,HH);x.strokeStyle='#ffffffb0';x.lineWidth=2;for(let i=0;i<70;i++){const X=b*3+r()*b,Y=r()*HH,n=10+r()*30;x.beginPath();x.moveTo(X,Y);x.quadraticCurveTo(X+n/2,Y-7,X+n,Y);x.stroke()}
 const dar=()=>{const v=innerWidth<=900,e=$('yol');if(v){c.style.width=e.clientHeight+'px';c.style.height=e.clientWidth+'px'}else c.style.width=c.style.height=''};new ResizeObserver(dar).observe($('yol'))}

/* Praćenje */
function goster(k){const s=HY.oku().siparis.find(x=>x.kod===k.trim().toUpperCase());if(!s){$('son').innerHTML=`<h3>Nema narudžbe s tim kodom</h3><p style="margin-top:8px">Kod počinje slovima TS, na primjer TS-1042. Piše na potvrdi o preuzimanju.</p>`;return}
 const i=HY.DURUM.indexOf(s.durum),Y=['Čeka preuzimanje','Na pranju','U komori za sušenje','U vozilu za dostavu','Isporučeno'];
 $('son').innerHTML=`<dl><div><dt>Narudžba</dt><dd>${esc(s.kod)}</dd></div><div><dt>Tepisi</dt><dd>${s.hali.length} kom, ${say(s.hali.reduce((a,h)=>a+m2(h),0))} m²</dd></div><div><dt>Iznos</dt><dd>${tl(s.tutar)}${s.odendi?', plaćeno':''}</dd></div><div><dt>${i===4?'Isporučeno':'Očekivana dostava'}</dt><dd>${esc(tarih(s.teslim))}</dd></div></dl><ul class="asm">${Y.map((y,n)=>`<li class="${n<i||i===4?'ok':n===i?'su':''}"><span>${y}${n===i&&i<4?', trenutno ovdje':''}</span></li>`).join('')}</ul>`}
$('tf').onsubmit=e=>{e.preventDefault();goster($('kod').value)};

/* Mrlje */
const L=[['Čaj i kafa',['Suhom bijelom krpom upijte tečnost. Pritiskajte, nemojte trljati.','U pola litra hladne vode stavite kašičicu sirćeta i malo navlažite krpu.','Pritiskajte od ivice prema sredini, pa ponovo upijte suhom krpom.'],'Vruća voda fiksira mrlju u vlaknima.'],
['Kućni ljubimci',['Papirnim ubrusom dobro upijte vlagu.','Navlažite hladnom vodom i ponovo osušite.','Podignite tepih da se prozrači, možda je i pod mokar.'],'Ne koristite izbjeljivač. Skida boju, a miris ostaje.'],
['Masnoća i hrana',['Ostatke hrane pokupite kašikom od ivice prema sredini.','Pospite sodom bikarbonom i ostavite 15 minuta.','Usisajte, a ostatak mrlje prepustite nama.'],'Voda širi masnoću, zato prvo soda bikarbona.'],
['Tinta i boja',['Oko mrlje stavite suhu krpu da se ne širi.','Pritiskanjem upijte koliko možete.','Pozovite nas prije nego što se osuši.'],'Kolonjska voda i aceton mogu skinuti i boju tepiha.']];
function leke(n){$('lsek').innerHTML=L.map((l,i)=>`<button data-i="${i}" aria-pressed="${i===n}">${l[0]}</button>`).join('');const l=L[n];$('lk').innerHTML=`<h3>${l[0]}</h3><ol>${l[1].map(x=>`<li>${x}</li>`).join('')}</ol><p class="uy">${l[2]}</p>`}
$('lsek').onclick=e=>{if(e.target.dataset.i){leke(+e.target.dataset.i);$('lsek').querySelector('[aria-pressed=true]').focus()}};
function galeri(){const f=A.foto||[];$('gal').innerHTML=f.length?f.map(x=>`<figure><img src="${esc(x.src)}" alt="${esc(x.ad||'Fotografija tepiha')}" loading="lazy"><figcaption>${esc(x.ad||'')}</figcaption></figure>`).join(''):A.tur.slice(0,6).map((t,i)=>`<figure><canvas data-p="${i}" role="img" aria-label="${esc(t.ad)}, uzorak"></canvas><figcaption>${esc(t.ad)}, ${tl(t.f)} / m²</figcaption></figure>`).join('');for(const c of $('gal').querySelectorAll('canvas')){const t=A.tur[c.dataset.p];HY.hali(c,{w:64,h:48,px:7,p:t.p||0,sacak:false,yumusak:t.p===1})}}

/* Obrazac za preuzimanje */
const gunler=()=>{const a=[];for(let i=1;a.length<6;i++){const g=gun(i);if(new Date(g+'T12:00').getDay())a.push(g)}return a};
$('gunler').innerHTML=gunler().map((g,i)=>{const d=new Date(g+'T12:00');return`<label><input type="radio" name="gun" value="${g}"${i?'':' checked'}>${HY.GUN[d.getDay()].slice(0,3)}<b>${d.getDate()}. ${HY.AY[d.getMonth()].slice(0,3)}</b></label>`}).join('');
const telOk=t=>(t.match(/\d/g)||[]).length>=9;
const teslim=g=>{const d=new Date(g+'T12:00');d.setDate(d.getDate()+4);if(!d.getDay())d.setDate(d.getDate()+1);return d.toLocaleDateString('sv')};
$('rf').onsubmit=e=>{e.preventDefault();const d=Object.fromEntries(new FormData(e.target)),h=!d.ad.trim()?['Upišite ime.','fad']:!telOk(d.tel)?['Upišite cijeli broj telefona, na primjer 061 000 000.','ftel']:null;$('rh').hidden=!h;if(h){$('rh').textContent=h[0];$(h[1]).focus();return}
 const s=HY.ekle({ad:d.ad.trim(),tel:d.tel.trim(),ilce:d.ilce,adres:d.adres,not:d.not,hali:H.map(x=>({...x})),ek:[...ek],tutar:hesap(H,[...ek]),alim:d.gun,teslim:teslim(d.gun)});
 e.target.hidden=true;$('tamam').hidden=false;$('tamam').innerHTML=`<h3>Zahtjev je zaprimljen</h3><p>Dolazimo: ${esc(tarih(d.gun))}. Kod vaše narudžbe je <b>${s.kod}</b>, okvirna cijena ${tl(s.tutar)}.</p><div class="row"><a class="btn" href="#takip" data-k="${s.kod}">Prikaži status</a><a class="btn two" href="panel.html">Otvori u panelu</a><button class="btn two" data-yeni>Novi zahtjev</button></div>`;$('tamam').focus();e.target.reset()};
$('tamam').onclick=e=>{const k=e.target.dataset.k;if(k){$('kod').value=k;goster(k)}if('yeni'in e.target.dataset){$('tamam').hidden=true;$('rf').hidden=false;$('fad').focus()}};

/* Asistent */
const s={ad:null,adim:'bosta',h:null,ek:[],ilce:'',gun:'',tel:''};
const yazi=(t,ben)=>{const p=document.createElement('p');if(ben)p.className='ben';p.textContent=t;$('akis').append(p);$('akis').scrollTop=1e6;return p};
const secenek=a=>{$('hizli').replaceChildren(...a.map(t=>{const b=document.createElement('button');b.type='button';b.textContent=t;b.onclick=()=>al(t);return b}));$('akis').scrollTop=1e6};
async function de(t,a=[]){secenek([]);if(!sakin){const y=yazi('•••');y.classList.add('yz');y.setAttribute('aria-hidden','true');await bekle(420+Math.min(500,t.length*4));y.remove()}yazi(t);secenek(a)}
const sor={metre:()=>de('Koliko kvadrata tepiha želite oprati? Možete upisati i mjere, na primjer 2x3.',['4 m²','6 m²','10 m²','Ne znam mjere']),
 tur:()=>de('Koja je vrsta tepiha?',A.tur.map(t=>t.ad)),
 ek:()=>de('Treba li nešto posebno?',[...A.ek.map(e=>e.ad),'Ne treba']),
 ilce:()=>de('Iz koje općine preuzimamo?',A.ilce),gun:()=>de('Koji dan vam odgovara?',gunler().slice(0,4).map(tarih)),
 ad:()=>de('Kako se zovete?'),tel:()=>de('Na koji broj vas možemo dobiti?')};
const metre=t=>{const x=t.replace(/,/g,'.').match(/(\d+(?:\.\d+)?)\s*(?:x|\*|×|na|puta|-)\s*(\d+(?:\.\d+)?)/i);if(x){let a=+x[1],b=+x[2];if(a>20)a/=100;if(b>20)b/=100;return[a,b]}const y=t.replace(/,/g,'.').match(/\d+(?:\.\d+)?/);if(!y)return null;const m=+y[0];const e=Math.sqrt(m/1.5);return[e,m/e]};
const bilgi=[[/moj tepih|moja narudzba|gdje je tepih|status|pratiti/,()=>'Upišite kod narudžbe u dio "Gdje je sada vaš tepih?" i vidjet ćete u kojoj je fazi.'],[/koliko dana|kad (je|bude|ce)|rok|gotov|dostav/,()=>`Većinu tepiha vraćamo čiste i suhe za ${A.sure}.`],[/adres|gdje|lokacij/,()=>`Naša adresa: ${A.adres}. Ne morate dolaziti, po tepih dolazimo mi.`],[/radno vrijeme|radite|otvoren/,()=>`Radno vrijeme: ${A.saat}.`],[/cijen|kosta|cjenovnik/,()=>A.tur.map(t=>`${t.ad}: ${tl(t.f)} / m²`).join('\n')+`\nNajmanja narudžba: ${tl(A.enaz)}.`],[/mrlj|miris|mack|ljubim/,()=>'Ako je mrlja svježa, upijte je suhom bijelom krpom, bez trljanja. Ne koristite vruću vodu ni izbjeljivač, ostalo prepustite nama.'],[/telefon|broj|viber|whatsapp|pozv|nazv/,()=>`Telefon: ${A.tel}, WhatsApp i Viber: ${A.wp}.`],[/opcin|naselj|dolazite/,()=>`Preuzimamo u: ${A.ilce.join(', ')}.`]];
async function al(t){t=t.trim();if(!t)return;yazi(t,true);secenek([]);const k=HY.duz(t);
 if(/ispocetka|iz pocetka/.test(k)){s.adim='metre';return sor.metre()}
 if(s.adim==='metre'){if(/ne znam/.test(k))return de('Nema problema. Tepih u dnevnom boravku obično ima oko 6 m², staza u hodniku 2 m², a tepih u spavaćoj sobi 4 m². Kojem je vaš najbliži?',['2 m²','4 m²','6 m²']);const m=metre(t);if(m&&m[0]*m[1]>=.5&&m[0]*m[1]<=400){s.h={en:Math.round(m[0]*100),boy:Math.round(m[1]*100)};s.adim='tur';return sor.tur()}}
 if(s.adim==='tur'){const u=A.tur.find(x=>k.includes(HY.duz(x.ad).split(' ')[0]));if(u){s.h.t=u.ad;s.adim='ek';return sor.ek()}}
 if(s.adim==='ek'){const e=A.ek.find(x=>x.ad===t);if(e||/^(ne|nema|nista)\b/.test(k)){s.ek=e?[e.ad]:[];s.adim='onay';return de(`${s.h.t}, ${say(m2(s.h))} m²: okvirna cijena je ${tl(hesap([s.h],s.ek))}. Preuzimanje i dostava su uključeni. Da dogovorimo dan preuzimanja?`,['Da','Promijeni mjere'])}}
 if(s.adim==='onay'){if(/promijen/.test(k)){s.adim='metre';return sor.metre()}if(/^(da|moze|ok|uredu|u redu|naravno)\b/.test(k)){s.adim='ilce';return sor.ilce()}if(/^ne\b/.test(k)){s.adim='bitti';return de('U redu. Ako želite, mogu izračunati cijenu za drugi tepih.',['Ispočetka'])}}
 if(s.adim==='ilce'){const i=A.ilce.find(x=>k.includes(HY.duz(x)));if(i){s.ilce=i;s.adim='gun';return sor.gun()}if(!bilgi.some(([r])=>r.test(k)))return de(`Trenutno preuzimamo samo u: ${A.ilce.join(', ')}. Odgovara li vam nešto od toga?`,A.ilce)}
 if(s.adim==='gun'){const g=gunler().find(x=>tarih(x)===t||HY.duz(tarih(x)).includes(k));if(g){s.gun=g;s.adim='ad';return sor.ad()}}
 if(s.adim==='ad'&&!/\d|\?/.test(t)&&t.length>1){s.ad=t;s.adim='tel';return sor.tel()}
 if(s.adim==='tel'&&telOk(t)){const y=HY.ekle({ad:s.ad,tel:t,ilce:s.ilce,adres:'',hali:[{...s.h}],ek:s.ek,alim:s.gun,teslim:teslim(s.gun),not:'Stiglo preko asistenta.'});s.adim='bitti';$('kod').value=y.kod;goster(y.kod);return de(`Zapisano, ${s.ad}. Dolazimo: ${tarih(s.gun)}, ${s.ilce}.\nKod narudžbe je ${y.kod}, okvirna cijena ${tl(y.tutar)}.`,['Ispočetka'])}
 const b=bilgi.find(([r])=>r.test(k));if(b){await de(b[1]());return sor[s.adim]?.()}
 if(s.adim==='tel')return de('Upišite cijeli broj, na primjer 061 000 000.');
 if(sor[s.adim]){await de('Ovo nisam razumio.');return sor[s.adim]()}
 return de('Mogu izračunati cijenu, dogovoriti dan preuzimanja ili odgovoriti na pitanje.',['Ispočetka','Za koliko dana je gotov?','Kolike su cijene?'])}
const ac=(a)=>{$('sohbet').hidden=!a;$('ac').setAttribute('aria-expanded',a);$('ac').setAttribute('aria-label',a?'Zatvori asistenta':'Otvori asistenta');$('balon').hidden=true;if(a){if(s.adim==='bosta'){s.adim='metre';yazi('Dobar dan! Odmah vam mogu izračunati cijenu pranja. U ovom primjeru radim s pripremljenim odgovorima.');sor.metre()}$('sy').focus({preventScroll:true})}else $('ac').focus({preventScroll:true})};
addEventListener('scroll',()=>{if(scrollY>260)$('balon').hidden=true},{passive:true});
$('ac').onclick=()=>ac($('sohbet').hidden);$('balon').onclick=()=>ac(true);$('kapat').onclick=()=>ac(false);$('sohbet').onkeydown=e=>{if(e.key==='Escape')ac(false)};
$('sf').onsubmit=e=>{e.preventDefault();const t=$('sy').value;$('sy').value='';al(t)};

const hepsi=()=>{doldur();if(!A.tur.some(t=>t.ad===H[aktif]?.t))H=[{t:A.tur[0].ad,en:200,boy:300}],aktif=0;kontroller();olc();galeri()};
hepsi();leke(0);goster('TS-1042');addEventListener('veri',()=>{hepsi();goster($('kod').value)});
}

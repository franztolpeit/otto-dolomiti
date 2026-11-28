{
const AREAS=["Cortina d'Ampezzo","Kronplatz","Alta Badia","Gröden / Seiser Alm","Val di Fassa / Carezza","Arabba / Marmolada","3 Zinnen Dolomiten","Val di Fiemme / Obereggen","San Martino / Passo Rolle","Gitschberg Jochtal / Plose","Alpe Lusia / San Pellegrino","Civetta"];
const LV={ski:[["blue","Blau · gemütlich","#2f6fd0"],["red","Rot · sportlich","#d62839"],["black","Schwarz · steil","#1a1c2e"]],tour:[["blue","Leicht · WS-","#2f6fd0"],["red","Mittel · WS","#d62839"],["black","Anspruchsvoll · ZS","#1a1c2e"]]};
const SLIDES=[
 {k:"ski",t:"Sella Ronda",a:3,r:"Orange Runde (im Uhrzeigersinn)",d:"Die Runde um das Sellamassiv durch Gröden, Alta Badia, Arabba und Fassa. Ca. 40 km, davon gut die Hälfte Piste.",p:"dawn",lv:"red"},
 {k:"ski",t:"Hidden Valley am Lagazuoi",a:0,r:"Lagazuoi – Armentarola",d:"Lange Talabfahrt unter Felswänden, am Ende zieht ein Pferdegespann zur Skiliftbahn.",p:"day",lv:"red"},
 {k:"tour",t:"Skitour Fanes",a:2,r:"Fanes-Hochebene",d:"Weite Hochflächen im Naturpark Fanes-Sennes-Prags. Ideal für eine ruhige Gruppentour.",p:"dusk",lv:"blue"},
 {k:"ski",t:"Marmolada – La Bellunese",a:5,r:"Punta Rocca – Malga Ciapela",d:"Vom Gletscher der Königin der Dolomiten rund 12 km hinunter. Für starke Beine.",p:"day",lv:"black"},
 {k:"ski",t:"Giro della Grande Guerra",a:5,r:"Kriegsrunde",d:"Skisafari entlang der historischen Frontlinie des Ersten Weltkriegs, mit Hütten und Museen.",p:"dawn",lv:"red"},
 {k:"tour",t:"Nachtskitour Seiser Alm",a:3,r:"Aufstieg zur Hütte",d:"Mit Stirnlampe hinauf zur Hütte, Knödel und Abfahrt unterm Sternenhimmel.",p:"night",lv:"blue"}];
const PAL={
 dawn:{s1:"#f7b6a6",s2:"#9fb2e0",b:"#cbbfe0",f1:"#ffc6b8",f2:"#8b7aa0",sun:"#fff1d6"},
 day:{s1:"#bfe0f7",s2:"#4f8fd0",b:"#c6d6ea",f1:"#fff4f0",f2:"#8d93ad",sun:"#ffffff"},
 dusk:{s1:"#f39a7a",s2:"#5b4b8a",b:"#a88fc2",f1:"#ff9fa8",f2:"#6a527f",sun:"#ffe0b0"},
 night:{s1:"#2c2b5a",s2:"#0f0f2a",b:"#3a3870",f1:"#8f8fc8",f2:"#34315f",sun:"#f4f2ff"}};
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const esc=v=>String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[c]);
const rnd=seed=>{let a=seed>>>0;return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}};
const hash=s=>{let h=2166136261;for(const c of String(s))h=Math.imul(h^c.charCodeAt(0),16777619);return h>>>0};
let gid=0;
function ridge(r,W,base,amp,spire){let x=0,p=[`0,${base}`];while(x<W){const step=14+r()*38;x=Math.min(W,x+step);let y=base-amp*(.35+r()*.65);if(spire&&r()<.28){const w=6+r()*10,top=base-amp*(1+r()*.35);p.push(`${x},${top+18}`,`${x+2},${top}`,`${x+w},${top+2}`,`${x+w+2},${top+20}`);x+=w+2}else p.push(`${x},${y}`)}p.push(`${W},${base+400}`,`0,${base+400}`);return p.join(" ")}
function scene(seed,pal,W=800,H=400,big){const r=rnd(seed),P=PAL[pal]||PAL.dawn,id="g"+(gid++),night=pal==="night";
 let stars="";if(night)for(let i=0;i<40;i++)stars+=`<circle cx="${r()*W}" cy="${r()*H*.5}" r="${r()*1.4+.3}" fill="#fff" opacity="${.4+r()*.6}"/>`;
 const sx=W*(.15+r()*.7),sy=H*(night?.18:.22);
 let pines="";const py=H*.78;for(let i=0;i<(big?26:12);i++){const x=r()*W,s=(big?14:9)+r()*(big?22:12),y=py+r()*H*.08;if(x>W*.3&&x<W*.6)continue;pines+=`<path d="M${x},${y-s*2.2}L${x-s*.7},${y}H${x+s*.7}Z" fill="${night?"#1b2240":"#2f4a52"}"/>`}
 return `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs>
 <linearGradient id="${id}s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${P.s2}"/><stop offset="1" stop-color="${P.s1}"/></linearGradient>
 <linearGradient id="${id}f" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${P.f1}"/><stop offset=".55" stop-color="${P.f2}"/></linearGradient>
 <linearGradient id="${id}n" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${night?"#c9cdf0":"#ffffff"}"/><stop offset="1" stop-color="${night?"#7d84bd":"#dfe8f5"}"/></linearGradient></defs>
 <rect width="${W}" height="${H}" fill="url(#${id}s)"/>${stars}
 <circle cx="${sx}" cy="${sy}" r="${H*.07}" fill="${P.sun}" opacity=".9"/><circle cx="${sx}" cy="${sy}" r="${H*.16}" fill="${P.sun}" opacity=".18"/>
 <polygon points="${ridge(r,W,H*.55,H*.28,false)}" fill="${P.b}" opacity=".85"/>
 <polygon points="${ridge(r,W,H*.66,H*.42,true)}" fill="url(#${id}f)"/>
 <polygon points="${ridge(r,W,H*.66,H*.12,false)}" fill="#fff" opacity=".25"/>
 <path d="M0,${H*.74} C${W*.3},${H*.66} ${W*.65},${H*.8} ${W},${H*.7} V${H} H0Z" fill="url(#${id}n)"/>
 ${pines}
 <path d="M${W*.38},${H*.72} c30,40 -40,60 10,100 s-30,60 0,90" stroke="${night?"#9aa1d8":"#b9c8dd"}" stroke-width="2.5" fill="none" stroke-dasharray="6 5"/>
 <path d="M${W*.44},${H*.72} c30,40 -40,60 10,100 s-30,60 0,90" stroke="${night?"#9aa1d8":"#b9c8dd"}" stroke-width="2.5" fill="none" stroke-dasharray="6 5"/>
 </svg>`}

/* ---------- state ---------- */
let db=null,user=null,ME="me",mode="local",admin=false,readOnly=false,view="list",filter="all",openId=null,kind="ski",cap=8;
const S={tours:{},signups:{},invites:{}};
const NAMES={me:"Du",p1:"Giulia",p2:"Matthias",p3:"Sofia",p4:"Lukas",p5:"Chiara",p6:"Jonas",p7:"Elena",p8:"Thomas"};
const today=new Date().toISOString().slice(0,10);
const addDays=n=>{const d=new Date();d.setDate(d.getDate()+n);return d.toISOString().slice(0,10)};
function demo(){const T=(id,o)=>S.tours[id]={id,demo:true,at:Date.now(),...o};
 T("d1",{kind:"ski",title:"Sella Ronda – Orange Runde",area:"Gröden / Seiser Alm",route:"Im Uhrzeigersinn",date:addDays(7),time:"08:30",meet:"Talstation Ciampinoi, Wolkenstein",level:"red",cap:8,note:"Mittag auf einer Hütte am Pordoijoch. Sellaronda-Ticket reicht nicht – Dolomiti Superski Pass nötig.",host:"p1"});
 T("d2",{kind:"tour",title:"Skitour Fanes bei Sonnenaufgang",area:"Alta Badia",route:"Fanes-Hochebene",date:addDays(10),time:"06:00",meet:"Parkplatz Pederü",level:"blue",cap:6,hm:900,note:"LVS-Check am Parkplatz.",host:"p2"});
 T("d3",{kind:"ski",title:"Marmolada Gletscherabfahrt",area:"Arabba / Marmolada",route:"La Bellunese",date:addDays(14),time:"09:00",meet:"Malga Ciapela, Talstation",level:"black",cap:8,note:"",host:"p3"});
 const add=(t,u,i)=>S.signups[t+"__"+u]={id:t+"__"+u,tour:t,uid:u,at:i};
 ["p1","p4","p5"].forEach((u,i)=>add("d1",u,i));["p2","p6","p7","p8","me"].forEach((u,i)=>add("d2",u,i));["p3","p1","p2","p4","p5","p6","p7","p8"].forEach((u,i)=>add("d3",u,i));
 S.invites["d1__me"]={id:"d1__me",tour:"d1",to:"me",from:"p1",at:1}}
const nm=id=>id===ME?"Du":(NAMES[id]||"Jemand");
const pending=new Set();
async function names(ids){if(mode!=="db"||!user)return;const need=[...new Set(ids)].filter(i=>i&&!NAMES[i]&&!pending.has(i));if(!need.length)return;need.forEach(i=>pending.add(i));
 try{const ps=await user.profiles(need);let ch=false;for(const i of need){const n=ps?.[i]?.name;if(n){NAMES[i]=n;ch=true}}if(ch)render()}catch(e){}}

const members=t=>Object.values(S.signups).filter(s=>s.tour===t.id).sort((a,b)=>(a.at||0)-(b.at||0));
function seats(t){const m=members(t),c=Math.min(8,t.cap||8);return{conf:m.slice(0,c),wait:m.slice(c),cap:c,full:m.length>=c,mine:m.find(s=>s.uid===ME)}}
const fmt=d=>{const x=new Date(d+"T12:00");return isNaN(x)?{d:"?",m:""}:{d:x.getDate(),m:x.toLocaleDateString("de-DE",{weekday:"short",month:"short"})}};
const longDate=d=>{const x=new Date(d+"T12:00");return isNaN(x)?d:x.toLocaleDateString("de-DE",{weekday:"long",day:"numeric",month:"long",year:"numeric"})};
const lvl=(k,l)=>(LV[k==="tour"?"tour":"ski"].find(x=>x[0]===l)||LV.ski[0]);
const palOf=t=>t.kind==="tour"?(t.time&&t.time<"07:00"?"dawn":"dusk"):["day","dawn","day","dusk"][hash(t.id)%4];

/* ---------- render ---------- */
function cardHTML(t,preview){const s=seats(t),f=fmt(t.date),L=lvl(t.kind,t.level),past=t.date<today;
 const dots=Array.from({length:8},(_,i)=>i>=s.cap?'<i class="x"></i>':`<i class="${s.conf[i]?(s.conf[i].uid===ME?"me":"on"):""}"></i>`).join("");
 const left=s.cap-s.conf.length;
 return `<article class="card${past?" past":""}" ${preview?"":`data-open="${esc(t.id)}" tabindex="0"`}>
 <div class="strip">${scene(hash(t.area+t.id),palOf(t),600,150)}<span class="kind">${t.kind==="tour"?"Skitour":"Skifahren"}</span>${t.demo?'<span class="demo">Beispiel</span>':""}${s.full?'<span class="stamp">SOLD OUT</span>':""}</div>
 <div class="cbody"><div class="date"><b>${esc(f.d)}</b><span>${esc(f.m)}</span></div>
 <h3>${esc(t.title||"Neue Gruppe")}</h3>
 <div class="meta">${esc(t.area)}${t.route?" · "+esc(t.route):""}</div>
 <div class="row" style="gap:12px"><span class="lvl"><i style="background:${L[2]}"></i>${esc(L[1])}</span><span class="meta">${esc(t.time||"")}${t.hm?" · ↑ "+esc(t.hm)+" hm":""}</span></div>
 <div class="seatsrow"><div class="seats" aria-label="${s.conf.length} von ${s.cap} Plätzen belegt">${dots}</div>
 <span class="free">${s.full?(s.wait.length?`Warteliste: ${s.wait.length}`:"Ausgebucht"):`${left} ${left===1?"Platz":"Plätze"} frei`}</span></div></div></article>`}

function render(){
 const all=Object.values(S.tours).sort((a,b)=>((a.date<today)-(b.date<today))||String(a.date).localeCompare(b.date));
 const list=all.filter(t=>{const s=seats(t);return filter==="all"||(filter==="free"?!s.full&&t.date>=today:filter==="mine"?(s.mine||t.host===ME):t.kind===filter)});
 const g=$("#grid");
 g.innerHTML=list.length?list.map(t=>cardHTML(t)).join(""):`<div class="empty" style="grid-column:1/-1"><h3 style="color:var(--ink);margin-bottom:6px">${all.length?"Nichts für diesen Filter":"Noch keine Gruppe unterwegs"}</h3><p style="margin:0 0 14px">Mach den Anfang: ein Skitag oder eine Skitour für bis zu 8 Leute.</p><button class="btn b-rose" data-go="plan">Gruppe planen</button></div>`;
 const inv=Object.values(S.invites).filter(i=>i.to===ME&&S.tours[i.tour]);
 const ic=$("#invc");ic.hidden=!inv.length;ic.textContent=inv.length;
 $("#invlist").innerHTML=inv.length?inv.map(i=>{const t=S.tours[i.tour],s=seats(t);return `<div class="invc"><div class="t"><b>${esc(nm(i.from))}</b> lädt dich ein: <b>${esc(t.title)}</b><div class="meta">${esc(longDate(t.date))} · ${esc(t.area)} · ${s.full?"ausgebucht, Warteliste möglich":`${s.cap-s.conf.length} frei`}</div></div>
  <div class="row"><button class="btn b-soft" data-open="${esc(t.id)}">Ansehen</button><button class="btn b-rose" data-acc="${esc(i.id)}" ${readOnly?"disabled":""}>${s.mine?"Schon dabei":s.full?"Auf Warteliste":"Zusagen"}</button><button class="btn b-ghost" data-dec="${esc(i.id)}" ${readOnly?"disabled":""}>Ablehnen</button></div></div>`}).join(""):`<div class="empty">Keine offenen Einladungen. Wenn dich jemand in eine Gruppe einlädt, siehst du es hier.</div>`;
 if(openId)renderModal();
 renderPreview();
 const ids=[];all.forEach(t=>{ids.push(t.host);members(t).forEach(m=>ids.push(m.uid))});inv.forEach(i=>ids.push(i.from));Object.values(S.invites).forEach(i=>ids.push(i.to));names(ids)}

function renderModal(){const t=S.tours[openId];if(!t){closeModal();return}
 const s=seats(t),L=lvl(t.kind,t.level),isHost=t.host===ME||admin,f=fmt(t.date);
 const seatH=Array.from({length:s.cap},(_,i)=>{const m=s.conf[i];if(!m)return `<div class="seat"><span class="meta">Platz ${i+1} frei</span></div>`;const n=m.guest?m.guest+" (Gast)":nm(m.uid);
  return `<div class="seat on${m.uid===ME?" me":""}"><span class="av">${esc((m.guest||nm(m.uid)).slice(0,1).toUpperCase())}</span><span title="${esc(n)}">${esc(n)}${m.uid===t.host?" ★":""}</span>${isHost&&m.uid!==t.host&&!readOnly?`<button class="rm" data-rm="${esc(m.id)}" aria-label="Entfernen">×</button>`:""}</div>`}).join("");
 const invited=Object.values(S.invites).filter(i=>i.tour===t.id);
 $("#modal").innerHTML=`<div class="mhead">${scene(hash(t.area+t.id),palOf(t),800,220,true)}<button class="x" id="mx" aria-label="Schließen">×</button><h2 id="mt">${esc(t.title)}</h2>${s.full?'<span class="stamp" style="bottom:auto;top:66px;right:16px">SOLD OUT</span>':""}</div>
 <div class="mbody">
  <div class="facts"><div><small>Wann</small><b>${esc(longDate(t.date))}</b>${t.time?` · ${esc(t.time)}`:""}</div><div><small>${t.kind==="tour"?"Skitour":"Skigebiet"}</small><b>${esc(t.area)}</b>${t.route?`<br>${esc(t.route)}`:""}</div>
  <div><small>Treffpunkt</small><b>${esc(t.meet||"wird noch bekanntgegeben")}</b></div><div><small>Niveau</small><span class="lvl"><i style="background:${L[2]}"></i>${esc(L[1])}</span>${t.hm?`<br>↑ ${esc(t.hm)} hm`:""}</div></div>
  ${t.note?`<p style="margin:0;white-space:pre-line">${esc(t.note)}</p>`:""}
  ${t.kind==="tour"?`<div class="warn">LVS, Schaufel, Sonde für alle. Lawinenbericht am Vorabend prüfen: <a href="https://lawinen.report" target="_blank" rel="noopener">lawinen.report</a></div>`:""}
  <div><div class="row" style="justify-content:space-between;margin-bottom:8px"><h3>Die Gondel · ${s.conf.length}/${s.cap}</h3><span class="meta">Organisiert von ${esc(nm(t.host))}${t.demo?" · Beispiel":""}</span></div><div class="big8">${seatH}</div>
  ${s.wait.length?`<p class="meta" style="margin:10px 0 0">Warteliste: ${s.wait.map(w=>esc(w.guest||nm(w.uid))).join(", ")}</p>`:""}</div>
  <div class="row">${s.mine?`<button class="btn b-ink" id="leave" ${readOnly?"disabled":""}>${s.conf.includes(s.mine)?"Abmelden":"Von Warteliste nehmen"}</button>`:`<button class="btn b-rose" id="join" ${readOnly?"disabled":""}>${s.full?"Auf die Warteliste":"Anmelden · Platz "+(s.conf.length+1)}</button>`}
   <button class="btn b-soft" id="copy">Einladungstext kopieren</button>${isHost&&!readOnly?`<button class="btn b-ghost" id="del" style="margin-left:auto">Gruppe löschen</button>`:""}</div>
  <div class="box"><h3>Freunde einladen</h3>
   <div class="row"><input id="q" placeholder="Name suchen …" style="flex:1 1 200px" autocomplete="off"><span class="meta">${invited.length?"Eingeladen: "+invited.map(i=>esc(nm(i.to))).join(", "):""}</span></div>
   <div class="hits" id="hits"></div>
   ${isHost&&!readOnly?`<form id="gform" class="row" style="gap:8px"><input id="gname" maxlength="40" placeholder="Gast ohne App hinzufügen" style="flex:1 1 200px"><button class="btn b-soft" ${s.full?"disabled":""}>Gast eintragen</button></form>`:""}
  </div>
  <div class="row" id="delask" hidden><span>Gruppe wirklich löschen? Das kann nicht rückgängig gemacht werden.</span><button class="btn b-rose" id="delyes">Ja, löschen</button><button class="btn b-soft" id="delno">Abbrechen</button></div>
 </div>`;
 bindModal(t)}

function bindModal(t){
 $("#mx").onclick=closeModal;
 const j=$("#join");if(j)j.onclick=()=>join(t.id);
 const l=$("#leave");if(l)l.onclick=()=>{const m=seats(t).mine;if(m)del("signups",m.id).then(()=>toast("Abgemeldet"))};
 $("#copy").onclick=async()=>{const s=seats(t);const txt=`⛷ ${t.title}\n${longDate(t.date)}${t.time?", "+t.time:""} · ${t.area}${t.meet?"\nTreffpunkt: "+t.meet:""}\n${s.full?"Ausgebucht, Warteliste offen":(s.cap-s.conf.length)+" von "+s.cap+" Plätzen frei"} – melde dich in OTTO unter „Gruppen“ an.`;
  try{await navigator.clipboard.writeText(txt);toast("Einladungstext kopiert")}catch(e){toast("Kopieren nicht möglich")}};
 const d=$("#del");if(d)d.onclick=()=>{$("#delask").hidden=false};
 const dn=$("#delno");if(dn)dn.onclick=()=>{$("#delask").hidden=true};
 const dy=$("#delyes");if(dy)dy.onclick=async()=>{const id=t.id;closeModal();for(const s of members(t))await del("signups",s.id);for(const i of Object.values(S.invites).filter(i=>i.tour===id))await del("invites",i.id);await del("tours",id);toast("Gruppe gelöscht")};
 $$("[data-rm]").forEach(b=>b.onclick=()=>del("signups",b.dataset.rm));
 const gf=$("#gform");if(gf)gf.onsubmit=async e=>{e.preventDefault();const n=$("#gname").value.trim();if(!n)return;const id=t.id+"__g"+Math.random().toString(36).slice(2,8);await put("signups",id,{tour:t.id,uid:null,guest:n,by:ME,at:Date.now()});toast(n+" eingetragen")};
 const q=$("#q");let tm;q.onfocus=()=>search(t,"");q.oninput=()=>{clearTimeout(tm);tm=setTimeout(()=>search(t,q.value.trim()),250)}}

async function search(t,qs){const box=$("#hits");if(!box)return;let hits=[];
 if(mode==="db"&&user){try{const r=await user.search(qs);hits=(Array.isArray(r)?r:(r?.results||r?.hits||[])).map(h=>({id:h.id,name:h.name||""}))}catch(e){hits=[]}}
 else hits=Object.entries(NAMES).filter(([i,n])=>i!=="me"&&n.toLowerCase().includes(qs.toLowerCase())).map(([id,name])=>({id,name}));
 hits.forEach(h=>{if(h.name)NAMES[h.id]=h.name});
 const s=seats(t);hits=hits.filter(h=>h.id!==ME).slice(0,6);
 box.innerHTML=hits.length?hits.map(h=>{const inG=members(t).some(m=>m.uid===h.id),inv=S.invites[t.id+"__"+h.id];
  return `<div class="hit"><span class="av">${esc((h.name||"?").slice(0,1).toUpperCase())}</span><span>${esc(h.name||"Jemand")}</span><button class="btn b-soft" data-inv="${esc(h.id)}" ${inG||inv||readOnly?"disabled":""}>${inG?"Dabei":inv?"Eingeladen":"Einladen"}</button></div>`}).join(""):`<p class="meta" style="margin:0">${mode==="db"?"Niemand gefunden. Teile die Seite über „Teilen“ mit deinen Freunden, dann tauchen sie hier auf.":"Keine Treffer."}</p>`;
 box.querySelectorAll("[data-inv]").forEach(b=>b.onclick=async()=>{b.disabled=true;await put("invites",t.id+"__"+b.dataset.inv,{tour:t.id,to:b.dataset.inv,from:ME,at:Date.now()});toast("Einladung verschickt");search(t,$("#q")?.value.trim()||"")})}

async function join(tid){const t=S.tours[tid];if(!t)return;const s=seats(t);if(s.mine)return;
 await put("signups",tid+"__"+ME,{tour:tid,uid:ME,guest:null,by:ME,at:Date.now()});
 const inv=S.invites[tid+"__"+ME];if(inv)await del("invites",inv.id);
 toast(s.full?"Du stehst auf der Warteliste":"Angemeldet – bis auf der Piste!")}

function openModal(id){if(!S.tours[id])return;openId=id;$("#ov").classList.add("open");renderModal();try{history.replaceState(null,"","#t-"+id.replace(/[^A-Za-z0-9-]/g,""))}catch(e){}setTimeout(()=>$("#mx")?.focus(),30)}
function closeModal(){openId=null;$("#ov").classList.remove("open");try{history.replaceState(null,""," ")}catch(e){}}

/* ---------- writes ---------- */
const LS_KEY="otto-dolomiti-v1";let persist=false;
function save(){if(!persist)return;try{localStorage.setItem(LS_KEY,JSON.stringify(S))}catch(e){}}
async function put(col,id,obj){if(mode!=="db"){S[col][id]={id,...obj};save();render();return}
 try{await db.collection(col).doc(id).set(obj)}catch(e){fail(e)}}
async function del(col,id){if(mode!=="db"){delete S[col][id];save();render();return}
 try{await db.collection(col).doc(id).delete()}catch(e){fail(e)}}
function fail(e){if(e?.code==="invalid_argument"){readOnly=true;toast("Du kannst hier nur lesen. Der Besitzer muss dich als Mitwirkende/r freigeben.");render()}else if(e?.code==="quota_exceeded")toast("Speicher voll – bitte alte Gruppen löschen.");else toast("Hat nicht geklappt, bitte nochmal versuchen.")}
let tt;function toast(m){const t=$("#toast");t.textContent=m;t.classList.add("show");clearTimeout(tt);tt=setTimeout(()=>t.classList.remove("show"),2600)}

/* ---------- plan form ---------- */
$("#f-area").innerHTML=AREAS.map(a=>`<option>${esc(a)}</option>`).join("");
$("#f-date").min=today;$("#f-date").value=addDays(7);
function setKind(k){kind=k;$$(".seg button").forEach(b=>b.setAttribute("aria-pressed",b.dataset.kind===k));
 $("#f-level").innerHTML=LV[k].map(l=>`<option value="${l[0]}">${esc(l[1])}</option>`).join("");
 $("#hmwrap").hidden=k!=="tour";$("#tourwarn").hidden=k!=="tour";$("#ptitle").textContent=k==="tour"?"Skitour einladen":"Skitag organisieren";renderPreview()}
function setCap(c){cap=c;$("#capsel").innerHTML=[2,3,4,5,6,7,8].map(n=>`<button type="button" data-cap="${n}" aria-pressed="${n===cap}">${n}</button>`).join("");renderPreview()}
$("#capsel").onclick=e=>{const b=e.target.closest("[data-cap]");if(b)setCap(+b.dataset.cap)};
$$(".seg button").forEach(b=>b.onclick=()=>setKind(b.dataset.kind));
function draft(){return{id:"preview",kind,title:$("#f-title").value.trim()||(kind==="tour"?"Deine Skitour":"Dein Skitag"),area:$("#f-area").value,route:$("#f-route").value.trim(),date:$("#f-date").value,time:$("#f-time").value,meet:$("#f-meet").value.trim(),level:$("#f-level").value,cap,hm:kind==="tour"?(+$("#f-hm").value||0):0,note:$("#f-note").value.trim(),host:ME}}
function renderPreview(){const d=draft();S.signups.__pv={id:"__pv",tour:"preview",uid:ME,at:0};$("#pv").innerHTML=cardHTML(d,true);delete S.signups.__pv}
$("#form").oninput=renderPreview;
$("#form").onsubmit=async e=>{e.preventDefault();const d=draft();
 if(!$("#f-title").value.trim()){$("#ferr").textContent="Bitte gib einen Titel ein.";$("#f-title").focus();return}
 if(!d.date||d.date<today){$("#ferr").textContent="Bitte wähle ein Datum ab heute.";return}
 $("#ferr").textContent="";if(readOnly){toast("Nur Lesezugriff");return}
 $("#fsub").disabled=true;const id="t"+Date.now().toString(36)+Math.random().toString(36).slice(2,6);const {id:_,...body}=d;
 await put("tours",id,{...body,at:Date.now()});await put("signups",id+"__"+ME,{tour:id,uid:ME,guest:null,by:ME,at:Date.now()});
 $("#fsub").disabled=false;$("#form").reset();$("#f-date").value=addDays(7);$("#f-time").value="08:30";setKind(kind);setCap(8);
 show("list");toast("Gruppe erstellt – jetzt Freunde einladen!");setTimeout(()=>openModal(id),250)};
function prefill(sl){setKind(sl.k);$("#f-title").value=sl.t;$("#f-area").value=AREAS[sl.a];$("#f-route").value=sl.r;$("#f-level").value=sl.lv;if(sl.k==="tour")$("#f-time").value=sl.p==="night"?"18:00":"07:00";renderPreview();show("plan")}

/* ---------- views ---------- */
function show(v){if(v==="slides"){$("#v-slides").scrollIntoView({behavior:"smooth"});return}
 view=v;["list","plan","inv"].forEach(x=>$("#v-"+x).hidden=x!==v);$$(".nav button").forEach(b=>b.setAttribute("aria-current",b.dataset.v===v));
 $("#v-"+v).scrollIntoView({behavior:"smooth",block:"start"})}
$$(".nav button").forEach(b=>b.onclick=()=>show(b.dataset.v));
document.addEventListener("click",e=>{const g=e.target.closest("[data-go]");if(g){if(g.dataset.k)setKind(g.dataset.k);show(g.dataset.go);return}
 const o=e.target.closest("[data-open]");if(o){openModal(o.dataset.open);return}
 const a=e.target.closest("[data-acc]");if(a){const i=S.invites[a.dataset.acc];if(i)join(i.tour);return}
 const d=e.target.closest("[data-dec]");if(d){del("invites",d.dataset.dec).then(()=>toast("Einladung abgelehnt"));return}
 const s=e.target.closest("[data-slide]");if(s){prefill(SLIDES[+s.dataset.slide])}});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&openId)closeModal();if(e.key==="Enter"&&e.target.matches?.(".card[data-open]"))openModal(e.target.dataset.open)});
$("#ov").onclick=e=>{if(e.target.id==="ov")closeModal()};
$("#chips").onclick=e=>{const b=e.target.closest("[data-f]");if(!b)return;filter=b.dataset.f;$$("#chips button").forEach(x=>x.setAttribute("aria-pressed",x===b));render()};

/* ---------- hero + slides ---------- */
const hero=$("#hero");hero.insertAdjacentHTML("afterbegin",scene(20261205,"dawn",1600,600,true));
$("#scroller").innerHTML=SLIDES.map((s,i)=>`<article class="slide">${scene(hash(s.t),s.p,900,560,true)}<span class="tag">${s.k==="tour"?"Skitour":"Skifahren"} · ${esc(AREAS[s.a])}</span><div class="sc"><h3>${esc(s.t)}</h3><p>${esc(s.d)}</p><button class="btn b-rose" data-slide="${i}">Mit Gruppe planen</button></div></article>`).join("");
$("#areas").innerHTML=AREAS.map(a=>`<span>${esc(a)}</span>`).join("")+`<span style="border:0;background:none;color:var(--mut)">12 Gebiete, ein Skipass</span>`;
const sc=$("#scroller");const step=d=>{const w=sc.querySelector(".slide").getBoundingClientRect().width+18;sc.scrollTo({left:sc.scrollLeft+d*w,behavior:"smooth"})};
$("#prev").onclick=()=>step(-1);$("#next").onclick=()=>step(1);sc.addEventListener("keydown",e=>{if(e.key==="ArrowRight")step(1);if(e.key==="ArrowLeft")step(-1)});

setKind("ski");setCap(8);render();

/* ---------- boot ---------- */
(async()=>{try{db=await window.claude?.use?.("db");user=await window.claude?.use?.("user")}catch(e){db=null}
 if(!db){let saved=null;try{saved=JSON.parse(localStorage.getItem(LS_KEY)||"null")}catch(e){}
  if(saved&&saved.tours){S.tours=saved.tours||{};S.signups=saved.signups||{};S.invites=saved.invites||{}}else demo();
  persist=true;$("#mode").innerHTML='Lokaler Modus: Daten werden nur in diesem Browser gespeichert. <button class="btn b-soft" id="reset" style="min-height:36px;margin-left:8px">Beispieldaten zurücksetzen</button>';
  $("#reset").onclick=()=>{try{localStorage.removeItem(LS_KEY)}catch(e){}S.tours={};S.signups={};S.invites={};demo();save();render();toast("Zurückgesetzt")};
  render();return}
 mode="db";try{ME=(await user?.id())||"anon";admin=!!(await user?.canEdit())||!!(await user?.isOwner());const w=await user?.can?.("data.write");if(w===false)readOnly=true}catch(e){}
 NAMES[ME]="Du";$("#mode").textContent="Live: Alle, mit denen du diese Seite teilst, sehen Gruppen und Anmeldungen in Echtzeit.";
 const timer=setTimeout(()=>{$("#mode").textContent="Gruppen können gerade nicht geladen werden – Verbindung prüfen."},10000);
 let first={tours:0,signups:0,invites:0};
 for(const col of ["tours","signups","invites"]){db.collection(col).onSnapshot(snap=>{const m={};snap.docs.forEach(d=>{m[d.id]={...d.data(),id:d.id}});S[col]=m;
   if(!snap.metadata.fromCache){first[col]=1;if(first.tours&&first.signups&&first.invites)clearTimeout(timer)}render();
   if(col==="tours"&&!openId){const h=location.hash.match(/^#t-(.+)/);if(h&&S.tours[h[1]])openModal(h[1])}},
  err=>{clearTimeout(timer);$("#mode").textContent="Verbindung unterbrochen – Seite später neu öffnen."})}
})();
}

/* Offline-Unterstützung (PWA) */
if("serviceWorker" in navigator&&location.protocol==="https:"){addEventListener("load",()=>navigator.serviceWorker.register("sw.js").catch(()=>{}))}

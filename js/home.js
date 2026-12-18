/* Home screen: hero, rows of game cards, per-game art. Edit ART to change an illustration. */
/* Per row: [card top, card bottom, ink (line art), title text]. */
const HM_C={g:["#A6E8BA","#74D294","#1F6B3E","#10361F"],b:["#9CC4FF","#5E9FF2","#1D4E9E","#0E2A58"],n:["#E6DAC2","#CFBF9C","#6B5A3A","#2D2514"],o:["#F7C58A","#F0A25F","#8A4A1C","#3A1F0A"],y:["#F8E08A","#F1CB5A","#7E5F0E","#33270A"],r:["#F9B9D0","#F28DB1","#9B2A5C","#45102A"]};
function hmMix(a,b,t){const p=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),x=p(a),y=p(b);return"#"+x.map((v,i)=>Math.round(v+(y[i]-v)*t).toString(16).padStart(2,"0")).join("")}
function hmVars(c,i){const sh=[0,.12,.06][i%3],t=hmMix(c[0],"#ffffff",sh),b=hmMix(c[1],"#ffffff",sh);
return`--ink:${c[2]};--mid:${hmMix(b,c[2],.22)};--bgc:${b};--txt:${c[3]};--bd:${hmMix(b,c[2],.25)};background:linear-gradient(180deg,${t},${b})`}
/* Generated thumbnails: the title is part of the image, so these cards show no text. bg = letterbox colour for the hero. */
const THUMB={};
Object.entries({
"#479139":"five brain feud gk flag jeo",
"#4D9D3E":"lyric word artist show",
"#4197AA":"charades imp heads murder likely wyr wrong",
"#A58B36":"love deep",
"#A03E8E":"fast mafia song whoami chain",
"#A94195":"guilty hint tabuu twit",
"#AA5425":"truth never bomb shot",
}).forEach(([bg,ids])=>ids.split(" ").forEach(k=>THUMB[k]={src:`img/${k==="imp"?"imposter":k}.webp`,bg}));
THUMB.imp.d="Find out who’s bluffing";
const HM_USER='<svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="12" cy="7" r="5"/><path d="M3 22c0-5 4-8 9-8s9 3 9 8z"/></svg>';
function hmPlayers(id){const m=INFO[id]&&String(INFO[id].p).match(/\d+/);return m?m[0]:"1"}
function hmCard(id,k,i){const m=hmItem(id),t=THUMB[id],d=(t&&t.d)||m.s,
tile=t?`<span class="gc gi" style="background:${t.bg}"><img src="${t.src}" alt="" loading="lazy" decoding="async"></span>`:`<span class="gc" style="${hmVars(HM_C[k],i)}"><span class="gn">${esc(m.n)}</span><svg class="ga" viewBox="0 0 200 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">${ART[id]||""}</svg></span>`;
return `<button class="gk" onclick="${m.go}" aria-label="${esc(m.n+". "+d)}">${tile}<span class="gr"><span class="gd">${esc(d)}</span><span class="gp">${HM_USER}${hmPlayers(id)}+</span></span></button>`}
function hmHero(d,dm,ds){const t=THUMB[d.id];
if(t)return `<section class="hm-hero hi" style="background:${t.bg};--txt:#222"><img src="${t.src}" alt="${esc(dm.n)}" decoding="async"><span class="gb gb-top">Game of the day</span><button class="hm-play" onclick="${dm.go}">Play Game</button></section>`;
return `<section class="hm-hero" style="${hmVars(d.c,0)}"><span class="gb gb-top">Game of the day</span><svg class="ga ha" viewBox="0 0 200 150" preserveAspectRatio="xMidYMid meet" aria-hidden="true">${ART[d.id]||""}</svg><h2>${esc(dm.n)}</h2><p>${esc(ds)}</p><button class="hm-play" onclick="${dm.go}">Play Game</button></section>`}
function hmItem(id){
if(CATS[id])return{n:CATS[id].n,s:best(id)?"Best "+best(id):CATS[id].s,go:`start('${id}')`};
if(id==="daily")return{n:"Daily Challenge",s:"Same 5 for everyone",go:"start('daily')"};
if(id==="mix")return{n:"Quick Mix",s:"Surprise me",go:"start('mix')"};
return{n:PG[id].n,s:PG[id].s,go:`info('${id}')`}}
function hmSections(){const by=t=>Object.keys(PG).filter(k=>INFO[k]&&INFO[k].t.split(" ").includes(t));
return[["Featured games","g",["daily","mix","imp","wyr","charades"]],["Trivia games","b",["show","artist","lyric","tf","word","gk","flag","pic","brain","feud","song","five","fast","jeo"]],["Party games","n",by("party")],["Drinking games (18+)","o",by("drink")],["Family favorites","y",by("family")],["Date night","r",by("date")],["18+ & Spicy games","s",by("spicy")]]}
function hmDaily(){const ids=[...Object.keys(CATS),...Object.keys(PG).filter(k=>!k.startsWith("sx"))],h=hash(new Date().toDateString()),f=["g","b","o","r","y"][h%5];
return{id:ids[h%ids.length],c:HM_C[f]}}
function hmNext(b){const r=b.parentNode.querySelector(".hm-row"),end=r.scrollLeft+r.clientWidth>=r.scrollWidth-4;
r.scrollTo({left:end?0:r.scrollLeft+r.clientWidth*.8,behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"})}
const HM_FIRE='<svg width="21" height="21" viewBox="0 0 21 21" aria-hidden="true"><path d="M10.5 1.2c.5 3.2 4.2 4.7 4.8 8.6.6 4-1.7 8.4-4.8 9.9-3.4-.7-5.8-4.5-5.1-8.3.4-2.2 2-3.2 2.8-5.1.6 1.1.9 1.8 1.4 2.6-.1-1.9-.4-4.7.4-7.7z" fill="#FC742B" stroke="#000"/><path d="M10.5 11.5c1.6 1.3 2.6 2.6 2.2 4.4-.4 1.7-2 2.6-2.2 2.6s-2-1-2.2-2.6c-.2-1.8.9-3 2.2-4.4z" fill="#E6BE39"/></svg>';
const HM_CARET='<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M6 3l5 5-5 5" fill="none" stroke="#000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
function homeX(){
const d=hmDaily(),dm=hmItem(d.id),ds=CATS[d.id]?CATS[d.id].s:dm.s;
return `<div class="hm"><svg width="0" height="0" style="position:absolute" aria-hidden="true"><filter id="wob" x="-3%" y="-3%" width="106%" height="106%"><feTurbulence type="fractalNoise" baseFrequency=".04" numOctaves="2" seed="4" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="3"/></filter></svg><header class="hm-top"><span class="hm-logo">TRIVIA</span><button class="hm-gear" onclick="openSettings()" aria-label="Settings"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M19.4 13a7.5 7.5 0 0 0 0-2l2.1-1.6a.5.5 0 0 0 .1-.6l-2-3.4a.5.5 0 0 0-.6-.2l-2.5 1a7.400 7.400 0 0 0-1.700-1l-.4-2.600a.5.5 0 0 0-.5-.4h-4a.5.5 0 0 0-.5.4l-.4 2.600a7.400 7.400 0 0 0-1.700 1l-2.500-1a.5.5 0 0 0-.6.2l-2 3.400a.5.5 0 0 0 .1.6L4.600 11a7.500 7.500 0 0 0 0 2l-2.100 1.600a.5.5 0 0 0-.1.6l2 3.400c.1.2.4.3.6.2l2.500-1c.5.4 1.100.7 1.700 1l.4 2.600c0 .2.3.4.5.4h4c.2 0 .5-.2.5-.4l.4-2.600c.6-.3 1.200-.6 1.700-1l2.500 1c.2.1.5 0 .6-.2l2-3.400a.5.5 0 0 0-.1-.6zM12 15.500a3.500 3.500 0 1 1 0-7 3.500 3.500 0 0 1 0 7z"/></svg></button></header>${hmHero(d,dm,ds)}<main class="hm-main">${hmSections().filter(s=>s[2].length).map(([t,k,ids])=>`<section class="hm-sec"><button class="hm-h" onclick="hmNext(this)" aria-label="${t}, scroll for more">${HM_FIRE}<span>${t}</span>${HM_CARET}</button><div class="hm-row">${ids.map((id,i)=>{return hmCard(id,k,i)}).join("")}</div></section>`).join("")}</main></div>`}

/* Settings screen (old lavender style, like Setup) */
function openSettings(){view="settings";render();window.scrollTo(0,0)}
function settingsX(){return `<div class="top"><button class="link" onclick="home_()">Back</button></div><div class="sheet"><h1 style="margin:0">Settings</h1><button class="pill" onclick="hmReset(this)">Reset best scores</button><button class="pill" onclick="hmRefresh(this)">Refresh app (get the latest version)</button><p class="sm" style="margin:0">Best scores are stored on this device only.</p></div>`}
V.settings=settingsX;
function hmReset(b){if(b.dataset.c){try{Object.keys(localStorage).filter(k=>k.startsWith("tq:")).forEach(k=>localStorage.removeItem(k))}catch(e){}b.textContent="Best scores cleared";b.disabled=true}else{b.dataset.c=1;b.textContent="Tap again to clear all best scores"}}
async function hmRefresh(b){b.textContent="Refreshing…";try{const r=await navigator.serviceWorker.getRegistrations();await Promise.all(r.map(x=>x.unregister()));const k=await caches.keys();await Promise.all(k.map(x=>caches.delete(x)))}catch(e){}location.reload()}
delete PG.fake;delete INFO.fake;
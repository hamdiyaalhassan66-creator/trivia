/* Home screen: hero, rows of game cards, per-game art. Edit ART to change an illustration. */
/* Per row: [card top, card bottom, ink (line art), title text]. */
const HM_C={g:["#A6E8BA","#74D294","#1F6B3E","#10361F"],b:["#9CC4FF","#5E9FF2","#1D4E9E","#0E2A58"],n:["#E6DAC2","#CFBF9C","#6B5A3A","#2D2514"],o:["#F7C58A","#F0A25F","#8A4A1C","#3A1F0A"],y:["#F8E08A","#F1CB5A","#7E5F0E","#33270A"],r:["#F9B9D0","#F28DB1","#9B2A5C","#45102A"]};
function hmMix(a,b,t){const p=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),x=p(a),y=p(b);return"#"+x.map((v,i)=>Math.round(v+(y[i]-v)*t).toString(16).padStart(2,"0")).join("")}
function hmVars(c,i){const sh=[0,.12,.06][i%3],t=hmMix(c[0],"#ffffff",sh),b=hmMix(c[1],"#ffffff",sh);
return`--ink:${c[2]};--mid:${hmMix(b,c[2],.22)};--bgc:${b};--txt:${c[3]};--bd:${hmMix(b,c[2],.25)};background:linear-gradient(180deg,${t},${b})`}
function hmItem(id){
if(CATS[id])return{n:CATS[id].n,s:best(id)?"Best "+best(id):CATS[id].s,go:`start('${id}')`};
if(id==="daily")return{n:"Daily Challenge",s:"Same 5 for everyone",go:"start('daily')"};
if(id==="mix")return{n:"Quick Mix",s:"Surprise me",go:"start('mix')"};
return{n:PG[id].n,s:PG[id].s,go:`info('${id}')`}}
function hmSections(){const by=t=>Object.keys(PG).filter(k=>INFO[k]&&INFO[k].t.split(" ").includes(t));
return[["Featured games","g",["daily","mix","imp","wyr","charades","fake"]],["Trivia games","b",["show","artist","tf","word"]],["Party games","n",by("party")],["Drinking games (18+)","o",by("drink")],["Family favorites","y",by("family")],["Date night","r",by("date")]]}
function hmDaily(){const ids=[...Object.keys(CATS),...Object.keys(PG)],h=hash(new Date().toDateString()),f=["g","b","o","r","y"][h%5];
return{id:ids[h%ids.length],c:HM_C[f]}}
function hmNext(b){const r=b.parentNode.querySelector(".hm-row"),end=r.scrollLeft+r.clientWidth>=r.scrollWidth-4;
r.scrollTo({left:end?0:r.scrollLeft+r.clientWidth*.8,behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"})}
const HM_FIRE='<svg width="21" height="21" viewBox="0 0 21 21" aria-hidden="true"><path d="M10.5 1.2c.5 3.2 4.2 4.7 4.8 8.6.6 4-1.7 8.4-4.8 9.9-3.4-.7-5.8-4.5-5.1-8.3.4-2.2 2-3.2 2.8-5.1.6 1.1.9 1.8 1.4 2.6-.1-1.9-.4-4.7.4-7.7z" fill="#FC742B" stroke="#000"/><path d="M10.5 11.5c1.6 1.3 2.6 2.6 2.2 4.4-.4 1.7-2 2.6-2.2 2.6s-2-1-2.2-2.6c-.2-1.8.9-3 2.2-4.4z" fill="#E6BE39"/></svg>';
const HM_CARET='<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M6 3l5 5-5 5" fill="none" stroke="#000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
function homeX(){
const d=hmDaily(),dm=hmItem(d.id),ds=CATS[d.id]?CATS[d.id].s:dm.s;
return `<div class="hm"><svg width="0" height="0" style="position:absolute" aria-hidden="true"><filter id="wob" x="-3%" y="-3%" width="106%" height="106%"><feTurbulence type="fractalNoise" baseFrequency=".04" numOctaves="2" seed="4" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="3"/></filter></svg><header class="hm-hero" style="${hmVars(d.c,0)};background:linear-gradient(180deg,${d.c[0]} 0%,${d.c[1]} 55%,#EDEDED 100%)"><span class="hm-logo">TRIVIA</span><svg class="ga ha" viewBox="0 0 200 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">${ART[d.id]||""}</svg><span class="hm-tag">Game of the day</span><h1>${esc(dm.n)}</h1><p class="hm-sub">${esc(ds)}</p><button class="hm-play" onclick="${dm.go}">Play Game</button></header><main class="hm-main">${hmSections().filter(s=>s[2].length).map(([t,k,ids])=>`<section class="hm-sec"><button class="hm-h" onclick="hmNext(this)" aria-label="${t}, scroll for more">${HM_FIRE}<span>${t}</span>${HM_CARET}</button><div class="hm-row">${ids.map((id,i)=>{const m=hmItem(id);return `<button class="gc" style="${hmVars(HM_C[k],i)}" onclick="${m.go}"><span class="gn">${esc(m.n)}</span><span class="gs">${esc(m.s)}</span><svg class="ga" viewBox="0 0 200 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">${ART[id]||""}</svg></button>`}).join("")}</div></section>`).join("")}</main></div>`}

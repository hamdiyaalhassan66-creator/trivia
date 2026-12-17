/* Home screen: hero, rows of game cards, per-game art. Edit ART to change an illustration. */
const ART={
show:'<rect x="14" y="30" width="72" height="48" rx="12"/><path d="M36 16l14 14 14-14"/><path d="M34 54h.1M50 54h.1M66 54h.1" stroke-width="9"/>',
artist:'<rect x="38" y="12" width="24" height="42" rx="12"/><path d="M26 46v4a24 24 0 0 0 48 0v-4M50 74v14M38 88h24"/>',
tf:'<circle cx="50" cy="50" r="36"/><path d="M50 14v72M24 52l8 8 14-16M58 40l18 18M76 40L58 58"/>',
word:'<rect x="4" y="36" width="11" height="28" rx="3" stroke-width="4"/><rect x="23" y="36" width="11" height="28" rx="3" stroke-width="4" fill="#fff"/><rect x="42" y="36" width="11" height="28" rx="3" stroke-width="4"/><rect x="61" y="36" width="11" height="28" rx="3" stroke-width="4" fill="#fff"/><rect x="80" y="36" width="11" height="28" rx="3" stroke-width="4"/>',
daily:'<rect x="16" y="22" width="68" height="62" rx="12"/><path d="M16 42h68M34 14v14M66 14v14"/><circle cx="50" cy="63" r="8" fill="#fff"/>',
mix:'<path d="M12 34h14c20 0 24 32 44 32h14M74 56l10 10-10 10M12 66h14c20 0 24-32 44-32h14M74 24l10 10-10 10"/>',
truth:'<rect x="10" y="14" width="50" height="36" rx="14"/><path d="M24 50l-2 14 14-14"/><path d="M30 30a6 6 0 1 1 8 6c-2 1-2 3-2 4M36 44h.1"/><rect x="40" y="46" width="50" height="38" rx="14"/><path d="M68 54l-8 12h10l-6 12"/>',
never:'<path stroke-width="9" d="M30 52V30M42 50V20M54 50V20M66 52V30"/><path d="M24 50v12c0 16 12 26 28 26s28-10 28-26V50M76 62l10-8"/>',
wyr:'<path d="M50 88V54M50 54L24 30M50 54l26-24"/><circle cx="24" cy="22" r="10"/><circle cx="76" cy="22" r="10" fill="#fff"/>',
imp:'<circle cx="22" cy="46" r="10" fill="#fff"/><circle cx="50" cy="46" r="10"/><circle cx="78" cy="46" r="10" fill="#fff"/><path d="M8 88a14 14 0 0 1 28 0M36 88a14 14 0 0 1 28 0M64 88a14 14 0 0 1 28 0M38 32h24M43 32l3-14h8l3 14"/>',
chain:'<rect x="8" y="34" width="50" height="32" rx="16" transform="rotate(-20 33 50)"/><rect x="42" y="34" width="50" height="32" rx="16" transform="rotate(-20 67 50)"/>',
charades:'<circle cx="50" cy="20" r="10"/><path d="M50 32v28M24 52l26-10 26-16M50 60L36 88M50 60l14 28"/>',
heads:'<circle cx="50" cy="56" r="32"/><rect x="30" y="20" width="40" height="22" rx="6" fill="#fff"/><path d="M40 60h.1M60 60h.1" stroke-width="8"/><path d="M40 74q10 8 20 0"/>',
whoami:'<circle cx="50" cy="34" r="18"/><path d="M16 90a34 30 0 0 1 68 0M45 30a5 5 0 1 1 7 5c-2 1-2 2-2 4M50 44h.1"/>',
wrong:'<rect x="12" y="16" width="76" height="50" rx="16"/><path d="M30 66l-4 16 20-16M38 30l24 22M62 30L38 52"/>',
likely:'<circle cx="50" cy="24" r="12" fill="#fff"/><circle cx="22" cy="76" r="10"/><circle cx="78" cy="76" r="10"/><path stroke-width="7" d="M28 64l14-20M72 64L58 44"/>',
bomb:'<circle cx="44" cy="60" r="28"/><path d="M60 38q8-10 14-6M82 12v14M75 19h14M77 14l10 10M87 14L77 24M28 58a16 16 0 0 1 10-14"/>',
deep:'<circle cx="50" cy="50" r="36"/><circle cx="50" cy="50" r="22"/><circle cx="50" cy="50" r="8" fill="#fff"/>',
love:'<path d="M50 86C20 64 12 44 24 30a16 16 0 0 1 26 6 16 16 0 0 1 26-6c12 14 4 34-26 56z"/><path transform="translate(60 2) scale(.4)" fill="#fff" d="M50 86C20 64 12 44 24 30a16 16 0 0 1 26 6 16 16 0 0 1 26-6c12 14 4 34-26 56z"/>',
spy:'<path d="M6 50q44-42 88 0-44 42-88 0z"/><circle cx="50" cy="50" r="13" fill="#fff"/>',
murder:'<circle cx="50" cy="50" r="38"/><path d="M34 42h.1" stroke-width="9"/><path d="M56 42q7-7 14 0M32 64q18 14 36-2"/>',
werewolf:'<path d="M60 12a38 38 0 1 0 28 58A32 32 0 0 1 60 12z"/><path d="M22 18v12M16 24h12" />',
fake:'<rect x="10" y="24" width="48" height="60" rx="10"/><path d="M24 54l8 8 14-16"/><rect x="42" y="14" width="48" height="60" rx="10" stroke-dasharray="3 10"/>'
};
/* Four colours per palette: base, highlight, deep, glow. Each row uses one family. */
const HM_P={
g:[["#1FA35B","#4FD6A0","#0C6B55","#C6F08A"],["#27B286","#8CEBC8","#17824F","#E3F7A6"],["#2BA862","#43C8B8","#12705B","#A8E68B"]],
b:[["#1F77E0","#7FB2FF","#5A3FD6","#C9B6FF"],["#2A82E8","#59C2F5","#2C52C9","#B8A6FF"],["#1A6BD6","#8BB8FF","#6C46D9","#E2C8FF"]],
n:[["#5D5950","#8C8576","#3E3A33","#C4B79A"],["#625C52","#9A9382","#44463A","#B9C09A"],["#5A5650","#7F7A6C","#3B3731","#D1BF9A"]],
o:[["#B25827","#F0A25A","#8A3A22","#FFD08A"],["#BC5F2A","#F5B170","#8F4021","#F7C58F"],["#AE4F22","#EE9A5E","#80361E","#FFC78F"]],
y:[["#A98414","#F3D56B","#7A5410","#FFF0A8"],["#B08A1C","#E9C85A","#7F5A12","#FFE79A"],["#A47E16","#F0D064","#765012","#FFF1B0"]],
r:[["#B2275A","#F58BB0","#7A1F5C","#FFC0A0"],["#BA2E66","#F79DBE","#82245E","#FFCBB0"],["#A8245A","#F27FAA","#721C5A","#FFB8A8"]]};
function hmBg(p,i){const a=[[18,12,84,28,42,96],[80,10,16,40,56,100],[30,90,88,50,12,18],[60,8,10,70,90,92]][i%4];
return `radial-gradient(60% 50% at ${a[0]}% ${a[1]}%,${p[1]},transparent 70%),radial-gradient(55% 60% at ${a[2]}% ${a[3]}%,${p[3]}cc,transparent 70%),radial-gradient(70% 55% at ${a[4]}% ${a[5]}%,${p[2]},transparent 72%),${p[0]}`}
function hmItem(id){
if(CATS[id])return{n:CATS[id].n,s:best(id)?"Best "+best(id):CATS[id].s,go:`start('${id}')`};
if(id==="daily")return{n:"Daily Challenge",s:"Same 5 for everyone",go:"start('daily')"};
if(id==="mix")return{n:"Quick Mix",s:"Surprise me",go:"start('mix')"};
return{n:PG[id].n,s:PG[id].s,go:`info('${id}')`}}
function hmSections(){const by=t=>Object.keys(PG).filter(k=>INFO[k]&&INFO[k].t.split(" ").includes(t));
return[["Featured games","g",["daily","mix","imp","wyr","charades","fake"]],["Trivia games","b",["show","artist","tf","word"]],["Party games","n",by("party")],["Drinking games (18+)","o",by("drink")],["Family favorites","y",by("family")],["Date night","r",by("date")]]}
function hmDaily(){const ids=[...Object.keys(CATS),...Object.keys(PG)],h=hash(new Date().toDateString()),f=["g","b","o","r","y"][h%5];
return{id:ids[h%ids.length],p:HM_P[f][0]}}
function hmNext(b){const r=b.parentNode.querySelector(".hm-row"),end=r.scrollLeft+r.clientWidth>=r.scrollWidth-4;
r.scrollTo({left:end?0:r.scrollLeft+r.clientWidth*.8,behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"})}
const HM_FIRE='<svg width="21" height="21" viewBox="0 0 21 21" aria-hidden="true"><path d="M10.5 1.2c.5 3.2 4.2 4.7 4.8 8.6.6 4-1.7 8.4-4.8 9.9-3.4-.7-5.8-4.5-5.1-8.3.4-2.2 2-3.2 2.8-5.1.6 1.1.9 1.8 1.4 2.6-.1-1.9-.4-4.7.4-7.7z" fill="#FC742B" stroke="#000"/><path d="M10.5 11.5c1.6 1.3 2.6 2.6 2.2 4.4-.4 1.7-2 2.6-2.2 2.6s-2-1-2.2-2.6c-.2-1.8.9-3 2.2-4.4z" fill="#E6BE39"/></svg>';
const HM_CARET='<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M6 3l5 5-5 5" fill="none" stroke="#000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
function homeX(){
const d=hmDaily(),dm=hmItem(d.id),ds=CATS[d.id]?CATS[d.id].s:dm.s;
return `<div class="hm"><header class="hm-hero" style="background:linear-gradient(180deg,rgba(237,237,237,0) 50%,#EDEDED 100%),${hmBg(d.p,0)}"><span class="hm-logo">TRIVIA</span><svg class="ga ha" viewBox="0 0 100 100" aria-hidden="true">${ART[d.id]||""}</svg><span class="hm-tag">Game of the day</span><h1>${esc(dm.n)}</h1><p class="hm-sub">${esc(ds)}</p><button class="hm-play" onclick="${dm.go}">Play Game</button></header><main class="hm-main">${hmSections().filter(s=>s[2].length).map(([t,k,ids])=>`<section class="hm-sec"><button class="hm-h" onclick="hmNext(this)" aria-label="${t}, scroll for more">${HM_FIRE}<span>${t}</span>${HM_CARET}</button><div class="hm-row">${ids.map((id,i)=>{const m=hmItem(id);return `<button class="gc" style="background:${hmBg(HM_P[k][i%HM_P[k].length],i)}" onclick="${m.go}"><svg class="ga" viewBox="0 0 100 100" aria-hidden="true">${ART[id]||""}</svg><span class="gn">${esc(m.n)}</span><span class="gs">${esc(m.s)}</span></button>`}).join("")}</div></section>`).join("")}</main></div>`}
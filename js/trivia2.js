// Nine more trivia games. Content lives at the top; add to the lists.
Object.assign(CATS,{gk:{n:"General Knowledge",g:"GK",c:"#D9E8FF",s:"A bit of everything",l:15},
flag:{n:"Guess the Flag",g:"FLAG",c:"#DDF5D5",s:"Name the country",l:12},
brain:{n:"Brain Teasers",g:"?!",c:"#EBDDFF",s:"Riddles and logic",l:40},
pic:{n:"Picture Trivia",g:"PIC",c:"#FFE9C2",s:"What’s in the picture?",l:15}});
// [question or picture, answer, wrong, wrong, wrong]
const mc=(t,rows,f)=>rows.forEach(([x,a,...w])=>Q.push({t,a,o:[a,...w],...f(x)}));
mc("gk",[["Which planet is closest to the Sun?","Mercury","Venus","Mars","Earth"],["What is the capital of Ghana?","Accra","Kumasi","Tamale","Takoradi"],["Which gas do plants absorb from the air?","Carbon dioxide","Oxygen","Nitrogen","Helium"],["How many sides does a hexagon have?","6","5","7","8"],["What is the largest ocean?","Pacific","Atlantic","Indian","Arctic"],["Who wrote “Romeo and Juliet”?","Shakespeare","Dickens","Austen","Chaucer"],["What is 12 × 12?","144","124","132","154"],["Which is the longest bone in the human body?","Femur","Tibia","Humerus","Spine"]],q=>({q}));
// Flags drawn as SVG: emoji flags don't show on Windows.
const svg=b=>`<svg viewBox="0 0 3 2" width="180" style="border:1px solid #0003" role="img" aria-label="Flag">${b}</svg>`,
V3=(...c)=>c.map((f,i)=>`<path fill="${f}" d="M${i} 0h1v2h-1z"/>`).join(""),
H3=(...c)=>c.map((f,i)=>`<path fill="${f}" d="M0 ${i*2/3}h3v.67H0z"/>`).join(""),
bg=f=>`<path fill="${f}" d="M0 0h3v2H0z"/>`;
mc("flag",[[H3("#ce1126","#fcd116","#006b3f")+'<path d="M1.5 .7l.2.6-.5-.37h.6l-.5.37z"/>',"Ghana","Cameroon","Senegal","Mali"],[V3("#008751","#fff","#008751"),"Nigeria","Niger","Italy","Ireland"],[V3("#0055a4","#fff","#ef4135"),"France","Netherlands","Russia","Belgium"],[V3("#009246","#fff","#ce2b37"),"Italy","Mexico","Hungary","Ireland"],[H3("#000","#d00","#ffce00"),"Germany","Belgium","Spain","Austria"],[bg("#fff")+'<circle cx="1.5" cy="1" r=".6" fill="#bc002d"/>',"Japan","Bangladesh","South Korea","China"],[bg("#006aa7")+'<path fill="#fecc00" d="M.9 0h.4v2H.9zM0 .8h3v.4H0z"/>',"Sweden","Finland","Norway","Denmark"],[V3("#f77f00","#fff","#009e60"),"Côte d’Ivoire","Ireland","India","Niger"]],x=>({q:"Which country is this?",pic:svg(x)}));
mc("brain",[["What has hands but cannot clap?","A clock","A statue","A glove","A tree"],["What gets wetter the more it dries?","A towel","Rain","Soap","A sponge cake"],["A farmer has 17 sheep. All but 9 run away. How many are left?","9","8","17","0"],["What comes next: 2, 6, 12, 20, …?","30","28","32","24"],["The more you take, the more you leave behind. What are they?","Footsteps","Photos","Breaths","Coins"],["If you overtake the person in 2nd place, what place are you in?","2nd","1st","3rd","Last"],["What has keys but opens no locks?","A piano","A map","A jailer","A door"]],q=>({q}));
// To use a photo instead of an emoji: pic:'<img src="img/x.webp" width="220" alt="">'
mc("pic",[["🗽","Statue of Liberty","Big Ben","Christ the Redeemer","Colosseum"],["🗼","Tokyo Tower","Eiffel Tower","CN Tower","Burj Khalifa"],["🗻","Mount Fuji","Kilimanjaro","Everest","Table Mountain"],["🕌","Mosque","Cathedral","Palace","Temple"],["🥁","Drum","Barrel","Bucket","Table"],["🦒","Giraffe","Zebra","Camel","Leopard"],["🧭","Compass","Clock","Speedometer","Barometer"]],x=>({q:"What is this?",pic:`<div style="font-size:96px;line-height:1.2" role="img" aria-label="Picture">${x}</div>`}));

// Group games
const T2={feud:["Family Feud","#FFE08A","Guess the top survey answers","2-8","Guess aloud or type it. Three strikes, then the next player gets one steal."],
song:["Song Association","#FFD6EC","Sing a line with the word","2-8","Sing a line containing the word before 10 seconds run out."],
five:["5-Second Rule","#FFD0C2","Name 3 before time’s up","2-8","Name three things in the category within 5 seconds."],
fast:["Fastest Finger","#CFF1F5","Buzz first, answer right","2-8","Tap your name to buzz. A right answer scores 1. A wrong one locks you out."],
jeo:["Jeopardy","#C9D4FF","Pick a category and value","2-8","The chooser picks a clue. Read it aloud, reveal the answer, then tap who got it."]};
for(const [k,[n,c,s,p,h]] of Object.entries(T2)){PG[k]={n,g:n.slice(0,3).toUpperCase(),c,s};INFO[k]={t:"trivia",p,how:["Add player names and tap Start.",h]}}
// Sample survey answers (not real poll data). "a|b" lists other accepted words.
const FEUD=[["Name something you take to the beach",["Towel",35],["Sunscreen|sun cream",25],["Swimsuit|swimwear",18],["Umbrella",12],["Food|snacks",10]],["Name something people do when they wake up",["Check phone|phone",38],["Brush teeth",24],["Pray",18],["Bath|shower",12],["Stretch",8]],["Name a food served at a party",["Jollof|rice",45],["Chicken",22],["Cake",15],["Kebab|khebab",10],["Spring rolls",8]],["Name a reason someone is late",["Traffic",48],["Overslept|sleep",25],["Rain",12],["Car trouble|car",9],["Forgot",6]]];
const WORDS=["love","night","heart","dance","baby","rain","fire","home","money","sun","dream","time"];
const FIVE=["fruits","African countries","things in a kitchen","football clubs","Ghanaian dishes","animals with four legs","car brands","things that are red","school subjects","musical instruments"];
const JEO={Science:[["H2O is better known as this","Water"],["The planet known for its rings","Saturn"],["The powerhouse of the cell","Mitochondrion"]],
Geography:[["The continent Egypt is in","Africa"],["The capital of Japan","Tokyo"],["The large lake formed by the Akosombo Dam","Lake Volta"]],
Sport:[["Players per football team on the pitch","11"],["The sport played at Wimbledon","Tennis"],["The number of rings on the Olympic flag","5"]],
History:[["The year Ghana became independent","1957"],["Ghana’s first President","Kwame Nkrumah"],["The wall that fell in 1989","The Berlin Wall"]]};
const norm=s=>s.toLowerCase().replace(/[^a-z]/g,"").replace(/s$/,"");
const nxt=()=>(P.i+1)%P.names.length;
const btn=(t,f,c="btn")=>`<button class="${c}" onclick="${f}">${t}</button>`;
function tNew(){const g=P.g,d=P.deck[P.n%P.deck.length];P.err="";clearInterval(P.tm);
if(g==="feud")Object.assign(P,{d,got:[],x:0,ph:"play"});
else if(g==="fast")Object.assign(P,{d:{...d,o:shuf(d.o)},buzz:null,out:[],ph:"play"});
else P.ph="ready"}
const _go=pGo;pGo=function(){const g=P.g;if(!T2[g])return _go();
clearInterval(P.tm);Object.assign(P,{i:0,n:0,sc:P.names.map(()=>0),used:[]});
P.deck=shuf(g==="feud"?FEUD:g==="song"?WORDS:g==="five"?FIVE:g==="fast"?Q.filter(q=>q.t==="gk"):[]);
if(g==="jeo")P.ph="board";else tNew();view="party";render()};
function tGo(){const s=P.g==="song"?10:5;P.ph="run";P.end=Date.now()+s*1000;render();
P.tm=setInterval(()=>{if(view!=="party"||P.ph!=="run")return clearInterval(P.tm);const l=P.end-Date.now(),b=$("tbar");if(b)b.style.width=Math.max(0,l/s/10)+"%";if(l<=0){clearInterval(P.tm);P.ph="done";render()}},100)}
function tScore(v){clearInterval(P.tm);P.sc[P.i]+=v;P.i=nxt();P.n++;tNew();render()}
function fReveal(k){const steal=P.ph==="steal";P.got.push(k);P.sc[P.i]+=P.d[k][1];if(steal||P.got.length===P.d.length-1)P.ph="over";P.err="";render()}
function fGuess(){const w=norm($("fg").value);if(!w)return;
const k=P.d.findIndex((a,j)=>j&&a[0].split("|").some(x=>norm(x)===w));
if(k>0){if(P.got.includes(k)){P.err="Already on the board.";return render()}return fReveal(k)}
fMiss()}
function fMiss(){P.err="Not on the board.";if(P.ph==="steal")P.ph="over";else if(++P.x===3){P.ph="steal";P.i=nxt()}render()}
function fNext(){P.i=nxt();P.n++;tNew();render()}
function bz(i){P.buzz=i;render()}
function bzPick(k){const i=P.buzz;if(P.d.o[k]===P.d.a){P.sc[i]++;P.ph="over"}else{P.out.push(i);P.buzz=null;if(P.out.length===P.names.length)P.ph="over"}render()}
function bzNext(){P.n++;tNew();render()}
function jOpen(c,r){P.c=c;P.r=r;P.ph="clue";render()}
function jDone(i){P.used.push(P.c+P.r);if(i>=0){P.sc[i]+=(P.r+1)*100;P.i=i}P.ph=P.used.length===12?"over":"board";render()}
function tView(){const g=P.g,nm=esc(P.names[P.i]),card=x=>`<div class="card" style="background:${PG[g].c}"><div class="meta">${PG[g].n}</div>${x}</div>`,sheet=x=>`<div class="sheet">${x}${sb()}</div>`,again=btn("Play again","pGo()");let h;
if(g==="song"||g==="five"){const w=P.deck[P.n%P.deck.length],t=g==="song"?`Sing a line with “${w}”`:`Name 3 ${w}`;
h=P.ph==="ready"?card(`<p class="q">${nm}, ready?</p><div class="lbl">The prompt appears when you tap Start.</div>`)+sheet(btn("Start","tGo()"))
:card(`<div class="lbl">${nm}</div><p class="q">${t}</p>${P.ph==="run"?'<div class="timer"><div id="tbar" style="width:100%"></div></div>':'<p class="cl">Time’s up!</p>'}`)+sheet(btn("Done it (+1)","tScore(1)")+btn("Missed","tScore(0)","mix"))}
else if(g==="feud"){const over=P.ph==="over";
h=card(`<p class="cl">${P.d[0]}</p>${P.d.slice(1).map((a,j)=>{const on=over||P.got.includes(j+1);return `<button class="mix" style="height:40px;flex:none;color:var(--ink)" ${on||P.ph==="over"?"disabled":`onclick="fReveal(${j+1})"`}><span>${on?a[0].split("|")[0]:j+1}</span><span>${on?a[1]:""}</span></button>`}).join("")}<div class="lbl">Strikes: ${"✕".repeat(P.x)}</div>`)
+sheet(over?btn("Next question","fNext()"):`<b>${P.ph==="steal"?nm+", one guess to steal":nm+", guess"}</b><input id="fg" class="inp" autocomplete="off" aria-label="Your guess" onkeydown="if(event.key==='Enter')fGuess()"><div class="fb"><span>${P.err}</span></div>${btn("Guess","fGuess()")}${btn("Wrong answer (strike)","fMiss()","link")}<div class="fb"><span>Said it another way? Tap its number on the board.</span></div>`)}
else if(g==="fast"){const over=P.ph==="over";
h=card(`<p class="q">${P.d.q}</p>${over?`<p class="cl">${P.d.a}</p>`:""}`)+sheet(over?btn("Next question","bzNext()")
:P.buzz===null?`<div class="opts">${P.names.map((n,i)=>P.out.includes(i)?"":btn(esc(n),`bz(${i})`,"pill")).join("")}</div>`
:`<b>${esc(P.names[P.buzz])}, your answer</b>${P.d.o.map((o,k)=>btn(o,`bzPick(${k})`,"pill")).join("")}`)}
else{const C=Object.keys(JEO);
if(P.ph==="board")h=card(`<p class="cl">${nm}, choose</p>`)+sheet(C.map(c=>`<b>${c}</b><div class="opts" style="grid-template-columns:1fr 1fr 1fr">${[0,1,2].map(r=>P.used.includes(c+r)?"<span></span>":btn((r+1)*100,`jOpen('${c}',${r})`,"pill")).join("")}</div>`).join(""));
else if(P.ph==="over")h=card(`<p class="q">Board cleared</p><div class="lbl">Top score: ${P.names.filter((_,i)=>P.sc[i]===Math.max(...P.sc)).map(esc).join(" and ")}</div>`)+sheet(again);
else{const [q,a]=JEO[P.c][P.r];h=card(`<div class="lbl">${P.c} · ${(P.r+1)*100}</div><p class="q">${q}</p>${P.ph==="ans"?`<p class="cl">${a}</p>`:""}`)+sheet(P.ph==="clue"?btn("Show answer","P.ph='ans';render()"):`<b>Who got it?</b>${P.names.map((n,i)=>btn(esc(n),`jDone(${i})`,"pill")).join("")}${btn("Nobody","jDone(-1)","mix")}`)}}
return `<div class="top">${btn("Back","home_()","link")}</div>${h}`}
const _pv=V.party;V.party=()=>T2[P.g]?tView():_pv();
for(const [k,t] of Object.entries({gk:"GK",flag:"⚑",brain:"?!",pic:"🗻",feud:"TOP 5",song:"♪",five:"5s",fast:"BUZZ",jeo:"$?"}))
ART[k]=`<rect class="m" x="30" y="30" width="140" height="100" rx="20" transform="rotate(-4 100 80)"/><rect class="w" x="42" y="42" width="116" height="76" rx="14"/><text x="100" y="92" font-size="32" text-anchor="middle">${t}</text>`;

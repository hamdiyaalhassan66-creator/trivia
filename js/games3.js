// Extra party games: One Word Hint, Tabuu, Share or Shot, Mafia
Object.assign(PG,{
hint:{n:"One Word Hint",g:"1W",c:"#D9F2E6",s:"One word clue, your teammate guesses"},
tabuu:{n:"Taboo",g:"NO!",c:"#FFE0C7",s:"Describe it without the banned words"},
shot:{n:"Share or Shot",g:"?!",c:"#FFD9E3",s:"Answer honestly or take the forfeit"},
mafia:{n:"Mafia",g:"MAF",c:"#DAD8EE",s:"The town hunts the mafia"}});
const NG={hint:1,tabuu:1,shot:1,mafia:1};
Object.assign(INFO,{
hint:{t:"top night family party quick",p:"2-8",how:["Players are paired in the order they were added: players 1 and 2 are a team, 3 and 4 the next, and so on.","One teammate sees a secret word and types a single one word hint. The hint can’t contain the word.","Pass the phone to their teammate, who sees only the hint and types a guess.","A correct guess scores +1 for the team. Each team gets 5 words, then the top score wins."]},
tabuu:{t:"top night family party",p:"3-8",how:["The first player taps Start. They have 60 seconds.","The phone shows a word and a list of banned words. Describe the word without saying any of them.","Everyone else guesses. Tap Got it for +1, Taboo if a banned word slips out for −1, or Skip.","When time is up, pass to the next player. Everyone gets one turn."]},
shot:{t:"top party drink",p:"2-8",how:["Read the question aloud to the player whose turn it is.","They either share an honest answer (+1) or take the shot.","Taking the shot shows a forfeit. Any forfeit works, and drinking is optional and for adults only.","Tap Done and pass the phone on."]},
mafia:{t:"top night party",p:"5-8",how:["Pick a narrator who doesn’t play. Add only the players’ names.","Pass the phone around so each player sees their role in private.","The narrator reads each night step aloud. Players close their eyes and act when called.","In the morning, announce who was eliminated. Everyone discusses and votes someone out. The town wins when the mafia are gone."]}});

const HW=["Pizza","Elephant","Football","Guitar","Rainbow","Jollof","Doctor","Airplane","Mango","Volcano","Library","Pillow","Umbrella","Thunder","Bicycle","Castle","Coffee","Mirror","Penguin","Birthday","Market","Rocket","Camera","Banana","Hospital","Ocean","Dragon","Kente","Lion","Wedding","Chocolate","Jungle","Pirate","Teacher","Snow","Plantain","Moon","Beach","Waakye","Lantern"];
const TB=[
{w:"Pizza",b:["Cheese","Italy","Slice","Crust","Pepperoni"]},
{w:"Birthday",b:["Cake","Candles","Party","Age","Gift"]},
{w:"Football",b:["Goal","Ball","Pitch","Referee","Kick"]},
{w:"Doctor",b:["Hospital","Medicine","Nurse","Patient","Sick"]},
{w:"Beach",b:["Sand","Sea","Sun","Swim","Waves"]},
{w:"Airplane",b:["Fly","Pilot","Airport","Wings","Sky"]},
{w:"Guitar",b:["Strings","Music","Strum","Play","Band"]},
{w:"Rainbow",b:["Colours","Rain","Sky","Seven","Arc"]},
{w:"Elephant",b:["Trunk","Big","Africa","Tusks","Animal"]},
{w:"School",b:["Teacher","Students","Class","Learn","Homework"]},
{w:"Wedding",b:["Bride","Groom","Married","Ring","Church"]},
{w:"Coffee",b:["Cup","Caffeine","Morning","Drink","Beans"]},
{w:"Phone",b:["Call","Mobile","Text","Screen","Ring"]},
{w:"Jollof",b:["Rice","Tomato","Party","Nigeria","Ghana"]},
{w:"Moon",b:["Night","Sky","Space","Full","Earth"]},
{w:"Christmas",b:["Santa","Tree","December","Gifts","Snow"]}];
const SS=["What’s the most embarrassing thing in your search history?","Who in this room would you least want to be stuck in a lift with?","What’s a secret you’ve never told anyone here?","What’s the worst lie you’ve told this month?","Who was your last crush?","What’s the most childish thing you still do?","What’s a talent you pretend to have?","What’s the pettiest reason you’ve stopped talking to someone?","What’s the last thing you Googled?","What’s your most unpopular opinion?","What’s something you’ve borrowed and never returned?","Which message do you wish you could unsend?"];
const SF=["Do 10 squats.","Speak in a robot voice until your next turn.","Do your best dance move for 15 seconds.","Sing the chorus of any song.","Let the group give you a nickname for the night.","Hold a plank for 20 seconds.","Tell a joke. If nobody laughs, tell another.","Do an impression of someone in the room."];
const MS=["Everyone, close your eyes.","Mafia, open your eyes and silently choose a victim.","Mafia, close your eyes.","Doctor, open your eyes and point at one player to protect.","Doctor, close your eyes.","Detective, open your eyes and point at one player. The narrator nods if they’re mafia.","Detective, close your eyes.","Everyone, open your eyes. Announce who was eliminated (unless the doctor saved them), then discuss and vote."];

const _pGo=pGo;pGo=function(){return NG[P.g]?xGo():_pGo()};
const _vp=V.party;V.party=()=>NG[P.g]?xParty():_vp();

const xc=(t,x)=>`<div class="card" style="background:${PG[t].c}"><div class="meta">${PG[t].n}</div>${x}</div>`;
const xend=`<button class="btn" onclick="pGo()">Play again</button><button class="mix" onclick="home_()"><span>Back to games</span><span>›</span></button>`;
const hwN=s=>String(s).toLowerCase().replace(/[^a-z]/g,"");

function xGo(){const g=P.g,n=P.names.length;clearInterval(P.tm);
Object.assign(P,{i:0,sc:P.names.map(()=>0),n:0,turn:0,ts:0,err:"",ph:"ready",out:[],step:0,peek:false});
if(g==="hint"){const t=[];for(let i=0;i<n;i+=2)t.push(i+1<n?[i,i+1]:[i]);
if(t.length>1&&t[t.length-1].length===1)t[t.length-2].push(t.pop()[0]);
Object.assign(P,{teams:t,tsc:t.map(()=>0),deck:shuf(HW),hint:"",guess:"",ok:false})}
if(g==="tabuu")P.deck=shuf(TB);
if(g==="shot"){P.deck=shuf(SS);P.ph="pick"}
if(g==="mafia"){P.cards=mfDeal();P.ph="pass"}
view="party";render()}
function xParty(){return `<div class="top"><button class="link" onclick="home_()">Back</button></div>`+({hint:hwView,tabuu:tbView,shot:ssView,mafia:mfView}[P.g])()}

/* One Word Hint */
function hwCur(){const T=P.teams,t=P.turn%T.length,r=Math.floor(P.turn/T.length),m=T[t];return{t,m,gi:m[r%m.length],gu:m[(r+1)%m.length],w:P.deck[P.turn%P.deck.length]}}
function hwScores(){return `<div class="chips">${P.teams.map((m,t)=>`<span class="chip">${m.map(i=>esc(P.names[i])).join(" + ")} · ${P.tsc[t]}</span>`).join("")}</div>`}
function hwView(){const T=P.teams;
if(P.turn>=T.length*5){const mx=Math.max(...P.tsc),w=T.map((_,t)=>t).filter(t=>P.tsc[t]===mx).map(t=>T[t].map(i=>esc(P.names[i])).join(" + ")).join(" and ");
return xc("hint",`<div class="lbl">Top score</div><p class="q">${w}</p>`)+`<div class="sheet">${hwScores()}${xend}</div>`}
const c=hwCur(),gi=esc(P.names[c.gi]),gu=esc(P.names[c.gu]),tm=c.m.map(i=>esc(P.names[i])).join(" + "),er=`<div class="fb"><span>${P.err||""}</span></div>`;
if(P.ph==="word")return xc("hint",`<div class="lbl">Your word</div><p class="q">${c.w}</p><div class="lbl">Type one word as a hint. ${gu}, keep looking away.</div>`)+`<div class="sheet"><input id="hw" class="inp" autocomplete="off" placeholder="One word hint" aria-label="One word hint" onkeydown="if(event.key==='Enter')hwSend()">${er}<button class="btn" onclick="hwSend()">Send hint</button></div>`;
if(P.ph==="pass2")return xc("hint",`<p class="q">Pass the phone to ${gu}</p><div class="lbl">${gi}, say nothing.</div>`)+`<div class="sheet"><button class="btn" onclick="P.ph='guess';P.err='';render()">I’m ${gu}, show the hint</button></div>`;
if(P.ph==="guess")return xc("hint",`<div class="lbl">${gi}’s hint</div><p class="q">${esc(P.hint)}</p><div class="lbl">What is the word?</div>`)+`<div class="sheet"><input id="hg" class="inp" autocomplete="off" placeholder="Your guess" aria-label="Your guess" onkeydown="if(event.key==='Enter')hwGuess()">${er}<button class="btn" onclick="hwGuess()">Guess</button></div>`;
if(P.ph==="res")return xc("hint",`<div class="lbl">${P.ok?"Correct, +1":"Not quite"}</div><p class="q">${c.w}</p><div class="lbl">Hint: ${esc(P.hint)} · Guess: ${esc(P.guess)}</div>`)+`<div class="sheet">${hwScores()}<button class="btn" onclick="hwNext()">Next</button></div>`;
return xc("hint",`<div class="lbl">Team: ${tm} · word ${Math.floor(P.turn/T.length)+1} of 5</div><p class="q">Pass the phone to ${gi}</p><div class="lbl">${gu}, look away.</div>`)+`<div class="sheet">${hwScores()}<button class="btn" onclick="P.ph='word';P.err='';render()">I’m ${gi}, show the word</button></div>`}
function hwSend(){const h=($("hw").value||"").trim(),n=hwN(h),w=hwN(hwCur().w);
if(!/^[A-Za-z-]+$/.test(h)){P.err="One word only, letters only.";return render()}
if(n.includes(w)||(n.length>=3&&w.includes(n))){P.err="Too close to the word. Try another hint.";return render()}
P.hint=h;P.err="";P.ph="pass2";render()}
function hwGuess(){const v=($("hg").value||"").trim(),g=hwN(v),w=hwN(hwCur().w);
if(!g){P.err="Type a guess first.";return render()}
P.guess=v;P.ok=g===w||g===w+"s"||g+"s"===w;if(P.ok)P.tsc[hwCur().t]++;P.err="";P.ph="res";render()}
function hwNext(){P.turn++;P.ph="ready";P.hint="";P.guess="";render()}

/* Tabuu */
function tbView(){const nm=esc(P.names[P.i]);
if(P.ph==="play"){const k=P.deck[P.n%P.deck.length];
return xc("tabuu",`<div class="lbl">Score this turn: ${P.ts}</div><p class="q">${k.w}</p><div class="lbl">Don’t say: ${k.b.join(", ")}</div><div class="timer"><div id="pbar" style="width:${Math.max(0,60-(Date.now()-P.t0)/1000)/0.6}%"></div></div>`)+`<div class="sheet"><div class="opts"><button class="pill ok" onclick="tbHit(1)">Got it (+1)</button><button class="pill bad" onclick="tbHit(-1)">Taboo (−1)</button></div><button class="mix" onclick="tbHit(0)"><span>Skip</span><span>›</span></button></div>`}
if(P.ph==="over"){const over=P.turn>=P.names.length;
return xc("tabuu",`<p class="q">${over?"Game over":"Time’s up"}</p><div class="lbl">${nm} scored ${P.ts} this turn.</div>`)+`<div class="sheet">${sb()}${over?xend:`<button class="btn" onclick="tbNext()">Next player</button>`}</div>`}
return xc("tabuu",`<p class="q">${nm}, you’re up</p><div class="lbl">Describe the word without saying any banned word. Everyone else guesses.</div>`)+`<div class="sheet">${sb()}<button class="btn" onclick="tbStart()">Start (60s)</button></div>`}
function tbStart(){P.ph="play";P.ts=0;P.t0=Date.now();clearInterval(P.tm);P.tm=setInterval(xTick,100);render()}
function tbHit(d){P.ts+=d;P.n++;render()}
function tbNext(){P.i=(P.i+1)%P.names.length;P.ph="ready";render()}
function xTick(){if(view!=="party"||P.g!=="tabuu"){clearInterval(P.tm);return}if(P.ph!=="play")return;
const l=Math.max(0,60-(Date.now()-P.t0)/1000),b=$("pbar");if(b)b.style.width=(l/60*100)+"%";
if(l<=0){clearInterval(P.tm);P.sc[P.i]+=P.ts;P.turn++;P.ph="over";render()}}

/* Share or Shot */
function ssView(){const nm=esc(P.names[P.i]);
if(P.ph==="shot")return xc("shot",`<div class="lbl">${nm} takes the shot</div><p class="q">${P.text}</p><div class="lbl">Drinking is optional and for adults only. Any forfeit works.</div>`)+`<div class="sheet">${sb()}<button class="btn" onclick="ssNext()">Done, next player</button></div>`;
return xc("shot",`<div class="lbl">${nm}, share or shot?</div><p class="q">${P.deck[P.n%P.deck.length]}</p>`)+`<div class="sheet"><div class="opts"><button class="pill ok" onclick="ssShare()">Share (+1)</button><button class="pill" onclick="ssShot()">Take the shot</button></div>${sb()}</div>`}
function ssShare(){P.sc[P.i]++;ssNext()}
function ssShot(){P.text=rnd(SF);P.ph="shot";render()}
function ssNext(){P.n++;P.i=(P.i+1)%P.names.length;P.ph="pick";render()}

/* Mafia */
function mfDeal(){const n=P.names.length,o=shuf([...Array(n).keys()]),m=n>=7?2:1,mf=o.slice(0,m),dt=n>=4?o[m]:-1,dc=n>=5?o[m+1]:-1,N=i=>esc(P.names[i]);
P.rev=`Mafia: ${mf.map(N).join(" and ")}.`+(dt>=0?` Detective: ${N(dt)}.`:"")+(dc>=0?` Doctor: ${N(dc)}.`:"");
return P.names.map((_,i)=>mf.includes(i)?{t:"You are the mafia",x:m>1?"Each night, silently agree on a victim with your partner. Don’t get caught.":"Each night, silently choose a victim. Don’t get caught."}:i===dt?{t:"You are the detective",x:"Each night you may learn whether one player is mafia."}:i===dc?{t:"You are the doctor",x:"Each night you may protect one player from the mafia."}:{t:"You are a townsperson",x:"Find the mafia before they get you."})}
function mfView(){const nm=esc(P.names[P.i]||"");
if(P.ph==="pass")return xc("mafia",`<p class="q">Pass the phone to ${nm}</p><div class="lbl">Keep the screen hidden from everyone else</div>`)+`<div class="sheet"><button class="btn" onclick="P.ph='show';render()">I’m ${nm}, show my card</button></div>`;
if(P.ph==="show"){const k=P.cards[P.i];return xc("mafia",`<p class="q">${k.t}</p><div class="lbl">${k.x}</div>`)+`<div class="sheet"><button class="btn" onclick="mfNext()">Hide and pass on</button></div>`}
if(P.ph==="end")return xc("mafia",`<div class="lbl">Reveal</div><p class="cl">${P.rev}</p>`)+`<div class="sheet">${xend}</div>`;
const st=P.step%MS.length,day=st===MS.length-1,chips=`<div class="chips">${P.names.map((n,i)=>`<button class="chip ${P.out.includes(i)?"on":""}" onclick="mfOut(${i})">${esc(n)}${P.out.includes(i)?" (out)":""}</button>`).join("")}</div>`;
return xc("mafia",`<div class="lbl">${day?"Day":"Night"} · narrator reads aloud</div><p class="q">${MS[st]}</p>`)+`<div class="sheet">${day?chips:""}${P.peek?`<div class="fb"><span>${P.names.map((n,i)=>esc(n)+": "+P.cards[i].t.replace("You are ","")).join("<br>")}</span></div>`:""}<button class="btn" onclick="P.step++;render()">${day?"Start next night":"Next"}</button><button class="mix" onclick="P.peek=!P.peek;render()"><span>Narrator only: ${P.peek?"hide":"show"} roles</span><span>›</span></button><button class="link" onclick="P.ph='end';render()">Reveal roles and end</button></div>`}
function mfNext(){P.i++;if(P.i>=P.names.length){P.ph="main";P.i=0}else P.ph="pass";render()}
function mfOut(i){const j=P.out.indexOf(i);j<0?P.out.push(i):P.out.splice(j,1);render()}

/* ---------- Twit and Guilty ---------- */
Object.assign(PG,{
twit:{n:"Twit",g:"TWIT",c:"#F4CDE3",s:"Estimate the number, spot the worst guess"},
guilty:{n:"Guilty",g:"GUILT",c:"#EBC9E0",s:"Vote in secret, see who gets picked"}});
NG.twit=1;NG.guilty=1;
Object.assign(INFO,{
twit:{t:"top night party family",p:"3-8",how:["Everyone sees the same estimation question. Pass the phone so each player types a number in private.","All the guesses are shown. Then each player secretly votes for who they think has the worst estimate: the twit.","The answer is revealed, along with the real twit, whose guess was furthest away.","The closest guess scores 2 points. Anyone who voted for the real twit scores 1 point. Five questions per game."]},
guilty:{t:"top night party quick",p:"2-8",how:["A question appears. Pass the phone so each player votes in private within 15 seconds.","Some questions ask you to tap a player. Others ask you to tap an answer.","After everyone has voted, the card turns over and the votes are counted.","After 12 questions you see who was picked the most."]}});

const TW=[
{q:"How many bones are in the adult human body?",a:206},
{q:"How tall is the Eiffel Tower in metres, including its antenna?",a:330},
{q:"How many countries are there in Africa?",a:54},
{q:"How many keys does a standard piano have?",a:88},
{q:"In what year was the first iPhone released?",a:2007},
{q:"In what year did the Titanic sink?",a:1912},
{q:"In what year did humans first land on the Moon?",a:1969},
{q:"How many teeth does a typical adult have, wisdom teeth included?",a:32},
{q:"How many minutes are there in a week?",a:10080},
{q:"How tall is the Burj Khalifa in metres?",a:828},
{q:"How many seconds are there in a day?",a:86400},
{q:"How long is a marathon in kilometres?",a:42.195},
{q:"How many time zones does Russia span?",a:11},
{q:"In what year did Ghana become independent?",a:1957},
{q:"About how many kilometres is the distance around the Earth at the equator?",a:40075},
{q:"How many member countries does the United Nations have?",a:193},
{q:"How tall is Mount Everest in metres?",a:8849}];
const GQ=[
{q:"Who is most likely to cry at a wedding?"},
{q:"Who is most likely to talk their way out of trouble?"},
{q:"Who is most likely to still be awake at 4am?"},
{q:"Who is most likely to survive a zombie apocalypse?"},
{q:"Who is most likely to laugh at the wrong moment?"},
{q:"Who is most likely to forget a birthday?"},
{q:"Who is most likely to become a millionaire?"},
{q:"Who is most likely to go viral?"},
{q:"Who is most likely to adopt too many pets?"},
{q:"Who is most likely to text the wrong person?"},
{q:"Who is most likely to spend all their money in one day?"},
{q:"Who is most likely to fall asleep first at a party?"},
{q:"Who is most likely to fall in love on holiday?"},
{q:"Who is most likely to start an argument by accident?"},
{q:"Who is most likely to eat the last slice without asking?"},
{q:"Who is most likely to keep the best secret?"},
{q:"What’s the worst thing to do at a party?",o:["Hog the music","Eat all the food","Leave without saying bye","Start a fight"]},
{q:"Which would you forgive the least?",o:["Lying","Being late","Cancelling last minute","Gossiping"]},
{q:"What’s the worst crime against pizza?",o:["Pineapple","Ketchup","A knife and fork","Eating it cold"]},
{q:"Which is the guiltiest pleasure?",o:["Reality TV","Fast food at midnight","Old pop songs","Scrolling for hours"]},
{q:"What’s the most annoying group chat habit?",o:["Voice notes","Leaving on read","Replying a week later","Memes at 3am"]},
{q:"What’s the worst thing to be caught doing?",o:["Singing alone","Talking to yourself","Dancing in the kitchen","Rehearsing an argument"]}];

const twf=n=>Number.isInteger(n)&&n>=1800&&n<=2100?String(n):n.toLocaleString("en");
const _xGo=xGo;xGo=function(){if(P.g==="twit")return twGo();if(P.g==="guilty")return glGo();return _xGo()};
const _xP=xParty;xParty=function(){return P.g==="twit"||P.g==="guilty"?`<div class="top"><button class="link" onclick="home_()">Back</button></div>`+(P.g==="twit"?twView():glView()):_xP()};

/* Twit */
function twGo(){clearInterval(P.tm);Object.assign(P,{i:0,sc:P.names.map(()=>0),n:0,ph:"pass",deck:shuf(TW).slice(0,5),est:[],votes:[],err:"",res:null});view="party";render()}
function twView(){const q=P.deck[P.n],nm=esc(P.names[P.i]||""),hd=`Question ${P.n+1} of ${P.deck.length}`,
gs=`<p class="cl" style="font-size:18px">${P.names.map((n,i)=>esc(n)+": "+twf(P.est[i])).join("<br>")}</p>`;
if(P.ph==="pass")return xc("twit",`<div class="lbl">${hd}</div><p class="q">Pass the phone to ${nm}</p><div class="lbl">Keep your guess secret.</div>`)+`<div class="sheet"><button class="btn" onclick="P.ph='enter';P.err='';render()">I’m ${nm}, show the question</button></div>`;
if(P.ph==="enter")return xc("twit",`<div class="lbl">${hd} · ${nm}</div><p class="q">${q.q}</p><div class="lbl">Type your best estimate.</div>`)+`<div class="sheet"><input id="tw" class="inp" inputmode="decimal" autocomplete="off" placeholder="Your estimate" aria-label="Your estimate" onkeydown="if(event.key==='Enter')twSend()"><div class="fb"><span>${P.err}</span></div><button class="btn" onclick="twSend()">Lock it in</button></div>`;
if(P.ph==="list")return xc("twit",`<div class="lbl">${hd}</div><p class="q">${q.q}</p><div class="lbl">Everyone’s guesses</div>${gs}`)+`<div class="sheet"><p class="sm" style="margin:0">Now each player secretly votes for who they think has the worst estimate: the twit.</p><button class="btn" onclick="P.i=0;P.ph='vpass';render()">Start voting</button></div>`;
if(P.ph==="vpass")return xc("twit",`<div class="lbl">Pick the twit</div><p class="q">Pass the phone to ${nm}</p><div class="lbl">Vote in secret.</div>`)+`<div class="sheet"><button class="btn" onclick="P.ph='vote';render()">I’m ${nm}, let me vote</button></div>`;
if(P.ph==="vote")return xc("twit",`<div class="lbl">${nm}, who has the worst estimate?</div><p class="q">${q.q}</p>${gs}`)+`<div class="sheet"><div class="opts">${P.names.map((n,j)=>j===P.i?"":`<button class="pill" onclick="twVote(${j})">${esc(n)}</button>`).join("")}</div></div>`;
if(P.ph==="res"){const R=P.res,nl=l=>l.map(i=>esc(P.names[i])).join(", ")||"nobody";
return xc("twit",`<div class="lbl">${hd} · the answer</div><p class="q">${twf(q.a)}</p><div class="lbl">Closest (+2): ${nl(R.cl)}<br>The twit: ${R.tw.length?nl(R.tw):"a tie, so no twit"}<br>Spotted the twit (+1): ${nl(R.spot)}</div>`)+`<div class="sheet">${sb()}<button class="btn" onclick="twNext()">${P.n<P.deck.length-1?"Next question":"Final scores"}</button></div>`}
const mx=Math.max(...P.sc),w=P.names.map((n,i)=>P.sc[i]===mx?esc(n):"").filter(Boolean).join(" and ");
return xc("twit",`<div class="lbl">Winner</div><p class="q">${w}</p>`)+`<div class="sheet">${sb()}${xend}</div>`}
function twSend(){const v=parseFloat(String($("tw").value||"").replace(/[,\s]/g,""));
if(!isFinite(v)){P.err="Type a number.";return render()}
P.est.push(v);P.err="";P.i++;if(P.i>=P.names.length){P.i=0;P.ph="list"}else P.ph="pass";render()}
function twVote(j){P.votes.push(j);P.i++;if(P.i<P.names.length){P.ph="vpass";return render()}
const a=P.deck[P.n].a,d=P.est.map(e=>Math.abs(e-a)),lo=Math.min(...d),hi=Math.max(...d),
cl=d.map((x,i)=>x===lo?i:-1).filter(i=>i>=0),tw=hi>lo?d.map((x,i)=>x===hi?i:-1).filter(i=>i>=0):[],
spot=P.votes.map((v,i)=>tw.includes(v)?i:-1).filter(i=>i>=0);
cl.forEach(i=>P.sc[i]+=2);spot.forEach(i=>P.sc[i]++);P.res={cl,tw,spot};P.ph="res";render()}
function twNext(){P.n++;if(P.n>=P.deck.length)P.ph="over";else{P.est=[];P.votes=[];P.i=0;P.ph="pass"}render()}

/* Guilty */
function glGo(){clearInterval(P.tm);Object.assign(P,{i:0,sc:P.names.map(()=>0),tot:P.names.map(()=>0),n:0,ph:"pass",deck:shuf(GQ).slice(0,12),votes:[],cnt:[]});view="party";render()}
function glView(){const q=P.deck[P.n],nm=esc(P.names[P.i]||""),hd=`Question ${P.n+1} of ${P.deck.length}`;
if(P.ph==="pass")return xc("guilty",`<div class="lbl">${hd}</div><p class="q">Pass the phone to ${nm}</p><div class="lbl">Vote in secret. You get 15 seconds.</div>`)+`<div class="sheet"><button class="btn" onclick="glShow()">I’m ${nm}, show the question</button></div>`;
if(P.ph==="vote"){const L=q.o||P.names;
return xc("guilty",`<div class="lbl">${hd} · ${nm}</div><p class="q">${q.q}</p><div class="timer"><div id="pbar" style="width:${Math.max(0,15-(Date.now()-P.t0)/1000)/0.15}%"></div></div>`)+`<div class="sheet"><div class="opts">${L.map((x,j)=>`<button class="pill" onclick="glVote(${j})">${esc(x)}</button>`).join("")}</div></div>`}
if(P.ph==="res"){const L=q.o||P.names,mx=Math.max(...P.cnt),top=L.map((x,j)=>P.cnt[j]===mx&&mx>0?esc(x):"").filter(Boolean).join(" and ")||"Nobody voted";
return xc("guilty",`<div class="lbl">${hd}</div><p class="q">${q.q}</p><div class="lbl">Most picked</div><p class="cl">${top}</p>`)+`<div class="sheet"><div class="chips">${L.map((x,j)=>`<span class="chip">${esc(x)} · ${P.cnt[j]}</span>`).join("")}</div><button class="btn" onclick="glNext()">${P.n<P.deck.length-1?"Next question":"See results"}</button></div>`}
const mx=Math.max(...P.tot),w=mx>0?P.names.map((n,i)=>P.tot[i]===mx?esc(n):"").filter(Boolean).join(" and "):"Nobody",rk=P.names.map((n,i)=>[n,P.tot[i]]).sort((a,b)=>b[1]-a[1]);
return xc("guilty",`<div class="lbl">Most guilty</div><p class="q">${w}</p><div class="lbl">Picked ${mx} times across ${P.deck.filter(x=>!x.o).length} player questions</div>`)+`<div class="sheet"><div class="chips">${rk.map(([n,c])=>`<span class="chip">${esc(n)} · ${c}</span>`).join("")}</div>${xend}</div>`}
function glShow(){P.ph="vote";P.t0=Date.now();clearInterval(P.tm);P.tm=setInterval(glTick,100);render()}
function glTick(){if(view!=="party"||P.g!=="guilty"||P.ph!=="vote"){clearInterval(P.tm);return}
const l=Math.max(0,15-(Date.now()-P.t0)/1000),b=$("pbar");if(b)b.style.width=(l/15*100)+"%";if(l<=0)glVote(null)}
function glVote(j){clearInterval(P.tm);P.votes.push(j);P.i++;if(P.i<P.names.length){P.ph="pass";return render()}
const q=P.deck[P.n],L=q.o||P.names;P.cnt=L.map(()=>0);P.votes.forEach(v=>{if(v!=null)P.cnt[v]++});
if(!q.o)P.cnt.forEach((c,j)=>P.tot[j]+=c);P.ph="res";render()}
function glNext(){P.n++;if(P.n>=P.deck.length)P.ph="over";else{P.i=0;P.votes=[];P.ph="pass"}render()}

/* Card art for the six new games (used by the home screen cards) */
Object.assign(ART,{
hint:person(50,104,22,"s")+person(150,104,22,"o")+bub(8,14,76,38,"tree",18)+bub(116,18,76,38,"?",26),
tabuu:`<g transform="rotate(-6 100 80)"><rect class="w" x="46" y="22" width="108" height="112" rx="14"/><text x="100" y="58" font-size="26" text-anchor="middle">CAT</text><path d="M62 76h76M62 94h76M62 112h76"/><path d="M128 66l14 14M142 66l-14 14" stroke-width="5"/></g>`,
shot:`<path class="m" d="M78 56h44l-6 62q-1 8-16 8t-16-8z"/><path d="M74 56h52"/><path class="w" d="M84 80h32l-3 30q-1 5-13 5t-13-5z"/>`+bub(10,12,52,36,"?",24)+bub(138,14,52,36,"!",24),
mafia:person(100,104,28,"n")+`<path class="f" d="M68 78q32 10 64 0l-6-8H74z"/><path class="f" d="M78 72q0-26 22-26t22 26z"/><path class="m" d="M164 28a18 18 0 1 0 14 28a14 14 0 0 1-14-28z"/>`,
twit:person(48,106,22,"o")+person(152,106,22,"s")+bub(8,14,64,36,"206?",17)+bub(128,12,64,36,"20k",17)+`<text x="100" y="88" font-size="26" text-anchor="middle">≈</text>`,
guilty:person(40,112,18)+person(100,106,22,"o")+person(160,112,18)+`<path d="M100 80V54" stroke-width="5"/><circle class="w" cx="100" cy="42" r="13"/><text x="100" y="48" font-size="17" text-anchor="middle">!</text>`});
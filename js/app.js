const CATS={
show:{n:"Name the Show",g:"TV",c:"#D3F8DC",s:"3 clues, fewer is better",l:20},
artist:{n:"Name the Artist",g:"Aa",c:"#D6E8FF",s:"3 songs, one artist",l:15},
tf:{n:"True or False",g:"T/F",c:"#FFE3D1",s:"One tap, quick facts",l:10},
word:{n:"Guess the Word",g:"_ _ _",c:"#FFF6D1",s:"Fill in the letters",l:40}};
const Q=[
{t:"show",clues:["A chemistry teacher turns to crime","A desert RV doubles as a lab","“Say my name.”"],a:"Breaking Bad",o:["Breaking Bad","Ozark","Better Call Saul","Dexter"]},
{t:"show",clues:["Six friends in New York","A coffee house with an orange sofa","“We were on a break!”"],a:"Friends",o:["Friends","Seinfeld","Frasier","How I Met Your Mother"]},
{t:"show",clues:["Great houses fight over a throne","“Winter is coming.”","Dragons return to the world"],a:"Game of Thrones",o:["Game of Thrones","The Witcher","Vikings","House of the Dragon"]},
{t:"show",clues:["A boy vanishes in Hawkins, Indiana","A girl with powers loves Eggo waffles","A dark mirror world called the Upside Down"],a:"Stranger Things",o:["Stranger Things","Dark","The OA","Black Mirror"]},
{t:"show",clues:["A paper company in Scranton","A boss who thinks he is hilarious","“That’s what she said.”"],a:"The Office",o:["The Office","Community","Parks and Recreation","Brooklyn Nine-Nine"]},
{t:"artist",clues:["“Halo”","“Crazy in Love”","“Formation”"],a:"Beyoncé",o:["Beyoncé","Rihanna","Adele","Alicia Keys"]},
{t:"artist",clues:["“Last Last”","“Ye”","“Anybody”"],a:"Burna Boy",o:["Burna Boy","Wizkid","Davido","Rema"]},
{t:"artist",clues:["“Shake It Off”","“Blank Space”","“Anti-Hero”"],a:"Taylor Swift",o:["Taylor Swift","Katy Perry","Olivia Rodrigo","Selena Gomez"]},
{t:"artist",clues:["“Billie Jean”","“Thriller”","“Beat It”"],a:"Michael Jackson",o:["Michael Jackson","Prince","Stevie Wonder","Usher"]},
{t:"artist",clues:["“Shape of You”","“Perfect”","“Thinking Out Loud”"],a:"Ed Sheeran",o:["Ed Sheeran","Sam Smith","Shawn Mendes","Harry Styles"]},
{t:"tf",q:"Honey can stay edible for thousands of years.",a:true,f:"Honey found in ancient Egyptian tombs was still edible."},
{t:"tf",q:"The Great Wall of China is visible to the naked eye from space.",a:false,f:"It is far too narrow to pick out from orbit."},
{t:"tf",q:"Octopuses have three hearts.",a:true,f:"Two pump blood through the gills and one serves the body."},
{t:"tf",q:"Lightning never strikes the same place twice.",a:false,f:"Tall structures like the Empire State Building are hit many times a year."},
{t:"tf",q:"Botanically, bananas are berries.",a:true,f:"Strawberries are not, by the same definition."},
{t:"tf",q:"Humans only use 10% of their brains.",a:false,f:"Brain imaging shows we use virtually all of it."},
{t:"word",w:"PLANET",h:"Earth is one of these."},
{t:"word",w:"GUITAR",h:"Six strings, often strummed."},
{t:"word",w:"ROCKET",h:"Carries astronauts into space."},
{t:"word",w:"KENTE",h:"Colourful woven cloth from Ghana."},
{t:"word",w:"JUNGLE",h:"Dense, hot, wet forest."}];
let G=null,view="home";
const $=id=>document.getElementById(id);
function hash(s){let h=2166136261;for(const c of s)h=Math.imul(h^c.charCodeAt(0),16777619);return h>>>0}
function rng(s){return()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function shuf(a,r=Math.random){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function best(k,v){try{const b=+localStorage.getItem("tq:"+k)||0;if(v!=null&&v>b){localStorage.setItem("tq:"+k,v);return v}return b}catch(e){return v||0}}
function left(){return Math.max(0,G.lim-(Date.now()-G.t0)/1000)}
function start(m){const r=m==="daily"?rng(hash(new Date().toDateString())):Math.random;
const pool=(m==="daily"||m==="mix")?Q:Q.filter(q=>q.t===m);
const qs=shuf(pool,r).slice(0,5).map(q=>q.o?{...q,o:shuf(q.o,r)}:q);
if(G)clearInterval(G.tm);G={m,qs,i:0,score:0,streak:0,ok:0};begin()}
function begin(){const q=G.qs[G.i];Object.assign(G,{ans:null,pick:null,clues:1,lives:6,g:[],t0:Date.now(),lim:CATS[q.t].l});
clearInterval(G.tm);G.tm=setInterval(tick,100);view="play";render();window.scrollTo(0,0)}
function tick(){const b=$("bar");if(!b||G.ans)return;const l=left();b.style.width=(l/G.lim*100)+"%";if(l<=0)finish(false,0,"Time’s up. It was "+(G.qs[G.i].a||G.qs[G.i].w)+".")}
function finish(ok,base,msg){clearInterval(G.tm);let pts=0;
if(ok){pts=Math.round(base*(1+0.1*Math.min(G.streak,5)));G.score+=pts;G.streak++;G.ok++}else G.streak=0;
G.ans={ok,pts,msg};render()}
function pick(i){if(G.ans)return;const q=G.qs[G.i];G.pick=q.o[i];const ok=G.pick===q.a;
const base=q.t==="show"?[300,200,100][G.clues-1]:100+Math.round(50*left()/G.lim);
finish(ok,base,ok?"":"It was "+q.a+".")}
function tf(v){if(G.ans)return;const q=G.qs[G.i];G.pick=v;finish(v===q.a,100+Math.round(50*left()/G.lim),q.f)}
function more(){if(G.clues<3){G.clues++;render()}}
function key(l){if(G.ans||G.g.includes(l))return;const q=G.qs[G.i];G.g.push(l);
if(q.w.includes(l)){if([...q.w].every(x=>G.g.includes(x)))return finish(true,100+25*G.lives,"")}
else{G.lives--;if(G.lives<=0)return finish(false,0,"The word was "+q.w+".")}
render()}
function next(){if(G.i<G.qs.length-1){G.i++;begin()}else{view="result";render();window.scrollTo(0,0)}}
function home_(){if(G)clearInterval(G.tm);view="home";render()}
const V={home:()=>homeX(),play,result};function render(){$("app").className=view==="home"?"wide":"";$("app").innerHTML=(V[view]||V.home)()}
function home(){return `<div class="hero"><div class="row"><span>TRIVIA</span><span>Prototype</span></div><p class="sm">Daily Challenge · 5 questions</p><h1>Ready for today’s round?</h1><button class="btn" onclick="start('daily')">Play now</button></div>
<div class="sheet"><b>Pick a category</b><div class="grid">${Object.entries(CATS).map(([k,c])=>`<button class="tile" style="background:${c.c}" onclick="start('${k}')"><span class="gl">${c.g}</span><span><b>${c.n}</b><small>${c.s}</small>${best(k)?`<small>Best ${best(k)}</small>`:""}</span></button>`).join("")}</div>
<button class="mix" onclick="start('mix')"><span>Quick Mix: surprise me</span><span>›</span></button>
${browse()}</div>`}
function play(){const q=G.qs[G.i],c=CATS[q.t],a=G.ans;
const segs=G.qs.map((_,i)=>`<i class="${i<G.i||(i===G.i&&a)?"on":""}"></i>`).join("");
let body="";
if(q.t==="show")body=`<div class="lbl">Clue ${G.clues} of 3 · worth ${[300,200,100][G.clues-1]}</div>`+q.clues.slice(0,G.clues).map(x=>`<p class="cl">${x}</p>`).join("");
else if(q.t==="artist")body=`<div class="lbl">Whose songs are these?</div>`+q.clues.map(x=>`<p class="cl">${x}</p>`).join("");
else if(q.t==="tf")body=`<div class="lbl">True or false?</div><p class="q">${q.q}</p>`;
else body=`<div class="lbl">Hint</div><p class="cl">${q.h}</p><div class="slots">${[...q.w].map(l=>`<span>${G.g.includes(l)||a?l:""}</span>`).join("")}</div><div class="lbl">Lives ${"●".repeat(G.lives)}${"○".repeat(6-G.lives)}</div>`;
let ans="";
if(q.o){ans=`<div class="opts">${q.o.map((o,i)=>`<button class="pill ${a?(o===q.a?"ok":o===G.pick?"bad":""):""}" ${a?"disabled":""} onclick="pick(${i})">${o}</button>`).join("")}</div>`;
if(q.t==="show"&&!a&&G.clues<3)ans+=`<button class="link" onclick="more()">Show another clue (−100)</button>`}
else if(q.t==="tf")ans=`<div class="opts">${[true,false].map(v=>`<button class="pill ${a?(v===q.a?"ok":v===G.pick?"bad":""):""}" ${a?"disabled":""} onclick="tf(${v})">${v?"True":"False"}</button>`).join("")}</div>`;
else ans=`<div class="kb">${[..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"].map(l=>`<button class="k ${G.g.includes(l)?(q.w.includes(l)?"ok":"bad"):""}" ${a||G.g.includes(l)?"disabled":""} onclick="key('${l}')">${l}</button>`).join("")}</div>`;
const fb=a?`<div class="fb"><b>${a.ok?"Correct, +"+a.pts:"Not quite"}</b><span>${a.msg||""}</span></div><button class="btn" onclick="next()">${G.i<G.qs.length-1?"Next":"See results"}</button>`:"";
const mult=G.streak>1?` · streak ×${(1+0.1*Math.min(G.streak,5)).toFixed(1)}`:"";
return `<div class="top"><button class="link" onclick="home_()">Quit</button><div class="segs">${segs}</div><b>${G.score}</b></div>
<div class="card" style="background:${c.c}"><div class="meta">${c.n}${mult}</div>${body}${a?"":`<div class="timer"><div id="bar" style="width:${left()/G.lim*100}%"></div></div>`}</div>
<div class="sheet">${ans}${fb}</div>`}
function result(){const p=best(G.m),b=best(G.m,G.score),nb=G.score>p;
return `<div class="hero"><div class="row"><span>ROUND COMPLETE</span></div><h1 style="margin-top:20px">${G.score} pts</h1><p class="sm" style="margin:0">${G.ok} of ${G.qs.length} correct${nb?" · new best":""}</p></div>
<div class="sheet"><button class="btn" onclick="start('${G.m}')">Play again</button><button class="mix" onclick="home_()"><span>Back to categories</span><span>›</span></button></div>`}
const PG={
truth:{n:"Truth or Dare",g:"T/D",c:"#FFD6E8",s:"Pick one, then do it"},
never:{n:"Never Have I Ever",g:"NHIE",c:"#E4F5C8",s:"Tap who has done it"},
wyr:{n:"Would You Rather",g:"A/B",c:"#D6F1F5",s:"Vote, then compare"},
imp:{n:"Imposter",g:"?",c:"#E9D9FF",s:"Find who is bluffing"},
chain:{n:"Word Chain",g:"A-Z",c:"#FFE9B8",s:"Last letter starts the next"}};
const TR=["What’s the most embarrassing thing in your camera roll?","Whose life in this room would you swap for a day?","What’s a lie you told that got out of hand?","What’s your most irrational fear?","What’s the worst gift you’ve ever received?","Which song do you secretly love but never admit to?"];
const DR=["Do your best impression of someone in the room.","Speak in a silly accent until your next turn.","Do ten jumping jacks while singing a song.","Show the last photo you took.","Balance a spoon on your nose for ten seconds.","Let the group pick a song and dance to it for 20 seconds."];
const NV=["sent a text to the wrong person.","fallen asleep in public.","pretended to be sick to skip something.","got lost in my own city.","laughed at the worst possible moment.","eaten food that fell on the floor.","stayed up all night watching a series.","forgotten someone’s name right after meeting them."];
const WY=[["Be able to fly","Be invisible"],["Always be 10 minutes late","Always be 20 minutes early"],["Have unlimited jollof rice","Have unlimited pizza"],["Lose your phone for a week","Lose your wallet for a week"],["Only whisper","Only shout"],["Live in a treehouse","Live on a boat"]];
const IM=[{c:"Food",w:["Jollof rice","Pizza","Sushi","Waakye"]},{c:"Places",w:["Beach","Airport","Market","Stadium"]},{c:"Animals",w:["Elephant","Penguin","Monkey","Giraffe"]},{c:"Jobs",w:["Doctor","Pilot","Chef","Teacher"]}];
const CH=["Foods","Animals","Countries","Anything goes"];
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const rnd=a=>a[Math.floor(Math.random()*a.length)];
let P=null;
function pSetup(g){const old=P&&P.names;if(P)clearInterval(P.tm);P={g,names:(old||["Player 1","Player 2","Player 3"]).slice(0,(INFO[g]||{}).max||8)};if(P.names.length<2)P.names.push("Player 2");view="setup";render()}
function pAdd(){P.names.push("Player "+(P.names.length+1));render()}
function pDel(i){P.names.splice(i,1);render()}
function setup(){return `<div class="top"><button class="link" onclick="home_()">Back</button></div><div class="sheet"><h1 style="margin:0">${PG[P.g].n}</h1><p class="sm" style="margin:0">${PG[P.g].s}. ${INFO[P.g].p} players.</p>${P.names.map((n,i)=>`<div class="pr"><input class="inp" value="${esc(n)}" onchange="P.names[${i}]=this.value.trim()||'Player ${i+1}'" aria-label="Player ${i+1} name">${P.names.length>2?`<button class="link" onclick="pDel(${i})">Remove</button>`:""}</div>`).join("")}${P.names.length<((INFO[P.g]||{}).max||8)?`<button class="mix" onclick="pAdd()"><span>Add player</span><span>+</span></button>`:""}<button class="btn" onclick="pGo()">Start</button></div>`}
function pGo(){if(NEWG[P.g])return pGo2();const g=P.g,n=P.names.length;clearInterval(P.tm);Object.assign(P,{i:0,sc:P.names.map(()=>0),n:0,ph:"pick",hit:[],votes:{},err:""});
if(g==="never")P.deck=shuf(NV);if(g==="wyr")P.deck=shuf(WY);
if(g==="imp"){const s=rnd(IM);Object.assign(P,{cat:s.c,word:rnd(s.w),imp:Math.floor(Math.random()*n),ph:"pass"})}
if(g==="chain"){Object.assign(P,{alive:P.names.map((_,i)=>i),last:"",used:[],cat:rnd(CH),t0:Date.now()});P.tm=setInterval(ptick,100)}
view="party";render()}
function sb(){return `<div class="chips">${P.names.map((n,i)=>`<span class="chip">${esc(n)} · ${P.sc[i]}</span>`).join("")}</div>`}
function party(){if(NEWG[P.g])return party2();const g=P.g,c=PG[g].c,nm=esc(P.names[P.i]||"");let b="";
const card=t=>`<div class="card" style="background:${c}"><div class="meta">${PG[g].n}</div>${t}</div>`;
const end=`<div class="sheet"><button class="btn" onclick="pGo()">Play again</button><button class="mix" onclick="home_()"><span>Back to games</span><span>›</span></button></div>`;
if(g==="truth"){b=P.ph==="pick"?card(`<p class="q">${nm}, truth or dare?</p>`)+`<div class="sheet"><div class="opts"><button class="pill" onclick="tdPick('T')">Truth</button><button class="pill" onclick="tdPick('D')">Dare</button></div>${sb()}</div>`:card(`<div class="lbl">${P.kind==="T"?"Truth":"Dare"} for ${nm}</div><p class="q">${P.text}</p>`)+`<div class="sheet"><div class="opts"><button class="pill ok" onclick="tdDone(1)">Done (+1)</button><button class="pill" onclick="tdDone(0)">Skip</button></div>${sb()}</div>`}
else if(g==="never"){b=card(`<p class="q">Never have I ever ${P.deck[P.n%P.deck.length]}</p><div class="lbl">Tap everyone who has</div>`)+`<div class="sheet"><div class="chips">${P.names.map((n,i)=>`<button class="chip ${P.hit.includes(i)?"on":""}" onclick="nvTap(${i})">${esc(n)} · ${P.sc[i]}</button>`).join("")}</div><button class="btn" onclick="nvNext()">Next card</button></div>`}
else if(g==="wyr"){const d=P.deck[P.n%P.deck.length],all=Object.keys(P.votes).length===P.names.length,cnt=k=>Object.values(P.votes).filter(v=>v===k).length;
b=card(`<p class="q">Would you rather…</p><p class="cl">A: ${d[0]}</p><p class="cl">B: ${d[1]}</p>`)+`<div class="sheet">${P.names.map((n,i)=>`<div class="pr"><b style="flex:1">${esc(n)}</b>${["A","B"].map(k=>`<button class="k ${P.votes[i]===k?"ok":""}" style="width:56px" onclick="wyVote(${i},'${k}')">${k}</button>`).join("")}</div>`).join("")}${all?`<div class="fb"><b>A: ${cnt("A")} · B: ${cnt("B")}</b><span>${cnt("A")===cnt("B")?"A perfect split.":"The majority sided with "+(cnt("A")>cnt("B")?"A":"B")+"."}</span></div><button class="btn" onclick="wyNext()">Next question</button>`:""}</div>`}
else if(g==="imp"){if(P.ph==="pass")b=card(`<p class="q">Pass the phone to ${nm}</p><div class="lbl">Keep the screen hidden from everyone else</div>`)+`<div class="sheet"><button class="btn" onclick="P.ph='show';render()">I’m ${nm}, show my card</button></div>`;
else if(P.ph==="show")b=card(P.i===P.imp?`<p class="q">You are the imposter</p><div class="lbl">Category: ${P.cat}. Blend in.</div>`:`<div class="lbl">Category: ${P.cat}</div><p class="q">${P.word}</p>`)+`<div class="sheet"><button class="btn" onclick="impNext()">Hide and pass on</button></div>`;
else if(P.ph==="talk")b=card(`<p class="q">Everyone has a card</p><div class="lbl">Take turns describing the word in one sentence, then vote on who the imposter is.</div>`)+`<div class="sheet"><button class="btn" onclick="P.ph='end';render()">Reveal the imposter</button></div>`;
else b=card(`<div class="lbl">The imposter was</div><p class="q">${esc(P.names[P.imp])}</p><div class="lbl">The word was ${P.word}</div>`)+end}
else{const al=P.alive;if(al.length===1)b=card(`<div class="lbl">Winner</div><p class="q">${esc(P.names[al[0]])}</p><div class="lbl">${P.used.length} words in the chain</div>`)+end;
else{b=card(`<div class="lbl">Category: ${P.cat}</div><p class="q">${esc(P.names[al[P.i]])}, your word</p><div class="lbl">${P.last?"Start with “"+P.last.slice(-1).toUpperCase()+"”. Last word: "+esc(P.last):"Say any word to start."}</div><div class="timer"><div id="pbar" style="width:100%"></div></div>`)+`<div class="sheet"><input id="cw" class="inp" autocomplete="off" autofocus placeholder="Type a word" aria-label="Your word" onkeydown="if(event.key==='Enter')chSend()"><div class="fb"><span>${P.err}</span></div><button class="btn" onclick="chSend()">Submit</button><button class="link" onclick="pOut()">Pass (I’m out)</button></div>`}}
return `<div class="top"><button class="link" onclick="home_()">Back</button></div>`+b}
function tdPick(k){P.kind=k;P.text=rnd(k==="T"?TR:DR);P.ph="card";render()}
function tdDone(d){P.sc[P.i]+=d;P.i=(P.i+1)%P.names.length;P.ph="pick";render()}
function nvTap(i){const j=P.hit.indexOf(i);j<0?P.hit.push(i):P.hit.splice(j,1);render()}
function nvNext(){P.hit.forEach(i=>P.sc[i]++);P.hit=[];P.n++;render()}
function wyVote(i,k){P.votes[i]=k;render()}
function wyNext(){P.votes={};P.n++;render()}
function impNext(){P.i++;P.ph=P.i>=P.names.length?"talk":"pass";render()}
function chSend(){const w=($("cw").value||"").trim().toLowerCase();
if(!/^[a-z]{2,}$/.test(w)){P.err="Letters only, at least 2.";return render()}
if(P.last&&w[0]!==P.last.slice(-1)){P.err="It must start with “"+P.last.slice(-1).toUpperCase()+"”.";return render()}
if(P.used.includes(w)){P.err="That word was already used.";return render()}
P.used.push(w);P.last=w;P.err="";P.i=(P.i+1)%P.alive.length;P.t0=Date.now();render()}
function pOut(){P.alive.splice(P.i,1);if(P.alive.length>1)P.i%=P.alive.length;else clearInterval(P.tm);P.err="";P.t0=Date.now();render()}
function ptick(){if(view!=="party"||P.g!=="chain"||P.alive.length<2){clearInterval(P.tm);return}const b=$("pbar");if(!b)return;const l=Math.max(0,12-(Date.now()-P.t0)/1000);b.style.width=(l/12*100)+"%";if(l<=0)pOut()}
Object.assign(PG,{
charades:{n:"Charades",g:"ACT",c:"#FFD8B8",s:"Act it out, no words"},
heads:{n:"Forehead Guess",g:"HEAD",c:"#D8F0FF",s:"Guess from your friends’ clues"},
whoami:{n:"Who Am I?",g:"WHO",c:"#EBDDFF",s:"Yes or no questions"},
wrong:{n:"Silly Answers",g:"HA!",c:"#FFF0B8",s:"Wrong answers only"},
likely:{n:"Who’s Most Likely",g:"WHO?",c:"#FFD6D6",s:"Count to three, point"},
bomb:{n:"Pass the Bomb",g:"BOOM",c:"#FFD0C2",s:"Don’t hold it when it goes off"},
deep:{n:"Deep Talk",g:"TALK",c:"#D6EEE0",s:"Questions that go deeper"},
love:{n:"Date Night Questions",g:"LOVE",c:"#FFD6EC",s:"Get to know each other"}});
const NEWG={charades:"words",heads:"words",whoami:"words",wrong:"deck",likely:"deck",deep:"deck",love:"deck",bomb:"bomb"};
const INFO={
truth:{t:"top party drink date",p:"2-8",how:["Add everyone’s name and tap Start.","The phone shows whose turn it is. They pick Truth or Dare.","Read the card aloud, then answer it or do it.","Tap Done for +1 point, or Skip if they pass. The phone moves to the next player."]},
never:{t:"top party drink",p:"2-8",how:["Everyone answers honestly.","Someone reads the card, which starts with “Never have I ever”.","Everyone who has done it taps their name.","Tap Next card. The tally shows who has done the most. Playing with drinks is optional and for adults only."]},
wyr:{t:"top quick family party date two you",p:"2-8",how:["Read the two options aloud.","Each player taps A or B next to their name.","When everyone has voted, the split appears. Talk about why.","Tap Next question."]},
imp:{t:"top night party quick",p:"3-8",how:["Pass the phone around. Each player taps to see their card in private, then hides it.","Everyone sees the secret word, except one player who sees only the category: the imposter.","Take turns giving a one-sentence clue about the word without saying it. The imposter bluffs.","Vote on who the imposter is, then tap Reveal."]},
chain:{t:"quick family night",p:"2-8",how:["A category is shown. Anything that fits goes.","On your turn, type a word that starts with the last letter of the previous word.","No repeats. You have 12 seconds.","If time runs out or you tap Pass, you’re out. Last player standing wins."]},
charades:{t:"top night family party",p:"3-8",how:["The first player taps Start. They have 60 seconds.","The phone shows a word. The player acts it out without speaking or pointing at objects.","Everyone else shouts guesses. Tap Correct for +1 or Skip for a new word.","When time is up, pass to the next player. Everyone gets one turn."]},
heads:{t:"top night family party",p:"3-8",how:["The guesser faces away from the screen.","Everyone else sees the word and gives clues without saying it.","Tap Correct or Skip. Each correct word is +1 point.","After 60 seconds the next player takes a turn."]},
whoami:{t:"night family",p:"3-8",how:["The guesser looks away. Everyone else reads the name on the screen.","The guesser asks yes or no questions to work out who they are.","Someone else taps Correct when they get it, or Skip.","Everyone gets one 60 second turn."]},
wrong:{t:"top night party quick family",p:"2-8",how:["Read the question aloud.","Each player in turn gives the silliest wrong answer they can.","The group picks the funniest. No real answers allowed.","Tap Next card."]},
likely:{t:"top party quick",p:"3-8",how:["Read the prompt aloud.","Count down from three together.","On zero everyone points at the person they think fits best.","Argue about it, then tap Next card."]},
bomb:{t:"top party drink quick",p:"3-8",how:["The phone shows a prompt, like “Name a fruit”.","The holder answers out loud, taps Answered, and hands over the phone.","The bomb goes off at a random time between 20 and 60 seconds.","Whoever holds it when it explodes is out. Add a forfeit or an optional sip if you like (adults only)."]},
deep:{t:"date two you",p:"2-8",how:["Take turns reading the cards aloud.","The person whose turn it is answers honestly.","Everyone else listens first, then asks a follow-up.","Tap Next card."]},
love:{t:"date two you",p:"2",max:2,how:["Sit somewhere comfortable and put away other screens.","Take turns reading a card and answering it.","Ask at least one follow-up question each time.","Tap Next card whenever you’re ready."]}};
const CATL=[["top","Top 10"],["night","Game night"],["party","Party"],["drink","Drinking"],["quick","Quick and easy"],["family","Family"],["date","Date night"],["two","For two"],["you","For you"]];
let CAT="top",D=null;
function browse(){const L=Object.keys(PG).filter(k=>INFO[k].t.includes(CAT));return `<b style="margin-top:12px">Party and social games</b><div class="tabs">${CATL.map(([k,n])=>`<button class="chip ${k===CAT?"on":""}" onclick="CAT='${k}';render()">${n}</button>`).join("")}</div>${L.map(k=>`<button class="rowg" onclick="info('${k}')"><span class="gl" style="background:${PG[k].c}">${PG[k].g}</span><span style="flex:1"><b>${PG[k].n}</b><small>${INFO[k].p} players · ${PG[k].s}</small></span><span>›</span></button>`).join("")}`}
function info(k){D=k;view="detail";render();window.scrollTo(0,0)}
function detail(){const g=PG[D],i=INFO[D];return `<div class="top"><button class="link" onclick="home_()">Back</button></div><div class="sheet"><div class="gl" style="background:${g.c};width:64px;height:64px;border-radius:20px;display:flex;align-items:center;justify-content:center;color:#1B1A2E;font-size:16px">${g.g}</div><h1 style="margin:0">${g.n}</h1><p class="sm" style="margin:0">${i.p} players</p><b>How to play</b><ol class="steps">${i.how.map(x=>`<li>${x}</li>`).join("")}</ol><button class="btn" onclick="pSetup('${D}')">Play</button></div>`}
const LEAD={wrong:"Give the silliest wrong answer you can.",likely:"Count to three, then everyone points.",deep:"Answer honestly, then pass it on.",love:"Take turns. No skipping."};
const DK={
wrong:["What is the capital of France?","How many legs does a spider have?","What colour is the sky?","What do you put on toast?","What’s the opposite of hot?","How do you spell “cat”?"],
likely:["Who’s most likely to get lost with GPS on?","Who’s most likely to cry at a movie?","Who’s most likely to become famous?","Who’s most likely to be late to their own wedding?","Who’s most likely to adopt ten pets?","Who’s most likely to fall asleep first tonight?"],
deep:["What small thing always makes your day better?","What’s a goal you’ve never told anyone?","What’s the best advice you’ve ever been given?","What are you most proud of this year?","When did you last feel truly free?","Which memory would you relive?"],
love:["What was your first impression of me?","What’s your idea of a perfect weekend together?","What’s one thing I do that makes you feel loved?","Where would you like us to travel?","What small habit of mine do you secretly like?","What are you most excited about for our future?"]};
const WD={charades:["Swimming","Brushing teeth","Elephant","Taking a selfie","Cooking jollof","Scoring a goal","Sleepwalking","Driving a taxi"],
heads:["Pizza","Eiffel Tower","Doctor","Guitar","Rainbow","Airplane","Birthday cake","Lion"],
whoami:["Beyoncé","Usain Bolt","Albert Einstein","Bob Marley","Serena Williams","Michael Jackson","Nelson Mandela","Cleopatra"],
bomb:["Name a fruit","Name a country","Name an animal","Name a song","Name a Ghanaian dish","Name a movie","Name a sport","Name a colour"]};
const WHOW={charades:"Act out the word without speaking. Everyone else guesses.",heads:"Face away from the screen. Others give clues without saying the word.",whoami:"Others read the name. Ask yes or no questions to find out who you are."};
function party2(){const g=P.g,c=PG[g].c,t=NEWG[g],nm=esc(P.names[P.i]||"");let b="";
const card=x=>`<div class="card" style="background:${c}"><div class="meta">${PG[g].n}</div>${x}</div>`;
const end=`<button class="btn" onclick="pGo()">Play again</button><button class="mix" onclick="home_()"><span>Back to games</span><span>›</span></button>`;
if(t==="bluff")return bluffView(g,card,end,nm);
if(t==="roles")return rolesView(g,card,end,nm);
if(t==="deck")b=card(`<div class="lbl">${LEAD[g]}</div><p class="q">${P.deck[P.n%P.deck.length]}</p><div class="lbl">Turn: ${nm}</div>`)+`<div class="sheet"><button class="btn" onclick="dkNext()">Next card</button></div>`;
else if(t==="bomb")b=P.ph==="boom"?card(`<p class="q">BOOM!</p><div class="lbl">${nm} was holding it and is out this round.</div>`)+`<div class="sheet">${end}</div>`:card(`<div class="lbl">${nm} has the bomb. Answer, then pass it on.</div><p class="q">${P.deck[P.n%P.deck.length]}</p><div class="lbl">Tick, tick, tick…</div>`)+`<div class="sheet"><button class="btn" onclick="dkNext()">Answered, pass it on</button></div>`;
else if(P.ph==="ready")b=card(`<p class="q">${nm}, you’re up</p><div class="lbl">${WHOW[g]}</div>`)+`<div class="sheet">${sb()}<button class="btn" onclick="wdStart()">Start (60s)</button></div>`;
else if(P.ph==="play")b=card(`<div class="lbl">Score this turn: ${P.ts}</div><p class="q">${P.deck[P.n%P.deck.length]}</p><div class="timer"><div id="pbar" style="width:${Math.max(0,60-(Date.now()-P.t0)/1000)/0.6}%"></div></div>`)+`<div class="sheet"><div class="opts"><button class="pill ok" onclick="wdHit(1)">Correct</button><button class="pill" onclick="wdHit(0)">Skip</button></div></div>`;
else{const over=P.turn>=P.names.length;b=card(`<p class="q">${over?"Game over":"Time’s up"}</p><div class="lbl">${nm} scored ${P.ts} this turn.</div>`)+`<div class="sheet">${sb()}${over?end:`<button class="btn" onclick="wdNext()">Next player</button>`}</div>`}
return `<div class="top"><button class="link" onclick="home_()">Back</button></div>`+b}
function pGo2(){const g=P.g,t=NEWG[g];clearInterval(P.tm);Object.assign(P,{i:0,sc:P.names.map(()=>0),n:0,turn:0,ts:0,ph:t==="words"?"ready":"play"});
if(t==="bluff"){P.bq=shuf(BQ);P.round=0;bfNew();view="party";return render()}
if(t==="roles"){P.cards=dealRoles(g,P.names.length);P.out=[];P.step=0;P.peek=false;P.ph="pass";view="party";return render()}
P.deck=shuf(t==="deck"?DK[g]:t==="bomb"?WD.bomb:WD[g]);
if(t==="bomb"){P.t0=Date.now();P.fuse=(20+Math.random()*40)*1000;P.tm=setInterval(ptick2,200)}
view="party";render()}
function dkNext(){P.n++;P.i=(P.i+1)%P.names.length;render()}
function wdStart(){P.ph="play";P.ts=0;P.t0=Date.now();clearInterval(P.tm);P.tm=setInterval(ptick2,100);render()}
function wdHit(h){P.ts+=h;P.n++;render()}
function wdNext(){P.i=(P.i+1)%P.names.length;P.ph="ready";render()}
function ptick2(){if(view!=="party"||!NEWG[P.g]){clearInterval(P.tm);return}
if(P.g==="bomb"){if(Date.now()-P.t0>P.fuse){clearInterval(P.tm);P.ph="boom";render()}return}
if(P.ph!=="play")return;const b=$("pbar"),l=Math.max(0,60-(Date.now()-P.t0)/1000);if(b)b.style.width=(l/60*100)+"%";if(l<=0){clearInterval(P.tm);P.sc[P.i]+=P.ts;P.turn++;P.ph="over";render()}}
Object.assign(PG,{
spy:{n:"Spy",g:"SPY",c:"#D9E4FF",s:"Find the spy, or fool them"},
murder:{n:"Murder",g:"WINK",c:"#FFD0D0",s:"Spot the killer’s wink"},
werewolf:{n:"Werewolf",g:"WOLF",c:"#E1D8F5",s:"The village hunts the wolves"}});
Object.assign(NEWG,{spy:"roles",murder:"roles",werewolf:"roles"});
Object.assign(INFO,{
spy:{t:"top night party family",p:"3-8",how:["Pass the phone around. Each player taps to see their card in private, then hides it.","Everyone sees the same place, except the spy, who doesn’t know it.","Take turns asking each other questions about the place. Stay vague enough to hide it from the spy, but specific enough to prove you know it.","Vote on who the spy is. A caught spy gets one guess at the place. Tap Reveal to check."]},
murder:{t:"night party",p:"3-8",how:["Pass the phone around. One player is the killer, one is the detective, and the rest are innocent.","Everyone mingles and chats. The killer secretly winks at players to eliminate them.","If you get winked at, count to five, then announce you’re dead. Tap your name to mark it.","The detective may accuse one player. Tap Reveal to see if they were right."]},
werewolf:{t:"night party family",p:"5-8",how:["Pick a narrator who doesn’t play. Add only the players’ names.","Pass the phone around so each player sees their role in private.","The narrator reads each night step aloud. Players close their eyes and act when called.","In the morning, announce who was eliminated. Everyone discusses and votes someone out. Repeat until the werewolves are caught or outnumber the villagers."]}});
const WS=["Everyone, close your eyes.","Werewolves, open your eyes and silently choose a victim.","Werewolves, close your eyes.","Seer, open your eyes and point at one player. The narrator nods if they’re a werewolf.","Seer, close your eyes.","Everyone, open your eyes. Announce who was eliminated, then discuss and vote."];
const sh=n=>shuf([...Array(n).keys()]);
function dealRoles(g,n){const o=sh(n),A=P.names.map(()=>0),N=i=>esc(P.names[i]);
if(g==="spy"){const L=rnd(["Hospital","Beach","School","Airport","Market","Restaurant","Stadium","Bus station"]);P.rev=`The spy was ${N(o[0])}. The place was ${L}.`;return A.map((_,i)=>i===o[0]?{t:"You are the spy",x:"Work out the place without giving yourself away."}:{t:L,x:"Don’t say it. Ask questions only someone who knows the place could answer."})}
if(g==="murder"){P.rev=`The killer was ${N(o[0])}. The detective was ${N(o[1])}.`;return A.map((_,i)=>i===o[0]?{t:"You are the killer",x:"Wink at players to eliminate them. Don’t get caught."}:i===o[1]?{t:"You are the detective",x:"Find the killer. You may accuse once."}:{t:"You are innocent",x:"If someone winks at you, count to five, then say you’re dead."})}
const w=n>=7?2:1,ws=o.slice(0,w);P.rev=`The werewolves were ${ws.map(N).join(" and ")}. The seer was ${N(o[w])}.`;
return A.map((_,i)=>ws.includes(i)?{t:"You are a werewolf",x:"Each night, silently agree on a victim with the other werewolf."}:i===o[w]?{t:"You are the seer",x:"Each night you may learn whether one player is a werewolf."}:{t:"You are a villager",x:"Find the werewolves before they get you."})}
function rolesView(g,card,end,nm){let b="";const top=`<div class="top"><button class="link" onclick="home_()">Back</button></div>`;
if(P.ph==="pass")b=card(`<p class="q">Pass the phone to ${nm}</p><div class="lbl">Keep the screen hidden from everyone else</div>`)+`<div class="sheet"><button class="btn" onclick="P.ph='show';render()">I’m ${nm}, show my card</button></div>`;
else if(P.ph==="show"){const k=P.cards[P.i];b=card(`<p class="q">${k.t}</p><div class="lbl">${k.x}</div>`)+`<div class="sheet"><button class="btn" onclick="rlNext()">Hide and pass on</button></div>`}
else if(P.ph==="end")b=card(`<div class="lbl">Reveal</div><p class="cl">${P.rev}</p>`)+`<div class="sheet">${end}</div>`;
else{const chips=`<div class="chips">${P.names.map((n,i)=>`<button class="chip ${P.out.includes(i)?"on":""}" onclick="rlOut(${i})">${esc(n)}${P.out.includes(i)?" (out)":""}</button>`).join("")}</div>`;
if(g==="werewolf"){const st=P.step%WS.length,day=st===WS.length-1;
b=card(`<div class="lbl">${day?"Day":"Night"} · narrator reads aloud</div><p class="q">${WS[st]}</p>`)+`<div class="sheet">${day?chips:""}${P.peek?`<div class="fb"><span>${P.names.map((n,i)=>esc(n)+": "+P.cards[i].t.replace("You are ","")).join("<br>")}</span></div>`:""}<button class="btn" onclick="P.step++;render()">${day?"Start next night":"Next"}</button><button class="mix" onclick="P.peek=!P.peek;render()"><span>Narrator only: ${P.peek?"hide":"show"} roles</span><span>›</span></button><button class="link" onclick="P.ph='end';render()">Reveal roles and end</button></div>`}
else b=card(`<p class="q">Everyone has a card</p><div class="lbl">${g==="spy"?"Take turns asking each other questions about the place. Then vote on who the spy is, or the spy can guess the place.":"The killer eliminates players with a wink. Tap a name to mark someone out."}</div>`)+`<div class="sheet">${g==="murder"?chips:""}<button class="btn" onclick="P.ph='end';render()">Reveal</button></div>`}
return top+b}
function rlNext(){P.i++;if(P.i>=P.names.length){P.ph="main";P.i=0}else P.ph="pass";render()}
function rlOut(i){const j=P.out.indexOf(i);j<0?P.out.push(i):P.out.splice(j,1);render()}
V.detail=detail;
V.setup=setup;V.party=party;
// Fake Answer: everyone writes a bluff, then votes for the real answer.
Object.assign(PG,{fake:{n:"Fake Answer",g:"FAKE",c:"#F5D9FF",s:"Bluff, then spot the truth"}});
NEWG.fake="bluff";
INFO.fake={t:"night party family quick",p:"3-8",how:["A question appears. Only the real answer is true, and nobody knows it.","Pass the phone around. Each player privately types a believable fake answer.","Then everyone votes, in private, for the answer they think is real. You can’t vote for your own.","Finding the truth earns +2. Every player who falls for your fake earns you +1."]};
const BQ=[
{q:"A group of crows is called a…",a:"murder"},
{q:"The study of fungi is called…",a:"mycology"},
{q:"The shortest war in history, between Britain and Zanzibar, lasted about…",a:"38 minutes"},
{q:"Cleopatra lived closer in time to the Moon landing than to the building of the…",a:"Great Pyramid of Giza"},
{q:"The dot over a lowercase “i” is called a…",a:"tittle"},
{q:"The Eiffel Tower grows by about 15 cm in the…",a:"summer heat"}];
function bfNew(){P.item=P.bq[P.round%P.bq.length];P.round++;P.fakes={};P.v={};P.res=[];P.i=0;P.ph="wpass";P.err=""}
function bluffView(g,card,end,nm){const top=`<div class="top"><button class="link" onclick="home_()">Back</button></div>`;let b="";const it=P.item,q=`<p class="q">${it.q}</p>`;
if(P.ph==="wpass")b=card(`<div class="lbl">Question ${P.round}</div><p class="q">Pass the phone to ${nm}</p><div class="lbl">Don’t let anyone see your answer</div>`)+`<div class="sheet"><button class="btn" onclick="P.ph='write';P.err='';render()">I’m ${nm}</button></div>`;
else if(P.ph==="write")b=card(`<div class="lbl">Write a believable fake answer</div>${q}`)+`<div class="sheet"><input id="fk" class="inp" autocomplete="off" maxlength="60" placeholder="Your fake answer" aria-label="Fake answer"><div class="fb"><span>${P.err}</span></div><button class="btn" onclick="bfSend()">Submit</button></div>`;
else if(P.ph==="vpass")b=card(`<p class="q">Pass the phone to ${nm}</p><div class="lbl">Time to vote</div>`)+`<div class="sheet"><button class="btn" onclick="P.ph='vote';render()">I’m ${nm}</button></div>`;
else if(P.ph==="vote")b=card(`<div class="lbl">Which answer is the real one?</div>${q}`)+`<div class="sheet">${P.opts.map((o,k)=>o.by===P.i?"":`<button class="mix" onclick="bfVote(${k})"><span>${esc(o.t)}</span><span>›</span></button>`).join("")}</div>`;
else b=card(`<div class="lbl">The real answer</div><p class="cl">${esc(it.a)}</p>`)+`<div class="sheet">${P.res.map(r=>`<div class="fb"><span>${r}</span></div>`).join("")}${sb()}<button class="btn" onclick="bfNext()">Next question</button><button class="mix" onclick="home_()"><span>Back to games</span><span>›</span></button></div>`;
return top+b}
function bfSend(){const t=($("fk").value||"").trim(),l=t.toLowerCase();
if(t.length<2){P.err="Write at least 2 letters.";return render()}
if(l===P.item.a.toLowerCase()||Object.values(P.fakes).some(x=>x.toLowerCase()===l)){P.err="Too close to another answer. Try again.";return render()}
P.fakes[P.i]=t;P.i++;
if(P.i>=P.names.length){P.opts=shuf([{t:P.item.a,by:-1},...Object.entries(P.fakes).map(([k,v])=>({t:v,by:+k}))]);P.i=0;P.ph="vpass"}else P.ph="wpass";render()}
function bfVote(k){P.v[P.i]=k;P.i++;if(P.i>=P.names.length){bfScore();P.ph="reveal"}else P.ph="vpass";render()}
function bfScore(){P.res=[];for(const [i,k] of Object.entries(P.v)){const o=P.opts[k],v=esc(P.names[i]);if(o.by===-1){P.sc[i]+=2;P.res.push(`${v} found the truth (+2)`)}else{P.sc[o.by]+=1;P.res.push(`${v} fell for ${esc(P.names[o.by])}’s answer (+1 for them)`)}}}
function bfNext(){bfNew();render()}

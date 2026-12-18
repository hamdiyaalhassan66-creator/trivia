/* Couples and date night games. Add prompts to DB; the engine handles each mode. */
const cQ=(q,...o)=>({q,o}),cN=q=>({q,o:"n"}),cZ=(q,a,...o)=>({q,a,o:[a,...o]});
const CP=[
["cq","Couples Quiz","QA","How well do you really know each other?","guess","#FFD6EC"],
["kwm","How Well Do You Know Me?","ME?","Favourites, habits and memories","guess","#FFDDE9"],
["ll","Love Languages","LOVE","How you give and receive love","lang","#F9D5F0"],
["ctd","Truth or Dare: Couples","T/D","Romantic truths, sweet dares","td","#FFD0DC"],
["cwyr","Would You Rather: Couples","A/B","Romantic and funny choices","match","#FFE0E8"],
["cnhie","Never Have I Ever: Couples","NHIE","Reveal the sweet and funny secrets","tap","#FFD9EC"],
["nwg","The Newlywed Game","MR","Predict your partner’s answers","guess","#FFE3DA"],
["ttl","Two Truths and a Lie","2+1","Spot the lie","lie","#F5D6F5"],
["fi","First Impressions","1st","What you thought when you met","deck","#FFD6E6"],
["ols","Our Love Story","OLS","Test your memory of your journey","deck","#FFDCE0"],
["gma","Guess My Answer","GMA","Predict how your partner would respond","guess","#FADDF2"],
["rt","Relationship Trivia","TRIV","Love, romance and dating trivia","quiz","#FFD6EC"],
["wml","Who’s Most Likely To?","WHO?","Which of you is more likely to…","match","#FFE0D6"],
["lol","Love or Lie","L/L","Real story or made up?","lie","#EED8FA"],
["tot","This or That: Couples","A|B","Quick romantic choices","match","#FFE3EE"],
["fts","Finish the Sentence","…","Complete the romantic prompts","deck","#FFD9E3"],
["ml","Memory Lane","MEM","Special moments and shared memories","deck","#FFE0D9"],
["ct","The Compatibility Test","%","How compatible are you?","match","#F8D6EA"],
["q36","36 Questions to Fall in Love","36","Questions that build closeness","deck","#FFD6E0"],
["dnr","Date Night Roulette","GO","Spin for tonight’s date idea","deck","#FFE6D0"],
["gls","Guess the Love Song","♪","Name the artist from song titles","quiz","#E8D9FF"],
["dd","Dream Date","DD","Describe your ideal date","match","#FFDCEB"],
["hmr","How Much Do You Remember?","REM","Little details about your partner","deck","#FFE1E6"],
["ld","The Love Dilemma","LD?","How would you handle it?","match","#F7D8E8"],
["fb","Flirt Battle","FLIRT","Smoothest, funniest, most charming","tap","#FFD3DE"]];
const CHW={
deck:["Sit together and put other screens away.","The phone shows a card and whose turn it is. Read it aloud and answer.","Your partner can ask a follow-up before you move on.","Tap the button for the next card."],
td:["Take turns. The phone shows whose turn it is.","Pick Truth or Dare, then read the card aloud.","Answer honestly or do the dare.","Tap Done for +1, or Skip."],
tap:["Read the card aloud.","Tap the name of whoever scores the point. Tap both for a tie.","Tap Next card."],
guess:["Take turns. One player answers secretly while the other looks away.","Pass the phone. The other player guesses what they picked.","The answer is revealed. A correct guess is +1.","Roles swap each question. 8 questions per game."],
match:["Pass the phone so each of you picks an answer in private.","Both picks are revealed together.","Matching picks count as a match.","At the end you see your match percentage."],
quiz:["Take turns answering multiple choice questions.","Tap an answer. Each correct answer is +1.","10 questions per game.","The higher score wins."],
lang:["Each player answers 10 quick questions in private, passing the phone between you.","Each question asks which of two things means more to you.","See each player’s love language and how they compare."],
ttl:["Take turns as the storyteller. The phone says who.","The storyteller privately picks which of their three statements is the lie, then says all three aloud.","Pass the phone. The other player taps the statement they think is the lie.","A correct guess is +1 for the guesser. If they’re fooled, the storyteller gets +1. 6 rounds."],
lol:["Take turns as the storyteller. The phone says who.","The storyteller reads the prompt and privately picks whether their story is real or made up.","They tell the story aloud, then pass the phone. The other player taps Real or Made up.","A correct guess is +1 for the guesser. If they’re fooled, the storyteller gets +1. 6 rounds."],
cnhie:["Read the card aloud. It starts with “Never have I ever”.","Tap the name of anyone who has done it. Tap both if you both have.","Tap Next card. The tally shows who has done the most.","No drinking needed. It’s about the stories."],
fb:["Read the challenge aloud.","Take turns delivering your best line. Try not to laugh.","Tap the name of whoever won the round.","Tap Next card. The tally shows the smoothest flirt."],
q36:["Sit somewhere comfortable and put other screens away.","The questions are in order and get more personal across three sets of 12.","Both of you answer every question. Listen fully before you reply.","Tap Next question. Stop whenever you like."],
dnr:["Tap to reveal tonight’s idea: an activity, a challenge or a conversation.","Do it together.","Tap Spin again for another idea."],
wml:["Pass the phone so each of you picks which partner fits the question, in private.","Both picks are revealed together.","If you both pick the same person, it’s a match.","10 questions per game."]};
const CG={},CD={
fi:{lead:"First impressions"},ols:{lead:"Our love story"},fts:{lead:"Finish the sentence"},ml:{lead:"Memory lane"},
hmr:{lead:"Answer, then your partner confirms"},dnr:{lead:"Tonight’s pick",btn:"Spin again",nw:1}};
const dArt=t=>person(50,108,22,"s")+person(150,108,22,"n")+`<path class="m" transform="translate(100 52) scale(.95)" d="${HEART}"/><text x="100" y="58" font-size="${t.length>3?12:16}" text-anchor="middle">${t}</text>`;
CP.forEach(([id,n,g,s,m,c])=>{CG[id]={m};PG[id]={n,g,c,s};NG[id]=1;INFO[id]={t:"date two",p:"2",max:2,how:CHW[id]||CHW[m]};ART[id]=dArt(g)});

const LL=["Words of affirmation","Quality time","Gifts","Acts of service","Physical touch"],
LS=["Hearing “I’m proud of you”","Undistracted time together","A thoughtful surprise","Help with something I’m dreading","A long, warm hug"],
LP=[[0,1],[0,2],[0,3],[0,4],[1,2],[1,3],[1,4],[2,3],[2,4],[3,4]];

const DB={
cq:[cQ("Favourite way to spend a free evening","Movie night","Going out","Cooking at home","An early night"),
cQ("Morning person or night owl?","Morning person","Night owl"),
cQ("Go-to comfort food","Jollof","Pizza","Noodles","Chocolate"),
cQ("Biggest pet peeve","Being late","Loud chewing","A messy room","Slow replies"),
cQ("Dream holiday","Beach","City break","Mountains","Road trip"),
cQ("Would most like to receive","A surprise gift","A handwritten note","A planned date","A long hug"),
cQ("How they handle stress","Talk it out","Go quiet","Stay busy","Sleep it off"),
cQ("Favourite weather","Hot and sunny","Rainy","Cool and breezy","Cold and cosy"),
cQ("First thing they do after waking up","Check the phone","Check the time","Drink water","Go back to sleep"),
cQ("Perfect weekend","An adventure","Total rest","Time with friends","Time with family")],
kwm:[cQ("Favourite type of music","Afrobeats","Hip hop","Pop","Gospel or soul"),
cQ("Favourite kind of film","Comedy","Action","Romance","Thriller"),
cQ("Best way to spend a birthday","A big party","Dinner for two","A quiet day","A trip away"),
cQ("Texting style","Instant replies","Voice notes","Prefers calls","Replies later"),
cQ("Favourite drink","Tea or coffee","Juice","Soda","Water"),
cQ("Happiest childhood memory involves","Family","Food","Games","Travel"),
cQ("Ideal pet","Dog","Cat","Something unusual","No pets"),
cQ("Superpower they would pick","Flying","Invisibility","Mind reading","Time travel"),
cQ("Hardest to say no to","Dessert","A nap","A sale","One more episode"),
cQ("How they feel about surprises","Loves them","Hates them","Depends","Needs a warning")],
nwg:[cN("Who said “I love you” first?"),cN("Who is the better cook?"),cN("Who falls asleep first?"),cN("Who is more stubborn?"),cN("Who takes longer to get ready?"),cN("Who is more romantic?"),cN("Who apologises first after an argument?"),cN("Who is the better driver?"),cN("Who gets jealous more easily?"),cQ("Favourite place we’ve been together","A restaurant","A trip","Home","Somewhere outdoors")],
gma:[cQ("Won a million today: first move","Buy a home","Travel the world","Save it","Share it with family"),
cQ("Stranded on an island with one thing","My phone","Good food","A book","My partner"),
cQ("Ideal romantic gesture","A surprise visit","A love letter","A cooked dinner","A weekend trip"),
cQ("Where would you live?","A big city","A beach town","The countryside","Abroad"),
cQ("If I forgot our anniversary","Laugh it off","Quietly upset","Tease me for weeks","Plan a redo"),
cQ("Date night pick","Dinner out","Stay in","Live music","An adventure"),
cQ("Would rather have more","Time","Money","Energy","Luck"),
cQ("Relive one day","Our first date","A birthday","Graduation day","An ordinary Sunday"),
cQ("Best kind of gift","Jewellery","A gadget","An experience","Something handmade"),
cQ("Quickest way to cheer them up","Food","A hug","A joke","Time alone")],
ctd:{T:["What’s the sweetest thing I’ve done for you?","What did you first notice about me?","What’s your favourite thing about our relationship?","What’s a habit of mine that secretly makes you laugh?","What’s something you wish we did more often?","When did you realise you liked me?","What’s a fear you’ve never told me about?","What’s a dream you want us to chase together?","What’s your favourite photo of us?","What’s something you’ve been meaning to tell me?"],
D:["Give your partner a 30 second shoulder massage.","Whisper something sweet in their ear.","Slow dance for one minute.","Look into each other’s eyes for 20 seconds without laughing.","Say three things you love about them in a silly voice.","Draw a heart on their hand.","Recreate your first hug.","Serenade them with any song for 15 seconds.","Plan a surprise date out loud, right now.","Give them a forehead kiss and a compliment."]},
cwyr:[cQ("Would you rather…","Cuddle on the sofa all day","Explore somewhere new all day"),cQ("Would you rather…","Have a surprise party","Have a quiet dinner for two"),cQ("Would you rather…","Cook together every night","Order food every night"),cQ("Would you rather…","Receive a love letter","Receive a song written for you"),cQ("Would you rather…","Travel the world for a year","Build your dream home"),cQ("Would you rather…","Always know what your partner is thinking","Always know what they’ll say next"),cQ("Would you rather…","Slow dance in the kitchen","Sing together in the car"),cQ("Would you rather…","Marry on a beach","Marry in a big family celebration"),cQ("Would you rather…","Say “I love you” every day","Show it with small actions every day"),cQ("Would you rather…","Have a movie marathon","Have a game marathon")],
cnhie:["sent a message to my partner and regretted it.","pretended to like something my partner loves.","looked through my partner’s old photos before we met.","practised what to say before calling them.","been jealous for no reason.","cried because of something sweet they did.","hidden a gift I bought for them.","forgotten a date we’d planned.","kept a ticket or memento from one of our dates.","fallen asleep during one of our movie nights.","checked my phone during a date.","told a white lie to avoid an argument."],
ttl:["Your childhood","Food and eating","Travel","School or work","Hidden talents","Embarrassing moments","Family","Pets and animals"],
fi:["What did you think when you first saw me?","What did you notice first about me?","What was the first thing I said that made you smile?","Did you think we’d end up together? When did you know?","What did you get wrong about me at first?","What was your first impression of my family or friends?","What was your first thought after our first conversation?","What surprised you most when you got to know me?","What do you remember about what I wore?","When did you first feel nervous around me?"],
ols:["Where did we first meet? What was the day like?","What did we eat on our first meal together?","What did we do on our first date?","When did we first say “I love you”?","What was our first trip together?","What was our first argument about?","What was the first gift we gave each other?","What song reminds you of us, and why?","When did you know this was serious?","What’s the funniest thing that’s happened to us?"],
rt:[cZ("In Romeo and Juliet, what is Juliet’s family name?","Capulet","Montague","Verona","Tybalt"),cZ("Which Shakespeare comedy features Beatrice and Benedick?","Much Ado About Nothing","As You Like It","Twelfth Night","The Tempest"),cZ("Which Greek god is the god of love?","Eros","Zeus","Apollo","Hermes"),cZ("What is the traditional gift for a first wedding anniversary?","Paper","Silver","Gold","Pearls"),cZ("Which material is traditional for a 25th wedding anniversary?","Silver","Gold","Ruby","Diamond"),cZ("The Taj Mahal was built as a monument to love in which country?","India","Egypt","Turkey","Pakistan"),cZ("Who wrote Pride and Prejudice?","Jane Austen","Charlotte Brontë","Emily Brontë","Mary Shelley"),cZ("On which date is Valentine’s Day?","14 February","14 March","1 February","14 January"),cZ("Which stone is traditional for a 40th wedding anniversary?","Ruby","Emerald","Sapphire","Pearl"),cZ("What is the French phrase for ‘love at first sight’?","Coup de foudre","Joie de vivre","Mon cher","Déjà vu"),cZ("In which city is the Pont des Arts, famous for its love locks?","Paris","Rome","Venice","Prague"),cZ("What is the Roman name for the god of love?","Cupid","Mars","Jupiter","Neptune"),cZ("Which colour rose traditionally means deep love?","Red","Yellow","White","Orange")],
wml:["Who is most likely to cry at a film?","Who is most likely to get lost on the way?","Who is most likely to say sorry first?","Who is most likely to forget an anniversary?","Who is most likely to plan a surprise?","Who is most likely to fall asleep during a film?","Who is most likely to take too many photos?","Who is most likely to eat the last bite?","Who is most likely to spend too much on a gift?","Who is most likely to start dancing in public?"].map(cN),
lol:["Tell a story about a time you got lost.","Tell a story about a time you were embarrassed.","Tell a story about a fun trip.","Tell a story about meeting someone famous.","Tell a story about a school memory.","Tell a story about a time you were scared.","Tell a story about a gift gone wrong.","Tell a story about a strange coincidence."],
tot:[["Beach","Mountains"],["Dinner","Brunch"],["A film at home","A concert out"],["Sunrise","Sunset"],["Texting","Calling"],["Surprise","Plan"],["Sweet","Salty"],["Road trip","Flight"],["Dance floor","Dinner table"],["A hug","A kiss"],["A coffee date","An ice cream date"],["Spontaneous","Scheduled"]].map(p=>cQ("This or that?",...p)),
fts:["I feel most loved when…","I felt closest to you when…","One thing I admire about you is…","My favourite thing we do together is…","I love it when you…","I knew I was falling for you when…","Something I’d love for us to try is…","I feel proud of you when…","A little thing you do that I never mention is…","If I could freeze one moment with you, it would be…","I feel safest when…","In ten years I hope we…"],
ml:["What’s your favourite memory of us?","Which date night would you repeat?","What’s the best meal we’ve shared?","Which outing made you laugh the most?","What small moment do you think about often?","Which celebration was the most special?","What’s the best surprise we’ve had?","When did we laugh until we cried?","What’s the sweetest thing I’ve done for you?","Which photo of us is your favourite, and why?"],
ct:[cQ("Ideal Saturday morning","Sleeping in","An early workout","Brunch out","Chores, then relax"),cQ("Money habit","Saver","Spender","Planner","Go with the flow"),cQ("Where to live long term","City","Suburb","Countryside","Abroad"),cQ("Pets","Dog person","Cat person","Both","None"),cQ("Handling disagreements","Talk right away","Cool off first","Write it down","Laugh it off"),cQ("Perfect night in","A series marathon","Cooking together","Games","Quiet reading"),cQ("Time with friends","Very often","Sometimes","Rarely","Only each other"),cQ("Tidiness","Spotless","Tidy enough","Organised chaos","What mess?"),cQ("Planning","Plan everything","A rough plan","Wing it","Let my partner decide"),cQ("Showing love","Words","Time","Gifts","Touch")],
q36:["Who would you invite to dinner, past or present, and why?","Would you like to be famous? In what way?","What would a perfect day look like for you?","Do you sing in private? Where?","What do you hope to be doing in five years?","What’s a skill you wish you had?","What’s the best gift you’ve ever received?","What’s your favourite childhood memory?","What are you grateful for today?","What would you change about how you were raised?","Tell your life story in two minutes.","What do you value most in a friendship?",
"What’s something you’ve always wanted to do but haven’t yet?","What’s your biggest regret so far?","What’s a moment you’re proud of that no one knows about?","How do you deal with stress and sadness?","What do you need most from the people close to you?","What’s the kindest thing someone has done for you?","What was your best day this year?","Which of your habits would you most like to change?","What makes you feel most understood?","What do you do when you feel afraid?","What’s the hardest thing you’ve had to forgive?","Which of your qualities do you like best?",
"What do you admire most about me?","What do you wish we talked about more?","What’s something about us you’d never want to change?","When have you felt most proud of us?","What’s a worry you’ve been carrying that you’d like to share?","How do you want me to support you when things get hard?","What small thing do I do that makes your day better?","What dream do you want us to chase together?","What’s one thing you’ve never told me?","What do you think we’ll laugh about in ten years?","Look at each other in silence for one minute, then share what you felt.","What would you like to say to me right now?"],
dnr:["Activity: cook a dish neither of you has tried.","Activity: take a walk and find a spot to watch the sunset.","Activity: build a blanket fort and watch a film.","Challenge: take five silly couple selfies in five different poses.","Challenge: learn a short dance together.","Challenge: draw each other in two minutes.","Conversation: share your first memory of us.","Conversation: what do you want us to do this year?","Activity: have a picnic anywhere, even the living room floor.","Activity: visit a place neither of you has been.","Challenge: write each other a three-line note.","Challenge: invent a secret handshake.","Conversation: tell each other three things you appreciate.","Activity: play a board game or cards with a silly forfeit.","Activity: order food from somewhere new.","Activity: stargaze or watch the night sky.","Challenge: cook a meal together without speaking.","Conversation: plan your dream holiday together.","Activity: play your favourite songs and rate each other’s taste.","Challenge: recreate your first date meal or outfit."],
gls:[cZ("Name the artist: “Perfect”, “Thinking Out Loud”, “Photograph”","Ed Sheeran","Sam Smith","Bruno Mars","Shawn Mendes"),cZ("Name the artist: “All of Me”, “Ordinary People”, “Green Light”","John Legend","Usher","Trey Songz","Ne-Yo"),cZ("Who sang “I Will Always Love You” in the film The Bodyguard?","Whitney Houston","Mariah Carey","Celine Dion","Aretha Franklin"),cZ("Name the artist: “Love Story”, “Lover”, “Enchanted”","Taylor Swift","Katy Perry","Selena Gomez","Olivia Rodrigo"),cZ("Who recorded “Can’t Help Falling in Love” in 1961?","Elvis Presley","Frank Sinatra","Nat King Cole","Dean Martin"),cZ("Which singer made “At Last” a classic in 1960?","Etta James","Billie Holiday","Ella Fitzgerald","Nina Simone"),cZ("Name the artist: “Crazy in Love”, “Halo”, “Love on Top”","Beyoncé","Rihanna","Alicia Keys","Ciara"),cZ("Who sang “Love Nwantiti”?","CKay","Rema","Fireboy DML","Joeboy"),cZ("Name the artist: “Your Song”, “Tiny Dancer”, “Can You Feel the Love Tonight”","Elton John","Billy Joel","Rod Stewart","George Michael"),cZ("Who sang “Endless Love” in a duet with Lionel Richie?","Diana Ross","Donna Summer","Gladys Knight","Tina Turner"),cZ("Which duo recorded “Unchained Melody” in 1965?","The Righteous Brothers","Simon & Garfunkel","The Everly Brothers","Hall & Oates"),cZ("Name the artist: “Make You Feel My Love”, “Someone Like You”, “Hello”","Adele","Sia","Dua Lipa","Lana Del Rey")],
dd:[cQ("Where does it happen?","A rooftop","The beach","A cosy restaurant","A park or garden"),cQ("What time?","Sunrise","Afternoon","Sunset","Late night"),cQ("What do we do?","Dinner and a film","Dancing","A walk or hike","Games and snacks"),cQ("What do we eat?","Street food","Fine dining","Home cooking","A picnic"),cQ("What’s the music?","A live band","Slow jams","Afrobeats","Just talking"),cQ("How do we get there?","Walk","Drive","A mystery ride","Public transport"),cQ("The finishing touch","Stargazing","Dessert","One last dance","A goodnight kiss")],
hmr:["What’s my favourite snack?","What was the last thing I told you I was worried about?","What’s my favourite colour?","What’s the name of my childhood best friend?","What did I order on our first date?","What’s a dream I’ve told you about?","What’s my biggest fear?","Which of my friends do I talk about most?","What was I doing the last time I was truly excited?","What do I always say when I’m tired?"],
ld:[cQ("You both forgot to book the anniversary dinner","Cook at home","Find any open place","Make it a picnic"),cQ("Your partner’s cooking tastes terrible","Eat it with a smile","Laugh and order food","Offer to cook next time"),cQ("You find your partner’s hidden birthday gift","Pretend you didn’t see","Peek inside","Tell them you found it"),cQ("It’s raining on your outdoor date","Go anyway","Move indoors","Cancel and cuddle"),cQ("You both want the last slice","Split it","Rock paper scissors","Give it away"),cQ("They send a very long voice note","Listen right away","Reply later","Ask for a text"),cQ("You’re late and they’re waiting","Call ahead","Run and arrive sweaty","Send a funny text"),cQ("They snore","Nudge them","Use earplugs","Move to the sofa")],
fb:["Give your partner a compliment using only food words.","Deliver the cheesiest pick-up line you know.","Compliment your partner in a film trailer voice.","Describe your partner’s smile like a poet.","Flirt using only a made-up language.","Sing one line of a song you make up about them.","Use a famous city in your best pick-up line.","Pretend you’re meeting for the first time and charm them.","Say a flirty text out loud, then act it out.","Give three compliments in ten seconds."]};

const _xGo3=xGo;xGo=function(){return CG[P.g]?cdGo():_xGo3()};
const _xP3=xParty;xParty=function(){return CG[P.g]?`<div class="top"><button class="link" onclick="home_()">Back</button></div>`+cdView():_xP3()};

function cdGo(){clearInterval(P.tm);const id=P.g,m=CG[id].m,b=DB[id]||[],R={guess:8,match:10,lie:6,quiz:10}[m];
Object.assign(P,{i:0,sc:[0,0],n:0,ph:"pass",votes:[],mt:0,hit:[],a:null,gj:null,kind:null,text:"",lt:[[0,0,0,0,0],[0,0,0,0,0]],qn:0});
if(m==="deck")P.deck=id==="q36"?b.slice():shuf(b);
else if(m==="td")P.ph="pick";
else if(m==="tap")P.deck=shuf(b);
else if(m==="quiz")P.deck=shuf(b).slice(0,R).map(x=>({...x,o:shuf(x.o)}));
else if(m==="lang")P.deck=shuf(LP).map(p=>Math.random()<.5?p:[p[1],p[0]]);
else P.deck=shuf(b).slice(0,R);
view="party";render()}
function cdView(){return({deck:cdDeck,td:cdTd,tap:cdTap,guess:cdGuess,match:cdMatch,lie:cdLie,quiz:cdQuiz,lang:cdLang})[CG[P.g].m]()}
const cdOpts=q=>q.o==="n"?P.names.slice():q.o;
function cdOver(){const [a,b]=P.sc,w=a===b?"It’s a tie":esc(P.names[a>b?0:1])+" wins";
return xc(P.g,`<div class="lbl">Game over</div><p class="q">${w}</p><div class="lbl">${esc(P.names[0])} ${a} · ${esc(P.names[1])} ${b}</div>`)+`<div class="sheet">${xend}</div>`}
function cdNextQ(){P.n++;P.ph=P.n>=P.deck.length?"over":"pass";render()}

/* deck */
function cdDeck(){const id=P.g,c=CD[id]||{},nm=esc(P.names[P.i]);
if(id==="q36"&&P.n>=P.deck.length)return xc(id,`<p class="q">All 36 done</p><div class="lbl">Thank you for sharing.</div>`)+`<div class="sheet">${xend}</div>`;
const lead=id==="q36"?`Set ${Math.floor(P.n/12)+1} of 3 · question ${P.n+1}`:(c.lead||"Take turns");
return xc(id,`<div class="lbl">${lead}</div><p class="q">${P.deck[P.n%P.deck.length]}</p>${c.nw?"":`<div class="lbl">Turn: ${nm}</div>`}`)+`<div class="sheet"><button class="btn" onclick="cdNext()">${c.btn||(id==="q36"?"Next question":"Next card")}</button></div>`}
function cdNext(){P.n++;P.i=1-P.i;render()}

/* truth or dare */
function cdTd(){const nm=esc(P.names[P.i]);
if(P.ph==="pick")return xc("ctd",`<p class="q">${nm}, truth or dare?</p>`)+`<div class="sheet"><div class="opts"><button class="pill" onclick="cdTdPick('T')">Truth</button><button class="pill" onclick="cdTdPick('D')">Dare</button></div>${sb()}</div>`;
return xc("ctd",`<div class="lbl">${P.kind==="T"?"Truth":"Dare"} for ${nm}</div><p class="q">${P.text}</p>`)+`<div class="sheet"><div class="opts"><button class="pill ok" onclick="cdTdDone(1)">Done (+1)</button><button class="pill" onclick="cdTdDone(0)">Skip</button></div>${sb()}</div>`}
function cdTdPick(k){P.kind=k;P.text=rnd(DB.ctd[k]);P.ph="card";render()}
function cdTdDone(d){P.sc[P.i]+=d;P.i=1-P.i;P.ph="pick";render()}

/* tap (Never Have I Ever, Flirt Battle) */
function cdTap(){const id=P.g,q=(id==="cnhie"?"Never have I ever ":"")+P.deck[P.n%P.deck.length];
return xc(id,`<p class="q">${q}</p><div class="lbl">${id==="cnhie"?"Tap everyone who has":"Tap the winner of this round"}</div>`)+`<div class="sheet"><div class="chips">${P.names.map((n,i)=>`<button class="chip ${P.hit.includes(i)?"on":""}" onclick="cdHit(${i})">${esc(n)} · ${P.sc[i]}</button>`).join("")}</div><button class="btn" onclick="cdTapNext()">Next card</button></div>`}
function cdHit(i){const j=P.hit.indexOf(i);j<0?P.hit.push(i):P.hit.splice(j,1);render()}
function cdTapNext(){P.hit.forEach(i=>P.sc[i]++);P.hit=[];P.n++;render()}

/* guess: one answers, the other predicts */
function cdGuess(){const q=P.deck[P.n],a=P.n%2,g=1-a,A=esc(P.names[a]),Gs=esc(P.names[g]),hd=`Question ${P.n+1} of ${P.deck.length}`,O=cdOpts(q),
pills=f=>`<div class="opts">${O.map((o,j)=>`<button class="pill" onclick="${f}(${j})">${esc(o)}</button>`).join("")}</div>`;
if(P.ph==="pass")return xc(P.g,`<div class="lbl">${hd}</div><p class="q">Pass the phone to ${A}</p><div class="lbl">${Gs}, look away.</div>`)+`<div class="sheet"><button class="btn" onclick="P.ph='ans';render()">I’m ${A}, show the question</button></div>`;
if(P.ph==="ans")return xc(P.g,`<div class="lbl">${A}, answer honestly</div><p class="q">${q.q}</p>`)+`<div class="sheet">${pills("cdAns")}</div>`;
if(P.ph==="pass2")return xc(P.g,`<div class="lbl">${hd}</div><p class="q">Pass the phone to ${Gs}</p><div class="lbl">${A}, say nothing.</div>`)+`<div class="sheet"><button class="btn" onclick="P.ph='gue';render()">I’m ${Gs}, show the question</button></div>`;
if(P.ph==="gue")return xc(P.g,`<div class="lbl">${Gs}, what did ${A} pick?</div><p class="q">${q.q}</p>`)+`<div class="sheet">${pills("cdGue")}</div>`;
if(P.ph==="res"){const ok=P.a===P.gj;return xc(P.g,`<div class="lbl">${ok?"Correct, +1":"Not quite"}</div><p class="q">${q.q}</p><div class="lbl">${A} picked: ${esc(O[P.a])}<br>${Gs} guessed: ${esc(O[P.gj])}</div>`)+`<div class="sheet">${sb()}<button class="btn" onclick="cdNextQ()">${P.n<P.deck.length-1?"Next question":"Final scores"}</button></div>`}
return cdOver()}
function cdAns(j){P.a=j;P.ph="pass2";render()}
function cdGue(j){P.gj=j;if(j===P.a)P.sc[1-P.n%2]++;P.ph="res";render()}

/* match: both pick, then compare */
function cdMatch(){const q=P.deck[P.n],nm=esc(P.names[P.i]||""),hd=`Question ${P.n+1} of ${P.deck.length}`,O=cdOpts(q);
if(P.ph==="pass")return xc(P.g,`<div class="lbl">${hd}</div><p class="q">Pass the phone to ${nm}</p><div class="lbl">Pick in private.</div>`)+`<div class="sheet"><button class="btn" onclick="P.ph='pick';render()">I’m ${nm}, show the question</button></div>`;
if(P.ph==="pick")return xc(P.g,`<div class="lbl">${nm}, your pick</div><p class="q">${q.q}</p>`)+`<div class="sheet"><div class="opts">${O.map((o,j)=>`<button class="pill" onclick="cdPick(${j})">${esc(o)}</button>`).join("")}</div></div>`;
if(P.ph==="res"){const ok=P.votes[0]===P.votes[1];return xc(P.g,`<div class="lbl">${ok?"A match!":"Different picks"}</div><p class="q">${q.q}</p><div class="lbl">${esc(P.names[0])}: ${esc(O[P.votes[0]])}<br>${esc(P.names[1])}: ${esc(O[P.votes[1]])}</div>`)+`<div class="sheet"><div class="chips"><span class="chip">Matches · ${P.mt}</span></div><button class="btn" onclick="cdMatchNext()">${P.n<P.deck.length-1?"Next question":"See results"}</button></div>`}
return xc(P.g,`<div class="lbl">${P.g==="ct"?"Compatibility":"Matching answers"}</div><p class="q">${Math.round(P.mt/P.deck.length*100)}%</p><div class="lbl">${P.mt} of ${P.deck.length} answers matched.</div>`)+`<div class="sheet">${xend}</div>`}
function cdPick(j){P.votes[P.i]=j;P.i++;if(P.i<2)P.ph="pass";else{if(P.votes[0]===P.votes[1])P.mt++;P.ph="res"}render()}
function cdMatchNext(){P.n++;if(P.n>=P.deck.length)P.ph="over";else{P.i=0;P.votes=[];P.ph="pass"}render()}

/* lie: Two Truths and a Lie, Love or Lie */
function cdLie(){const id=P.g,tt=id==="ttl",q=P.deck[P.n],t=P.n%2,g=1-t,T=esc(P.names[t]),Gs=esc(P.names[g]),hd=`Round ${P.n+1} of ${P.deck.length}`,
L=tt?["Statement 1","Statement 2","Statement 3"]:["Real story","Made up"],pr=tt?"Theme: "+q:q,
pills=f=>`<div class="opts">${L.map((o,j)=>`<button class="pill" onclick="${f}(${j})">${o}</button>`).join("")}</div>`;
if(P.ph==="pass")return xc(id,`<div class="lbl">${hd}</div><p class="q">Pass the phone to ${T}</p><div class="lbl">${Gs}, look away.</div>`)+`<div class="sheet"><button class="btn" onclick="P.ph='set';render()">I’m ${T}, show my prompt</button></div>`;
if(P.ph==="set")return xc(id,`<div class="lbl">${T}</div><p class="q">${pr}</p><div class="lbl">${tt?"Think of three statements: two true, one lie. Which statement is the lie?":"Think of your story. Is it real or made up?"}</div>`)+`<div class="sheet">${pills("cdSet")}</div>`;
if(P.ph==="pass2")return xc(id,`<div class="lbl">${hd}</div><p class="q">Pass the phone to ${Gs}</p><div class="lbl">${T}, now ${tt?"say your three statements aloud, numbered 1 to 3.":"tell your story aloud."}</div>`)+`<div class="sheet"><button class="btn" onclick="P.ph='gue';render()">I’m ${Gs}, I’m ready</button></div>`;
if(P.ph==="gue")return xc(id,`<div class="lbl">${Gs}, ${tt?"which one is the lie?":"real or made up?"}</div><p class="q">${pr}</p>`)+`<div class="sheet">${pills("cdLieGue")}</div>`;
if(P.ph==="res"){const ok=P.a===P.gj;return xc(id,`<div class="lbl">${ok?Gs+" spotted it, +1":T+" fooled them, +1"}</div><p class="q">${tt?"The lie was statement "+(P.a+1):"The story was "+(P.a?"made up":"real")}</p><div class="lbl">${Gs} guessed ${tt?"statement "+(P.gj+1):(P.gj?"made up":"real")}.</div>`)+`<div class="sheet">${sb()}<button class="btn" onclick="cdNextQ()">${P.n<P.deck.length-1?"Next round":"Final scores"}</button></div>`}
return cdOver()}
function cdSet(j){P.a=j;P.ph="pass2";render()}
function cdLieGue(j){P.gj=j;P.sc[j===P.a?1-P.n%2:P.n%2]++;P.ph="res";render()}

/* quiz: take turns */
function cdQuiz(){if(P.ph==="over")return cdOver();
const q=P.deck[P.n],nm=esc(P.names[P.n%2]),a=P.ph==="res",ok=a&&q.o[P.gj]===q.a;
return xc(P.g,`<div class="lbl">Question ${P.n+1} of ${P.deck.length} · ${nm}</div><p class="q">${q.q}</p>`)+`<div class="sheet"><div class="opts">${q.o.map((o,j)=>`<button class="pill ${a?(o===q.a?"ok":j===P.gj?"bad":""):""}" ${a?"disabled":""} onclick="cdQz(${j})">${esc(o)}</button>`).join("")}</div>${a?`<div class="fb"><b>${ok?"Correct, +1":"Not quite"}</b><span>${ok?"":"It was "+esc(q.a)+"."}</span></div><button class="btn" onclick="cdNextQ()">${P.n<P.deck.length-1?"Next":"Final scores"}</button>`:sb()}</div>`}
function cdQz(j){const q=P.deck[P.n];P.gj=j;if(q.o[j]===q.a)P.sc[P.n%2]++;P.ph="res";render()}

/* love languages */
function cdLang(){const nm=esc(P.names[P.i]||"");
if(P.ph==="pass")return xc("ll",`<p class="q">Pass the phone to ${nm}</p><div class="lbl">10 quick questions. Answer in private.</div>`)+`<div class="sheet"><button class="btn" onclick="P.ph='ask';P.qn=0;render()">I’m ${nm}, start</button></div>`;
if(P.ph==="ask"){const p=P.deck[P.qn];return xc("ll",`<div class="lbl">${nm} · question ${P.qn+1} of 10</div><p class="q">Which means more to you?</p>`)+`<div class="sheet"><div class="opts">${p.map(k=>`<button class="pill" onclick="cdLangPick(${k})">${LS[k]}</button>`).join("")}</div></div>`}
const top=i=>{const m=Math.max(...P.lt[i]);return P.lt[i].map((v,k)=>v===m?k:-1).filter(k=>k>=0)},tn=i=>top(i).map(k=>LL[k]).join(" and ");
return xc("ll",`<div class="lbl">Your love languages</div><p class="cl">${esc(P.names[0])}: ${tn(0)}</p><p class="cl">${esc(P.names[1])}: ${tn(1)}</p><div class="lbl">${top(0).some(k=>top(1).includes(k))?"You share a love language. Make time for it.":"You speak different languages. Try giving love the way your partner receives it."}</div>`)+`<div class="sheet">${[0,1].map(i=>`<div class="chips">${P.lt[i].map((v,k)=>`<span class="chip">${esc(P.names[i])} · ${LL[k]} ${v}</span>`).join("")}</div>`).join("")}${xend}</div>`}
function cdLangPick(k){P.lt[P.i][k]++;P.qn++;if(P.qn>=10){if(P.i===0){P.i=1;P.ph="pass"}else P.ph="res"}render()}
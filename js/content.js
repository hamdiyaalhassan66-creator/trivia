// Extra content packs. Add new prompts here; no engine changes needed.
Q.push(
{t:"show",clues:["A mastermind plans a heist on the Royal Mint of Spain","Red jumpsuits and Dalí masks","“Bella ciao”"],a:"Money Heist",o:["Money Heist","Narcos","Elite","Lupin"]},
{t:"show",clues:["A yellow family in Springfield","A dad who works at a nuclear plant","“D’oh!”"],a:"The Simpsons",o:["The Simpsons","Family Guy","South Park","Bob’s Burgers"]},
{t:"show",clues:["Debt-ridden contestants play deadly children’s games","Green tracksuits and numbered players","Red light, green light"],a:"Squid Game",o:["Squid Game","Alice in Borderland","Lupin","The Platform"]},
{t:"show",clues:["A gangster family in 1920s Birmingham","Razor blades hidden in flat caps","“By order of the Peaky Blinders”"],a:"Peaky Blinders",o:["Peaky Blinders","Boardwalk Empire","Vikings","Ozark"]},
{t:"artist",clues:["“Essence”","“Joro”","“Ojuelegba”"],a:"Wizkid",o:["Wizkid","Burna Boy","Davido","Tems"]},
{t:"artist",clues:["“God’s Plan”","“Hotline Bling”","“One Dance”"],a:"Drake",o:["Drake","Kendrick Lamar","J. Cole","Travis Scott"]},
{t:"artist",clues:["“Umbrella”","“Diamonds”","“We Found Love”"],a:"Rihanna",o:["Rihanna","Beyoncé","Ciara","Ne-Yo"]},
{t:"artist",clues:["“Hello”","“Rolling in the Deep”","“Someone Like You”"],a:"Adele",o:["Adele","Amy Winehouse","Sia","Lana Del Rey"]},
{t:"artist",clues:["“Just the Way You Are”","“Grenade”","“Locked Out of Heaven”"],a:"Bruno Mars",o:["Bruno Mars","Justin Timberlake","The Weeknd","Chris Brown"]},
{t:"tf",q:"A group of flamingos is called a flamboyance.",a:true,f:"It is a real collective noun."},
{t:"tf",q:"Sound travels faster in water than in air.",a:true,f:"Roughly four times faster."},
{t:"tf",q:"The Sahara is the largest desert in the world.",a:false,f:"Antarctica is larger, as a polar desert."},
{t:"tf",q:"Goldfish only have a three-second memory.",a:false,f:"They can remember things for months."},
{t:"tf",q:"Ghana was the first sub-Saharan African country to gain independence from colonial rule.",a:true,f:"Ghana became independent in 1957."},
{t:"tf",q:"Bats are blind.",a:false,f:"All bats can see, and many see well."},
{t:"tf",q:"A day on Venus is longer than its year.",a:true,f:"Venus spins very slowly, so one rotation takes longer than one orbit."},
{t:"word",w:"MARKET",h:"Where you haggle for tomatoes and cloth."},
{t:"word",w:"COCONUT",h:"A hairy brown fruit with water inside."},
{t:"word",w:"LANTERN",h:"A portable light with a handle."},
{t:"word",w:"VOLCANO",h:"A mountain that erupts."},
{t:"word",w:"BASKET",h:"A woven container for carrying things."});
// Finish The Lyrics: public-domain songs only.
Q.push(
{t:"lyric",song:"Twinkle Twinkle Little Star",q:"Twinkle, twinkle, little star, how I wonder…",a:"what you are",o:["what you are","where you are","who you are","why you shine"]},
{t:"lyric",song:"Row, Row, Row Your Boat",q:"Row, row, row your boat, gently down the…",a:"stream",o:["stream","river","creek","lake"]},
{t:"lyric",song:"Amazing Grace",q:"Amazing grace, how sweet the…",a:"sound",o:["sound","song","voice","day"]},
{t:"lyric",song:"Jingle Bells",q:"Dashing through the snow, in a one-horse…",a:"open sleigh",o:["open sleigh","wooden sled","golden coach","farmer’s cart"]},
{t:"lyric",song:"Mary Had a Little Lamb",q:"Mary had a little lamb, its fleece was white as…",a:"snow",o:["snow","milk","cloud","cotton"]},
{t:"lyric",song:"Baa, Baa, Black Sheep",q:"Baa, baa, black sheep, have you any…",a:"wool",o:["wool","milk","corn","hay"]},
{t:"lyric",song:"London Bridge",q:"London Bridge is falling down, my fair…",a:"lady",o:["lady","maiden","darling","princess"]},
{t:"lyric",song:"Take Me Out to the Ball Game",q:"Take me out to the ball game, take me out with the…",a:"crowd",o:["crowd","team","band","boys"]},
{t:"lyric",song:"Oh! Susanna",q:"Oh, I come from Alabama with my banjo on my…",a:"knee",o:["knee","back","arm","lap"]},
{t:"lyric",song:"Home on the Range",q:"Home, home on the range, where the deer and the antelope…",a:"play",o:["play","stay","roam","graze"]},
{t:"lyric",song:"My Bonnie",q:"My Bonnie lies over the…",a:"ocean",o:["ocean","mountain","river","meadow"]},
{t:"lyric",song:"Oh My Darling, Clementine",q:"In a cavern, in a canyon, excavating for a…",a:"mine",o:["mine","well","cave","stone"]});
TR.push("What’s the silliest thing you’ve ever cried about?","What’s a rule you’ve broken that you’d break again?","Who here knows you best, and what do they know?","What’s the most spontaneous thing you’ve done?");
DR.push("Talk like a news reporter until your next turn.","Do your best runway walk across the room.","Say the alphabet backwards, as fast as you can.","Let someone give you a funny nickname for the rest of the game.");
NV.push("sung in the shower and hit every note wrong.","pretended to know a song I’d never heard.","been caught talking to myself.","taken a photo of food before eating it.","left a message on read for days.","cried at an advert.");
WY.push(["Never use social media again","Never watch another film"],["Have a rewind button for your life","Have a pause button"],["Speak every language","Play every instrument"],["Always have to sing","Always have to dance"],["Live without music","Live without TV"],["Be famous but poor","Be rich but unknown"]);
DK.wrong.push("How many days are in a week?","Which animal says “moo”?","What do you wear on your feet?","What is two plus two?");
DK.likely.push("Who’s most likely to talk their way out of a ticket?","Who’s most likely to eat dessert first?","Who’s most likely to start a business?","Who’s most likely to forget where they parked?");
DK.deep.push("What do you wish people asked you more often?","What’s something you’ve changed your mind about?","What does a good day look like for you?","Who has shaped you the most?");
DK.love.push("What’s your favourite memory of us?","What’s something new you’d like us to try?","What made you laugh about me recently?","What does feeling close to me look like?");
WD.charades.push("Dancing azonto","Climbing a tree","Playing drums","Washing clothes");
WD.heads.push("Football","Mango","Police officer","Thunderstorm");
WD.whoami.push("Mark Zuckerberg","Lionel Messi","Oprah Winfrey","Black Panther");
WD.bomb.push("Name a city","Name a car brand","Name a vegetable","Name a school subject");
IM.push({c:"Things at home",w:["Fridge","Sofa","Kettle","Mirror"]},{c:"Transport",w:["Tro tro","Bicycle","Helicopter","Ferry"]});

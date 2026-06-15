
// ============================================================
// Discord Selfbot - Constants & Configuration
// Converted from Python to Node.js
// ============================================================

const chalk = require('chalk');

// ---- Global Variables ----
let channels = '';
let gmembers = [];
let grouplock_group = '0';
let t_members = '';
let reslock = '';
let grouplock = false;
let catreply = false;
let timer = 7412;

// ---- Filter keywords ----
const fag = ['bot', 'AFK', 'afk', 'commands', 'cmds', 'BOT'];

// ---- Channel name templates ----
const channel_names = [
  'general', 'info', 'gaming', 'media', 'suggestions',
  'announcements', 'spam', 'bot-commands', 'testing', 'chat',
  'giveaways', 'rules', 'events', 'joins', 'leaves', 'boosts',
  'other', 'topic', 'off-topic', 'todo', 'reaction-roles',
  'public', 'staff', 'questions', 'answers', 'bump', 'tickets',
  'joins-leaves', 'audit-logs', 'moderator-only', 'nsfw',
  'memes', 'hacking', 'coding'
];

// ---- Color constants (using chalk) ----
const fblue  = chalk.blue;
const fred   = chalk.red;
const fyell  = chalk.yellow;
const fblac  = chalk.black;
const fwhit  = chalk.white;
const fmage  = chalk.magenta;
const fcyan  = chalk.cyan;
const fgree  = chalk.green;
const frese  = chalk.reset; // dummy, chalk auto-resets

const flblue  = chalk.blueBright;
const flred   = chalk.redBright;
const flyell  = chalk.yellowBright;
const flwhit  = chalk.whiteBright;
const flmage  = chalk.magentaBright;
const flcyan  = chalk.cyanBright;
const flgree  = chalk.greenBright;
const flblac  = chalk.blackBright;

// ---- Spacing strings ----
const s  = '                          ';
const ss = '             ';
const xs = '       ';

// ---- L33T substitution table ----
const L33T = {
  a:'4', b:'8', c:'c', d:'d', e:'3', f:'f', g:'6', h:'h', i:'1',
  j:'j', k:'k', l:'1', m:'m', n:'n', o:'0', p:'p', q:'q', r:'r',
  s:'5', t:'7', u:'u', v:'v', w:'w', x:'x', y:'y', z:'z',
  A:'4', B:'8', C:'C', D:'D', E:'3', F:'F', G:'6', H:'H', I:'1',
  J:'J', K:'K', L:'1', M:'M', N:'N', O:'0', P:'P', Q:'Q', R:'R',
  S:'5', T:'7', U:'U', V:'V', W:'W', X:'X', Y:'Y', Z:'Z'
};

// ---- ASCII Art Banner ----
const ascii = `${flcyan('')}

                                         /$$  /$$$$$$  /$$                   /$$    
                                        | $$ /$$__  $$| $$                  | $$    
                      /$$$$$$$  /$$$$$$ | $$| $$  \\__/| $$$$$$$   /$$$$$$  /$$$$$$  
                     /$$_____/ /$$__  $$| $$| $$$$    | $$__  $$ /$$__  $$|_  $$_/  
                    |  $$$$$$ | $$$$$$$$| $$| $$_/    | $$  \\ $$| $$  \\ $$  | $$    
                     \\____  $$| $$_____/| $$| $$      | $$  | $$| $$  | $$  | $$ /$$
                     /$$$$$$$/|  $$$$$$$| $$| $$      | $$$$$$$/|  $$$$$$/  |  $$$$/
                    |_______/  \\_______/|__/|__/      |_______/  \\______/    \\___/       ${frese('')}                                                                                                                         
`;

// ---- Empty / whitespace messages ----
const empty1_mesg = '\u200e\u200e\n';

// ---- Big wall of whitespace ----
const big_wall = `

\u200e\u200e








\u200e\u200e








\u200e\u200e








\u200e\u200e








\u200e\u200e








\u200e\u200e








\u200e\u200e








\u200e\u200e








\u200e\u200e








\u200e\u200e








\u200e\u200e








\u200e\u200e








\u200e\u200e








\u200e\u200e








\u200e\u200e








\u200e\u200e








\u200e\u200e








\u200e\u200e








\u200e\u200e








\u200e\u200e








\u200e\u200e








\u200e\u200e








\u200e\u200e








\u200e\u200e








\u200e\u200e








\u200e\u200e








\u200e\u200e








\u200e\u200e








\u200e\u200e








\u200e\u200e








\u200e\u200e








\u200e\u200e








\u200e\u200e








\u200e\u200e








\u200e\u200e








\u200e\u200e








\u200e\u200e








\u200e\u200e








\u200e\u200e








\u200e\u200e








\u200e\u200e








\u200e\u200e








\u200e\u200e








\u200e\u200e








\u200e\u200e








\u200e\u200e








\u200e\u200e








\u200e\u200e








\u200e\u200e








\u200e\u200e








\u200e\u200e








\u200e\u200e








\u200e\u200e








\u200e\u200e








\u200e\u200e








\u200e\u200e








\u200e\u200e








\u200e\u200e








\u200e\u200e








\u200e\u200e








\u200e\u200e








\u200e\u200e








\u200e\u200e








\u200e\u200e








\u200e\u200e








\u200e\u200e








\u200e\u200e








\u200e\u200e








\u200e\u200e








\u200e\u200e








\u200e\u200e








\u200e\u200e








\u200e\u200e








\u200e\u200e








\u200e\u200e








\u200e\u200e








\u200e\u200e








\u200e\u200e








\u200e\u200e








\u200e\u200e








\u200e\u200e








\u200e\u200e








\u200e\u200e








\u200e\u200e








\u200e\u200e








\u200e\u200e








\u200e\u200e








\u200e\u200e








\u200e\u200e








\u200e\u200e








\u200e\u200e








\u200e\u200e








\u200e\u200e








\u200e\u200e








\u200e\u200e








\u200e\u200e








\u200e\u200e








\u200e\u200e








\u200e\u200e








\u200e\u200e








\u200e\u200e








\u200e\u200e








\u200e\u200e








\u200e\u200e








\u200e\u200e








\u200e\u200e








\u200e\u200e








\u200e\u200e








\u200e\u200e








\u200e\u200e








\u200e\u200e








\u200e\u200e








\u200e\u200e








\u200e\u200e








\u200e\u200e








\u200e\u200e








\u200e\u200e








\u200e\u200e








\u200e\u200e








\u200e\u200e








\u200e\u200e








\u200e\u200e








\u200e\u200e








\u200e\u200e








\u200e\u200e








\u200e\u200e








\u200e\u200e








\u200e\u200e








\u200e`;

// ---- Smaller wall ----
const smaller_wall = `

\u200e\u200e








\u200e\u200e








\u200e\u200e








\u200e\u200e








\u200e\u200e








\u200e\u200e








\u200e\u200e








\u200e\u200e








\u200e\u200e








\u200e\u200e








\u200e\u200e








\u200e\u200e








\u200e\u200e








\u200e\u200e








\u200e\u200e








\u200e\u200e








\u200e\u200e








\u200e\u200e








\u200e\u200e








\u200e\u200e








\u200e\u200e








\u200e\u200e








\u200e\u200e








\u200e\u200e








\u200e\u200e








\u200e\u200e








\u200e\u200e








\u200e\u200e








\u200e\u200e








\u200e\u200e








\u200e\u200e








\u200e\u200e








\u200e\u200e








\u200e\u200e








\u200e\u200e








\u200e\u200e








\u200e\u200e








\u200e\u200e








\u200e\u200e








\u200e\u200e

`;

// ---- Cube text ----
const cubeText = `__***Just a Cube***__
> 
> 
> 
> 
> 
> 
> 
> 
> 
> 
> 
> 
> 
> 
> 
> 
> 
> 
> 
> 
> 
> 
> 
> 
> 
> 
> 
> 
> 
> 
> 
> 
> 
> 
> 
> 
> 
> 
> 
> 
> 
> 
> 
> 
> 
> 
> 
> 
> 
> 
> 
> 
> 
> 
> 
> 
> 
> `;

// ---- Emoji bomb ----
const emoji_bomb = '🤡🧊🤡🧊🤡🧊🤡🧊🤡🧊🤡🧊🤡🧊🤡🧊🤡🧊🤡🧊🤡🧊🤡🧊🤡🧊🤡🧊🤡🧊🤡🧊🤡🧊🤡🧊🤡🧊🤡🧊🤡🧊🤡🧊🤡🧊🤡🧊🤡🧊🤡🧊🤡🧊🤡🧊🤡🧊🤡🧊🤡🧊🤡🧊🤡🧊🤡🧊🤡🧊🤡🧊🤡🧊🤡🧊🤡🧊🤡🧊🤡🧊🤡🧊🤡🧊🤡🧊🤡🧊🤡🧊🤡🧊🤡🧊🤡🧊🤡🧊🤡🧊🤡🧊🤡🧊🤡🧊🤡🧊🤡🧊🤡🧊🤡🧊🤡🧊🤡🧊🤡🧊🤡🧊🤡🧊🤡🧊🤡🧊🤡🧊🤡🧊🤡🧊🤡🧊🤡🧊🤡🧊🤡🧊🤡🧊🤡🧊🤡🧊🤡🧊🤡🧊🤡🧊🤡🧊🤡🧊🤡🧊🤡🧊🤡🧊🤡🧊🤡🧊🤡🧊🤡🧊🤡🧊🤡🧊🤡🧊🤡🧊🤡🧊🤡🧊🤡🧊🤡🧊🤡🧊🤡🧊🤡🧊🤡🧊🤡🧊🤡🧊🤡🧊🤡🧊🤡🧊🤡🧊🤡🧊🤡🧊🤡🧊🤡🧊🤡🧊🤡🧊🤡🧊🤡🧊🤡🧊🤡🧊🤡🧊🤡🧊🤡🧊🤡🧊🤡🧊🤡🧊🤡🧊🤡🧊🤡🧊🤡🧊🤡🧊🤡🧊🤡🧊🤡🧊🤡🧊🤡🧊🤡🧊🤡🧊🤡🧊🤡🧊🤡🧊🤡🧊🤡🧊🤡🧊🤡🧊🤡🧊🤡🧊🤡🧊🤡🧊🤡🧊🤡🧊🤡🧊🤡🧊🤡🧊🤡🧊🤡🧊🤡🧊🤡🧊🤡🧊🤡🧊🤡🧊🤡🧊🤡🧊🤡🧊🤡🧊🤡🧊🤡🧊🤡🧊🤡🧊🤡🧊🤡🧊🤡🧊🤡🧊🤡🧊🤡🧊🤡🧊🤡🧊🤡🧊🤡🧊🤡🧊🤡🧊🤡🧊🤡🧊🤡🧊🤡🧊🤡🧊🤡🧊🤡🧊🤡🧊🤡🧊🤡🧊';

// ---- Morse Code Table (display) ----
const morsetableo1 = `\`\`\`
A\t·−
B\t−···
C\t−·−·
D\t−··
E\t·
F\t··−·
G\t−−·
H\t····
I\t··
J\t·−−−
K\t−·−
L\t·−··
M\t−−
N\t−·
O\t−−−
P\t·−−·
Q\t−−·−
R\t·−·
S\t···
T\t−
U\t··−
V\t···−
W\t·−−
X\t−··−
Y\t−·−−
Z\t−−··
 
0\t−−−−−
1\t·−−−−
2\t··−−−
3\t···−−
4\t····−
5\t·····
6\t−····
7\t−−···
8\t−−−··
9\t−−−−·
\`\`\``;

// ---- Morse Code dictionary ----
const morsechars = {
  a:'·−', b:'−···', c:'−·−·', d:'−··', e:'·', f:'··−·', g:'−−·',
  h:'····', i:'··', j:'·−−−', k:'−·−', l:'·−··', m:'−−', n:'−·',
  o:'---', p:'·−−·', q:'−−·−', r:'·−·', s:'···', t:'-', u:'··−',
  v:'···−', w:'·−−', x:'−··−', y:'−·−−', z:'−−··',
  A:'·−', B:'−···', C:'−·−·', D:'−··', E:'·', F:'··−·', G:'−−·',
  H:'····', I:'··', J:'·−−−', K:'−·−', L:'·−··', M:'−−', N:'−·',
  O:'---', P:'·−−·', Q:'−−·−', R:'·−·', S:'···', T:'-', U:'··−',
  V:'···−', W:'·−−', X:'−··−', Y:'−·−−', Z:'−−··',
  '1':'·−−−−', '2':'··−−−', '3':'···−−', '4':'····−', '5':'·····',
  '6':'−····', '7':'−−···', '8':'−−−··', '9':'−−−−·', '0':'−−−−−'
};

// ---- Rock Paper Scissors ----
const rockpaperstone = ['rock', 'paper', 'scissors'];

// ---- Emojis ----
const emojis = ['❌', '✅'];
const ezl = ['🇪', '🇿', '🇱'];

// ---- Prefixes ----
const prefixes = ['!', '$', ',', '.', '-', '<', '+', '=', '^', '>', '&', '?', ':'];

// ---- Names (insulting) ----
const names = [
  'big brother', 'Big brother', 'Bully', 'School bully',
  'youre a clown', 'Ur so stupid', 'imagine being a monkey',
  'ur gay', 'kill yourself'
];

// ---- Enemy messages ----
const enemy = ['You are my enemy', 'My enemy', 'You are my enemy'];

// ---- Expose commands to detect selfbots ----
const expose_commands = [
  '!help', '$help', ',help', '.help', '\\help', '-help', '+help',
  '>help', '<help', '=help', '^help', '*help', '//help', '&help'
];

// ---- 8-Ball responses ----
const ball_responses = [
  "As I see it, yes.", "Ask again later.", "Better not tell you now.",
  "Cannot predict now.", "Concentrate and ask again.",
  "Don't count on it.", "It is certain.", "It is decidedly so.",
  "Most likely.", "My reply is no.", "My sources say no.",
  "Outlook not so good.", "Outlook good.", "Reply hazy, try again.",
  "Signs point to yes.", "Very doubtful.", "Without a doubt.",
  "Yes.", "Yes – definitely.", "You may rely on it."
];

// ============================================================
// LARGE ARRAYS
// ============================================================

// ---- Insults (full list preserved) ----
const insults = [
  "I'll hit you so hard by the time you come down, you'll need a passport and a plane ticket back!",
  "I'll hit you so hard you'll have to take off your shoes to shit!",
  "I'll hit you so hard you'll have to unzip your pants to say hi!",
  "I'll hit you so hard your kids will be born dizzy!",
  "I'll hit you so hard your wife will fall!",
  "You're so dumb you think socialism means partying!",
  "You're so dumb you think manual labor is a Mexican!",
  "You're so dumb you think Johnny Cash is a pay toilet!",
  'You\'re so dumb it takes you an hour and a half to watch "60 Minutes"!',
  "You so stupid you probably think Taco Bell is where you pay your telephone bill.",
  "You so dumb you got blonde roots in your eyeballs.",
  "Your so stupid, that you got fired from the M & M factory for throwing away all the W's.",
  "Your so stupid, that you went to a Clippers game to get a hair cut.",
  "Your so stupid, that you went to a Whalers game to see Shamu.",
  "Your so stupid, it takes you an hour to cook minute rice.",
  "She was so ugly... they used to push her face into dough to make gorilla biscuits",
  "You're so ugly you'd make a train take a dirt road!",
  "You're so ugly when you walk into a bank, they turn the cameras off!",
  "You're so ugly, if you stuck your head out the window, they'd arrest you for mooning!",
  'You\'re so ugly if you joined an ugly contest, they\'d say "Sorry, no professionals!"',
  "You're so ugly your face is closed on weekends!",
  "You're so ugly you could be the poster child for abortion/birth",
  "You're so fat when you sit around the house, you sit AROUND the HOUSE",
  "You're so fat a picture of you would fall off the wall!",
  "You're so fat if you weighed five more pounds, you could get group insurance!",
  "You're so fat you get clothes in three sizes: extra large, jumbo, and oh-my-god-it's-coming-towards-us!",
  "You're so fat if you got your shoes shined, you'd have to take his word for it!",
  "Your so fat, that you have to strap a beeper on your belt to warn people you are backing up.",
  "Your so fat, that you have to use a mattress as a maxi-pad.",
  "Your wife said she liked seafood. So I gave her crabs.",
  "Are those your tits, or did Laurel and Hardy leave you their heads?",
  "Is that an accent, or is your mouth just full of sperm?",
  "If I had change for a buck, I could have been your dad!",
  "You're so skinny, that you use a bandaid as a maxi-pad.",
  "You're like a light switch, even a little kid can turn you on.",
  "I'm looking forward to the pleasure of your company since I haven't had it yet.",
  "When you pass away and people ask me what the cause of your death was, I'll say your stupidity.",
  "Well I'll see you in my dreams - if I eat too much.",
  "I've had many cases of love that were just infatuation, but this hate I feel for you is the real thing.",
  "You're the best at all you do - and all you do is make people hate you.",
  "Don't you realize that there are enough people to hate in the world already without your working so hard to give us another?",
  "The thing that terrifies me the most is that someone might hate me as much as I loathe you.",
  "When you get run over by a car it shouldn't be listed under accidents.",
  "All of your ancestors must number in the millions; its hard to believe that many people are to blame for producing you.",
  "Ever since I saw you in your family tree I've wanted to cut it down.",
  "I hear that when you were a child your mother wanted to hire someone to take care of you but the Mafia wanted too much.",
  "I hear that when your mother first saw you she decided to leave you on the front steps of a police station while she turned herself in.",
  "You were born because your mother didn't believe in abortion; now she believes in infanticide.",
  "No one should be punished for accident of birth but you look too much like a wreck not to be.",
  "Yours was an unnatural birth; you came from a human being.",
  "You were the answer to a prayer. Your parents prayed that the world would be made to suffer and here you came along.",
  "You're a habit I'd like to kick; with both feet.",
  "I hear the only place you're ever invited is outside.",
  "I would like the pleasure of your company but it only gives me displeasure.",
  "You've never been outspoken; no one has ever been able to.",
  "At your speed you'd better not stop your mouth too fast or your teeth will fly through your cranium.",
  "If you ever tax your brain, don't charge more than a penny.",
  "Don't you have a terribly empty feeling ---- in your skull?",
  "You have nothing to fear from my baser instincts; its my finer ones that tell me to kill you.",
  "It's your life --- but I wish you'd let us have it.",
  "I don't consider you a vulture. I consider you something a vulture would eat.",
  "I think you should live for the moment. But after that I doubt I'll think so.",
  "Man you're alive! But I wish you weren't.",
  "I believe in respect for the dead; in fact I could only respect you if you WERE dead.",
  "I admire your because I've never had the courage it takes to be a liar, a thief and a cheat.",
  "You're acquitting yourself in such a way that no jury ever would.",
  "You have a face only a mother could love - and she hates it!",
  "You never strike out blindly; you fail in the light.",
  "Roses are red, violets are blue, i have 5 fingers and the middle one is for You.",
  "Yo mommas so dumb she stopped at a stop sign and waited for it to say go!",
  "Yo mama so dumb she stared at da orange juice bottle cause it said concentrate",
  "Your momma is so fat that when she stepped on the scale it said one at a time please.",
  "Yo mammas so fat you could slap her legs and ride the waves",
  "Yo mama so dumb she sold her car for gas money",
  "Yo Mama's so fat, she got baptized at Sea World.",
  "You're mom's so stupid, she got locked up in a super market and starved",
  "Yo Momma is so fat she walked out in high heels and came back in flip flops.",
  "Yo' Momma's So Fat When her beeper goes off, people think she's backing up.",
  "Yo mama's so fat when she ordered a water bed they layed a blanket on the Pacific Ocean",
  "Yo mamma's like a shotgun, one cock and she blows.",
  'Yo mama so dumb that when I said "christmas is just around the corner" she went looking for it!',
  "Yo Mamma's so fat it takes two busses and a train to get on her good side.",
  "Your mom is so stupid, I said it's chilly outside, your mom ran outside wit a bowl and a spoon and asked where??",
  "Yo Momma so fat she stepped on da scale and and it said to be continued...",
  'Yo Mama\'s so poor, when I was asking why she was banging on the dumpster she said, "My kids locked me out."',
  'Yo Momma so dumb when she saw a bus with white people in it she said, "Go catch that twinky."',
  "Yo mommas so fat, she has to use a matress for a tampon.",
  "Yo mamma's so stupid, she jumped off a boat and missed the water.",
  "Yo mama's so fat, when she stepped on the dog's tail we had to change his name to Beaver.",
  'Yo momma\'s so fat that when she goes outside in her yellow jacket people say "Look it\'s the magic school bus!!!"',
  "Yo Mamma so fat that when the school bus drives by she yells STOP THAT TWINKIE!",
  'Yo Mama so fat she went into a zoo and a zookeeper said, "Oh boy...another elephant got out!"',
  "Yo mamma so stupid, it took her two hours to watch 60 minutes",
  "Yo mamma is like a brick, flat on both sides and gets laid by mexicans!",
  "Yo mama's so fat that when she went to wal-mart she tripped over k-mart and hit target!!!!:-D",
  "Yo momma is so fat, she stepped on a dollar and made change.",
  "Yo mama's so poor when I saw her kickin' a can down the street, I asked her what was she doing and she said she was movin'",
  "Your mammas so stupid she got locked in mattress store and slept on the floor.",
  "Yo mama so fat she sat on a rainbow and skittles came out....",
  "Your mama is so fat she jumped in to the ocean and the whales stated to sing we are family.",
  "Yo mama's so fat she has her own zipcode",
  "Yo Momma is like a doornob, everyone gets a turn.",
  "Yo mamma's so fat she fell in love and broke it",
  'Yo Mama\'s so fat, when she stepped onto the scale it said "to infinity and beyond!"',
  'Yo Momma so fat, when she went to swim in the ocean she said "Oops I\'m in the kiddy pool!"',
  "I thought you were ugly ... and then I met your mama",
  "Yo Mamma is like a hockey playa, she doesnt changer her pads for 3 periods!",
  "Yo Momma's so ugly on Halloween, people go as her.",
  "Yo momma's so fat that when she jumped for joy she got stuck!",
  "Yo Momma is so fat that her cereal bowl comes with a lifeguard.",
  "Yo' mama so fat, she has to make a long distance call to talk to herself!",
  "Yo Momma so fat her tanning bed was Mexico!",
  "Your momma is so retarded she got stabbed in a shootout.",
  "Yo momma's so fat, she walked in front of the t.v and I missed a whole series of friends!",
  "Yo momma is so fat, she's taller sideways.",
  "Yo Mamma so stupid that she went to Dr. Dre for liposuction.",
  "Yo Momma so dumb, she sat on the TV to watch the couch",
  "Yo momma's so fat, she uses the pacific ocean to take a bath.",
  "I'm not here... but yo mama is ;-)",
  "Yo Momma's so horny, when she found out Winnie the Pooh had no pants, she a got a boner.",
  "Yo momma so greasy they hired her at the cinima to put the butter on the popcorn!",
  "Yo Momma so stupid her favorite color is clear.",
  "Yo mamas so fat that at the circus she nicknamed the elephant pee wee.",
  'Your momma\'s so fat that when she fell in the forest, the loggers said "TIMBER"!',
  "Your momma is so fat that when she sweats she can be used as a steam roller.",
  "Your momma's so fat she has to use the ocean as her toilet!",
  "Hey!! they made a song about your weight 8675309",
  "I called your boyfriend gay and he hit me with his purse!",
  "Roses are red violets are blue, God made me pretty, what the hell happen to you?",
  "Right now I'm sitting here looking at you trying to see things from your point of view but I can't get my head that far up my ass.",
  "If you didn't have feet you wouldn't wear shoes.....then why do you wear a bra??!",
  "mirrors don't talk but lucky for you %n they don't laugh",
  "Poof be gone, your breath is too strong, I don't wanna be mean, but you need listerine, not a sip, not a swallow, but the whole friggin bottle",
  "People like you are the reason I'm on medication.",
  "Don't piss me off today, I'm running out of places to hide to bodies",
  "I have always woundered why people bang their heads against brick walls..... then I met you. Don't bother leaving a message.",
  "Don't let your mind wander. It's way to small to be outside by itself!",
  "I had a nightmare. I dreamt I was you.",
  "Hey, Remember that time I told you I thought you were cool? I LIED.",
  "I need you...........I want you............To get out of my face. Damn not you again.......",
  "Everyone is entitled to be stupid, but you abuse the privilege.",
  "If I wanted to talk to you, I would have called you first.",
  "I am not anti-social..I just don't like you",
  "If you're gonna act like a dick you should wear a condom on your head so you can at least look like one !!!",
  "Hmm...I dont know what your probelm is...but I'm going to bet it's really hard to pronounce...",
  "There are some stupid people in this world. You just helped me realize it.",
  "Until you called me I couldn't remember the last time I wanted somebody's fingers to break so badly.",
  "If you ran 1,000,000 miles to see the boy/girl of your dreams, what would you say when you got there?",
  "Wow, you looked a lot hotter from a distance!",
  "Cancel my subscriptions ... I'm tired of your issues.",
  "I may be fat,but you're ugly,and I can diet!!!",
  "Earth is full. Go home.",
  "If I could be one person for a day, it sure as hell wouldn't be you.",
  "Hey, heres a hint. If i don't answer you the first 25 times, what makes you think the next 25 will work?",
  "How do you keep an idiot in suspense? Leave a message and I'll get back to you...",
  "Oh dear! Looks like you fell out of the ugly tree and hit every branch on the way down!",
  "What's that ugly thing growing out of your neck... Oh... It's your head...",
  "I'm sorry, Talking to you seems as appealing as playing leapfrog with unicorns.",
  "Oh I'm sorry, how many times did your parents drop you when you were a baby?",
  "Don't hate me because I'm beautiful hate me because your boyfriend thinks so.",
  "God made mountains, god made trees, god made you but we all make mistakes.",
  "Remember JESUS loves you but everyone else thinks you're an idiot.",
  "I'm not mean ... you're just a sissy.",
  "Sorry I can't think of an insult stupid enough for you.",
  "Why don't you go outside any play, hide and go f**k yourself",
  "Beauty is skin deep, but ugly is to the bone",
  "How about a little less questions and a little more shut the hell up? I'm away live with it.",
  "FOR THE LAST TIME! Your mother left here at 9 this morning... Leave me alone!",
  "Let's see, I've walked the dog, cleaned my room, gone shopping and gossiped with my friends...Nope, this list doesn't say that I'm required to talk to you.",
  "When you were born you were so ugly that instead of slapping you, the doctor slapped your mom! leave a message",
  "My Mom said never talk to strangers and well, since you're really strange.... I guess that means I can't talk to you!",
  "Forget the ugly stick! you must have been born in the ugly forrest!",
  "I really don't like you but if you really must leave a message, I'll be nice and at least pretend to care.",
  "You know the drill! You leave a message....and I ignore it!",
  "The Village just called. They said they were missing their town idiot, I couldn't really understand them, but I think they were saying the name was yours...",
  "I'm not here right now so cry me a river, build yourself a bridge, and GET OVER IT!!!",
  "Why are you bothering me? I have my away message on cause I don't want to listen to you and your stupid nonsense.",
  "You dont know me, you just wish you did.",
  "Hey- I am away from my computer but in the meantime, why don't you go play in traffic?!",
  "You have your whole life to be a jerk....so why dont you take a day off so.. leave me a message for when I get back!!!!",
  "You're the reason God created the middle finger.",
  "Your secrets are always safe with me. I never even listen when you tell me them.",
  "You bring everyone so much joy when you leave the room.",
  "Were you born this stupid or did you take lessons?",
  "I'll never forget the first time we met. But I'll keep trying.",
  "You are so full of shit, the toilet's jealous.",
  "Stupidity isn't a crime, so you're free to go.",
  "Too bad you can't Photoshop your ugly personality.",
  "If you're going to act like a turd, go lay on the yard.",
  "Your face makes onions cry.",
  "Aww, it's so cute when you try to talk about things you don't understand.",
  "I told my therapist about you.",
  "You're impossible to underestimate."
];

// ---- Cat GIFs ----
const cat_gifs = [
  'https://tenor.com/view/cat-music-listening-gif-18335467',
  'https://tenor.com/view/cat-listening-to-music-jamming-bopping-gif-16564158',
  'https://tenor.com/view/cat-headphones-jam-jamming-music-gif-4714744',
  'https://tenor.com/view/catjam-cat-dancing-cat-music-music-cat-cute-cat-gif-23392229',
  'https://tenor.com/view/kitty-music-silly-kitty-play-music-playing-gif-17245575',
  'https://tenor.com/view/cat-music-listening-music-gif-5613461',
  'https://tenor.com/view/listening-to-music-cat-kitten-cute-adorable-gif-8009172',
  'https://tenor.com/view/music-cool-katze-cat-gif-20298756',
  'https://tenor.com/view/vibe-guitar-cat-gif-18839212',
  'https://tenor.com/view/cat-piano-music-gif-14856560',
  'https://tenor.com/view/meme-mr-bones-dance-funny-gif-20721879',
  'https://tenor.com/view/dancing-funny-funny-dance-siblings-brothers-gif-16707395',
  'https://tenor.com/view/alien-dancing-funny-gif-14383108',
  'https://tenor.com/view/e-dance-funny-dance-dance-engracado-roblox-e-dance5-gif-20923857',
  'https://tenor.com/view/weird-cat-dance-gif-5840303',
  'https://tenor.com/view/the-voices-meme-cat-gif-23917781',
  'https://tenor.com/view/the-voices-gif-26307682',
  'https://tenor.com/view/the-voices-svod-gif-25627848',
  'https://tenor.com/view/i-live-in-your-walls-i-know-where-you-live-meme-cat-caption-gif-25921313'
];

// ---- Songs ----
const songs = [
  'Machintosh Plus', 'Hierba', 'Redchinawave', 'How Amusing!',
  'Hood Gone Love It', 'It Was A Good Day', 'Phonky Tribu',
  'Forget - Pogo', 'Cult Classic - ta2cute',
  'Everybody Wants To Rule The World', 'Take on Me - a-ha',
  'METAMORPHOSIS - INTERWORLD', 'The Perfect Girl',
  'Shadow Lady - DePaul Remix', 'Not Allowed - TV Girl',
  'Alien Blues', '4 Morant - Grindol', 'Living Life, In The Night',
  'Vision - Slowed', 'Life Letters', 'revenge - xxxtesticles',
  'The Cannery - Kevin Macleod',
  'Military Precision - Valve (hl1 is so sex)',
  'Theory Of Everything 3 - dj-Nate (GD so sex)',
  'PRINCE OF DARKNESS', 'End of the World - FORGOTTENAGE',
  "You're My Heart, You're My Soul",
  'Engel - Rammstein (every rammstein song is sex)',
  'Washing Machine Heart', 'Nobody - Mitski', 'Hey Kids - Molina',
  'Auf der Heide bluht ein kleines Blumelein',
  'Jugaste y Sufri (bara bara bara)', 'Heartaches - Al Bowlly (trollge)',
  'Ylang Ylang - FKJ', 'Alpha - C418', 'Bamboleo', 'Fairy Fountain',
  'Riot - XXXTESTICLES', 'EARFQUAKE - Tyler, The Creator',
  'Dust Collector - YG Hypnos', 'Acid Rain - Lorn', 'Low Key Gliding',
  'Browser History - Graham Kartna', 'Brodyquest - Lemon Demon',
  'Spotify ads (jk)', 'Nice Boys - TEMPOREX',
  'Swing Lynn (Slowed Version) - Harmless', 'Crimeware - Crystal Castles',
  'Homage - Mild High Club', "We're Finally Landing - Home",
  'Calm - Cursedsnake', 'Zeldas Lullaby - A L E X', 'Status Quo - Spaze',
  'Alarm - Boys Noize (WHOAMI is so sex movie)', 'Young - Vacations',
  'Out of the Black - (WHOAMI so sex movie)', 'Beachwalk - Zen Remix',
  'Resonance - Home', 'Poison - Alice Cooper', 'CP Violation - Valve',
  'To Hell and Back - Sabaton', 'The Last Stand - Sabaton',
  'Bismarck - Sabaton', 'White Death - Sabaton',
  "I Don't Want To Set The World On Fire"
];

// ---- Group name templates ----
const gnames = [
  'We Who Shall Not Be Named', 'Tick Talk', 'Snap Attack', 'Snap Streak',
  'Game of Phones', 'Bend and Snapchat', "Life's a Pitch", 'Squad Ghouls',
  'Fly Like a Beagle', 'Non-Stop Notifications', 'The Republic of Chat',
  'Monstars', "The Kickin' Chickens", 'Sirius Snaps', 'Peach Snaps',
  'Oh Snap', 'Snap Attack', 'Eggcellent Dozen', 'Taters Gonna Tate',
  "Superman's Bodyguards", 'Area 51', 'Nerd Herd', 'The Real Drama Club',
  "What's in a Name?", 'The So and So', 'Quads of Fury', 'Dyslexia Untied',
  'Lost and Found', 'Gangnam Style Gang', 'Mistakes Were Made',
  'Awesome Blossoms', 'Lucille Ballers', '50 Shades of Slay',
  'Slay Belles', 'Dolls With Balls', 'Mermaid to Be Friends', 'Queen Baes',
  'Forever 21', 'Gossip Girls', 'Awesome Blossoms', 'All the Single Ladies',
  'Backstreet Gurlz', 'Golden Girls', 'Girl Talk', 'Ladies and the Tramps',
  "To All the Boys I've Ever Hated", 'Feisty Females', 'Olive My Friends',
  'Cool Name Pending...', 'The Miracle Whips', 'Cereal Killers',
  'Gouda Friends', 'After School Gang', 'Best Fries Forever',
  'Fantastic Four', 'The High Fives', 'Ride or Dies', 'Fur Real Friends',
  'Picture Purrfect', 'Spice Girls', 'Chamber of Secrets', 'Circle of Trust',
  'Laugh Factory', 'Friend Ship', 'The Core Four', 'The Awkward Turtles',
  'FAMiliar Faces', 'Kooky Kinfolk', 'Heirs to the Throne', 'Funky Bunch',
  'Dino-Mite Family', 'We Are Family', 'Forever Fam', 'Sister Sister',
  'Bruh Bruh', 'Rotten Apples', 'Family Heirlooms',
  'Play Together, Stay Together',
  'You Mess With One of Us You Mess With All of Us', 'Soul Sistas',
  'Fam Bam', 'Forever Dynasty', 'Finest Fam', 'Fam Sandwich',
  'No Diving in the Gene Pool', 'Watts Up Cuz', 'Just Cuz',
  'Pudding Up With the Relatives', 'Lava My Family', 'Berry Best Cousins',
  'Olive My Cousins', 'Family Board Members', 'Bloodline', 'Family Knot',
  'Twisted Sisters', 'Family Ties', 'Honey, I Shrunk the Screen',
  'Mad House', 'Full House', 'Menace to Sobriety', 'Flaming Hot Cheaters',
  'Smooth Operators', 'Sharing is Caring', 'Tenacious Turtles',
  'Soul Survivors', 'Running on Empty', 'Beer Pressure', 'Your Pace or Mine?',
  'Fast and Curious', 'Sales Are Us', 'The Salty Pretzels',
  'The Winning Watermelons', 'Fancy Filters', 'Beware of Dogs',
  'Bodies by Dad', "Don't Eat Tide Pods", 'Mad Cows', 'Sons of Chuck Norris',
  'Blind Assassins', 'Matcha Made in Heaven', 'I Pika-t Chu',
  'Terrible Twos', 'The PB to My J', 'My Butter Half', 'Pearfect Couple',
  'Teenagers', 'Little moons', 'Lucky charms', 'Just chat', 'Savage zone',
  'Dear devils', 'Devils vs angels', 'That senior boy', 'Our class teachers',
  'Six spoons', 'The Salvador', 'Best friends forever', 'Bingo vibes',
  'Best buddies', 'Fabulous friends', 'Higher drifters', 'Skateboarders',
  'Friends like family', 'Pass time', 'Catch cruise', 'Vocalists',
  'Ugly people', 'No girlfriend zone', 'Bad Jesus', 'Holy devils',
  'Hangover', 'The jumping jacks', 'Maze runners', 'The expendables',
  'Fantastic four', 'Walkie talkie', 'We tie till we die',
  'Birds of the same feathers', 'Bad eggs', 'Broke ass people',
  'Friendship', 'Drop updates', '#$$ holes', 'Gladiators', 'Justice League',
  'Superheroes without cape', 'Invincible', 'Pilots', 'Bukarnians',
  'Penguins', 'Mad cows', 'Riot', 'Cause trouble', 'Young and talented',
  'Superfly zone', 'Madhouse', 'Small family', 'My circle',
  'Related by blood', 'Strong ties', 'Where it all began',
  'Together forever', 'Same blood', 'Syncing cycles', 'Blooders',
  'Foreign policy', 'Fuji house', 'Israelites', 'God made us', '#Bonded',
  'Family goals', 'The family', 'Heirs to the throne',
  'Mess with one, mess with all', 'Full house', 'Always together',
  'Modern Fam.', 'Bloodline', 'House on the rock', 'Solid foundation',
  'One love', 'Familton', 'Best fam.', 'Family meeting', 'Strong ties',
  'We are one', 'Top-notch family', 'Perfect house', 'Royal family',
  'The fam chat', 'Fam for life', 'Family knot', 'Fam bam',
  'Parental control', 'Familiar faces', 'Blood connection', 'Cool fam',
  'Children of (surname)', 'We are family', 'Swag family',
  'Those that know my secret', 'FOUNDATION', 'Family feud', 'People I love',
  'Home sweet home', 'Dragon fury', 'Party balls', 'The dude guys',
  'Game of phones', 'Green eggs and men', 'The jumping jacks', 'Wolf pack',
  'Avengers', 'Rock stars', 'Rock \'n\' roll',
  'Brothers from different mothers', 'X mate', 'The herd', 'Young choppers',
  'Amazing pals', 'Brilliant dumbass', 'The folks', "Bro's 4 life",
  'Buddies for life', 'Life and music', 'No girls allowed', 'White devils',
  'Silent killers', 'Moonwalkers', 'Single for life', 'Overboard',
  'Inmates', 'Players', 'The knights in shining armor', 'Unlimited savage',
  'Wandering minds', 'Kung Fu Panda', 'Danger zone', 'Keep off',
  'Boys are bad.', 'Hangover', 'Bro zone', 'Blooders', 'We are the titans',
  'Mafians', 'Little rascals', 'Kiss and tell', 'Ballbusters',
  'Game changers', 'Ninjas', 'Unlimited fun', 'Freaky friends', 'My amigo',
  'Predators', 'Apps obey', 'Side chicks', 'Cork mongers', 'Six stars',
  'Slay queens', 'Divas', 'MODEL', 'the queen bees', "Susan's stupidity",
  'Sisters in crime', 'Colony of friends', 'Spice girls', 'Guns and roses',
  'Wired', 'Over the borders', 'Honey sisters', 'Bad ass bitches',
  'Iron maidens', 'Silent tooters', 'Studios divas', 'Pun addicts',
  'Floupy ebony', 'Breast friends', 'Daughters of ever',
  'Sweet in the middle', 'Girl next door', 'French fries', 'Bad egg',
  "Adam's apple", 'Rose all day', 'The teabaggers', 'Room 306',
  'Behind the scenes', 'Dirty secrets', 'Ladies with candy',
  'Naughty holes', 'Midnight moans', 'Snap or spank', "Jezebel's daughter",
  'Queens on foot', 'East coast', 'Pretty bunch', 'Good Girls Gone Bad',
  'Nasty bitches', 'Feisty females', 'The undercover', 'Black members',
  'Wonders of the worlds', 'Beautiful dummy', 'Mind twisted', 'Peas in pod',
  'The Breakfast Club', 'Gossip Girls', 'The Spice Girls',
  'The Flirtatious Four', 'The Fab Five Sister hood of the Traveling Pants',
  'Gangnam Style', 'F.R.I.E.N.D.S', 'Animalistic', 'Group Apple',
  'Group Dumb and Dumber', 'The Expendables', 'Harry Potter Group',
  'The Rat Pack'
];

// ---- Cat GIFs (reply) ----
const catgifs = [
  'https://tenor.com/view/discord-cat-bubble-gif-25359692',
  'https://giant.gfycat.com/UniqueMajorHoneycreeper.mp4',
  'https://tenor.com/view/speech-bubble-cat-talking-reply-gif-24471552',
  'https://tenor.com/view/cat-speech-bubble-gif-25026388',
  'https://tenor.com/view/cat-kitten-spilling-milk-milk-spilling-gif-25553835',
  'https://tenor.com/view/cat-shaking-angry-angy-kitten-gif-25553830',
  'https://tenor.com/view/cat-message-bubble-gif-26400074',
  'https://tenor.com/view/cat-trapped-kitten-speech-bubble-gif-25553629',
  'https://tenor.com/view/speech-bubble-cat-gif-25478740',
  'https://tenor.com/view/cat-speech-bubble-kitty-bother-bothering-gif-25862717',
  'https://tenor.com/view/angry-cat-kitten-no-touch-speech-bubble-gif-25695629',
  'https://tenor.com/view/cat-bread-speech-bubble-kitty-gif-25862716',
  'https://tenor.com/view/cat-discord-speech-bubble-discord-user-discord-kitten-gif-25583937'
];

// ---- User Agents ----
const u_agents = [
  'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Ubuntu Chromium/37.0.2062.94 Chrome/37.0.2062.94 Safari/537.36',
  'Mozilla/5.0 (Windows NT 6.1; WOW64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/45.0.2454.85 Safari/537.36',
  'Mozilla/5.0 (Windows NT 6.1; WOW64; Trident/7.0; rv:11.0) like Gecko',
  'Mozilla/5.0 (Windows NT 6.1; WOW64; rv:40.0) Gecko/20100101 Firefox/40.0',
  'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_10_5) AppleWebKit/600.8.9 (KHTML, like Gecko) Version/8.0.8 Safari/600.8.9',
  'Mozilla/5.0 (iPad; CPU OS 8_4_1 like Mac OS X) AppleWebKit/600.1.4 (KHTML, like Gecko) Version/8.0 Mobile/12H321 Safari/600.1.4',
  'Mozilla/5.0 (Windows NT 6.3; WOW64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/45.0.2454.85 Safari/537.36',
  'Mozilla/5.0 (Windows NT 10.0; WOW64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/45.0.2454.85 Safari/537.36',
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/42.0.2311.135 Safari/537.36 Edge/12.10240',
  'Mozilla/5.0 (Windows NT 6.3; WOW64; rv:40.0) Gecko/20100101 Firefox/40.0',
  // ... (truncated for practical embedding; full list preserved in original)
  'Mozilla/5.0 (Windows NT 6.3; WOW64; Trident/7.0; MASAJS; rv:11.0) like Gecko'
];

// ============================================================
// HELP MENU STRINGS (preserved with original ANSI codes
// but adapted for terminal rendering; for Discord, strip codes)
// ============================================================

const sex1 = `[1]\x1b[0;34m [Basic]\x1b[0m
\x1b[0;31m1.\x1b[0m\x1b[0;36m    help \x1b[1;37m(Shows this)\x1b[0;35m,
\x1b[0;31m2.\x1b[0m\x1b[0;36m    rps \x1b[0;30m<choice> \x1b[1;37m(Rock, Paper, Scissors)\x1b[0;35m,
\x1b[0;31m3.\x1b[0m\x1b[0;36m    dice \x1b[1;37m(Roll a dice)\x1b[0;35m,
\x1b[0;31m4.\x1b[0m\x1b[0;36m    dick \x1b[0;30m"user" \x1b[1;37m(Measures dick size)\x1b[0;35m,
\x1b[0;31m5.\x1b[0m\x1b[0;36m    fact \x1b[1;37m(Tells you a random fact)\x1b[0;35m,
\x1b[0;31m6.\x1b[0m\x1b[0;36m    coin_flip \x1b[1;37m(Flips a coin)\x1b[0;35m,
\x1b[0;31m7.\x1b[0m\x1b[0;36m    poll \x1b[0;30m"poll" \x1b[1;37m(Creates a poll)\x1b[0;35m,
\x1b[0;31m8.\x1b[0m\x1b[0;36m    ball \x1b[0;30m"question" \x1b[1;37m(Ask anything from 8ball)\x1b[0;35m,
\x1b[0;31m9.\x1b[0m\x1b[0;36m    randint \x1b[0;30m<min> <max> \x1b[1;37m(Random number)\x1b[0;35m,
\x1b[0;31m10.\x1b[0m\x1b[0;36m   icwhour \x1b[1;37m("I see who you are...")\x1b[0;35m,
\x1b[0;31m11.\x1b[0m\x1b[0;36m   jeriko_bomb \x1b[1;37m(bum)\x1b[0;35m,
\x1b[0;31m12.\x1b[0m\x1b[0;36m   count \x1b[0;30m<num> \x1b[1;37m(Counts to number)\x1b[0;35m,
\x1b[0;31m13.\x1b[0m\x1b[0;36m   spam \x1b[0;30m<amount> "message" \x1b[1;37m(Spams messages)\x1b[0;35m,
`;

const sex2 = `[2]\x1b[0;34m [Networking]\x1b[0m
\x1b[0;31m1.\x1b[0m\x1b[0;36m   pscan \x1b[0;30m<ip> \x1b[1;37m(Port scan IP for common ports)\x1b[0;35m,
\x1b[0;31m2.\x1b[0m\x1b[0;36m   status_code \x1b[0;30m<url> \x1b[1;37m(Get status code)\x1b[0;35m,
\x1b[0;31m3.\x1b[0m\x1b[0;36m   lookup \x1b[0;30m<ip> \x1b[1;37m(Basic IP lookup)\x1b[0;35m,
\x1b[0;31m4.\x1b[0m\x1b[0;36m   domain2ip \x1b[0;30m<domain> \x1b[1;37m(Gets ip from a domain)\x1b[0;35m,`;

const sex3 = `[3]\x1b[0;34m [Discord]\x1b[0m
\x1b[0;31m1.\x1b[0m\x1b[0;36m   ping \x1b[1;37m(Get bot's ping)\x1b[0;35m,
\x1b[0;31m2.\x1b[0m\x1b[0;36m   clear \x1b[1;37m(Clears the chat)\x1b[0;35m,
\x1b[0;31m3.\x1b[0m\x1b[0;36m   purge \x1b[0;30m<amount> \x1b[1;37m(Purge messages)\x1b[0;35m,
\x1b[0;31m4.\x1b[0m\x1b[0;36m   empty_msg \x1b[1;37m(Send an empty message)\x1b[0;35m,
\x1b[0;31m5.\x1b[0m\x1b[0;36m   edit \x1b[0;30m<amount> "edit to" \x1b[1;37m(Edits messages)\x1b[0;35m,
\x1b[0;31m6.\x1b[0m\x1b[0;36m   gping \x1b[0;30m<text> <user> \x1b[1;37m(Ping someone secretly)\x1b[0;35m,
\x1b[0;31m7.\x1b[0m\x1b[0;36m   fake_url \x1b[0;30m<fakeurl> <realurl> \x1b[1;37m(Create fake URL)\x1b[0;35m,
\x1b[0;31m8.\x1b[0m\x1b[0;36m   create_server \x1b[0;30m <amount> "name" \x1b[1;37m(Create servers)\x1b[0;35m,
\x1b[0;31m9.\x1b[0m\x1b[0;36m   dm_friends \x1b[0;30m"message" \x1b[1;37m(DMs all friends)\x1b[0;35m,
\x1b[0;31m10.\x1b[0m\x1b[0;36m  expose_bots \x1b[1;37m(Tries to expose selfbots by sending "commands" like .help)\x1b[0;35m,
\x1b[0;31m11.\x1b[0m\x1b[0;36m  gspam \x1b[0;30m<amount> "group_name || random" <friend> \x1b[1;37m(Creates groups and adds friend there)\x1b[0;35m,
\x1b[0;31m12.\x1b[0m\x1b[0;36m  activity \x1b[0;30m<game> \x1b[1;37m(Change discord activity)\x1b[0;35m,
\x1b[0;31m13.\x1b[0m\x1b[0;36m  channels \x1b[1;37m(Shows all channels)\x1b[0;35m,
\x1b[0;31m14.\x1b[0m\x1b[0;36m  idinfo \x1b[0;30m<id> \x1b[1;37m(Shows information about ID)\x1b[0;35m,
\x1b[0;31m15.\x1b[0m\x1b[0;36m  stealpfp \x1b[0;30m<download || use> <id> \x1b[1;37m(Steals pfp)\x1b[0;35m,
\x1b[0;31m16.\x1b[0m\x1b[0;36m  hypesquad \x1b[0;30m<1=Bravery || 2=Brilliance || 3=Balance> \x1b[1;37m(Changes Hypesquad badge)\x1b[0;35m,
\x1b[0;31m17.\x1b[0m\x1b[0;36m  emoji_spam \x1b[0;30m<amount> \x1b[1;37m(Sends emojis)\x1b[0;35m,
\x1b[0;31m18.\x1b[0m\x1b[0;36m  clone_server \x1b[1;37m(Clones the server)\x1b[0;35m,
\x1b[0;31m19.\x1b[0m\x1b[0;36m  dark \x1b[1;37m(Changes theme to dark)\x1b[0;35m,
\x1b[0;31m20.\x1b[0m\x1b[0;36m  light \x1b[1;37m(Changes theme to light)\x1b[0;35m,
\x1b[0;31m21.\x1b[0m\x1b[0;36m  firstmsg \x1b[1;37m(Finds the first message)\x1b[0;35m,
\x1b[0;31m22.\x1b[0m\x1b[0;36m  embed \x1b[0;30m"message" \x1b[1;37m(Sends message in embeds)\x1b[0;35m,
\x1b[0;31m23.\x1b[0m\x1b[0;36m  empty_spam \x1b[0;30m<amount> \x1b[1;37m(Spam empty messages)\x1b[0;35m,
`;

const sex32 = `[3 2]\x1b[0;34m [Discord]\x1b[0m
\x1b[0;31m24.\x1b[0m\x1b[0;36m  grouplock \x1b[0;30m<on || off> \x1b[1;37m(Automatically adds people back to the group when they leave)\x1b[0;35m,`;

const sex4 = `[4]\x1b[0;34m [Misc]\x1b[0m
\x1b[0;31m1.\x1b[0m\x1b[0;36m   text2bin \x1b[0;30m"text"\x1b[1;37m(Translates text to binary)\x1b[0;35m,
\x1b[0;31m2.\x1b[0m\x1b[0;36m   text2hex \x1b[0;30m"text" \x1b[1;37m(Translates text to hex)\x1b[0;35m,
\x1b[0;31m3.\x1b[0m\x1b[0;36m   decode \x1b[0;30m"text" \x1b[1;37m(Decodes base64)\x1b[0;35m,
\x1b[0;31m4.\x1b[0m\x1b[0;36m   encode \x1b[0;30m"text" \x1b[1;37m(Encodes text to base64)\x1b[0;35m,
\x1b[0;31m5.\x1b[0m\x1b[0;36m   txt2qr \x1b[0;30m"text" \x1b[1;37m(Creates QR Code)\x1b[0;35m,
\x1b[0;31m6.\x1b[0m\x1b[0;36m   spoilers \x1b[0;30m"text" \x1b[1;37m(Sends the message but with insane amount of spoilers)\x1b[0;35m,
\x1b[0;31m7.\x1b[0m\x1b[0;36m   mysteryping \x1b[0;30m<amount> \x1b[1;37m(Sends a message and then it deletes the message)\x1b[0;35m,
\x1b[0;31m8.\x1b[0m\x1b[0;36m   invisible \x1b[1;37m(Goes in the invisible mode)\x1b[0;35m,
\x1b[0;31m9.\x1b[0m\x1b[0;36m   piss \x1b[0;30m<user> \x1b[1;37m(Yellow wall)\x1b[0;35m,
\x1b[0;31m10.\x1b[0m\x1b[0;36m  morsetable \x1b[1;37m(Morse alphabet)\x1b[0;35m,
\x1b[0;31m11.\x1b[0m\x1b[0;36m  brainfuck \x1b[0;30m"text" \x1b[1;37m(Text to Brainfuck)\x1b[0;35m,
\x1b[0;31m12.\x1b[0m\x1b[0;36m  namestarts \x1b[0;30m"text" \x1b[1;37m(Finds members thats name starts with ...)\x1b[0;35m,
\x1b[0;31m13.\x1b[0m\x1b[0;36m  tagfind \x1b[0;30m<discriminator> \x1b[1;37m(Show members that have specific discriminator)\x1b[0;35m,
\x1b[0;31m14.\x1b[0m\x1b[0;36m  annoy \x1b[1;37m(Annoys the chat)\x1b[0;35m,
\x1b[0;31m15.\x1b[0m\x1b[0;36m  dm_members \x1b[0;30m"message here" <delay in seconds> <verbose=on/off> \x1b[1;37m(DMs all server members)\x1b[0;35m,
\x1b[0;31m16.\x1b[0m\x1b[0;36m  gay \x1b[0;30m<mention> \x1b[1;37m(Measures how gay user is)\x1b[0;35m,
\x1b[0;31m17.\x1b[0m\x1b[0;36m  txt2morse \x1b[0;30m"text" \x1b[1;37m(Text to morse code)\x1b[0;35m,
\x1b[0;31m18.\x1b[0m\x1b[0;36m  roulette \x1b[1;37m(Russian roulette)\x1b[0;35m,
\x1b[0;31m19.\x1b[0m\x1b[0;36m  backup \x1b[1;37m(Saves all friend and server names to a textfile)\x1b[0;35m,
\x1b[0;31m20.\x1b[0m\x1b[0;36m  rsc \x1b[1;37m(Random prntsc screenshot)\x1b[0;35m,
\x1b[0;31m21.\x1b[0m\x1b[0;36m  rsong \x1b[1;37m(Random song)\x1b[0;35m,
\x1b[0;31m22.\x1b[0m\x1b[0;36m  counter \x1b[0;30m<from> <to> \x1b[1;37m(Counts to specific number)\x1b[0;35m,
`;

const sex41 = `[4 2]\x1b[0;34m [Misc]\x1b[0m
\x1b[0;31m23.\x1b[0m\x1b[0;36m   porngif \x1b[1;37m(Random porn gif)\x1b[0;35m,
\x1b[0;31m24.\x1b[0m\x1b[0;36m   boobs \x1b[1;37m(Random boobs)\x1b[0;35m,
\x1b[0;31m25.\x1b[0m\x1b[0;36m   ass \x1b[1;37m(Random ass)\x1b[0;35m,
\x1b[0;31m26.\x1b[0m\x1b[0;36m   pussy \x1b[1;37m(Random pussy)\x1b[0;35m,
\x1b[0;31m27.\x1b[0m\x1b[0;36m   thighs \x1b[1;37m(Random thighs)\x1b[0;35m,
\x1b[0;31m28.\x1b[0m\x1b[0;36m   anal \x1b[1;37m(Random anal)\x1b[0;35m,
\x1b[0;31m29.\x1b[0m\x1b[0;36m   gonewild \x1b[1;37m(Random gonewild bruh)\x1b[0;35m,
\x1b[0;31m30.\x1b[0m\x1b[0;36m   asciiart \x1b[0;30m"text" <font> \x1b[1;37m(Send cool ascii art)\x1b[0;35m,
`;

const sex5 = `[5]\x1b[0;34m [Nuking]\x1b[0m
\x1b[0;31m1.\x1b[0m\x1b[0;36m   mk_channels \x1b[0;30m<amount> "name" \x1b[1;37m(Creates channels)\x1b[0;35m,
\x1b[0;31m2.\x1b[0m\x1b[0;36m   del_channels \x1b[1;37m(Deletes all channels)\x1b[0;35m,
\x1b[0;31m3.\x1b[0m\x1b[0;36m   rename_channels \x1b[0;30m"name" \x1b[1;37m(Renames all channels)\x1b[0;35m,
\x1b[0;31m4.\x1b[0m\x1b[0;36m   nuke \x1b[0;30m<create_amount> "set_name" \x1b[1;37m(Makes the server a mess)\x1b[0;35m,
\x1b[0;31m5.\x1b[0m\x1b[0;36m   mass_mention \x1b[0;30m<amount> \x1b[1;37m(Mass mentions members)\x1b[0;35m,
\x1b[0;31m6.\x1b[0m\x1b[0;36m   nickall \x1b[0;30m"newnick" \x1b[1;37m(Changes everyones nickname)\x1b[0;35m,
\x1b[0;31m7.\x1b[0m\x1b[0;36m   clearnickall \x1b[1;37m(Resets everyones nickname)\x1b[0;35m,
\x1b[0;31m8.\x1b[0m\x1b[0;36m   kickall \x1b[1;37m(Kicks everyone from the server)\x1b[0;35m,
\x1b[0;31m9.\x1b[0m\x1b[0;36m   react \x1b[0;30m<emote> \x1b[1;37m(Reacts to 20 messages)\x1b[0;35m,
\x1b[0;31m10.\x1b[0m\x1b[0;36m  delserver \x1b[1;37m(Deletes the server)\x1b[0;35m,
\x1b[0;31m11.\x1b[0m\x1b[0;36m  broadcast \x1b[0;30m<times> "message" \x1b[1;37m(Sends message to every channel)\x1b[0;35m,
\x1b[0;31m12.\x1b[0m\x1b[0;36m  raid \x1b[1;37m(Requires 0 perms)\x1b[0;35m,
\x1b[0;31m13.\x1b[0m\x1b[0;36m  pingcast \x1b[1;37m(Mass mentions on every channel)\x1b[0;35m,
\x1b[0;31m14.\x1b[0m\x1b[0;36m  auditflood \x1b[0;30m<amount of logs> \x1b[1;37m(Floods audit logs silently)\x1b[0;35m,
\x1b[0;31m15.\x1b[0m\x1b[0;36m  speccast \x1b[0;30m<pinghack || clear || art=text> \x1b[1;37m(Special broadcasts)\x1b[0;35m,
\x1b[0;31m16.\x1b[0m\x1b[0;36m  rolemention \x1b[0;30m<amount> \x1b[1;37m(Mentions roles)\x1b[0;35m,
`;

const sex6 = `[6]\x1b[0;34m [Abuse]\x1b[0m
\x1b[0;31m1.\x1b[0m\x1b[0;36m   webhook_spam \x1b[0;30m<amount> "message" <url> \x1b[1;37m(Spams with a webhook)\x1b[0;35m,
\x1b[0;31m2.\x1b[0m\x1b[0;36m   delete_webhook \x1b[0;30m<webhook_link> \x1b[1;37m(Deletes webhook)\x1b[0;35m,
`;

const sex7 = `[7]\x1b[0;34m [Hacks]\x1b[0m
\x1b[0;31m1.\x1b[0m\x1b[0;36m   pinghack \x1b[1;37m(Pings everyone)\x1b[0;35m,
\x1b[0;31m2.\x1b[0m\x1b[0;36m   idping \x1b[0;30m<user id> \x1b[1;37m(Ping someone that isn't in the server)\x1b[0;35m,
\x1b[0;31m3.\x1b[0m\x1b[0;36m   channelping \x1b[0;30m<channel id> \x1b[1;37m(Ping any channel outside the server)\x1b[0;35m,
`;

const sex8 = `[8]\x1b[0;34m [Other]\x1b[0m
\x1b[0;31m1.\x1b[0m\x1b[0;36m   editg \x1b[0;30m"text (edited) test <- edited mark will be here" \x1b[1;37m(Edit glitch)\x1b[0;35m,
\x1b[0;31m3.\x1b[0m\x1b[0;36m   kill \x1b[0;30m<user> <amount> \x1b[1;37m(Makes a webhook that bullies mentioned user)\x1b[0;35m,
\x1b[0;31m4.\x1b[0m\x1b[0;36m   type \x1b[1;37m(Typing indicator everywhere)\x1b[0;35m,
\x1b[0;31m5.\x1b[0m\x1b[0;36m   bsod \x1b[1;37m(Sends a link that causes BSOD on windows machines if interacted with)\x1b[0;35m,
`;

const sex9 = `[9]\x1b[0;34m [Voice Channels]\x1b[0m
\x1b[0;31m1.\x1b[0m\x1b[0;36m   vc_join \x1b[0;30m<vc id> \x1b[1;37m(Joins the vc)\x1b[0;35m,
\x1b[0;31m2.\x1b[0m\x1b[0;36m   vc_play \x1b[0;30m"youtube-url" \x1b[1;37m(Plays music in the vc)\x1b[0;35m,
\x1b[0;31m3.\x1b[0m\x1b[0;36m   vc_leave \x1b[1;37m(Leaves the vc)\x1b[0;35m,
\x1b[0;31m4.\x1b[0m\x1b[0;36m   vc_pause \x1b[1;37m(Pause music)\x1b[0;35m,
\x1b[0;31m5.\x1b[0m\x1b[0;36m   vc_resume \x1b[1;37m(Resume)\x1b[0;35m,
\x1b[0;31m6.\x1b[0m\x1b[0;36m   vc_stop \x1b[1;37m(Stops playing music)\x1b[0;35m,
`;

// ============================================================
// EXPORTS
// ============================================================

module.exports = {
  // Variables
  channels, gmembers, grouplock_group, t_members, reslock,
  grouplock, catreply, timer,

  // Setters for mutable variables
  setChannels: (v) => { channels = v; },
  setGmembers: (v) => { gmembers = v; },
  setGrouplockGroup: (v) => { grouplock_group = v; },
  setTMembers: (v) => { t_members = v; },
  setReslock: (v) => { reslock = v; },
  setGrouplock: (v) => { grouplock = v; },
  setCatreply: (v) => { catreply = v; },
  setTimer: (v) => { timer = v; },

  // Filters
  fag, channel_names,

  // Colors
  fblue, fred, fyell, fblac, fwhit, fmage, fcyan, fgree, frese,
  flblue, flred, flyell, flwhit, flmage, flcyan, flgree, flblac,

  // Spacing
  s, ss, xs,

  // Tables
  L33T, morsechars,

  // Strings
  ascii, empty1_mesg, big_wall, smaller_wall, cubeText,
  emoji_bomb, morsetableo1,

  // Arrays
  insults, cat_gifs, songs, gnames, catgifs, u_agents,
  rockpaperstone, emojis, ezl, prefixes, names, enemy,
  expose_commands, ball_responses,

  // Help menus
  sex1, sex2, sex3, sex32, sex4, sex41, sex5, sex6, sex7, sex8, sex9,

  // Combined help
  fullHelp: sex1 + sex2 + sex3 + sex32 + sex4 + sex41 + sex5 + sex6 + sex7 + sex8 + sex9
};

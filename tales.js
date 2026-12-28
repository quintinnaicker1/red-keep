/* The Red Keep Table: words and wares for the built-in tales.
   Add your own by copying a line. Keep the brackets, quotes and commas as they are.
   {npc} becomes a stranger's name, {v} the villain, {r} the thing they stole, {town} the town. */
const TALES = {

/* world: blurb on the start page | b: scenery | town: name, smith, storekeeper, innkeeper, guildmaster
   p: places along the road | q: quests as [villain, what they took] | f: foes | a: atmosphere */
LANDS: {
 'The drowned crypt': {blurb:'Bells ring under a black lake', b:'cavern',
  town:['Lowbell','Hesta Crook','Mister Damp','Aunt Wren','Provost Ila'],
  p:['the Lake Stair','the Hall of Wet Candles','the Bell Gallery','the Flooded Ossuary','the Pump Room','the Last Dry Room'],
  q:[['the Bell Warden','the bronze bell that calls the drowned'],['the Tide Abbess','the pearl that holds back the lake'],['Old Father Silt','the names of Lowbell’s dead']],
  f:['silt hound','drowned sentry','lantern eel','pale crab','candle thief'],
  a:['Black water ticks from the ceiling.','Somewhere below, a bell turns over in its sleep.','The walls sweat, and the sweat tastes of iron.']},
 'Winter pass': {blurb:'A road the snow keeps moving', b:'snow',
  town:['Cinderhearth','Big Jorun','Madam Pine','Tolly Marsh','Warden Eske'],
  p:['the Buried Milestone','Widow’s Ledge','the Frozen Toll House','the Blue Crevasse','the Avalanche Fence','the Pass Shrine'],
  q:[['the Rime Mother','the ember that keeps the pass open'],['Baron Hollowfrost','the last sledge of winter grain'],['the White Piper','the children’s warm dreams']],
  f:['ice jackal','snowbound raider','frost wight','antlered brute','sleet imp'],
  a:['Snow hisses sideways across the stones.','Your breath freezes and falls with a small tinkle.','The sky is the colour of a blade.']},
 'Clockwork port': {blurb:'Brass ships, smugglers, a theft', b:'town',
  town:['Rivetgate','Nan Sprocket','Quick Tomas','Oily Bess','Clerk Adair'],
  p:['Rivet Quay','the Night Market','the Gearwright’s Attic','the Dry Dock','the Steam Tunnels','the Customs Tower'],
  q:[['Harbourmaster Quill','the stolen heart of the tide engine'],['the Copper Duchess','every key in the city'],['Doctor Pendulum','eleven minutes of everyone’s day']],
  f:['brass mastiff','hired cutthroat','runaway automaton','boiler rat','wire dancer'],
  a:['Steam rolls low over the cobbles.','Ten thousand clocks disagree, politely.','Gulls scream at a ship with no crew.']},
 'The hollow wood': {blurb:'Trees that remember names', b:'forest',
  town:['Thornwick','Ash Barrow','Goody Fenn','Milo Alder','Forester Rue'],
  p:['the Whispering Verge','the Antler Gate','Mushroom Hollow','the Fallen Giant','the Spider Loom','the Nameless Glade'],
  q:[['the Root King','the book of taken names'],['Lady Briar','the last true spring'],['the Moth Queen','the light from every window']],
  f:['bramble wolf','bark stalker','moth-winged thief','toadstool ogre','weeping boar'],
  a:['Every leaf turns to follow you.','The path behind you has quietly closed.','Something hums a lullaby, slightly wrong.']},
 'Ashen desert': {blurb:'A buried city wakes', b:'desert',
  town:['Saltwell','Red Imra','Yusef of the Scales','Grandmother Dune','Captain Orsa'],
  p:['the Glass Dunes','the Half-Buried Gate','the Street of Jars','the Salt Library','the Dry Canal','the Sun Vault'],
  q:[['the Ash Regent','the seal that holds the city asleep'],['the Glass Vizier','the only map of the wells'],['She-Who-Counts-Sand','the hour of sunset']],
  f:['cinder scorpion','tomb robber','sand husk','jar spirit','glass viper'],
  a:['Hot wind combs the ash into waves.','The horizon wobbles like a bad liar.','Your shadow is trying to walk a little ahead.']},
 'The sky orchard': {blurb:'Islands on roots, high above the cloud', b:'mountain',
  town:['Windfall','Gant Ironroot','Pippa Sling','Old Cloudberry','Marshal Teal'],
  p:['the Swinging Stair','the Upside-Down Grove','Kite Harbour','the Beehive Cliffs','the Broken Ladder','the Highest Branch'],
  q:[['the Gale Prince','the wind that turns the mills'],['Mother Rot','the first apple'],['the Falling Knight','the weight of the island itself']],
  f:['thorn harpy','cloud ram','orchard bandit','wasp knight','rootworm'],
  a:['Clouds slide past below your boots.','An apple falls, and goes on falling.','The whole island creaks like a ship.']},
 'The salt marsh': {blurb:'Fog, stilts and sunken lights', b:'water',
  town:['Heron’s Rest','Dunstan Mudd','Widow Tansy','Captain Biscuit','Reeve Marlow'],
  p:['the Plank Road','the Eel Market','the Leaning Church','the Reed Maze','the Wreck of the Patience','the Sinking Tower'],
  q:[['the Lamplighter','the harbour’s guiding light'],['Grandfather Leech','the marsh folk’s laughter'],['the Drowned Admiral','a crew of forty living sailors']],
  f:['bog lurker','fog corsair','needle heron','mud twin','wisp swarm'],
  a:['Fog folds itself around the reeds.','A light bobs ahead, then thinks better of it.','The mud lets go of each boot with regret.']},
 'The siege city': {blurb:'Three armies, one locked gate', b:'castle',
  town:['Lanternkeep','Sergeant Holt','Dame Penny','Cook Barnaby','Commander Vey'],
  p:['the Outer Trench','the Chapel of Boots','the Powder Cellar','the Rooftop Road','the Burnt Library','the Sealed Gate'],
  q:[['General Mourn','the peace treaty, already signed'],['the Paper King','the city’s true crown'],['the Quiet Cannon','every sound in the east quarter']],
  f:['deserter','siege hound','armoured looter','smoke crow','trench ghoul'],
  a:['Far guns thump like a slow heart.','Laundry hangs between the barricades.','Someone is playing a fiddle, stubbornly.']}
},

FOLK:['Dorrit the ferryman','Old Pell','Sister Amary','a boy called Finch','Captain Ruun','the tinker Osla','Brother Quince','a girl with a jackdaw','the surveyor Lund','Mad Hettie','a very tired knight','the twins Ro and Ree'],

/* [scene, [[action, ability, difficulty] ...], success, failure, safe choice, what happens then, reward] */
SCENES: [
 ['A chest sits in plain sight, its lock shaped like a grinning mouth. The dust around it has been swept.',[['Pick the grinning lock','Dexterity',12],['Work out the trick','Intelligence',11]],'The mouth yawns open with a click, and the needles inside stay asleep.','A needle bites your thumb and the lid snaps shut for good.','Leave it alone','You step around it. Behind you, the chest sighs.',{gold:12,gain:'Silver key'}],
 ['{npc} is pinned under a fallen beam, pale and still cracking jokes.',[['Heave the beam aside','Strength',12],['Rig a lever','Intelligence',11]],'The beam shifts and {npc} scrambles free, pressing a small flask into your hand.','The beam slips, catching your shoulder before {npc} finally wriggles out.','Go to find help','You find two travellers who promise to see to it.',{gain:'Healing potion'}],
 ['The floor ahead is a grid of worn tiles. Some are cracked. One has a boot still standing on it, empty.',[['Dance across','Dexterity',12],['Read the wear marks','Wisdom',11]],'You cross in seven careful steps, and collect the coins the last visitor dropped.','A tile drops. So does a good deal of ceiling.','Take the long way round','The detour costs an hour and a good mood, nothing more.',{gold:9}],
 ['Three masked figures argue over a map. They have not seen you yet. One of them keeps saying “{v}”.',[['Creep close and listen','Dexterity',12],['Stroll up as one of them','Charisma',12]],'You learn the way ahead, and leave with their map tucked in your sleeve.','A mask turns. Stones fly, and you run with your ears ringing.','Wait for them to go','They leave at last, still arguing.',{gain:'Marked map'}],
 ['A stone face in the wall opens one eye. “Tell me something true,” it says, “and make it hurt a little.”',[['Give it an honest answer','Charisma',11],['Answer with a riddle','Intelligence',12]],'The face weeps a single garnet, which rolls to your feet.','“I have heard better,” it says, and its breath leaves you shivering.','Walk past without speaking','The eye follows you, disappointed.',{gold:15}],
 ['{npc} blocks the way, holding a lamp and a very old crossbow. “Nobody passes. Orders. Mine.”',[['Talk them round','Charisma',11],['Slip past in the dark','Dexterity',12]],'A minute later you are past, with a heel of bread and good advice.','The crossbow, it turns out, still works. The bolt only grazes you.','Pay the toll of 3 gold','The lamp dips politely as you go by.',{gain:'Travel bread',cost:3}],
 ['A rope bridge hangs over a drop you cannot hear the bottom of. Half the planks are missing.',[['Cross hand over hand','Strength',12],['Test each plank','Wisdom',11]],'You reach the far side and find a satchel snagged on the last post.','A plank goes. You catch the rope, and the rope takes its price in skin.','Climb down and around','It takes until your legs shake, but you arrive whole.',{gain:'Healing potion'}],
 ['Something small and frightened growls from a snare. Its fur gives off a faint light.',[['Calm it and cut it loose','Wisdom',11],['Force the snare open','Strength',12]],'It licks your wrist, then trots ahead, lighting the path and a scatter of lost coins.','It bites, hard, and vanishes with the snare still trailing.','Leave food within reach','You hear it eating as you go.',{gold:8}],
 ['A shrine stands in a niche, its bowl full of clear water that reflects a different sky.',[['Drink and endure the vision','Constitution',11],['Study the carvings','Intelligence',11]],'You see {v} afraid of you. The feeling stays, warm as wine.','The vision shows you too much, and you wake on the floor.','Bow and move on','The water ripples, as if nodding.',{heal:5}],
 ['A door has been painted on solid rock. The paint is wet. From behind it comes the sound of a party.',[['Knock with real confidence','Charisma',12],['Find the hidden hinge','Wisdom',12]],'It opens a crack. A gloved hand passes you a full purse and says, “You just missed them.”','You walk into the rock. The party laughs.','Leave them to it','The music follows you for a while, then forgets you.',{gold:16}],
 ['{npc} sits on a crate marked DO NOT SIT. “I sat,” they whisper. “It has been ticking since Tuesday.”',[['Disarm the mechanism','Dexterity',13],['Work out the pattern of ticks','Intelligence',12]],'The ticking stops. Inside lies a fire flask, packed in straw, and {npc} is happy for you to have it.','It was mostly a warning. Mostly. You both lose some eyebrow.','Tell them not to stand up','They thank you for confirming their plan.',{gain:'Fire flask'}],
 ['A field of statues, all running the same way. Away from where you are going.',[['Cross without looking up','Constitution',12],['Study which ones have dust','Wisdom',12]],'One statue’s hand holds a charm it no longer needs. You close its fingers gently afterwards.','You look up. Your left side goes numb as stone and takes an hour to come back.','Go round the edge','You count forty faces. You wish you had not.',{gain:'Blessed candle',gold:5}],
 ['A gambler has set up a table in the middle of nowhere. Three cups, one bean, no customers.',[['Watch the hands, not the cups','Wisdom',12],['Cheat better than they do','Dexterity',12]],'They pay up with a bow. “Nobody has done that since my mother.”','The cups are empty. So, now, is part of your purse, and somebody’s elbow finds your ribs.','Decline politely','“Wise,” says the gambler, and deals to an empty chair.',{gold:18}],
 ['The path runs through a sleeping thing. Not past it. Through the curl of its tail.',[['Step over the tail','Dexterity',12],['Hum what its mother hummed','Charisma',13]],'It smiles in its sleep. Coins are stuck to its belly, and one or two come loose.','A paw the size of a door pats you flat, quite kindly, and goes still.','Wait for it to roll over','It takes half the day. It snores in two voices.',{gold:14}],
 ['A well with a rope going down, pulled tight. Something below tugs it twice, then waits.',[['Haul it up','Strength',13],['Tug back in code','Intelligence',12]],'Up comes {npc}, soaked and grateful, with a bottle found at the bottom.','The rope burns through your palms and whatever it was says a very rude word.','Tie the rope off and shout down','“Someone’s coming!” you call. It is nearly true.',{gain:'Healing potion'}],
 ['A library of bottles, each holding a voice. One of them is yours, and you do not remember giving it.',[['Open it and listen','Wisdom',12],['Pocket something valuable quietly','Dexterity',13]],'It tells you something you needed to hear, in your own tired voice. Your hands steady.','A hundred voices at once. Your nose bleeds.','Close the door softly','Nobody shushes you, but it is a near thing.',{heal:6,xp:5}],
 ['Two hungry guards from opposite sides share a fire on the only path. They look embarrassed about it.',[['Sit down and share your bread','Charisma',11],['Slip by while they argue over salt','Dexterity',12]],'They tell you where the patrols are, and pack you some food for the road.','Each decides you must be from the other side. It is a short, silly scuffle.','Nod and walk past','They nod back. It is the best peace talk of the year.',{gain:'Travel bread',gold:6}],
 ['A tree, or a pillar, or something in between, has a sword stuck through it. Sap has set around the blade like amber.',[['Pull with everything you have','Strength',14],['Warm the sap first','Intelligence',12]],'It comes free with a sound like a cork. The blade is ruined, but the jewelled hilt will sell.','It does not move. Your back does.','Leave it as a landmark','You scratch an arrow beside it for the next traveller.',{gold:20}],
 ['A mirror stands alone. Your reflection is already waving, and pointing urgently behind you.',[['Trust it and duck','Dexterity',12],['Ask it what it wants','Charisma',12]],'Something heavy passes over your head and shatters. In the wreckage lies a folded map.','You hesitate, turn, and learn what it was pointing at.','Turn the mirror to the wall','You hear a muffled “Fine.”',{gain:'Marked map'}],
 ['{npc} is teaching a class of six very small thieves. “Ah,” they say, “a volunteer.”',[['Catch all six hands','Dexterity',13],['Teach them something better','Charisma',12]],'The class applauds. You are given a smoke bomb for “outstanding participation”.','You count your fingers, then your coins, and end the lesson with a bruised shin.','Keep your hands in your pockets','“Boring,” says the smallest, with respect.',{gain:'Smoke bomb'}],
 ['The bridge is out. A ferry waits, with no ferryman and an oar that keeps moving on its own.',[['Wrestle the oar','Strength',12],['Pay it a compliment','Charisma',11]],'The oar settles into your hands like an old dog. Under the bench is somebody’s forgotten purse.','It bats you into the shallows, then rows off, offended.','Walk to the next crossing','You wave at the ferry. After a moment, the oar waves back.',{gold:11}],
 ['Someone has nailed a list to a post: names of everyone {v} has wronged. The last line is blank and the ink is fresh.',[['Follow the ink trail','Wisdom',12],['Work out what links the names','Intelligence',13]],'You find {npc} behind a wall, quill in hand, who tells you three useful things about {v}.','You find a tripwire instead.','Add your name and walk on','It feels like a promise.',{weak:4,xp:5}],
 ['A garden grows here, neat as a tablecloth. The scarecrow is wearing a good coat and breathing.',[['Speak to it as an equal','Charisma',12],['Take vegetables very slowly','Dexterity',12]],'“Finally, some manners,” it says, and gives you a candle that has never been lit.','It is a fast scarecrow.','Admire the cabbages','“Thank you,” somebody says, when you are nearly out of sight.',{gain:'Blessed candle'}],
 ['Loose stones, a steep slope, and halfway down a pack mule wearing an expression of total betrayal.',[['Carry the mule down','Strength',14],['Coax it one hoof at a time','Wisdom',11]],'Its owner is long gone. The packs hold rope, a few coins and one excellent cheese.','The mule arrives safely. You arrive first, and faster.','Clear the path and let it choose','It chooses, eventually, to follow you at a distance.',{gold:10,gain:'Travel bread'}],
 ['A row of masks hangs on a wall. One has your face. It is smiling more than you do.',[['Put it on','Constitution',13],['Study the maker’s mark','Intelligence',12]],'For a moment you are who you might have been. You keep a little of the courage.','It does not want to come off. It takes some skin with it.','Turn it to face the wall','The others seem relieved.',{heal:5,xp:10}],
 ['A child’s kite is stuck high on a broken arch. The child has been crying for some time and has now moved on to threats.',[['Climb the arch','Dexterity',12],['Bring it down with one good throw','Strength',12]],'The child inspects it, nods, and pays you with a “lucky” coin that turns out to be gold.','Down comes the kite. Down comes some of the arch. Down come you.','Teach them to make another','The new one is uglier and flies better.',{gold:13}],
 ['A stall sells “genuine memories, lightly used”. The seller has no eyes and an excellent smile.',[['Bargain hard','Charisma',13],['Spot the fake','Wisdom',12]],'You leave with somebody’s memory of winning a fight. It helps.','You buy a memory of being kicked by a horse. It is very genuine.','Browse without buying','“Come back when you have something to forget,” they say.',{boon:4}],
 ['The wall ahead has been bricked up from this side, in a hurry. Something behind it is knocking, politely, in threes.',[['Break through','Strength',13],['Knock back and negotiate','Charisma',12]],'It is {npc}, walled in by {v} for asking questions. They have had time to think of answers.','The wall comes down. Mostly on you.','Loosen a brick and pass in food','“Bless you,” says the knocking. “Tell them I’m still here.”',{weak:4,gold:4}],
 ['Hundreds of tiny flags mark the ground. A sign reads: MINES. Beneath, smaller: or flowers, I forget. Sorry.',[['Pick a path by the soil','Wisdom',12],['Run and hope','Constitution',13]],'It was flowers. Nearly all of it was flowers. You pocket the one that was not.','You find the other kind.','Go back and round','A bee follows you, looking smug.',{gain:'Fire flask'}],
 ['A funeral procession crosses the road, slow and silent. The coffin lid lifts an inch. “Is it over?” it whispers.',[['Help them slip away','Dexterity',12],['Give a speech as distraction','Charisma',12]],'The not-quite-dead {npc} is generous, now that money no longer follows them.','The mourners are not as slow as they looked.','Remove your hat and wait','The lid closes. “Good manners, that one,” it says.',{gold:17}],
 ['Your own footprints cross the path ahead of you. They are fresh, and they are limping.',[['Follow them','Wisdom',13],['Work out the loop','Intelligence',13]],'They end at a cache you have apparently left for yourself. The handwriting on the note is yours. It says “Duck.”','They end at a pit. You now know why they were limping.','Step only where they did not','You feel somebody nearly remember you.',{gain:'Greater healing potion'}],
 ['A choir of frogs falls silent as you arrive. The largest one gestures, unmistakably, for you to sing.',[['Sing from the chest','Charisma',12],['Croak like you mean it','Constitution',12]],'There is a pause. Then uproar. Something shiny is regurgitated in your honour.','They boo. You did not know frogs could throw.','Bow and back away','The choir resumes, a little flat.',{gold:12}],
 ['A soldier’s camp, abandoned mid-meal. The soup is still warm. All the spoons are standing upright.',[['Search quickly','Dexterity',12],['Sit still and listen','Wisdom',12]],'You find a sealed ration box, and leave just before the spoons turn to look at you.','The spoons were a warning. You are pelted with cutlery by nobody at all.','Leave it be','Behind you, quietly, forty spoons lie down.',{gain:'Smoke bomb',gold:6}],
 ['A toll gate with no wall on either side. The keeper is very old and very proud of it.',[['Admire it and mean it','Charisma',11],['Oil the hinge','Dexterity',11]],'Nobody has been kind about the gate in thirty years. You are given the good biscuits, and a blessing that sticks.','The gate, long neglected, falls on you with great dignity.','Pay 3 gold, walk through','“Next!” they shout, to the empty road, delighted.',{heal:4,boon:3,cost:3}],
],

/* These arrive halfway through a main quest and change the ending. */
TWISTS: [
 ['{npc} steps out with empty hands. “I worked for {v}. I built the thing that protects them. I can tell you how to break it, if you can stand to trust me.”',[['Look for the lie','Wisdom',12],['Win them over properly','Charisma',12]],'They are telling the truth, and it is worth knowing. {v} will be weaker than they expect.','You get half the story, and a knife across the arm when the other half turns up.','Tie them up and go on alone','“Sensible,” they say sadly. “They said you’d be sensible.”',{weak:9}],
 ['You find the letter that started all this. The handwriting matches a note in {v}’s own coat, left hanging here. They sent for you.',[['Work out why','Intelligence',13],['Use the coat as a disguise','Charisma',12]],'A trap only works on someone who does not know it is one. You plan accordingly.','You read it twice. The third thing in the pocket was not a letter.','Burn it and keep walking','The ash spells nothing. You check.',{weak:8,boon:3}],
 ['{r} calls out to you. Not in words. It does not want to go home, and it is asking you nicely.',[['Hold firm','Constitution',12],['Reason with it','Wisdom',13]],'You promise it something fair, and it lends you a little of itself.','It shows you everything you could be instead. Your head rings for an hour.','Stop your ears','It goes quiet, the way a child does.',{heal:8,boon:4}],
 ['A village no map shows. They say {v} saved them once, and they will not let you by without hearing it.',[['Listen to all of it','Wisdom',11],['Slip out through the kitchen','Dexterity',13]],'You leave with a better idea of who you are fighting, and where the old wound is.','They hear your doubts and throw you out, not gently.','Apologise and go round','A child follows you to the edge and gives you a stone. It is just a stone.',{weak:7,xp:15}],
 ['Your rival got here first. {npc} sits against the wall, laughing, one leg at a bad angle. “Half the reward,” they say, “and I’ll tell you which door.”',[['Splint the leg and shake on it','Wisdom',11],['Guess the door from their eyes','Intelligence',13]],'The right door saves you an hour and an ambush.','Wrong door. {npc} winces on your behalf.','Leave your water and go on','“You’re no fun,” they call. Then, later, “Thank you.”',{weak:6,gold:15}],
 ['The road home has gone. Where it was, {v}’s voice says, almost kindly, “Stop now, and I will put it back.”',[['Laugh','Charisma',13],['Find the join in the illusion','Intelligence',12]],'The road was there all along, and so is the seam in {v}’s power.','You step forward into nothing, and nothing has a floor.','Close your eyes and walk','Forty steps. When you look, the world has decided to be there.',{weak:8}],
],

/* Guild jobs: [title, notice, kind, base pay]. Kinds: hunt, recover, escort, deliver */
JOBS: [
 ['The thing in the granary','Something is eating the grain, the traps and, last night, the ladder.','hunt',22],
 ['Quiet the crossroads','Travellers arrive robbed, bitten or both. Make it stop.','hunt',24],
 ['It knows our names','It calls from outside the wall after dark. Do not answer. Do something.','hunt',28],
 ['A bounty, poorly spelled','WONTED: big wun. Teef. Bring proof (not all of it).','hunt',25],
 ['Grandmother’s clock','Stolen by an idiot, hidden by a coward. Must still be ticking on return.','recover',20],
 ['The missing ledger','A merchant would like it back. A merchant would also like it unread.','recover',23],
 ['One silver boot','The other one is no use without it. Sentimental and also magical.','recover',21],
 ['See the scholar through','She walks slowly, takes notes and argues with signposts.','escort',24],
 ['A nervous bridegroom','Must reach the wedding. Has tried to run twice.','escort',22],
 ['Eleven geese and a girl','The girl is no trouble.','escort',20],
 ['Medicine before nightfall','Do not shake it. Do not be late. Do not taste it.','deliver',22],
 ['A letter, sealed twice','To be handed over in person. They may not be pleased to get it.','deliver',20],
 ['The box that hums','If it stops humming, run.','deliver',26],
],
FINALS: {
 recover:[['You find it at last, in the middle of a room, on a cushion, under a spotlight of dust. It could not look more like a trap if it tried.',[['Swap it for something the same weight','Dexterity',12],['Find what the trap is for','Intelligence',12]],'Nothing happens. It is the most beautiful nothing you have ever heard.','Everything happens. You get out. It does not.','','',{}],
  ['The thief has it on a string round their neck, and is standing on a very high ledge.',[['Talk them down','Charisma',12],['Lunge','Dexterity',13]],'They hand it over and ask whether the guild is hiring.','They jump, land badly, and are gone by the time you get down.','','',{}]],
 escort:[['The last mile. Riders on the ridge, and your charge has stopped to tie a shoelace.',[['Stand and look dangerous','Strength',12],['Find another way, fast','Wisdom',12]],'The riders think about it, and then think about dinner. You arrive with everyone who set out.','It turns into a chase. Your charge gets home alone, by luck, and tells everybody so.','','',{}]],
 deliver:[['The address is a tower with no door. A basket on a rope hangs just out of reach, and time is nearly up.',[['Climb','Strength',12],['Shout something they cannot ignore','Charisma',12]],'A hand takes the parcel, and a voice says “Oh, thank goodness,” with its whole heart.','You are late. The basket goes up empty.','','',{}]],
},

RUMOURS:['“{v} never sleeps on the left side,” says a carter. “Old wound.”','“Take a light,” somebody says. “Take two.”','A sailor swears the third step is false. He will not say of what.','“They’re more afraid of the guild than they let on.”','An old woman takes your hand, reads it, and buys you a drink.','“My cousin fought one of those. Go for the knees.” “Does it have knees?” “It did.”','The fiddler plays a tune that makes everyone stand up straighter.'],
TOWNTALK:['{town} goes about its business around you. Someone nods. Someone else counts their chickens again.','A dog adopts you for the length of one street.','Two neighbours argue over a wall that neither of them owns.','Children follow you, copying your walk, until you turn round and copy theirs.'],

/* Gear. Weapons: ['w', damage, to hit, price, tier, who]. Armour: ['a', guard, 0, price, tier, who].
   Charms: ['c', which ability (0 Strength to 5 Charisma, -1 all), bonus, price, tier] */
GEAR: {
 'Longsword':['w',0,0,12,0,'Fighter'],'Knight’s blade':['w',1,1,45,1,'Fighter'],'Giantsbane axe':['w',3,1,110,2,'Fighter'],'Dawnbreaker':['w',5,2,240,3,'Fighter'],
 'Twin daggers':['w',0,0,12,0,'Rogue'],'Whisper knives':['w',1,1,45,1,'Rogue'],'Moonfang':['w',3,1,110,2,'Rogue'],'The Last Word':['w',5,2,240,3,'Rogue'],
 'Oak staff':['w',0,0,10,0,'Wizard'],'Ember rod':['w',1,1,45,1,'Wizard'],'Stormcaller staff':['w',3,1,110,2,'Wizard'],'Wand of the ninth hour':['w',5,2,240,3,'Wizard'],
 'Longbow':['w',0,0,12,0,'Ranger'],'Hawkeye bow':['w',1,1,45,1,'Ranger'],'Thornwood bow':['w',3,1,110,2,'Ranger'],'Skysplitter':['w',5,2,240,3,'Ranger'],
 'Mace':['w',0,0,12,0,'Cleric'],'Blessed hammer':['w',1,1,45,1,'Cleric'],'Sunforged mace':['w',3,1,110,2,'Cleric'],'Mercy’s bell':['w',5,2,240,3,'Cleric'],
 'Rapier':['w',0,0,12,0,'Bard'],'Duellist’s rapier':['w',1,1,45,1,'Bard'],'Silver-tongued sabre':['w',3,1,110,2,'Bard'],'Encore':['w',5,2,240,3,'Bard'],
 'Hunting knife':['w',0,0,6,0,'Ranger'],
 'Padded coat':['a',1,0,18,0,''],'Chain shirt':['a',1,0,25,0,'Fighter Cleric'],'Scale coat':['a',2,0,60,1,'Fighter Cleric'],'Plate harness':['a',4,0,160,2,'Fighter Cleric'],
 'Shadow leathers':['a',2,0,60,1,'Rogue Ranger Bard'],'Wyrmhide jacket':['a',3,0,150,2,'Rogue Ranger Bard'],'Warded robe':['a',2,0,60,1,'Wizard'],'Star-stitched robe':['a',3,0,150,2,'Wizard'],
 'Ram ring':['c',0,1,50,1],'Fox charm':['c',1,1,50,1],'Heartstone':['c',2,1,50,1],'Scholar’s lens':['c',3,1,50,1],'Owl ring':['c',4,1,50,1],'Silver-tongue pin':['c',5,1,50,1],
 'Spellbook of fire and light':['c',3,1,20,9],'Holy symbol of mending':['c',4,1,20,9],'Lute':['c',5,1,20,9],
 'Tear of the lake':['c',-1,1,140,3],'Crown splinter':['c',-1,2,260,9],
},
/* Tools stay in the pack and add 2 when the action fits. */
TOOLS: {'Lockpicks':['lock|trap|mechanism|swap|disarm|hinge','Locks and traps',18],'Rope and hook':['climb|cross|bridge|haul|arch|ledge|rope','Climbing and crossing',15],'Bright lantern':['search|look|study|spot|find|read|watch','Searching and studying',20],'Good boots':['run|dance|step|break away|slip|follow','Running and quick footwork',20]},
/* Things you use up. d8 and d6 are dice, add is a flat amount. */
USES: {
 'Healing potion':{heal:{d8:1,add:3},price:12,d:'Restores 4 to 11 health'},'Greater healing potion':{heal:{d8:2,add:6},price:30,d:'Restores 8 to 22 health'},
 'Travel bread':{heal:{d4:1,add:2},price:5,d:'Restores 3 to 6 health'},'Fire flask':{dmg:{d8:1,d6:1,add:2},price:18,d:'Burns a foe for 4 to 16'},
 'Smoke bomb':{flee:1,price:16,d:'Escape a fight, or blind a boss for a turn'},'Blessed candle':{boon:5,price:14,d:'+5 on your next roll'},'Marked map':{boon:3,price:8,d:'+3 on your next roll'},'Silver key':{boon:5,price:10,d:'+5 on your next roll'}},

/* Class moves cost 1 power. The second opens at level 3. w adds your weapon's damage. */
MOVES: {
 Fighter:[{n:'Mighty blow',d:'A heavy hit that cannot miss',dmg:{d8:2,add:2,w:1}},{n:'Second wind',d:'Shake it off and heal',heal:{d8:1,add:3,lv:1}}],
 Rogue:[{n:'Backstab',d:'A sure strike from behind',dmg:{d8:1,d6:1,add:4,w:1}},{n:'Vanish',d:'Dazes the foe, or +5 on your next roll',stun:1,boon:5}],
 Wizard:[{n:'Fireball',d:'Fire that always finds the target',dmg:{d8:2,add:4,w:1}},{n:'Foresight',d:'+6 on your next roll',boon:6}],
 Ranger:[{n:'Twin shot',d:'Two arrows, both true',dmg:{d6:2,add:4,w:1}},{n:'Snare',d:'The foe loses two turns',stun:2,fight:1}],
 Cleric:[{n:'Mend',d:'Heal deeply',heal:{d8:1,d6:1,add:3,lv:1}},{n:'Smite',d:'Light that cannot miss',dmg:{d8:2,add:4,w:1}}],
 Bard:[{n:'Cutting words',d:'Wounds, and costs the foe a turn',dmg:{d8:1,add:3,w:1},stun:1},{n:'Encore',d:'Heals a little and +5 on your next roll',heal:{d6:1,add:2,lv:1},boon:5}]
}
};

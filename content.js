// The words on the site. The host sheet, once connected in config.js, replaces them.
const POD='https://ascensionpress.com/pages/media-season/genesis';
const W=[
 {n:"Beginnings",c:"Genesis 1 and 2",a:0,b:3},
 {n:"Eden",c:"Genesis 2 to 4",a:3,b:6},
 {n:"Flood and Babel",c:"Genesis 5 to 11",a:6,b:10},
 {n:"Abraham",c:"Genesis 12 to 24",a:10,b:16},
 {n:"Jacob and Esau",c:"Genesis 25 to 36",a:16,b:21},
 {n:"Joseph and his brothers",c:"Genesis 37 to 50",a:21,b:29}];
const EP=[0,['Introduction',18],['The First Three Days of Creation',14],['Filling the Void and the Awe of Creation',16],['Created in His Image',17],['The Seventh Day and Another Account of Creation',19],['To Till and to Keep',19],['Man and the Creation of Woman',16],['The Whole Creation',16],['The Fall of Man',20],['The Proto-Evangelium',19],['Cain and Abel',20],['The Beginnings of Civilization',17],["Adam's Descendants to Noah",16],['The Seventh Generation',14],['Christ, the Answer to Sin',12],['The Ark and the Wickedness of Mankind',18],['The Great Flood',17],['New Creation from the Flood',14],['A Covenant and a Second Fall',21],["The Generations of Noah's Sons",18],['The Tower of Babel',19],['The Shift from Primeval to Patriarchal History',16],['Abram and Sarai in Egypt',22],['Melchizedek and the Covenant with Abram',25],['From Abram to Abraham',24],['The Destruction of Sodom',20],['Isaac Is Born and Ishmael Is Sent Away',15],['The Binding of Isaac',22],['Finding God Within the World',11],['The Marriage of Isaac and Rebekah',24],['The Death of Abraham and the Birth of Twins',24],["Isaac's Blindness and the Stolen Blessing",21],['Covenant, Deception, and the Line of Judah',22],['Jacob Prospers',20],["Jacob's Escape from Laban",23],['Finding Yourself in the Messiness of Genesis',14],['Wrestling with God and Family Reunions',23],['Dinah Avenged and the Deaths of Rachel and Isaac',22],['The Dreamer and the Pit',26],['Joseph in the House of Potiphar',22],['The Dreams of Two Prisoners',14],["Pharaoh's Dream and Joseph's Rise to Power",20],['Writing Straight with Crooked Lines',13],['The Disguised Reunion in Egypt',25],["The Final Test and Judah's Redemption",17],['Joseph Makes Himself Known to His Brothers',22],['Israel Settles in Goshen',21],['Blessings from Jacob',24],["Joseph's Last Days and Death",15],['The Conclusion',20]];
// How many podcast episodes each day covers.
const PER=[2, 2, 2, 2, 2, 2, 3, 2, 2, 2, 2, 1, 1, 2, 2, 1, 1, 2, 2, 2, 1, 1, 1, 2, 2, 2, 1, 2, 1];
const A=[
["Prompt", "Your first entry", "As you listen this weekend, take note of how often God calls the world good. It happens six times before people exist. What changes if its goodness doesn't depend on us?\n\nKeep what you write. You will come back to it on the last day."],
["Film", "East of Eden, episodes 1 and 2", "Watch for: if everything was made good, where does harm come from? (1 hr 52 min)"],
["Film", "East of Eden, episodes 3 and 4", "Watch for: today's podcast puts a man in a garden to till it and keep it (2:15). Adam Trask wants a garden too. What won't he see in it? (1 hr 58 min)"],
["Scholar", "Genesis among its neighbors", "Christine Hayes of Yale opens with the Babylonian creation story that Genesis 1 seems to answer. The first 15 minutes are plenty.", "Watch the lecture", "https://oyc.yale.edu/religious-studies/rlst-145/lecture-3"],
["Art", "The Fall", "Van der Goes, Brueghel and Rubens, and Titian. In each painting, who looks as if they already know?", "See the paintings", "https://thevcs.org/fall"],
["Make", "Paint the two offerings", "Cain brings God some of his crops, and Abel brings lambs from his flock. God prefers Abel's, and Genesis never says why (4:3-5). Paint both offerings in watercolor, side by side. Can someone tell from your painting which one was chosen?", "See how three painters saw the brothers", "https://thevcs.org/cain-and-abel"],
["Notice", "And he died", "This is a long listening day, so there is only one thing to do. Listen for the refrain that ends each life in Genesis 5. Who breaks the pattern?"],
["Prompt", "Sorry to have made it", "Genesis says God was sorry to have made people (6:6). What have you made and then regretted, and what did you do next?"],
["Film", "East of Eden, episodes 5 and 6", "Watch for: Genesis never says why God prefers Abel's offering. Who gets passed over here without an explanation, and what do they do with it? (1 hr 56 min)"],
["Film", "East of Eden, the finale", "The title, \"Timshel,\" is the Hebrew word Steinbeck translates as \"thou mayest.\" God tells Cain that sin is waiting for him, but he can still master it (4:7). Watch for: who in this family believes they have a choice? (1 hr 8 min)"],
["Notice", "Leaving home", "Listen for everything Abram is asked to leave, and how little he is told about where he is going."],
["Scholar", "How to read the patriarchs", "Christine Hayes introduces Genesis 12 to 50 and the ways scholars approach it. The first 15 minutes are plenty.", "Watch the lecture", "https://oyc.yale.edu/node/1728"],
["Art", "Bread and wine", "In yesterday's episode, Melchizedek appears from nowhere, blesses Abram, and vanishes. What does his bread and wine look like to a Catholic eye?", "See the art", "https://thevcs.org/melchizedek-abraham-bread-and-wine"],
["Prompt", "The God who sees", "Hagar is the first person in Scripture to give God a name (16:13). What name could you give, from your own experience?"],
["Make", "Count the stars", "God takes Abram outside and tells him to count the stars if he can. That is how many descendants he will have (15:5). Paint the night sky in watercolor. For the stars, sprinkle salt on the wet paint, or flick on white paint with an old toothbrush."],
["Film", "The Bible: In the Beginning", "Yesterday's podcast reached the binding of Isaac, and the film ends there. Watch for: Abraham bargained hard for Sodom. Why doesn't he argue for Isaac? Settle in, it is close to three hours.", "See the binding of Isaac in art", "https://thevcs.org/binding-isaac"],
["Rest", "Rest", "Nothing but the podcast today."],
["Notice", "What Rebekah knows", "Before the twins were born, God told Rebekah that the older would serve the younger (25:23). Today she acts on it. Listen for whether she ever tells Isaac."],
["Prompt", "The trickster tricked", "Jacob fooled his blind father, then Laban fooled him with a switch of his own (29:25). When have you been on the receiving end of something you once did?"],
["Art", "Jacob's ladder", "Jacob was running from what he did when he dreamed this. Blake, Bentley, and Lunn: is the ladder an escape route or an invitation?", "See the art", "https://thevcs.org/jacobs-ladder"],
["Make", "Stack the stones", "Jacob and Laban never learn to trust each other, so they pile up stones and share a meal (31:44-54). Build a small cairn for a boundary or a truce in your own life."],
["Make", "Joseph's coat", "Jacob gives Joseph a coat that marks him as the favorite, and his brothers hate him for it (37:3-4). Make the coat as a collage from paper or fabric scraps. Nobody is sure whether the Hebrew means many colors, long sleeves, or something else, so design it however you like."],
["Film", "No Country for Old Men", "Watch for: Jacob was chosen over Esau before birth, and this week he wrestled for a blessing anyway. How much of a life is decided in advance? (2 hr 2 min)", "See Jacob wrestling in art", "https://thevcs.org/jacob-wrestling-angel"],
["Rest", "Rest", "Nothing but the podcast today. If there is someone you have been avoiding, Esau running to meet Jacob (33:4) is a good nudge."],
["Notice", "What Joseph hides", "Joseph knows his brothers, and they don't know him. Listen for his tears, which he hides more than once. What is he waiting to find out before he lets them see?"],
["Art", "Joseph's rise", "From prison to second in command in one chapter, in Sunday's episodes. Do these artists trust his success?", "See the art", "https://thevcs.org/josephs-rise-power"],
["Scholar", "Joseph and the road to Egypt", "Christine Hayes finishes Jacob and turns to Joseph. The first 15 minutes are plenty.", "Watch the lecture", "https://oyc.yale.edu/node/1730"],
["Prompt", "In his brother's place", "Judah once proposed selling a brother. This week he offered himself as a slave so that Benjamin could go home (44:33). What changed him? When did being caught out make you better?"],
["Film", "Conspiracy", "The brothers threw Joseph in a pit and sat down to eat (37:25). At the end he tells them they meant evil and God meant it for good (50:20). Watch for: when can that be said about evil, and by whom? (1 hr 36 min)\n\nThis is the last day. Before the film, find what you wrote on January 1. What would you add or take back?"]];
let e=1;const D=A.map((x,i)=>{const p=Array.from({length:PER[i]},(_,j)=>e+j);e+=p.length;const t=new Date(2027,0,1+i);
 return{i,t,eps:p,kind:x[0],title:x[1],text:x[2],label:x[3]||'',url:x[4]||'',note:'',w:W.findIndex(w=>i>=w.a&&i<w.b)}});
const P={
 cosmos:['The universe with Earth at its center, from Andreas Cellarius\'s star atlas, first published in 1660.','50% 50%'],
 sea:['Let the waters swarm: sea anemones by the naturalist Ernst Haeckel, 1904.','50% 14%'],
 eden:['Eden, mapped by the Jesuit Athanasius Kircher in 1675. Look left of the garden wall for Cain and Abel.','50% 42%'],
 ark:['A sky redrawn with Bible figures in place of the Greek ones. Noah\'s Ark sails at lower left. Cellarius atlas, 1708 edition.','30% 82%'],
 abraham:['Abraham\'s travels, mapped by Abraham Ortelius, with his life in 22 medallions. First printed in 1590.','50% 40%'],
 stars:['The northern sky, for a man asleep outdoors with a stone for a pillow. Cellarius atlas, 1708 edition.','60% 50%'],
 wheat:['Wheat, for the seven years of plenty. From Köhler\'s Medicinal Plants, 1880s.','50% 22%']};

// Helper
function r(a) { return a[Math.floor(Math.random() * a.length)]; }

// Stage directions
const stage = [
    "Speaker walks confidently onto stage",
    "Speaker gestures dramatically",
    "Speaker pauses for effect",
    "Audience laughs politely",
    "Audience murmurs thoughtfully",
    "Thunderous applause erupts",
    "Standing ovation begins",
    "Speaker points at audience",
    "Speaker steps forward deliberately",
    "Speaker adjusts microphone",
    "Speaker raises a hand for emphasis",
    "Audience leans forward",
    "Speaker smiles warmly",
    "Room goes silent",
    "Speaker moves to edge of stage"
];

function stageDir() { return Math.random() < 0.5 ? "\n<span class='stage'>" + r(stage) + "</span>\n" : ""; }

// Word arrays (shortened here for brevity, add all your original words)
const city1 = [
    "Van", "Toron", "Winni", "De", "Chi", "Lon", "Dub",
    "Alex", "Luxem", "Edin", "Indiana", "Metro", "Nurem",
    "Kings", "Nash", "Ox", "Kel", "Abbots", "Den"
];

const city2 = [
    "couver", "to", "peg", "troit", "cago", "don", "lin",
    "andria", "bourg", "burgh", "polis", "berg", "ton",
    "ville", "ford", "owna", "town", "mark"
];

const article = ["a", "the"];

const actionNoun = ["problem", "issue", "solution", "innovation", "crisis", "war"];

const preposition = ["in", "on", "within", "to do with", "around", "of"];

const noun = [
    "idea", "insight", "innovation", "inspiration",
    "curiosity", "discovery", "perspective", "breakthrough",
    "vision", "possibility", "paradigm", "concept",
    "hypothesis", "narrative", "philosophy", "system",
    "framework", "structure", "model", "method",
    "procedure", "protocol", "workflow", "mechanism", "pipeline"
];

const business = [
    "business", "algorithm", "program", "management",
    "enterprise", "company", "organization", "corporation",
    "venture", "operation", "administration", "leadership",
    "framework", "strategy"
];

const wword = ["who", "what", "when", "where", "why", "how"];

const pronoun = ["I", "we", "you", "people"];

const pastVerb = [
    "discovered", "realized", "noticed",
    "observed", "uncovered", "explored", "investigated",
    "questioned", "rethought", "reconsidered", "invented",
    "created", "built", "designed", "developed", "engineered",
    "pioneered", "launched", "prototyped", "transformed",
    "inspired", "motivated", "encouraged", "challenged",
    "empowered", "sparked", "ignited", "changed", "shifted",
    "influenced"
];

const adj = [
    "innovative", "groundbreaking", "transformative",
    "disruptive", "visionary", "pioneering", "revolutionary",
    "novel", "inventive", "forward-thinking", "inspiring",
    "empowering", "uplifting", "motivating", "thought-provoking",
    "eye-opening", "life-changing", "energizing", "hopeful", "impactful"
];

const soulful = [
    "passion", "identity", "nature", "equality",
    "purpose", "calling", "vision", "destiny", "path",
    "journey", "direction", "aim", "intention", "success",
    "accomplishment", "achievement", "fulfillment", "triumph",
    "growth", "breakthrough", "progress", "diversity", "mastery",
    "legacy", "impact"
];

const unsoul = [
    "chaos", "helplessness", "sadness", "loneliness",
    "a failure", "unfulfillment", "aimlessness",
    "sexual frustration", "a corporate disaster", "a crisis"
];


const title = [
    "Dr.", "Prof.", "Gen.", "Col.", "Maj.", "Lt.", "Adm.",
    "Rabbi", "Bishop"
];

const name = [
    "Maya", "Daniel", "Priya", "Oliver", "Elena", "Marcus",
    "Sofia", "Adrian", "Lina", "Victor", "Nathaniel", "Samuel",
    "Isabella", "Clara", "Arjun", "Lucas", "Sara", "Daniel"
];

const letter = [
    "G.", "H.", "J.", "K.", "L.", "P.", "R.", "S.", "T.", "V.", "W."
];

const surname = [
    "Klein", "Clark", "Hart", "Brooks", "Rossi", "Patel", "Fischer",
    "Whittaker", "Walker", "Mahmoud", "Steiner", "Mercer", "Goldberg",
    "Caldwell", "Rahman", "Engel", "Santos", "Adler", "Park", "Laurent"
];

const accolade = [
    "PhD", "MD", "CEO", "CFO", "MEng", "Admiral", "General",
    "Founder", "President", "Prime Minister", "Nobel Laureate"
];

const field1 = [
    "Evolutionary", "Biochemical", "Civil", "Civic", "Industrial",
    "Molecular", "Cellular", "Genetic", "Genomic", "Ecological",
    "Environmental", "Atmospheric", "Behavioral", "Cognitive",
    "Developmental", "Theoretical", "Experimental", "Computational",
    "Corporate", "Humanitarian", "High-energy", "Standup"
];

const field2 = [
    "engineering", "medicine", "policy", "astronomy", "physics",
    "management", "linguistics", "sexology", "counselling",
    "psychology", "surgery", "comedy", "production", "sociology",
    "anthropology", "economics", "science", "education", "sex therapy"
];

const alma = [
    "Harvard", "Princeton", "McGill", "McMaster", "CalTech", "Yale", "Columbia"
];

const greeting = [
    "Hi", "Hello", "Howdy", "Greetings", "Hey everyone", "Hi people",
    "How’s it going", "What’s up", "Salutations"
];

const desire = [
    "want", "wish", "desire", "hope", "yearn",
    "need", "crave", "long"
];

const verb = [
    "inspire", "rethink", "ideate", "love", "educate", "amaze",
    "emphasize", "explain", "collaborate", "convey"
];

const verbPresent = [
    "inspires", "rethinks", "ideates", "loves", "educates", "amazes",
    "emphasizes", "explains", "collaborates", "conveys"
];

const problem = [
    "unfulfillment", "isolation", "loneliness", "failure",
    "burnout", "overwhelm", "frustration", "stalemate",
    "collapse", "breakdown"
];

const number = [
    "two", "three", "five", "seven", "eleven", "twenty-eight", "thirty-four", "six", "forty-five", "seventeen", "thirty-one", "five", "twenty-nine"
];

const duration = [
    "minutes", "hours", "days", "weeks", "months", "years"
];

const enhancer = [
    "very", "extremely", "so", "unbelievably", "profoundly", "really"
];

const interjection = [
    "look", "to be clear", "I mean", "the point is", "um", "uh"
];

const person = ["director", "employee", "worker", "divorcee", "business partner", "unemployed person", "single person", "freelancer", "peasant"];

const locations = ["here", "today", "right now", "at this moment", "at the very moment", "in this auditorium"];

const understanding = ["know", "appreciate", "comprehend", "understand", "grasp", "think", "get"];

const thanks = ["This has been great", "Thanks a bunch", "Have a good night", "Thank you, everyone", "Thank you", "Goodnight, everyone"]

function generate() {
    let city = r(city1) + r(city2);
    let text = "";


    text += `<span style="color:red; font-weight:bold;">TEDx${city} 2026</span>\n\n`;

    text += `<span style="font-style:italic; font-weight:bold;">${r(article)} ${r(actionNoun)} ${r(preposition)} ${r(noun)} ${r(business)}: ${r(wword)} ${r(pronoun)} ${r(pastVerb)} ${r(preposition)} ${r(article)} ${r(adj)} ${r(noun)}</span>\n\n`;

    text += `<span style="font-style:italic;">${r(title)} ${r(name)} ${r(letter)} ${r(surname)}, ${r(accolade)}, ${r(accolade)}, ${r(field1)} ${r(field2)}, ${r(alma)}.</span>\n\n`;


    text += `${r(greeting)}, I ${r(desire)} to ${r(verb)} us ${r(locations)} to ${r(verb)} the ${r(problem)} ${r(pronoun)} ${r(pastVerb)} in our ${r(noun)} over the past ${r(number)} ${r(duration)}. ${stageDir()} ${r(interjection)}, it’s ${r(enhancer)} ${r(adj)} to ${r(verb)} this issue, and it ${r(verbPresent)} a ${r(soulful)} of ${r(soulful)} once ${r(pronoun)} ${r(verb)} it.${stageDir()}\n\n`;

    text += `Today, I ${r(desire)} to ${r(verb)} the ${r(problem)} that ${r(pronoun)} ${r(pastVerb)} in our ${r(noun)}. Over the last ${r(number)} ${r(duration)}, it’s become ${r(enhancer)} ${r(adj)}. ${stageDir()} Now, we must ${r(verb)} a ${r(noun)} that ${r(verbPresent)} ${r(soulful)} and ${r(soulful)}. ${stageDir()} ${r(interjection)}—this is your chance to ${r(verb)} the ${r(problem)} together.\n\n`;

    text += `${r(interjection)}, ${r(number)} ${r(duration)} ago, ${r(pronoun)} met ${r(article)} ${r(adj)} ${r(person)}.\n\n`;
    text += `My ${r(soulful)} was ${r(unsoul)}, I was ${r(verb)}ing with ${r(article)} ${r(problem)}.${stageDir()} and it’s ${r(enhancer)} ${r(adj)} to ${r(verb)} a ${r(soulful)} of ${r(soulful)}.${stageDir()}\n\n`;

    text += `${r(interjection)}, ${r(pronoun)} ${r(understanding)}, and yet just a few ${r(duration)} ago ${r(pronoun)} still didn’t ${r(verb)} the ${r(adj)} ${r(soulful)} of how ${r(soulful)} could ${r(verb)} my life.${stageDir()}\n\n`;

    text += `So I ${r(desire)} to ${r(verb)} you ${r(locations)}, about ${r(article)} ${r(adj)} ${r(soulful)} of the ${r(business)}’s ${r(soulful)}.${stageDir()}\n\n`;

    text += `I ${r(understanding)} ${r(pronoun)} ${r(verb)} ${r(enhancer)} well to ${r(verb)} our ${r(soulful)}’s ${r(soulful)}, but the ${r(adj)} truth is that ${r(pronoun)} can’t ${r(verb)} the ${r(soulful)} of your ${r(soulful)} until, ${r(interjection)}, ${stageDir()} ${r(pronoun)}, and ${r(pronoun)} alone, can ${r(verb)} your own ${r(soulful)}.${stageDir()}\n\n`;

    text += `It won’t be ${r(adj)}, and ${r(pronoun)} need ${r(number)} ${r(duration)} to ${r(enhancer)} ${r(verb)} the ${r(business)} ${r(pronoun)} ${r(verb)}.${stageDir()}\n\n`;

    text += `${r(verb)} me when ${r(pronoun)} ${r(verb)}, ${r(pronoun)} have ${r(pastVerb)} to ${r(verb)}. But even ${r(article)} ${r(accolade)} of ${r(field1)} ${r(field2)} can’t always ${r(verb)} the ${r(soulful)} of their ${r(soulful)} when ${r(problem)} ${r(unsoul)} is the ${r(noun)}.${stageDir()}\n\n`;

    text += `So whether you’re a ${r(person)}, a ${r(person)}, or a ${r(person)}, ${r(interjection)}, your ${r(business)} is the ${r(adj)} ${r(soulful)} of your ${r(soulful)}. ${stageDir()} ${r(wword)} are ${r(pronoun)} supposed to ${r(verb)} if not for our ${r(business)} ${r(noun)}? ${stageDir()}\n\n`;

    text += `We all ${r(desire)} for ${r(soulful)} in our ${r(business)}. Take my friend, ${r(name)}, who ${r(verbPresent)} for ${r(number)} ${r(duration)} to ${r(verb)} their ${r(soulful)}, but finds only ${r(unsoul)} in their ${r(problem)}.${stageDir()} It is ${r(adj)} and ${r(adj)} to ${r(verb)} your ${r(noun)} when your ${r(noun)} ${r(verbPresent)} and ${r(verbPresent)} your ${r(soulful)}.${stageDir()}\n\n`;

    text += `Now, ${r(alma)} did a ${r(enhancer)} ${r(adj)} study in ${r(city1)}${r(city2)} on ${r(person)}s, ${r(person)}s, and ${r(person)}s about ${r(number)} ${r(duration)} ago, and what ${r(pronoun)} found was ${r(enhancer)} ${r(adj)}: ${stageDir()} ${r(person)}s are ${r(number)} times more ${r(adj)} to ${r(verb)} their ${r(business)} than ${r(person)}s who weren’t ${r(adj)}.${stageDir()}\n\n`;

    text += `What this result ${r(verbPresent)} is that ${r(pronoun)} must have ${r(pastVerb)} your ${r(noun)} and ${r(business)}, and then, only then, can your ${r(soulful)} and ${r(soulful)} truly ${r(verb)} your ${r(adj)} ${r(soulful)}.${stageDir()}\n\n`;

    text += `${stageDir()} ${r(thanks)}.${stageDir()}\n`;

    document.getElementById("output").innerHTML = text;
}

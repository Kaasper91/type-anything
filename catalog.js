// Every object type, its size, its one click action and the words that find it.
// Words are Dutch and English, including plurals, synonyms and common typos.

export const TYPES = {
  sniper: {
    w: 260, h: 92, hp: 2, bounce: 0.3, action: 'fire', defaultLabel: 'sniper', muzzle: [0.455, -0.02],
    aliases: ['sniper', 'snipers', 'sniper rifle', 'sniper geweer', 'snipergeweer', 'sluipschutter', 'sluipschutters', 'scherpschutter', 'scoped rifle', 'precision rifle', 'marksman rifle', 'sluiper', 'snipergeweren', 'snaiper'],
  },
  rifle: {
    w: 232, h: 84, hp: 2, bounce: 0.3, action: 'fire', defaultLabel: 'geweer', muzzle: [0.44, -0.03],
    aliases: ['geweer', 'geweren', 'geweertje', 'rifle', 'rifles', 'assault rifle', 'aanvalsgeweer', 'machinegeweer', 'mitrailleur', 'ak', 'ak47', 'ak 47', 'm4', 'm416', 'kalashnikov', 'kalasjnikov', 'karabijn', 'carbine', 'stormgeweer', 'jachtgeweer', 'legergeweer'],
  },
  pistol: {
    w: 122, h: 92, hp: 1, bounce: 0.25, action: 'fire', defaultLabel: 'pistool', muzzle: [0.42, -0.1],
    aliases: ['pistool', 'pistolen', 'pistooltje', 'pistooltjes', 'pistol', 'pistols', 'handgun', 'handguns', 'revolver', 'revolvers', 'glock', 'colt', 'derringer', 'tjoler', 'tjolers'],
  },
  knife: {
    w: 190, h: 72, hp: 1, bounce: 0.25, action: 'slash', defaultLabel: 'mes',
    aliases: ['mes', 'messen', 'mesje', 'mesjes', 'knife', 'knives', 'dagger', 'dolk', 'dolkmes', 'kaasmes', 'steakmes', 'jackknife', 'zakmes', 'switchblade', 'vlindermes', 'cleaver', 'hakmes', 'jachtmes', 'bowie knife', 'kris'],
  },
  sword: {
    w: 220, h: 86, hp: 2, bounce: 0.25, action: 'swing', defaultLabel: 'zwaard',
    aliases: ['zwaard', 'zwaarden', 'zwaardje', 'zwaardjes', 'sword', 'swords', 'katana', 'katanas', 'samurai sword', 'longsword', 'greatsword', 'rapier', 'degen', 'sabel', 'sabels', 'lightsaber', 'light saber', 'laszwaard', 'excalibur'],
  },
  bazooka: {
    w: 262, h: 82, hp: 2, bounce: 0.3, action: 'fire', defaultLabel: 'bazooka', muzzle: [0.465, -0.03],
    aliases: ['bazooka', 'bazookas', 'bazoka', 'bazookah', 'raketwerper', 'raketwerpers', 'rocket launcher', 'rocket launchers', 'rpg', 'lance raket', 'panzerschreck', 'antitankwapen', 'anti tank wapen', 'raket lanceerder'],
  },
  rocket: {
    w: 100, h: 150, hp: 1, bounce: 0.25, action: 'launch', defaultLabel: 'raket',
    aliases: ['raket', 'raketten', 'raketje', 'raketjes', 'rocket', 'rockets', 'missile', 'missiles', 'vuurpijl', 'vuurpijlen', 'space rocket', 'ruimterakket', 'raketmotor'],
  },
  bomb: {
    w: 122, h: 122, hp: 1, bounce: 0.35, action: 'explode', defaultLabel: 'bom',
    aliases: ['bom', 'bommen', 'bommetje', 'bommetjes', 'bomb', 'bombs', 'granaat', 'granaten', 'grenade', 'grenades', 'dynamite', 'dynamiet', 'c4', 'tnt', 'explosief', 'explosieven', 'plastiekbom', 'mortierbom'],
  },
  tank: {
    w: 186, h: 110, hp: 4, bounce: 0.25, action: 'drive', defaultLabel: 'tank', muzzle: [0.455, -0.14],
    aliases: ['tank', 'tanks', 'tankje', 'tankjes', 'gevechtstank', 'strijdtank', 'pantserwagen', 'pantservoertuig', 'armored vehicle', 'armoured vehicle', 'panzer', 'tiger tank', 'leger tank', 'legertank', 'abrams', 'battle tank'],
  },
  car: {
    w: 182, h: 94, hp: 2, bounce: 0.32, action: 'drive', defaultLabel: 'auto',
    aliases: ['auto', 'autos', 'auto s', 'autootje', 'autootjes', 'car', 'cars', 'wagen', 'personenwagen', 'raceauto', 'raceauto s', 'racewagen', 'sportwagen', 'sports car', 'race car', 'jeep', 'taxi', 'taxi s', 'politieauto', 'police car', 'limousine', 'cabriolet', 'cabrio', 'hatchback', 'tesla', 'bwm', 'bmw'],
  },
  plane: {
    w: 222, h: 98, hp: 2, bounce: 0.3, action: 'fly', defaultLabel: 'vliegtuig',
    aliases: ['vliegtuig', 'vliegtuigen', 'vliegtuigje', 'vliegtuigjes', 'plane', 'planes', 'airplane', 'airplanes', 'aeroplane', 'aircraft', 'jet', 'jets', 'fighter jet', 'straaljager', 'straaljagers', 'passagiersvliegtuig', 'boeing', 'jumbo', 'airbus', 'vliegmasjien'],
  },
  helicopter: {
    w: 202, h: 108, hp: 2, bounce: 0.32, action: 'hover', defaultLabel: 'helikopter',
    aliases: ['helikopter', 'helikopters', 'helikoptertje', 'helikoptertjes', 'helicopter', 'helicopters', 'chopper', 'heli', 'helis', 'heli s', 'aanvalshelikopter', 'reddingshelikopter', 'helikoptertje'],
  },
  boat: {
    w: 184, h: 108, hp: 2, bounce: 0.35, action: 'sail', defaultLabel: 'boot',
    aliases: ['boot', 'boten', 'bootje', 'bootjes', 'boat', 'boats', 'ship', 'ships', 'schip', 'schepen', 'scheepje', 'zeilboot', 'zeilbootje', 'zeilbootjes', 'sailboat', 'sail boat', 'motorboat', 'speedboat', 'cruise ship', 'cruiseschip', 'ferry', 'veerboot', 'ark', 'vlot', 'kano', 'kayak', 'sloep', 'roeiboot'],
  },
  bike: {
    w: 184, h: 110, hp: 1, bounce: 0.28, action: 'wheelie', defaultLabel: 'fiets',
    aliases: ['fiets', 'fietsen', 'fietsje', 'fietsjes', 'bike', 'bikes', 'bicycle', 'bicycles', 'bicycl', 'cycle', 'racefiets', 'racefietsen', 'mountainbike', 'mountain bike', 'mtb', 'bmx', 'velo', 'rijwiel', 'wielrenfiets', 'stadsfiets', 'bakfiets', 'tweewieler'],
  },
  lego: {
    w: 78, h: 116, hp: 2, bounce: 0.22, action: 'walk', defaultLabel: 'lego poppetje',
    aliases: ['lego', 'lego poppetje', 'lego poppetjes', 'lego man', 'lego mannen', 'lego mannetje', 'lego mannetjes', 'lego ventje', 'lego ventjes', 'lego figuur', 'lego figuurtje', 'lego minifigure', 'lego minifiguur', 'lego pop', 'lego poppen', 'legoman', 'legomannetje', 'legopoppetje', 'legopoppetjes', 'legofiguur', 'minifigure', 'minifigures', 'minifig', 'minifigs', 'minifiguur', 'minifiguurtje', 'lego steentje', 'lego blokje'],
  },
  doll: {
    w: 84, h: 114, hp: 2, bounce: 0.25, action: 'spin', defaultLabel: 'pop',
    aliases: ['pop', 'poppen', 'popje', 'popjes', 'poppetje', 'poppetjes', 'doll', 'dolls', 'barbie', 'action figure', 'actiefiguur', 'speelgoedpop', 'lappenpop', 'rag doll', 'ragdoll', 'babypop', 'prinses', 'princess'],
  },
  robot: {
    w: 106, h: 118, hp: 3, bounce: 0.25, action: 'stomp', defaultLabel: 'robot',
    aliases: ['robot', 'robots', 'robotje', 'robotjes', 'bot', 'bots', 'droid', 'droids', 'android', 'mech', 'mecha', 'tin robot', 'speelgoedrobot', 'robotarm', 'robotman', 'cyborg'],
  },
  bear: {
    w: 104, h: 102, hp: 2, bounce: 0.28, action: 'roar', defaultLabel: 'beer',
    aliases: ['beer', 'beren', 'beertje', 'beertjes', 'bear', 'bears', 'teddybeer', 'teddyberen', 'teddy bear', 'teddy', 'bruine beer', 'brown bear', 'ijsbeer', 'polar bear', 'grizzly', 'berenwelp', 'beer welp', 'panda', 'pandas'],
  },
  dog: {
    w: 118, h: 102, hp: 2, bounce: 0.28, action: 'bark', defaultLabel: 'hond',
    aliases: ['hond', 'honden', 'hondje', 'hondjes', 'dog', 'dogs', 'puppy', 'puppies', 'pup', 'puppie', 'pups', 'labrador', 'golden retriever', 'herdershond', 'buldog', 'bulldog', 'poedel', 'poodle', 'straathond', 'jachtduit', 'hondenras'],
  },
  cat: {
    w: 106, h: 102, hp: 2, bounce: 0.3, action: 'pounce', defaultLabel: 'kat',
    aliases: ['kat', 'katten', 'katje', 'katjes', 'cat', 'cats', 'kitten', 'kittens', 'poes', 'poezen', 'poesje', 'huiskat', 'lapjeskat', 'zwarte kat', 'tomcat', 'siamees', 'siamese cat', 'kater', 'maine coon'],
  },
  bird: {
    w: 104, h: 96, hp: 1, bounce: 0.32, action: 'fly', defaultLabel: 'vogel',
    aliases: ['vogel', 'vogels', 'vogeltje', 'vogeltjes', 'bird', 'birds', 'birdie', 'parrot', 'papegaai', 'papegaaien', 'parkiet', 'parkieten', 'kanarie', 'duif', 'duiven', 'pigeon', 'dove', 'raaf', 'kraai', 'uil', 'uilen', 'owl', 'arend', 'adelaar', 'eagle', 'meeuw', 'meeuwen', 'seagull', 'mus', 'mussen', 'sparrow', 'roodborstje', 'pinguin', 'penguin', 'kolibrie', 'hummingbird'],
  },
  monkey: {
    w: 104, h: 114, hp: 2, bounce: 0.28, action: 'jump', defaultLabel: 'aap',
    aliases: ['aap', 'apen', 'aapje', 'aapjes', 'monkey', 'monkeys', 'chimp', 'chimps', 'chimpansee', 'chimpanzee', 'gorilla', 'gorillas', 'baviaan', 'bavianen', 'baboon', 'orangutan', 'orang oetan', 'makaak', 'macaque', 'beer aap'],
  },
  pizza: {
    w: 104, h: 104, hp: 1, bounce: 0.16, action: 'eat', defaultLabel: 'pizza', bites: 6,
    aliases: ['pizza', 'pizzas', 'pizza s', 'pizzaslice', 'pizza slice', 'pizzapunt', 'pizzapuntje', 'pizzapuntjes', 'peperoni', 'pepperoni pizza', 'margherita', 'margarita pizza', 'quattro formaggi', 'hawaii pizza', 'pizza hawaii', 'pizzatje', 'pizzatjes', 'pizza ai formaggi'],
  },
  banana: {
    w: 124, h: 74, hp: 1, bounce: 0.25, action: 'eat', defaultLabel: 'banaan', bites: 4,
    aliases: ['banaan', 'bananen', 'banaantje', 'banaantjes', 'banana', 'bananas', 'banan', 'bananna', 'bananenboom', 'peeled banana', 'banaan met schil'],
  },
  cake: {
    w: 116, h: 104, hp: 1, bounce: 0.18, action: 'eat', defaultLabel: 'taart', bites: 4,
    aliases: ['taart', 'taarten', 'taartje', 'taartjes', 'cake', 'cakes', 'cakje', 'verjaardagstaart', 'birthday cake', 'slagroomtaart', 'cheesecake', 'cheese cake', 'cupcake', 'cupcakes', 'muffin', 'muffins', 'brownie', 'brownies', 'pie', 'pies', 'vlaai', 'tompouce', 'appeltaart', 'chocoladetaart', 'chocolate cake'],
  },
  apple: {
    w: 92, h: 98, hp: 1, bounce: 0.32, action: 'eat', defaultLabel: 'appel', bites: 3,
    aliases: ['appel', 'appels', 'appeltje', 'appeltjes', 'apple', 'apples', 'granny smith', 'golden delicious', 'rode appel', 'green apple', 'red apple', 'jonagold', 'elstar', 'fuji apple', 'gala apple'],
  },
  burger: {
    w: 116, h: 96, hp: 1, bounce: 0.18, action: 'eat', defaultLabel: 'hamburger', bites: 3,
    aliases: ['hamburger', 'hamburgers', 'hamburgerje', 'burger', 'burgers', 'burgertje', 'cheeseburger', 'cheese burger', 'cheeseburgers', 'big mac', 'whopper', 'broodje hamburger', 'hamburger broodje'],
  },
  icecream: {
    w: 84, h: 114, hp: 1, bounce: 0.2, action: 'eat', defaultLabel: 'ijsje', bites: 3,
    aliases: ['ijsje', 'ijsjes', 'ijs', 'ice cream', 'icecream', 'ice creams', 'ice cream cone', 'ijshoorntje', 'ijshoorntjes', 'hoorntje', 'softijs', 'soft serve', 'gelato', 'sundae', 'magnum', 'cornetto', 'raketijs', 'roomijs', 'vanille ijs', 'chocolade ijs'],
  },
  tree: {
    w: 134, h: 152, hp: 4, bounce: 0.2, action: 'shake', defaultLabel: 'boom',
    aliases: ['boom', 'bomen', 'boompje', 'boompjes', 'tree', 'trees', 'eik', 'eiken', 'eikenboom', 'oak', 'oak tree', 'berk', 'birch', 'den', 'dennenboom', 'denneboom', 'pine', 'pine tree', 'spar', 'kerstboom', 'christmas tree', 'palmboom', 'palm tree', 'wilg', 'willow', 'appelboom', 'apple tree', 'beuk', 'kastanjeboom', 'esdoorn', 'sequoia'],
  },
  rock: {
    w: 112, h: 86, hp: 3, bounce: 0.24, action: 'pound', defaultLabel: 'rots',
    aliases: ['rots', 'rotsen', 'rotsje', 'rotsblok', 'rotsblokken', 'rock', 'rocks', 'stone', 'stones', 'steen', 'stenen', 'steentje', 'steentjes', 'keitje', 'keien', 'kei', 'boulder', 'boulders', 'cliff', 'klip', 'graniet', 'granite', 'kalksteen', 'zwerfkei', 'mega rots'],
  },
  star: {
    w: 92, h: 92, hp: 1, bounce: 0.42, action: 'twinkle', defaultLabel: 'ster',
    aliases: ['ster', 'sterren', 'sterretje', 'sterretjes', 'star', 'stars', 'sterrenbeeld', 'shooting star', 'vallende ster', 'kerstster', 'gold star', 'gouden ster', 'ster aan de hemel'],
  },
  moon: {
    w: 100, h: 100, hp: 2, bounce: 0.35, action: 'moon', defaultLabel: 'maan',
    aliases: ['maan', 'manen', 'maantje', 'maantjes', 'moon', 'moons', 'volle maan', 'full moon', 'crescent moon', 'halve maan', 'lunar', 'luna', 'bloedmaan', 'supermaan', 'maanlicht', 'moonlight'],
  },
  sun: {
    w: 108, h: 108, hp: 2, bounce: 0.35, action: 'flare', defaultLabel: 'zon',
    aliases: ['zon', 'zonnen', 'zonnetje', 'zonnetjes', 'sun', 'suns', 'sunshine', 'zonsopgang', 'zonsondergang', 'sunrise', 'sunset', 'solar', 'zonnebloem', 'zonnebrand', 'yellow sun', 'gele zon'],
  },
  cloud: {
    w: 144, h: 90, hp: 1, bounce: 0.42, action: 'rain', defaultLabel: 'wolk',
    aliases: ['wolk', 'wolken', 'wolkje', 'wolkjes', 'cloud', 'clouds', 'regenwolk', 'regenwolken', 'rain cloud', 'donderwolk', 'onweerswolk', 'stormwolk', 'thundercloud', 'cumulus', 'watten wolk', 'fluffy cloud'],
  },
  fire: {
    w: 84, h: 108, hp: 1, bounce: 0.2, action: 'burn', defaultLabel: 'vuur',
    aliases: ['vuur', 'vuren', 'vuurtje', 'vuurtjes', 'fire', 'fires', 'flame', 'flames', 'vlammen', 'vlam', 'kampvuur', 'campfire', 'bonfire', 'vuurhaard', 'fireball', 'vuurbal', 'fakkel', 'toorts', 'haardvuur', 'open vuur'],
  },
  chair: {
    w: 86, h: 116, hp: 2, bounce: 0.28, action: 'flip', defaultLabel: 'stoel',
    aliases: ['stoel', 'stoelen', 'stoeltje', 'stoeltjes', 'chair', 'chairs', 'eetstoel', 'bureaustoel', 'office chair', 'desk chair', 'tuinstoel', 'garden chair', 'strandstoel', 'deckchair', 'beach chair', 'leunstoel', 'armchair', 'fauteuil', 'kruk', 'krukje', 'zitje', 'houten stoel', 'wooden chair'],
  },
  table: {
    w: 138, h: 92, hp: 3, bounce: 0.24, action: 'tableflip', defaultLabel: 'tafel',
    aliases: ['tafel', 'tafels', 'tafeltje', 'tafeltjes', 'table', 'tables', 'eettafel', 'dining table', 'keukentafel', 'bureau', 'desk', 'werktafel', 'picknicktafel', 'picnic table', 'salontafel', 'coffee table', 'zijtafel', 'houten tafel', 'wooden table', 'tafelblad'],
  },
  door: {
    w: 90, h: 136, hp: 3, bounce: 0.24, action: 'door', defaultLabel: 'deur',
    aliases: ['deur', 'deuren', 'deurtje', 'deurtjes', 'door', 'doors', 'voordeur', 'voordeuren', 'front door', 'achterdeur', 'back door', 'kamerdeur', 'bedroom door', 'houten deur', 'wooden door', 'schuifdeur', 'draaideur', 'kelderdeur', 'tuingeheime deur', 'geheime deur', 'portiekdeur'],
  },
  ball: {
    w: 98, h: 98, hp: 1, bounce: 0.74, action: 'bounce', defaultLabel: 'bal',
    aliases: ['bal', 'ballen', 'balletje', 'balletjes', 'ball', 'balls', 'voetbal', 'voetballen', 'football', 'soccer ball', 'basketbal', 'basketball', 'tennisbal', 'tennis ball', 'strandbal', 'beach ball', 'speelbal', 'rubberen bal', 'rubber ball', 'stuiterbal', 'bouncy ball', 'honkbal', 'baseball', 'volleybal', 'volleyball', 'golfbal', 'golf ball', 'bowlingbal', 'bowling ball'],
  },
  dice: {
    w: 94, h: 94, hp: 1, bounce: 0.36, action: 'roll', defaultLabel: 'dobbelsteen',
    aliases: ['dobbelsteen', 'dobbelstenen', 'dobbelsteentje', 'dobbelsteentjes', 'die', 'dice', 'd6', 'dice cube', 'dobbel cubes', 'roll dice', 'worpensteen', 'goksteen'],
  },
  chest: {
    w: 116, h: 98, hp: 2, bounce: 0.26, action: 'chest', defaultLabel: 'kist',
    aliases: ['kist', 'kisten', 'kistje', 'kistjes', 'chest', 'chests', 'treasure chest', 'schatkist', 'schatkistje', 'schatkisten', 'houten kist', 'wooden chest', 'crate', 'crates', 'houten krat', 'krat', 'kratten', 'box', 'boxes', 'doos', 'dozen', 'cardboard box', 'verhuisdoos', 'mystery box', 'schat', 'schatten', 'toolbox', 'gereedschapskist'],
  },
};

export const UNKNOWN_TYPE = {
  w: 158, h: 88, hp: 1, bounce: 0.32, action: 'spin', defaultLabel: 'thing', isTile: true,
};

// Aliases that collide with a real type name are resolved in catalog order.
const ALIAS_MAP = new Map();
for (const [key, def] of Object.entries(TYPES)) {
  for (const alias of def.aliases) {
    const norm = normalize(alias);
    if (norm && !ALIAS_MAP.has(norm)) ALIAS_MAP.set(norm, key);
  }
}

// Common Dutch and English plural forms that may not be listed one by one.
const PLURAL_FORMS = new Map();

function levenshtein(a, b, max) {
  const la = a.length;
  const lb = b.length;
  if (Math.abs(la - lb) > max) return max + 1;
  if (a === b) return 0;

  let prevPrev = null;
  let prev = new Array(lb + 1);
  let cur = new Array(lb + 1);
  for (let j = 0; j <= lb; j++) prev[j] = j;

  for (let i = 1; i <= la; i++) {
    cur[0] = i;
    let rowMin = cur[0];
    const ca = a.charCodeAt(i - 1);
    for (let j = 1; j <= lb; j++) {
      const cost = ca === b.charCodeAt(j - 1) ? 0 : 1;
      let val = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + cost);
      // Adjacent letters swapped (for example "pizzza" and "pizazz").
      if (i > 1 && j > 1 && ca === b.charCodeAt(j - 2) && a.charCodeAt(i - 2) === b.charCodeAt(j - 1)) {
        val = Math.min(val, prevPrev[j - 2] + 1);
      }
      cur[j] = val;
      if (val < rowMin) rowMin = val;
    }
    if (rowMin > max) return max + 1;
    prevPrev = prev;
    prev = cur;
    cur = new Array(lb + 1);
  }
  return prev[lb];
}

function fuzzyLimit(length) {
  if (length <= 3) return 0;
  if (length <= 5) return 1;
  if (length <= 8) return 2;
  return 3;
}

const ALIAS_ENTRIES = [...ALIAS_MAP.entries()].map(([alias, key]) => ({
  alias,
  key,
  words: alias.split(' ').length,
  limit: fuzzyLimit(alias.length),
}));

function exactLookup(text) {
  if (ALIAS_MAP.has(text)) return ALIAS_MAP.get(text);
  // Try simple plural forms: "autos" -> "auto", "pizzas" -> "pizza", "booten" -> "boot".
  if (text.endsWith('s') && text.length > 3) {
    const base = text.slice(0, -1);
    if (ALIAS_MAP.has(base)) return ALIAS_MAP.get(base);
    if (base.endsWith('e') && base.length > 3) {
      const shorter = base.slice(0, -1);
      if (ALIAS_MAP.has(shorter)) return ALIAS_MAP.get(shorter);
    }
  }
  if (text.endsWith('en') && text.length > 4) {
    const base = text.slice(0, -2);
    if (ALIAS_MAP.has(base)) return ALIAS_MAP.get(base);
    const withE = text.slice(0, -1);
    if (ALIAS_MAP.has(withE)) return ALIAS_MAP.get(withE);
  }
  if (text.endsWith('eren') && text.length > 6) {
    const base = text.slice(0, -2);
    if (ALIAS_MAP.has(base)) return ALIAS_MAP.get(base);
  }
  if (text.endsWith('tjes') && text.length > 6) {
    const base = text.slice(0, -4) + 'tje';
    if (ALIAS_MAP.has(base)) return ALIAS_MAP.get(base);
  }
  if (text.endsWith('jes') && text.length > 5) {
    const base = text.slice(0, -3) + 'je';
    if (ALIAS_MAP.has(base)) return ALIAS_MAP.get(base);
  }
  return null;
}

function fuzzyLookup(text) {
  const singleWord = !text.includes(' ');
  let bestKey = null;
  let bestDistance = Infinity;
  let bestLength = 0;
  let bestWordCount = 0;

  for (const entry of ALIAS_ENTRIES) {
    if (!entry.limit) continue;
    // For a phrase input, compare with phrases; for a single word, prefer short aliases.
    if (singleWord && entry.words > 2) continue;
    const dist = levenshtein(text, entry.alias, entry.limit);
    if (dist > entry.limit) continue;
    if (
      dist < bestDistance ||
      (dist === bestDistance && entry.alias.length > bestLength) ||
      (dist === bestDistance && entry.alias.length === bestLength && entry.words > bestWordCount)
    ) {
      bestKey = entry.key;
      bestDistance = dist;
      bestLength = entry.alias.length;
      bestWordCount = entry.words;
    }
  }
  return bestKey;
}

const FIGURE_WORDS = new Set(['pop', 'poppen', 'poppetje', 'poppetjes', 'popje', 'popjes', 'man', 'mannen', 'mannetje', 'mannetjes', 'ventje', 'ventjes', 'figuur', 'figuurtje', 'minifigure', 'minifiguur', 'minifigs', 'minifig', 'blokje', 'steentje']);

function tokenLookup(tokens) {
  // A LEGO word plus any figure word always makes the minifigure.
  if (tokens.includes('lego') || tokens.includes('legos')) {
    if (tokens.some((token) => FIGURE_WORDS.has(token))) return 'lego';
  }

  let bestKey = null;
  let bestScore = -Infinity;
  let bestRank = Infinity;

  tokens.forEach((token, index) => {
    if (token.length < 3) return;
    let key = exactLookup(token);
    let rank = 0;
    if (!key) {
      key = fuzzyLookup(token);
      rank = 1;
    }
    if (!key) return;
    const score = token.length * 10 + ALIAS_MAP.size;
    // Prefer exact hits over fuzzy hits, then longer words, then later words
    // ("grote blauwe auto" -> auto).
    const value = (rank === 0 ? 1000 : 0) + score + index;
    if (value > bestScore) {
      bestScore = value;
      bestKey = key;
      bestRank = rank;
    }
  });

  return bestKey;
}

export function normalize(raw) {
  return String(raw ?? '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/['’`]/g, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

export function cleanLabel(raw) {
  return String(raw ?? '').replace(/\s+/g, ' ').trim();
}

/**
 * Find the object type for any typed text.
 * Always returns a key: unknown words get "tile".
 */
export function identify(raw) {
  const norm = normalize(raw);
  if (!norm) return 'tile';

  const exact = exactLookup(norm);
  if (exact) return exact;

  // Whole-phrase typo tolerance first ("lego popetje", "hamburfer").
  const fuzzy = fuzzyLookup(norm);
  if (fuzzy) return fuzzy;

  // Then look for the thing inside a longer description ("grote blauwe auto").
  if (norm.includes(' ')) {
    const tokens = norm.split(' ').filter(Boolean);
    const token = tokenLookup(tokens);
    if (token) return token;
  }

  return 'tile';
}

// Handy for tests and debugging.
export function catalogStats() {
  return {
    types: Object.keys(TYPES).length,
    aliases: ALIAS_MAP.size,
  };
}

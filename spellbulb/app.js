(function () {
  'use strict';

  /**
   * Embedded 140-word bank (20 easy, 35 medium, 40 hard, 45 stretch)
   * Works offline via file:// and can be extended via data/word_bank.json or localStorage.
   */
  const EMBEDDED_WORD_BANK = [
    // ================= EASY (Grade 3, 10 pts) =================
    {
      word: "bright",
      grade: 3,
      difficulty: "easy",
      points: 10,
      phonetic: "BRYT",
      partOfSpeech: "adjective",
      definition: "Giving out or reflecting a lot of light; shining.",
      exampleSentence: "The bright sun warmed the playground all afternoon.",
      hints: ["Contains a silent 'gh'", "Rhymes with light and night"]
    },
    {
      word: "catch",
      grade: 3,
      difficulty: "easy",
      points: 10,
      phonetic: "KACH",
      partOfSpeech: "verb",
      definition: "To intercept and hold something that has been thrown.",
      exampleSentence: "Run fast so you can catch the baseball in your glove.",
      hints: ["Uses '-tch' at the end after a short vowel"]
    },
    {
      word: "clock",
      grade: 3,
      difficulty: "easy",
      points: 10,
      phonetic: "KLOK",
      partOfSpeech: "noun",
      definition: "A device used for measuring and showing the time.",
      exampleSentence: "The classroom clock showed that it was time for lunch.",
      hints: ["Starts with 'cl' blend and ends with 'ck'"]
    },
    {
      word: "drink",
      grade: 3,
      difficulty: "easy",
      points: 10,
      phonetic: "DRINK",
      partOfSpeech: "verb",
      definition: "To take a liquid into the mouth and swallow.",
      exampleSentence: "Remember to drink plenty of water after soccer practice.",
      hints: ["Starts with the 'dr' blend and ends with 'nk'"]
    },
    {
      word: "earth",
      grade: 3,
      difficulty: "easy",
      points: 10,
      phonetic: "URTH",
      partOfSpeech: "noun",
      definition: "The planet on which we live; soil or ground.",
      exampleSentence: "The earth felt cool and damp after the morning rain.",
      hints: ["Starts with 'ear' and ends with 'th'"]
    },
    {
      word: "float",
      grade: 3,
      difficulty: "easy",
      points: 10,
      phonetic: "FLOHT",
      partOfSpeech: "verb",
      definition: "To rest or move on the surface of a liquid without sinking.",
      exampleSentence: "Wooden toy boats float easily on the pond.",
      hints: ["Long 'o' sound spelled with 'oa'"]
    },
    {
      word: "friend",
      grade: 3,
      difficulty: "easy",
      points: 10,
      phonetic: "FREND",
      partOfSpeech: "noun",
      definition: "A person whom one knows well and is fond of.",
      exampleSentence: "My best friend saved me a seat on the school bus.",
      hints: ["Remember 'i' before 'e': fri-end"]
    },
    {
      word: "grain",
      grade: 3,
      difficulty: "easy",
      points: 10,
      phonetic: "GRAYN",
      partOfSpeech: "noun",
      definition: "Wheat or any other cultivated cereal crop used as food.",
      exampleSentence: "Farmers harvest golden grain at the end of summer.",
      hints: ["Long 'a' sound spelled with 'ai'"]
    },
    {
      word: "happy",
      grade: 3,
      difficulty: "easy",
      points: 10,
      phonetic: "HAP-ee",
      partOfSpeech: "adjective",
      definition: "Feeling or showing pleasure or contentment.",
      exampleSentence: "The puppy wagged its tail because it was happy to see us.",
      hints: ["Double 'p' in the middle, ends with 'y'"]
    },
    {
      word: "jelly",
      grade: 3,
      difficulty: "easy",
      points: 10,
      phonetic: "JEL-ee",
      partOfSpeech: "noun",
      definition: "A sweet clear fruit spread made with fruit juice and sugar.",
      exampleSentence: "He packed a peanut butter and grape jelly sandwich.",
      hints: ["Starts with 'j' and has a double 'l'"]
    },
    {
      word: "knock",
      grade: 3,
      difficulty: "easy",
      points: 10,
      phonetic: "NOK",
      partOfSpeech: "verb",
      definition: "To strike a surface noisily to attract attention.",
      exampleSentence: "Please knock on the door before entering the room.",
      hints: ["Starts with a silent 'k' before 'n'"]
    },
    {
      word: "laugh",
      grade: 3,
      difficulty: "easy",
      points: 10,
      phonetic: "LAF",
      partOfSpeech: "verb",
      definition: "To make the spontaneous sounds of lively amusement.",
      exampleSentence: "The funny joke made the whole class laugh out loud.",
      hints: ["Vowel team 'au' followed by 'gh' making an 'f' sound"]
    },
    {
      word: "night",
      grade: 3,
      difficulty: "easy",
      points: 10,
      phonetic: "NYT",
      partOfSpeech: "noun",
      definition: "The time of darkness between sunset and sunrise.",
      exampleSentence: "Owls hunt for food quietly during the night.",
      hints: ["Uses '-ight' for the long 'i' sound"]
    },
    {
      word: "people",
      grade: 3,
      difficulty: "easy",
      points: 10,
      phonetic: "PEE-puhl",
      partOfSpeech: "noun",
      definition: "Human beings in general or considered collectively.",
      exampleSentence: "Many people gathered in the park to watch the parade.",
      hints: ["Silent 'o' in the middle: pe-o-ple"]
    },
    {
      word: "plant",
      grade: 3,
      difficulty: "easy",
      points: 10,
      phonetic: "PLANT",
      partOfSpeech: "noun",
      definition: "A living organism such as a flower, tree, or shrub.",
      exampleSentence: "We watered the tomato plant in our school garden.",
      hints: ["Starts with 'pl' blend and ends with 'nt'"]
    },
    {
      word: "school",
      grade: 3,
      difficulty: "easy",
      points: 10,
      phonetic: "SKOOL",
      partOfSpeech: "noun",
      definition: "An institution for educating children.",
      exampleSentence: "We walked to school together every morning.",
      hints: ["Starts with 'sch' where 'ch' sounds like 'k'"]
    },
    {
      word: "smile",
      grade: 3,
      difficulty: "easy",
      points: 10,
      phonetic: "SMYL",
      partOfSpeech: "noun",
      definition: "A pleased, kind, or amused facial expression.",
      exampleSentence: "Her warm smile welcomed the new student to class.",
      hints: ["Silent 'e' at the end makes the 'i' long"]
    },
    {
      word: "spring",
      grade: 3,
      difficulty: "easy",
      points: 10,
      phonetic: "SPRING",
      partOfSpeech: "noun",
      definition: "The season after winter and before summer.",
      exampleSentence: "Tulips and daffodils bloom early in the spring.",
      hints: ["Starts with the three-letter blend 'spr'"]
    },
    {
      word: "train",
      grade: 3,
      difficulty: "easy",
      points: 10,
      phonetic: "TRAYN",
      partOfSpeech: "noun",
      definition: "A series of connected railroad cars pulled by an engine.",
      exampleSentence: "The passenger train whistled as it crossed the bridge.",
      hints: ["Starts with 'tr' and uses 'ai' for the long 'a' sound"]
    },
    {
      word: "watch",
      grade: 3,
      difficulty: "easy",
      points: 10,
      phonetic: "WOCH",
      partOfSpeech: "verb",
      definition: "To look at or observe attentively over a period of time.",
      exampleSentence: "We stayed up late to watch the meteor shower.",
      hints: ["Starts with 'wa' and ends with 'tch'"]
    },

    // ================= MEDIUM (Grade 3-4, 15 pts) =================
    {
      word: "adventure",
      grade: 3,
      difficulty: "medium",
      points: 15,
      phonetic: "ad-VEN-cher",
      partOfSpeech: "noun",
      definition: "An unusual and exciting experience or activity.",
      exampleSentence: "Camping in the mountains was a grand family adventure.",
      hints: ["Ends with '-ture'", "Three syllables: ad-ven-ture"]
    },
    {
      word: "balloon",
      grade: 3,
      difficulty: "medium",
      points: 15,
      phonetic: "buh-LOON",
      partOfSpeech: "noun",
      definition: "A brightly colored rubber bag inflated with air or gas.",
      exampleSentence: "A red helium balloon floated up toward the ceiling.",
      hints: ["Double 'l' and double 'o': bal-loon"]
    },
    {
      word: "beneath",
      grade: 3,
      difficulty: "medium",
      points: 15,
      phonetic: "bi-NEETH",
      partOfSpeech: "preposition",
      definition: "In or to a lower position than; directly underneath.",
      exampleSentence: "The cat hid beneath the cozy blanket during the storm.",
      hints: ["Starts with 'be-' and uses 'ea' before 'th'"]
    },
    {
      word: "calendar",
      grade: 3,
      difficulty: "medium",
      points: 15,
      phonetic: "KAL-uhn-der",
      partOfSpeech: "noun",
      definition: "A chart showing the days, weeks, and months of a year.",
      exampleSentence: "She circled her birthday on the kitchen calendar.",
      hints: ["Single 'l', ends with '-dar' not '-der'"]
    },
    {
      word: "captain",
      grade: 3,
      difficulty: "medium",
      points: 15,
      phonetic: "KAP-tin",
      partOfSpeech: "noun",
      definition: "The person in command of a ship, aircraft, or sports team.",
      exampleSentence: "The ship's captain steered safely into the harbor.",
      hints: ["Second syllable is spelled '-tain'"]
    },
    {
      word: "comfortable",
      grade: 3,
      difficulty: "medium",
      points: 15,
      phonetic: "KUM-fer-tuh-buhl",
      partOfSpeech: "adjective",
      definition: "Providing physical ease and relaxation.",
      exampleSentence: "This reading chair is the most comfortable spot in the house.",
      hints: ["Root word 'comfort' plus '-able'"]
    },
    {
      word: "different",
      grade: 3,
      difficulty: "medium",
      points: 15,
      phonetic: "DIF-er-uhnt",
      partOfSpeech: "adjective",
      definition: "Not the same as another or each other; unlike.",
      exampleSentence: "Every snowflake has a different crystal pattern.",
      hints: ["Double 'f', three syllables when spelled: dif-fer-ent"]
    },
    {
      word: "enough",
      grade: 3,
      difficulty: "medium",
      points: 15,
      phonetic: "i-NUF",
      partOfSpeech: "adjective",
      definition: "As much or as many as required.",
      exampleSentence: "There were enough cupcakes for everyone in the third grade.",
      hints: ["Starts with 'e' and ends with '-ough' sounding like 'uff'"]
    },
    {
      word: "favorite",
      grade: 3,
      difficulty: "medium",
      points: 15,
      phonetic: "FAY-vuh-rit",
      partOfSpeech: "adjective",
      definition: "Preferred before all others of the same kind.",
      exampleSentence: "Blueberry pancakes are my favorite weekend breakfast.",
      hints: ["Spelled 'fa-vor-ite' with an 'o' in the middle"]
    },
    {
      word: "island",
      grade: 3,
      difficulty: "medium",
      points: 15,
      phonetic: "EYE-luhnd",
      partOfSpeech: "noun",
      definition: "A piece of land completely surrounded by water.",
      exampleSentence: "We rode a ferry boat to visit the small island.",
      hints: ["Contains a silent 's' right after 'i'"]
    },
    {
      word: "journey",
      grade: 3,
      difficulty: "medium",
      points: 15,
      phonetic: "JUR-nee",
      partOfSpeech: "noun",
      definition: "An act of traveling from one place to another.",
      exampleSentence: "The pioneers prepared supplies for a long journey west.",
      hints: ["Starts with 'jour-' and ends with '-ney'"]
    },
    {
      word: "library",
      grade: 3,
      difficulty: "medium",
      points: 15,
      phonetic: "LY-brer-ee",
      partOfSpeech: "noun",
      definition: "A building or room containing collections of books to borrow.",
      exampleSentence: "I checked out three mystery books from the public library.",
      hints: ["Don't forget the first 'r' in '-brary'"]
    },
    {
      word: "mountain",
      grade: 3,
      difficulty: "medium",
      points: 15,
      phonetic: "MOWN-tin",
      partOfSpeech: "noun",
      definition: "A large natural elevation of the earth's surface.",
      exampleSentence: "Snow covered the peak of the tall mountain all year.",
      hints: ["Uses 'ou' in the first syllable and 'ai' in the second"]
    },
    {
      word: "neighbor",
      grade: 3,
      difficulty: "medium",
      points: 15,
      phonetic: "NAY-ber",
      partOfSpeech: "noun",
      definition: "A person living next door to or very near you.",
      exampleSentence: "Our friendly neighbor helped us carry in the groceries.",
      hints: ["Uses 'eigh' for the long 'a' sound and ends with '-bor'"]
    },
    {
      word: "promise",
      grade: 3,
      difficulty: "medium",
      points: 15,
      phonetic: "PROM-is",
      partOfSpeech: "noun",
      definition: "A declaration or assurance that one will do a particular thing.",
      exampleSentence: "She kept her promise to practice the piano every day.",
      hints: ["Ends with '-ise', not '-iss'"]
    },
    {
      word: "question",
      grade: 3,
      difficulty: "medium",
      points: 15,
      phonetic: "KWES-chuhn",
      partOfSpeech: "noun",
      definition: "A sentence worded or expressed so as to elicit information.",
      exampleSentence: "Raise your hand if you have a question about the puzzle.",
      hints: ["Starts with 'qu' and ends with '-tion'"]
    },
    {
      word: "sudden",
      grade: 3,
      difficulty: "medium",
      points: 15,
      phonetic: "SUD-uhn",
      partOfSpeech: "adjective",
      definition: "Occurring or done quickly and unexpectedly.",
      exampleSentence: "A sudden gust of wind blew the leaves across the yard.",
      hints: ["Double 'd' in the middle: sud-den"]
    },
    {
      word: "treasure",
      grade: 3,
      difficulty: "medium",
      points: 15,
      phonetic: "TREZH-er",
      partOfSpeech: "noun",
      definition: "A quantity of precious metals, gems, or other valuable objects.",
      exampleSentence: "The pirate map showed where the buried treasure was hidden.",
      hints: ["Short 'e' spelled with 'ea', ends with '-sure'"]
    },
    {
      word: "trouble",
      grade: 3,
      difficulty: "medium",
      points: 15,
      phonetic: "TRUB-uhl",
      partOfSpeech: "noun",
      definition: "Difficulty or problems.",
      exampleSentence: "He had no trouble solving the last riddle.",
      hints: ["Short 'u' sound spelled with 'ou': trou-ble"]
    },
    {
      word: "weather",
      grade: 3,
      difficulty: "medium",
      points: 15,
      phonetic: "WETH-er",
      partOfSpeech: "noun",
      definition: "The state of the atmosphere with respect to sunshine, rain, or wind.",
      exampleSentence: "Sunny weather is expected for Saturday's picnic.",
      hints: ["Spelled with 'ea' in the first syllable: weath-er"]
    },
    {
      word: "avalanche",
      grade: 4,
      difficulty: "medium",
      points: 15,
      phonetic: "AV-uh-lanch",
      partOfSpeech: "noun",
      definition: "A large mass of snow, ice, and rocks sliding rapidly down a mountainside.",
      exampleSentence: "Skiers stay off steep slopes when there is a risk of an avalanche.",
      hints: ["Starts with 'ava-' and ends with '-lanche'"]
    },
    {
      word: "boundary",
      grade: 4,
      difficulty: "medium",
      points: 15,
      phonetic: "BOWN-duh-ree",
      partOfSpeech: "noun",
      definition: "A line that marks the limits of an area or a dividing line.",
      exampleSentence: "The white chalk line marked the outer boundary of the soccer field.",
      hints: ["Uses 'ou' in the first syllable and '-ary' at the end"]
    },
    {
      word: "century",
      grade: 4,
      difficulty: "medium",
      points: 15,
      phonetic: "SEN-chuh-ree",
      partOfSpeech: "noun",
      definition: "A period of one hundred years.",
      exampleSentence: "The old oak tree in the town square has stood for over a century.",
      hints: ["Starts with soft 'c' and ends with '-tury'"]
    },
    {
      word: "compass",
      grade: 3,
      difficulty: "medium",
      points: 15,
      phonetic: "KUM-puhs",
      partOfSpeech: "noun",
      definition: "An instrument containing a magnetized needle that shows north.",
      exampleSentence: "Our hiking guide checked her compass before entering the forest trail.",
      hints: ["Starts with 'com-' and ends with double 'ss': com-pass"]
    },
    {
      word: "courage",
      grade: 4,
      difficulty: "medium",
      points: 15,
      phonetic: "KUR-ij",
      partOfSpeech: "noun",
      definition: "The ability to do something difficult even when you feel afraid.",
      exampleSentence: "It took great courage for the shy student to speak on stage.",
      hints: ["Uses 'our' in the first syllable and ends with '-age'"]
    },
    {
      word: "delicate",
      grade: 4,
      difficulty: "medium",
      points: 15,
      phonetic: "DEL-i-kit",
      partOfSpeech: "adjective",
      definition: "Very fine in texture or structure; easily broken or damaged.",
      exampleSentence: "Handle the butterfly's delicate wings with extreme care.",
      hints: ["Three syllables: del-i-cate"]
    },
    {
      word: "dolphin",
      grade: 3,
      difficulty: "medium",
      points: 15,
      phonetic: "DOL-fin",
      partOfSpeech: "noun",
      definition: "A smart, playful sea mammal with a curved fin and long snout.",
      exampleSentence: "A sleek dolphin leaped out of the ocean waves beside our boat.",
      hints: ["Uses 'ph' for the 'f' sound: dol-phin"]
    },
    {
      word: "emerald",
      grade: 4,
      difficulty: "medium",
      points: 15,
      phonetic: "EM-er-uhld",
      partOfSpeech: "noun",
      definition: "A bright green precious gemstone.",
      exampleSentence: "The museum displayed a sparkling emerald set in a gold crown.",
      hints: ["Three syllables: em-er-ald"]
    },
    {
      word: "festival",
      grade: 4,
      difficulty: "medium",
      points: 15,
      phonetic: "FES-tuh-vuhl",
      partOfSpeech: "noun",
      definition: "A joyful day or period of celebration with music, food, and games.",
      exampleSentence: "Lanterns lit up the streets during the autumn harvest festival.",
      hints: ["Starts with 'fest-' and ends with '-ival'"]
    },
    {
      word: "galaxy",
      grade: 4,
      difficulty: "medium",
      points: 15,
      phonetic: "GAL-uhk-see",
      partOfSpeech: "noun",
      definition: "A vast system of billions of stars, gas, and dust held together by gravity.",
      exampleSentence: "Earth and our sun belong to the Milky Way galaxy.",
      hints: ["Uses 'x' in the middle and ends with 'y': gal-ax-y"]
    },
    {
      word: "glacier",
      grade: 4,
      difficulty: "medium",
      points: 15,
      phonetic: "GLAY-sher",
      partOfSpeech: "noun",
      definition: "A slowly moving mass or river of ice formed by packed snow.",
      exampleSentence: "The massive blue glacier crept slowly down the Alaskan valley.",
      hints: ["Uses 'ci' in the second syllable making a 'sh' sound: gla-cier"]
    },
    {
      word: "harmony",
      grade: 4,
      difficulty: "medium",
      points: 15,
      phonetic: "HAR-muh-nee",
      partOfSpeech: "noun",
      definition: "A pleasing arrangement of musical notes or peaceful agreement.",
      exampleSentence: "The choir sang together in sweet harmony during the concert.",
      hints: ["Starts with 'har-' and ends with '-mony'"]
    },
    {
      word: "horizon",
      grade: 4,
      difficulty: "medium",
      points: 15,
      phonetic: "huh-RY-zuhn",
      partOfSpeech: "noun",
      definition: "The line where the earth or ocean seems to meet the sky.",
      exampleSentence: "We watched the golden sun sink slowly below the ocean horizon.",
      hints: ["Starts with 'h' and ends with '-zon': ho-ri-zon"]
    },
    {
      word: "lantern",
      grade: 3,
      difficulty: "medium",
      points: 15,
      phonetic: "LAN-tern",
      partOfSpeech: "noun",
      definition: "A lamp enclosed in glass or paper with a handle for carrying.",
      exampleSentence: "She carried a glowing paper lantern along the garden path.",
      hints: ["Two syllables: lan-tern"]
    },
    {
      word: "volcano",
      grade: 4,
      difficulty: "medium",
      points: 15,
      phonetic: "vol-KAY-noh",
      partOfSpeech: "noun",
      definition: "A mountain with an opening through which lava, ash, and gas erupt.",
      exampleSentence: "We built a baking-soda volcano for the fourth-grade science fair.",
      hints: ["Ends with single 'o': vol-ca-no"]
    },

    // ================= HARD (Grade 3-5, 20 pts) =================
    {
      word: "accident",
      grade: 3,
      difficulty: "hard",
      points: 20,
      phonetic: "AK-si-duhnt",
      partOfSpeech: "noun",
      definition: "An unfortunate incident that happens unexpectedly and unintentionally.",
      exampleSentence: "Spilling the cup of juice was an honest accident.",
      hints: ["Double 'c' where the first is hard (k) and second is soft (s)"]
    },
    {
      word: "applause",
      grade: 3,
      difficulty: "hard",
      points: 20,
      phonetic: "uh-PLAWZ",
      partOfSpeech: "noun",
      definition: "Approval or praise expressed by clapping hands.",
      exampleSentence: "The young pianist took a bow to loud applause.",
      hints: ["Double 'p', uses 'au' and ends with '-se'"]
    },
    {
      word: "audience",
      grade: 3,
      difficulty: "hard",
      points: 20,
      phonetic: "AW-dee-uhns",
      partOfSpeech: "noun",
      definition: "The assembled spectators or listeners at a public event.",
      exampleSentence: "The audience cheered when the curtain rose on stage.",
      hints: ["Starts with 'au-' and ends with '-ience'"]
    },
    {
      word: "bicycle",
      grade: 3,
      difficulty: "hard",
      points: 20,
      phonetic: "BY-si-kuhl",
      partOfSpeech: "noun",
      definition: "A vehicle with two wheels powered by pedals.",
      exampleSentence: "She wore a helmet while riding her new bicycle.",
      hints: ["Prefix 'bi-' (two) + 'cycle' (wheel)"]
    },
    {
      word: "celebrate",
      grade: 3,
      difficulty: "hard",
      points: 20,
      phonetic: "SEL-uh-brayt",
      partOfSpeech: "verb",
      definition: "To acknowledge a significant or happy day with a joyful activity.",
      exampleSentence: "We baked a cake to celebrate the end of the school year.",
      hints: ["Starts with a soft 'c', followed by 'e-l-e': cel-e-brate"]
    },
    {
      word: "chocolate",
      grade: 3,
      difficulty: "hard",
      points: 20,
      phonetic: "CHOK-lit",
      partOfSpeech: "noun",
      definition: "A sweet food made from roasted and ground cacao seeds.",
      exampleSentence: "Warm hot chocolate tastes wonderful on a snowy day.",
      hints: ["Remember the silent middle 'o': choc-o-late"]
    },
    {
      word: "creature",
      grade: 3,
      difficulty: "hard",
      points: 20,
      phonetic: "KREE-cher",
      partOfSpeech: "noun",
      definition: "An animal, as distinct from a human being.",
      exampleSentence: "The octopus is a fascinating ocean creature.",
      hints: ["Uses 'ea' in the first syllable and '-ture' at the end"]
    },
    {
      word: "dangerous",
      grade: 3,
      difficulty: "hard",
      points: 20,
      phonetic: "DAYN-jer-uhs",
      partOfSpeech: "adjective",
      definition: "Able or likely to cause harm or injury.",
      exampleSentence: "Swimming during a thunderstorm is very dangerous.",
      hints: ["Root word 'danger' plus suffix '-ous'"]
    },
    {
      word: "disappear",
      grade: 3,
      difficulty: "hard",
      points: 20,
      phonetic: "dis-uh-PEER",
      partOfSpeech: "verb",
      definition: "To cease to be visible.",
      exampleSentence: "We watched the magician make the silver coin disappear.",
      hints: ["One 's' and two 'p's: dis + appear"]
    },
    {
      word: "elephant",
      grade: 3,
      difficulty: "hard",
      points: 20,
      phonetic: "EL-uh-fuhnt",
      partOfSpeech: "noun",
      definition: "A very large plant-eating mammal with a trunk and tusks.",
      exampleSentence: "The baby elephant sprayed water with its trunk.",
      hints: ["Uses 'ph' for the 'f' sound: el-e-phant"]
    },
    {
      word: "exercise",
      grade: 3,
      difficulty: "hard",
      points: 20,
      phonetic: "EK-ser-syz",
      partOfSpeech: "noun",
      definition: "Activity requiring physical effort to sustain or improve health.",
      exampleSentence: "Jumping rope is a fun form of daily exercise.",
      hints: ["Starts with 'ex-er-' (no 'c' after 'x') and ends with '-cise'"]
    },
    {
      word: "furniture",
      grade: 3,
      difficulty: "hard",
      points: 20,
      phonetic: "FUR-ni-cher",
      partOfSpeech: "noun",
      definition: "Large movable equipment such as tables and chairs.",
      exampleSentence: "They arranged the wooden furniture in the living room.",
      hints: ["Starts with 'fur-ni-' and ends with '-ture'"]
    },
    {
      word: "groceries",
      grade: 3,
      difficulty: "hard",
      points: 20,
      phonetic: "GROH-suh-reez",
      partOfSpeech: "noun",
      definition: "Items of food and household supplies sold in a supermarket.",
      exampleSentence: "Dad unpacked the bags of fresh groceries on the counter.",
      hints: ["Drop the 'y' in 'grocery' and add '-ies'"]
    },
    {
      word: "important",
      grade: 3,
      difficulty: "hard",
      points: 20,
      phonetic: "im-POR-tnt",
      partOfSpeech: "adjective",
      definition: "Of great significance or value.",
      exampleSentence: "Getting a good night's sleep is important before a test.",
      hints: ["Ends with '-tant' (an 'a', not an 'e')"]
    },
    {
      word: "knowledge",
      grade: 3,
      difficulty: "hard",
      points: 20,
      phonetic: "NOL-ij",
      partOfSpeech: "noun",
      definition: "Facts, information, and skills acquired through experience or education.",
      exampleSentence: "Reading books expands your knowledge of the world.",
      hints: ["Starts with 'know' and ends with 'ledge'"]
    },
    {
      word: "medicine",
      grade: 3,
      difficulty: "hard",
      points: 20,
      phonetic: "MED-i-sin",
      partOfSpeech: "noun",
      definition: "A substance taken to treat or prevent illness.",
      exampleSentence: "The doctor prescribed cherry-flavored medicine for his cough.",
      hints: ["Spelled 'med-i-cine' with a soft 'c'"]
    },
    {
      word: "orchestra",
      grade: 3,
      difficulty: "hard",
      points: 20,
      phonetic: "OR-ki-struh",
      partOfSpeech: "noun",
      definition: "A large group of musicians playing instruments together.",
      exampleSentence: "Violins and cellos tuned up in the school orchestra.",
      hints: ["Uses 'ch' for the 'k' sound: or-ches-tra"]
    },
    {
      word: "separate",
      grade: 3,
      difficulty: "hard",
      points: 20,
      phonetic: "SEP-uh-rayt",
      partOfSpeech: "verb",
      definition: "To cause to move or be apart.",
      exampleSentence: "Please separate the dark laundry from the white towels.",
      hints: ["There is 'a rat' in sep-a-rate (an 'a' in the middle)"]
    },
    {
      word: "straight",
      grade: 3,
      difficulty: "hard",
      points: 20,
      phonetic: "STRAYT",
      partOfSpeech: "adjective",
      definition: "Extending uniformly in one direction only; without a curve.",
      exampleSentence: "Use a ruler to draw a straight line across the paper.",
      hints: ["Starts with 'str' and uses '-aight'"]
    },
    {
      word: "tomorrow",
      grade: 3,
      difficulty: "hard",
      points: 20,
      phonetic: "tuh-MOR-oh",
      partOfSpeech: "noun",
      definition: "On the day after today.",
      exampleSentence: "Our class field trip to the science museum is tomorrow.",
      hints: ["Single 'm', double 'r': to-mor-row"]
    },
    {
      word: "acquaintance",
      grade: 5,
      difficulty: "hard",
      points: 20,
      phonetic: "uh-KWAYN-tuhns",
      partOfSpeech: "noun",
      definition: "A person one knows slightly, though not yet a close friend.",
      exampleSentence: "A friendly acquaintance from summer camp waved to me at the library.",
      hints: ["Starts with 'acq-' and ends with '-ance': ac-quain-tance"]
    },
    {
      word: "archipelago",
      grade: 5,
      difficulty: "hard",
      points: 20,
      phonetic: "ar-kuh-PEL-uh-goh",
      partOfSpeech: "noun",
      definition: "A group or chain of many islands scattered in a body of water.",
      exampleSentence: "Hawaii is a volcanic archipelago in the middle of the Pacific Ocean.",
      hints: ["Uses 'ch' for the 'k' sound: ar-chi-pel-a-go"]
    },
    {
      word: "atmosphere",
      grade: 4,
      difficulty: "hard",
      points: 20,
      phonetic: "AT-muhs-feer",
      partOfSpeech: "noun",
      definition: "The envelope of gases surrounding the earth or another planet.",
      exampleSentence: "Earth's atmosphere shields us from harmful rays and gives us air to breathe.",
      hints: ["Uses 'ph' for the 'f' sound: at-mo-sphere"]
    },
    {
      word: "catastrophe",
      grade: 5,
      difficulty: "hard",
      points: 20,
      phonetic: "kuh-TAS-truh-fee",
      partOfSpeech: "noun",
      definition: "A sudden event causing great damage or widespread trouble.",
      exampleSentence: "The coastal town worked together to recover after the flood catastrophe.",
      hints: ["Uses 'ph' for the 'f' sound and ends with 'e': ca-tas-tro-phe"]
    },
    {
      word: "cinnamon",
      grade: 4,
      difficulty: "hard",
      points: 20,
      phonetic: "SIN-uh-muhn",
      partOfSpeech: "noun",
      definition: "A sweet, warm spice made from the inner bark of certain trees.",
      exampleSentence: "Grandma sprinkled brown sugar and cinnamon onto the warm apple pie.",
      hints: ["Double 'n' in the middle, single 'm': cin-na-mon"]
    },
    {
      word: "constellation",
      grade: 4,
      difficulty: "hard",
      points: 20,
      phonetic: "kon-stuh-LAY-shuhn",
      partOfSpeech: "noun",
      definition: "A group of stars forming a recognizable pattern in the night sky.",
      exampleSentence: "Orion is a bright winter constellation easy to spot on clear nights.",
      hints: ["Double 'l' before '-ation': con-stel-la-tion"]
    },
    {
      word: "curiosity",
      grade: 4,
      difficulty: "hard",
      points: 20,
      phonetic: "kyoor-ee-OS-i-tee",
      partOfSpeech: "noun",
      definition: "A strong desire to know or learn about something.",
      exampleSentence: "Her curiosity about insects led her to start a backyard nature journal.",
      hints: ["Starts with 'cur-' (no 'u' after 'o'): cu-ri-os-i-ty"]
    },
    {
      word: "democracy",
      grade: 5,
      difficulty: "hard",
      points: 20,
      phonetic: "di-MOK-ruh-see",
      partOfSpeech: "noun",
      definition: "A system of government in which citizens choose their leaders by voting.",
      exampleSentence: "In a democracy, every citizen's vote helps shape the community.",
      hints: ["Greek roots 'demo-' (people) + '-cracy' (rule)"]
    },
    {
      word: "enthusiastic",
      grade: 5,
      difficulty: "hard",
      points: 20,
      phonetic: "en-thoo-zee-AS-tik",
      partOfSpeech: "adjective",
      definition: "Showing intense and eager enjoyment or interest.",
      exampleSentence: "The enthusiastic crowd clapped along to every song at the school concert.",
      hints: ["Uses 'th' and 'si' in the middle: en-thu-si-as-tic"]
    },
    {
      word: "expedition",
      grade: 4,
      difficulty: "hard",
      points: 20,
      phonetic: "ek-spi-DISH-uhn",
      partOfSpeech: "noun",
      definition: "A journey undertaken by a group of people with a specific purpose.",
      exampleSentence: "The explorers packed warm coats for their Arctic expedition.",
      hints: ["Starts with 'ex-pe-' and ends with '-dition'"]
    },
    {
      word: "extraordinary",
      grade: 5,
      difficulty: "hard",
      points: 20,
      phonetic: "ik-STROR-duh-ner-ee",
      partOfSpeech: "adjective",
      definition: "Very unusual, remarkable, or beyond what is ordinary.",
      exampleSentence: "The young violinist gave an extraordinary performance at the recital.",
      hints: ["Compound of 'extra' + 'ordinary' (keep the 'a' before 'o')"]
    },
    {
      word: "hypothesis",
      grade: 5,
      difficulty: "hard",
      points: 20,
      phonetic: "hy-POTH-uh-sis",
      partOfSpeech: "noun",
      definition: "A testable explanation or educated guess made before an experiment.",
      exampleSentence: "Before testing the seeds, we wrote down our science hypothesis.",
      hints: ["Starts with 'hypo-' and ends with '-thesis'"]
    },
    {
      word: "miniature",
      grade: 5,
      difficulty: "hard",
      points: 20,
      phonetic: "MIN-ee-uh-cher",
      partOfSpeech: "adjective",
      definition: "Made on a very small scale compared to normal size.",
      exampleSentence: "He built a miniature train town complete with tiny trees and bridges.",
      hints: ["Remember the 'ia' in the middle: min-i-a-ture"]
    },
    {
      word: "mysterious",
      grade: 4,
      difficulty: "hard",
      points: 20,
      phonetic: "mi-STEER-ee-uhs",
      partOfSpeech: "adjective",
      definition: "Difficult or impossible to understand, explain, or identify.",
      exampleSentence: "We followed the mysterious footprints leading behind the old barn.",
      hints: ["Uses 'y' after 'm' and ends with '-ious': mys-te-ri-ous"]
    },
    {
      word: "observatory",
      grade: 5,
      difficulty: "hard",
      points: 20,
      phonetic: "uhb-ZUR-vuh-tor-ee",
      partOfSpeech: "noun",
      definition: "A building equipped with telescopes for viewing stars and planets.",
      exampleSentence: "Our class visited the hilltop observatory to see Saturn's rings.",
      hints: ["Root word 'observe' + '-atory': ob-ser-va-to-ry"]
    },
    {
      word: "peninsula",
      grade: 4,
      difficulty: "hard",
      points: 20,
      phonetic: "puh-NIN-suh-luh",
      partOfSpeech: "noun",
      definition: "A piece of land bordered by water on three sides and connected to mainland.",
      exampleSentence: "Florida is a long peninsula stretching between the Atlantic and the Gulf.",
      hints: ["Single 'n' in 'pen-', single 's' in '-sula': pen-in-su-la"]
    },
    {
      word: "perseverance",
      grade: 5,
      difficulty: "hard",
      points: 20,
      phonetic: "pur-suh-VEER-uhns",
      partOfSpeech: "noun",
      definition: "Continued steady effort to achieve something despite difficulties.",
      exampleSentence: "With daily practice and perseverance, she finally mastered the tricky piece.",
      hints: ["Ends with '-ance' and uses 'er' twice: per-se-ver-ance"]
    },
    {
      word: "quarantine",
      grade: 5,
      difficulty: "hard",
      points: 20,
      phonetic: "KWOR-uhn-teen",
      partOfSpeech: "noun",
      definition: "A period of isolation to prevent the spread of illness or pests.",
      exampleSentence: "Newly arrived zoo animals stay in a short quarantine for a health check.",
      hints: ["Starts with 'quar-' and ends with '-tine' sounding like 'teen'"]
    },
    {
      word: "restaurant",
      grade: 5,
      difficulty: "hard",
      points: 20,
      phonetic: "RES-tuh-ront",
      partOfSpeech: "noun",
      definition: "A place where people pay to sit and eat freshly prepared meals.",
      exampleSentence: "Our family went to a cozy Italian restaurant to celebrate Grandpa's birthday.",
      hints: ["Remember 'au' in the last syllable: res-tau-rant"]
    },
    {
      word: "thermometer",
      grade: 4,
      difficulty: "hard",
      points: 20,
      phonetic: "ther-MOM-i-ter",
      partOfSpeech: "noun",
      definition: "An instrument for measuring and indicating temperature.",
      exampleSentence: "The outdoor thermometer dropped below freezing overnight.",
      hints: ["Starts with 'th' and uses 'o' before 'meter': ther-mom-e-ter"]
    },

    // ================= STRETCH (Grade 4-6, 25 pts) =================
    {
      word: "accommodate",
      grade: 5,
      difficulty: "stretch",
      points: 25,
      phonetic: "uh-KOM-uh-dayt",
      partOfSpeech: "verb",
      definition: "To provide lodging or sufficient space for.",
      exampleSentence: "The auditorium can accommodate five hundred students.",
      hints: ["Double 'c' AND double 'm': ac-com-mo-date"]
    },
    {
      word: "camouflage",
      grade: 4,
      difficulty: "stretch",
      points: 25,
      phonetic: "KAM-uh-flahzh",
      partOfSpeech: "noun",
      definition: "The disguising of animals or objects to blend in with surroundings.",
      exampleSentence: "The lizard's green skin served as natural camouflage.",
      hints: ["Uses 'ou' in the middle and ends with '-flage'"]
    },
    {
      word: "chandelier",
      grade: 5,
      difficulty: "stretch",
      points: 25,
      phonetic: "shan-duh-LEER",
      partOfSpeech: "noun",
      definition: "A decorative hanging light with branches for several bulbs.",
      exampleSentence: "A crystal chandelier sparkled above the hotel lobby.",
      hints: ["Starts with 'ch' sounding like 'sh' and ends with '-lier'"]
    },
    {
      word: "choreography",
      grade: 5,
      difficulty: "stretch",
      points: 25,
      phonetic: "kor-ee-OG-ruh-fee",
      partOfSpeech: "noun",
      definition: "The sequence of steps and movements in a staged dance.",
      exampleSentence: "The dancers practiced the complex choreography for weeks.",
      hints: ["Greek roots: 'choreo-' (dance) + '-graphy' (writing)"]
    },
    {
      word: "chrysanthemum",
      grade: 5,
      difficulty: "stretch",
      points: 25,
      phonetic: "kri-SAN-thuh-muhm",
      partOfSpeech: "noun",
      definition: "A popular autumn garden plant with brightly colored blooms.",
      exampleSentence: "A yellow chrysanthemum bloomed beside the front porch.",
      hints: ["Starts with 'chrys-' (Greek for gold) + '-an-the-mum'"]
    },
    {
      word: "conscientious",
      grade: 5,
      difficulty: "stretch",
      points: 25,
      phonetic: "kon-shee-EN-shuhs",
      partOfSpeech: "adjective",
      definition: "Wishing to do one's work or duty well and thoroughly.",
      exampleSentence: "The conscientious student double-checked every answer.",
      hints: ["Contains 'science' without the final 'e': con-sci-en-tious"]
    },
    {
      word: "entrepreneur",
      grade: 5,
      difficulty: "stretch",
      points: 25,
      phonetic: "on-truh-pruh-NUR",
      partOfSpeech: "noun",
      definition: "A person who organizes and operates a business venture.",
      exampleSentence: "The young entrepreneur started a neighborhood dog-walking service.",
      hints: ["French origin: en-tre-pre-neur"]
    },
    {
      word: "fluorescent",
      grade: 5,
      difficulty: "stretch",
      points: 25,
      phonetic: "floo-RES-uhnt",
      partOfSpeech: "adjective",
      definition: "Vividly colorful and glowing brightly under light.",
      exampleSentence: "She highlighted the key vocabulary words with a fluorescent marker.",
      hints: ["Starts with 'fluo-' (u before o) and has 'sc' in '-rescent'"]
    },
    {
      word: "kaleidoscope",
      grade: 4,
      difficulty: "stretch",
      points: 25,
      phonetic: "kuh-LY-duh-skohp",
      partOfSpeech: "noun",
      definition: "A tube containing mirrors and colored glass producing symmetrical patterns.",
      exampleSentence: "Turning the kaleidoscope created a shifting star of colors.",
      hints: ["Spelled 'ka-lei-do-scope' with 'ei' in the second syllable"]
    },
    {
      word: "labyrinth",
      grade: 4,
      difficulty: "stretch",
      points: 25,
      phonetic: "LAB-uh-rinth",
      partOfSpeech: "noun",
      definition: "A complicated irregular network of passages or paths; a maze.",
      exampleSentence: "The hedge garden formed a twisting green labyrinth.",
      hints: ["Uses 'y' for the short 'i' sound in the second syllable: lab-y-rinth"]
    },
    {
      word: "magnificent",
      grade: 4,
      difficulty: "stretch",
      points: 25,
      phonetic: "mag-NIF-i-suhnt",
      partOfSpeech: "adjective",
      definition: "Extremely beautiful, elaborate, or impressive.",
      exampleSentence: "We had a magnificent view of the canyon at sunset.",
      hints: ["Spelled 'mag-nif-i-cent' with a soft 'c'"]
    },
    {
      word: "mischievous",
      grade: 4,
      difficulty: "stretch",
      points: 25,
      phonetic: "MIS-chuh-vuhs",
      partOfSpeech: "adjective",
      definition: "Causing or showing a fondness for playfully causing trouble.",
      exampleSentence: "The mischievous kitten untied everyone's shoelaces.",
      hints: ["Three syllables only: 'mis-chie-vous' (no 'i' after the 'v')"]
    },
    {
      word: "onomatopoeia",
      grade: 5,
      difficulty: "stretch",
      points: 25,
      phonetic: "on-uh-mat-uh-PEE-uh",
      partOfSpeech: "noun",
      definition: "A word that imitates the natural sound of a thing, like buzz or sizzle.",
      exampleSentence: "Words like splash and boom are examples of onomatopoeia.",
      hints: ["Ends with four vowels in a row: '-poeia'"]
    },
    {
      word: "parliament",
      grade: 5,
      difficulty: "stretch",
      points: 25,
      phonetic: "PAR-luh-muhnt",
      partOfSpeech: "noun",
      definition: "A national legislative body of elected representatives; also a group of owls.",
      exampleSentence: "A group of owls perched in a tree is called a parliament.",
      hints: ["Contains a silent 'i': par-lia-ment"]
    },
    {
      word: "phenomenon",
      grade: 5,
      difficulty: "stretch",
      points: 25,
      phonetic: "fi-NOM-uh-non",
      partOfSpeech: "noun",
      definition: "A remarkable or observable fact, event, or natural occurrence.",
      exampleSentence: "The northern lights are a breathtaking natural phenomenon.",
      hints: ["Starts with 'ph' and alternates vowels: phe-nom-e-non"]
    },
    {
      word: "pneumonia",
      grade: 5,
      difficulty: "stretch",
      points: 25,
      phonetic: "noo-MOHN-yuh",
      partOfSpeech: "noun",
      definition: "An infection that inflames the air sacs in one or both lungs.",
      exampleSentence: "Warm rest and medicine helped him recover from pneumonia.",
      hints: ["Starts with a silent 'p' before 'neu-' (Greek for lung/air)"]
    },
    {
      word: "pronunciation",
      grade: 4,
      difficulty: "stretch",
      points: 25,
      phonetic: "pruh-nun-see-AY-shuhn",
      partOfSpeech: "noun",
      definition: "The way in which a word is spoken.",
      exampleSentence: "Listening carefully helps you master the pronunciation of new words.",
      hints: ["Spelled '-nun-' in the middle (not '-noun-'): pro-nun-ci-a-tion"]
    },
    {
      word: "questionnaire",
      grade: 5,
      difficulty: "stretch",
      points: 25,
      phonetic: "kwes-chuh-NAIR",
      partOfSpeech: "noun",
      definition: "A set of printed or written questions with a choice of answers.",
      exampleSentence: "Students completed a short questionnaire about their favorite books.",
      hints: ["Double 'n' and ends with '-aire': question + naire"]
    },
    {
      word: "silhouette",
      grade: 5,
      difficulty: "stretch",
      points: 25,
      phonetic: "sil-oo-ET",
      partOfSpeech: "noun",
      definition: "The dark shape and outline of someone or something visible against a brighter background.",
      exampleSentence: "The deer's silhouette stood out against the orange evening sky.",
      hints: ["Silent 'h' after 'l', ends with '-ouette': sil-hou-ette"]
    },
    {
      word: "ventriloquist",
      grade: 5,
      difficulty: "stretch",
      points: 25,
      phonetic: "ven-TRIL-uh-kwist",
      partOfSpeech: "noun",
      definition: "A performer who can speak without moving their lips so the voice seems to come from a puppet.",
      exampleSentence: "The talented ventriloquist made the wooden puppet tell funny stories.",
      hints: ["Latin roots for belly ('ventri-') + speaker ('-loquist')"]
    },
    {
      word: "acoustics",
      grade: 6,
      difficulty: "stretch",
      points: 25,
      phonetic: "uh-KOO-stiks",
      partOfSpeech: "noun",
      definition: "The properties of a room or hall that determine how clearly sound travels.",
      exampleSentence: "The wooden concert hall was designed for crystal-clear acoustics.",
      hints: ["Starts with single 'c' and uses 'ou': a-cous-tics"]
    },
    {
      word: "aesthetic",
      grade: 6,
      difficulty: "stretch",
      points: 25,
      phonetic: "es-THET-ik",
      partOfSpeech: "adjective",
      definition: "Concerned with beauty or the appreciation of artistic appearance.",
      exampleSentence: "The garden's stone bridge added a peaceful aesthetic charm to the park.",
      hints: ["Starts with silent 'a' before 'e': aes-thet-ic"]
    },
    {
      word: "altruism",
      grade: 6,
      difficulty: "stretch",
      points: 25,
      phonetic: "AL-troo-iz-uhm",
      partOfSpeech: "noun",
      definition: "Selfless concern for the well-being of other people.",
      exampleSentence: "Volunteering at the food pantry every weekend showed true altruism.",
      hints: ["Starts with 'al-' and ends with '-ism': al-tru-ism"]
    },
    {
      word: "ambiguous",
      grade: 6,
      difficulty: "stretch",
      points: 25,
      phonetic: "am-BIG-yoo-uhs",
      partOfSpeech: "adjective",
      definition: "Open to more than one interpretation; not having one obvious meaning.",
      exampleSentence: "The riddle's ambiguous clue puzzled everyone in the classroom.",
      hints: ["Ends with '-uous': am-big-u-ous"]
    },
    {
      word: "anachronism",
      grade: 6,
      difficulty: "stretch",
      points: 25,
      phonetic: "uh-NAK-ruh-niz-uhm",
      partOfSpeech: "noun",
      definition: "Something placed in a historical time period where it does not belong.",
      exampleSentence: "A wristwatch in a movie about medieval knights would be an anachronism.",
      hints: ["Uses 'ch' for the 'k' sound: a-nach-ro-nism"]
    },
    {
      word: "bureaucracy",
      grade: 6,
      difficulty: "stretch",
      points: 25,
      phonetic: "byoo-ROK-ruh-see",
      partOfSpeech: "noun",
      definition: "A system of administration with many offices, rules, and paperwork.",
      exampleSentence: "Filing three separate permission slips felt like unnecessary bureaucracy.",
      hints: ["French root 'bureau' (with 'eau') followed by '-cracy'"]
    },
    {
      word: "camaraderie",
      grade: 6,
      difficulty: "stretch",
      points: 25,
      phonetic: "kah-muh-RAH-duh-ree",
      partOfSpeech: "noun",
      definition: "Mutual trust and warm friendship among people who spend time together.",
      exampleSentence: "Years of practicing together built strong camaraderie on the soccer team.",
      hints: ["Remember 'a' in the middle and '-erie' at the end: cam-a-ra-de-rie"]
    },
    {
      word: "cardiovascular",
      grade: 6,
      difficulty: "stretch",
      points: 25,
      phonetic: "kar-dee-oh-VAS-kyuh-ler",
      partOfSpeech: "adjective",
      definition: "Relating to the heart and the network of blood vessels.",
      exampleSentence: "Running, swimming, and cycling are great for cardiovascular health.",
      hints: ["Two roots: 'cardio-' (heart) + 'vascular' (vessels)"]
    },
    {
      word: "carousel",
      grade: 5,
      difficulty: "stretch",
      points: 25,
      phonetic: "kair-uh-SEL",
      partOfSpeech: "noun",
      definition: "A merry-go-round with painted horses and seats that spin to music.",
      exampleSentence: "The brightly painted carousel played cheerful music at the state fair.",
      hints: ["Single 'r' and single 's', uses 'ou': car-ou-sel"]
    },
    {
      word: "connoisseur",
      grade: 6,
      difficulty: "stretch",
      points: 25,
      phonetic: "kon-uh-SUR",
      partOfSpeech: "noun",
      definition: "An expert judge in matters of taste, art, food, or music.",
      exampleSentence: "As a true chocolate connoisseur, she could tell dark cocoa from milk.",
      hints: ["Double 'n' AND double 's', plus '-eur': con-nois-seur"]
    },
    {
      word: "crescendo",
      grade: 5,
      difficulty: "stretch",
      points: 25,
      phonetic: "kruh-SHEN-doh",
      partOfSpeech: "noun",
      definition: "A gradual increase in loudness in a piece of music.",
      exampleSentence: "The brass section built a thrilling crescendo toward the song's finale.",
      hints: ["Uses 'sc' for the 'sh' sound: cre-scen-do"]
    },
    {
      word: "dilapidated",
      grade: 6,
      difficulty: "stretch",
      points: 25,
      phonetic: "di-LAP-i-day-tid",
      partOfSpeech: "adjective",
      definition: "In a state of disrepair or ruin because of age or neglect.",
      exampleSentence: "They restored the dilapidated wooden barn into a bright art studio.",
      hints: ["Starts with 'di-' (not 'de-'): di-lap-i-dat-ed"]
    },
    {
      word: "equilibrium",
      grade: 6,
      difficulty: "stretch",
      points: 25,
      phonetic: "ee-kwuh-LIB-ree-uhm",
      partOfSpeech: "noun",
      definition: "A state in which opposing forces or influences are balanced.",
      exampleSentence: "Tightrope walkers use a long pole to maintain their equilibrium.",
      hints: ["Starts with 'equi-' + 'librium': e-qui-lib-ri-um"]
    },
    {
      word: "etiquette",
      grade: 5,
      difficulty: "stretch",
      points: 25,
      phonetic: "ET-i-kit",
      partOfSpeech: "noun",
      definition: "The customary rules of polite behavior in society or a group.",
      exampleSentence: "Saying thank you and waiting your turn are basic table etiquette.",
      hints: ["Single 't' first, double 'tt' before '-e': et-i-quette"]
    },
    {
      word: "exhilarate",
      grade: 6,
      difficulty: "stretch",
      points: 25,
      phonetic: "ig-ZIL-uh-rayt",
      partOfSpeech: "verb",
      definition: "To make someone feel very happy, animated, or full of energy.",
      exampleSentence: "Swooping down the tall roller coaster never fails to exhilarate riders.",
      hints: ["Silent 'h' after 'x' and 'i' before 'l': ex-hil-a-rate"]
    },
    {
      word: "hierarchy",
      grade: 6,
      difficulty: "stretch",
      points: 25,
      phonetic: "HY-uh-rar-kee",
      partOfSpeech: "noun",
      definition: "A system in which people or things are ranked one above another.",
      exampleSentence: "Honeybees live in a clear social hierarchy inside the hive.",
      hints: ["Starts with 'hie-' ('i' before 'e') and uses 'ch' for the 'k' sound"]
    },
    {
      word: "idiosyncratic",
      grade: 6,
      difficulty: "stretch",
      points: 25,
      phonetic: "id-ee-oh-sin-KRAT-ik",
      partOfSpeech: "adjective",
      definition: "Peculiar or individual to a specific person's habits or style.",
      exampleSentence: "The inventor kept an idiosyncratic notebook filled with backward sketches.",
      hints: ["Starts with 'idio-' and uses 'syn-' with a 'y': id-i-o-syn-crat-ic"]
    },
    {
      word: "lieutenant",
      grade: 6,
      difficulty: "stretch",
      points: 25,
      phonetic: "loo-TEN-uhnt",
      partOfSpeech: "noun",
      definition: "An officer rank in the armed forces, police, or fire department.",
      exampleSentence: "The fire lieutenant led the rescue crew safely through the drill.",
      hints: ["Starts with 'lieu-' (French for place) + 'tenant': lieu-ten-ant"]
    },
    {
      word: "metamorphosis",
      grade: 5,
      difficulty: "stretch",
      points: 25,
      phonetic: "met-uh-MOR-fuh-sis",
      partOfSpeech: "noun",
      definition: "A dramatic change in form or structure, such as a caterpillar becoming a butterfly.",
      exampleSentence: "Science class watched the caterpillar's metamorphosis inside the chrysalis.",
      hints: ["Uses 'ph' for the 'f' sound: met-a-mor-pho-sis"]
    },
    {
      word: "miscellaneous",
      grade: 6,
      difficulty: "stretch",
      points: 25,
      phonetic: "mis-uh-LAY-nee-uhs",
      partOfSpeech: "adjective",
      definition: "Consisting of various different kinds of items grouped together.",
      exampleSentence: "We kept buttons, paper clips, and rubber bands in a miscellaneous drawer.",
      hints: ["Uses 'sc', double 'l', and '-eous': mis-cel-la-ne-ous"]
    },
    {
      word: "mnemonic",
      grade: 6,
      difficulty: "stretch",
      points: 25,
      phonetic: "ni-MON-ik",
      partOfSpeech: "noun",
      definition: "A pattern of letters or words that helps you remember something.",
      exampleSentence: "Using 'My Very Educated Mother' is a helpful mnemonic for planet order.",
      hints: ["Starts with a silent 'm' before 'n': mne-mon-ic"]
    },
    {
      word: "reconnaissance",
      grade: 6,
      difficulty: "stretch",
      points: 25,
      phonetic: "ri-KON-uh-suhns",
      partOfSpeech: "noun",
      definition: "Observation of an area or region to gather information.",
      exampleSentence: "The park rangers flew a drone for reconnaissance over the forest.",
      hints: ["Double 'n' AND double 's': re-con-nais-sance"]
    },
    {
      word: "renaissance",
      grade: 6,
      difficulty: "stretch",
      points: 25,
      phonetic: "REN-uh-zahnz",
      partOfSpeech: "noun",
      definition: "A revival or renewed interest in art, literature, and learning.",
      exampleSentence: "Leonardo da Vinci painted and invented during the European Renaissance.",
      hints: ["Single 'n' first, double 's' before '-ance': ren-ais-sance"]
    },
    {
      word: "rendezvous",
      grade: 6,
      difficulty: "stretch",
      points: 25,
      phonetic: "RON-day-voo",
      partOfSpeech: "noun",
      definition: "A meeting at an agreed time and place.",
      exampleSentence: "The hikers planned a midday rendezvous at the wooden trailhead sign.",
      hints: ["French origin with silent 'z' and 's': ren-dez-vous"]
    },
    {
      word: "turquoise",
      grade: 6,
      difficulty: "stretch",
      points: 25,
      phonetic: "TUR-kwoyz",
      partOfSpeech: "noun",
      definition: "A greenish-blue gemstone or bright blue-green color.",
      exampleSentence: "The shallow tropical lagoon glowed a brilliant shade of turquoise.",
      hints: ["Uses 'qu' and '-oise' at the end: tur-quoise"]
    }
  ];

  /**
   * Dedicated 64-word bank for Age 4–5 (Kindergarten / Early 1st Grade Phonics & Sight Words)
   * 16 words per tier:
   * - easy: 3-letter CVC words (cat, dog, sun, hat...)
   * - medium: 4-letter blends & sight words (frog, star, jump, cake...)
   * - hard: 5-letter kindergarten words (smile, train, plant, happy...)
   * - stretch: Big-kid 1st-grade words (friend, school, garden, rainbow...)
   */
  const AGE_4_5_WORD_BANK = [
    // EASY (3-letter CVC)
    { word: "cat", grade: 0, difficulty: "easy", points: 10, partOfSpeech: "noun", definition: "A small furry pet that says meow.", exampleSentence: "The orange cat slept on the warm rug.", hints: ["Starts with c: c-a-t"] },
    { word: "dog", grade: 0, difficulty: "easy", points: 10, partOfSpeech: "noun", definition: "A friendly pet that barks and wags its tail.", exampleSentence: "Our dog loves to fetch the red ball.", hints: ["Sound it out: d-o-g"] },
    { word: "sun", grade: 0, difficulty: "easy", points: 10, partOfSpeech: "noun", definition: "The bright star that shines in the daytime sky.", exampleSentence: "The yellow sun is shining brightly today.", hints: ["Starts with s: s-u-n"] },
    { word: "hat", grade: 0, difficulty: "easy", points: 10, partOfSpeech: "noun", definition: "Something you wear on your head.", exampleSentence: "She wore a sun hat at the beach.", hints: ["Rhymes with cat: h-a-t"] },
    { word: "pig", grade: 0, difficulty: "easy", points: 10, partOfSpeech: "noun", definition: "A pink farm animal with a curly tail.", exampleSentence: "The little pig rolled in the mud.", hints: ["Short i in the middle: p-i-g"] },
    { word: "bed", grade: 0, difficulty: "easy", points: 10, partOfSpeech: "noun", definition: "A cozy place where you sleep at night.", exampleSentence: "It is time to brush your teeth and go to bed.", hints: ["Starts with b, ends with d: b-e-d"] },
    { word: "cup", grade: 0, difficulty: "easy", points: 10, partOfSpeech: "noun", definition: "A small container you drink water or milk from.", exampleSentence: "He poured cold milk into his blue cup.", hints: ["Starts with c: c-u-p"] },
    { word: "fox", grade: 0, difficulty: "easy", points: 10, partOfSpeech: "noun", definition: "A clever wild animal with a bushy orange tail.", exampleSentence: "A red fox trotted across the forest path.", hints: ["Ends with the letter x: f-o-x"] },
    { word: "jam", grade: 0, difficulty: "easy", points: 10, partOfSpeech: "noun", definition: "Sweet fruit spread you put on toast.", exampleSentence: "We put strawberry jam on our warm toast.", hints: ["Starts with j: j-a-m"] },
    { word: "map", grade: 0, difficulty: "easy", points: 10, partOfSpeech: "noun", definition: "A drawing of roads, towns, or treasure islands.", exampleSentence: "We looked at the park map to find the zoo.", hints: ["Starts with m, ends with p: m-a-p"] },
    { word: "net", grade: 0, difficulty: "easy", points: 10, partOfSpeech: "noun", definition: "A mesh bag used to catch butterflies or fish, or a soccer goal.", exampleSentence: "She kicked the soccer ball right into the net.", hints: ["Short e in the middle: n-e-t"] },
    { word: "pen", grade: 0, difficulty: "easy", points: 10, partOfSpeech: "noun", definition: "A tool with ink used for writing or drawing.", exampleSentence: "Dad signed his name with a blue pen.", hints: ["Rhymes with ten: p-e-n"] },
    { word: "bus", grade: 0, difficulty: "easy", points: 10, partOfSpeech: "noun", definition: "A big yellow vehicle that takes kids to school.", exampleSentence: "We waved as the yellow school bus drove by.", hints: ["Short u in the middle: b-u-s"] },
    { word: "fan", grade: 0, difficulty: "easy", points: 10, partOfSpeech: "noun", definition: "A machine with spinning blades that blows cool air.", exampleSentence: "Turn on the fan to cool down the room.", hints: ["Rhymes with pan and can: f-a-n"] },
    { word: "hop", grade: 0, difficulty: "easy", points: 10, partOfSpeech: "verb", definition: "To jump up and down like a bunny or frog.", exampleSentence: "Watch the little bunny hop across the grass.", hints: ["Starts with h: h-o-p"] },
    { word: "red", grade: 0, difficulty: "easy", points: 10, partOfSpeech: "adjective", definition: "The bright color of a ripe strawberry or fire truck.", exampleSentence: "She picked a shiny red apple from the basket.", hints: ["Rhymes with bed: r-e-d"] },

    // MEDIUM (4-letter Blends, Digraphs & CVCe)
    { word: "frog", grade: 1, difficulty: "medium", points: 15, partOfSpeech: "noun", definition: "A green jumping animal that lives near ponds and says ribbit.", exampleSentence: "The green frog jumped onto a lily pad.", hints: ["Starts with the 'fr' blend: f-r-o-g"] },
    { word: "star", grade: 1, difficulty: "medium", points: 15, partOfSpeech: "noun", definition: "A tiny twinkling light in the night sky.", exampleSentence: "We made a wish on the first bright star.", hints: ["Starts with 'st' and ends with 'ar'"] },
    { word: "jump", grade: 1, difficulty: "medium", points: 15, partOfSpeech: "verb", definition: "To push yourself up into the air with your feet.", exampleSentence: "How high can you jump on the trampoline?", hints: ["Starts with j and ends with 'mp'"] },
    { word: "milk", grade: 1, difficulty: "medium", points: 15, partOfSpeech: "noun", definition: "A white drink that comes from cows and makes bones strong.", exampleSentence: "She drank a glass of cold milk with breakfast.", hints: ["Ends with 'lk': m-i-l-k"] },
    { word: "ship", grade: 1, difficulty: "medium", points: 15, partOfSpeech: "noun", definition: "A large boat that sails across the ocean.", exampleSentence: "The tall sailing ship glided across the sea.", hints: ["Starts with the 'sh' sound: s-h-i-p"] },
    { word: "cake", grade: 1, difficulty: "medium", points: 15, partOfSpeech: "noun", definition: "A sweet baked dessert for birthdays.", exampleSentence: "We put five candles on the birthday cake.", hints: ["Magic 'e' at the end makes the 'a' say its name"] },
    { word: "bike", grade: 1, difficulty: "medium", points: 15, partOfSpeech: "noun", definition: "A two-wheeled cycle that you pedal.", exampleSentence: "He rode his red bike down the driveway.", hints: ["Magic 'e' at the end: b-i-k-e"] },
    { word: "tree", grade: 1, difficulty: "medium", points: 15, partOfSpeech: "noun", definition: "A tall plant with a wooden trunk, branches, and leaves.", exampleSentence: "A squirrel climbed up the tall oak tree.", hints: ["Starts with 'tr' and ends with double 'ee'"] },
    { word: "fish", grade: 1, difficulty: "medium", points: 15, partOfSpeech: "noun", definition: "An animal with fins that swims in the water.", exampleSentence: "Colorful fish swam around the coral reef.", hints: ["Ends with the 'sh' sound: f-i-s-h"] },
    { word: "duck", grade: 1, difficulty: "medium", points: 15, partOfSpeech: "noun", definition: "A water bird with webbed feet that says quack.", exampleSentence: "The yellow duck paddled across the pond.", hints: ["Ends with 'ck': d-u-c-k"] },
    { word: "drum", grade: 1, difficulty: "medium", points: 15, partOfSpeech: "noun", definition: "A musical instrument you tap with sticks to make a beat.", exampleSentence: "He tapped a steady beat on the big drum.", hints: ["Starts with the 'dr' blend: d-r-u-m"] },
    { word: "flag", grade: 1, difficulty: "medium", points: 15, partOfSpeech: "noun", definition: "A piece of cloth with colors or stars that waves on a pole.", exampleSentence: "The colorful flag waved in the morning breeze.", hints: ["Starts with the 'fl' blend: f-l-a-g"] },
    { word: "nest", grade: 1, difficulty: "medium", points: 15, partOfSpeech: "noun", definition: "A cozy home of twigs built by a bird for its eggs.", exampleSentence: "Three blue robin eggs rested inside the nest.", hints: ["Ends with 'st': n-e-s-t"] },
    { word: "snow", grade: 1, difficulty: "medium", points: 15, partOfSpeech: "noun", definition: "Soft white flakes that fall from the sky in winter.", exampleSentence: "We built a happy snowman in the fresh snow.", hints: ["Starts with 'sn' and ends with 'ow'"] },
    { word: "book", grade: 1, difficulty: "medium", points: 15, partOfSpeech: "noun", definition: "Pages with stories and pictures that you read.", exampleSentence: "We read a funny bedtime book together.", hints: ["Double 'oo' in the middle: b-o-o-k"] },
    { word: "moon", grade: 1, difficulty: "medium", points: 15, partOfSpeech: "noun", definition: "The bright round orb that shines in the night sky.", exampleSentence: "The full moon glowed above the rooftops.", hints: ["Double 'oo' in the middle: m-o-o-n"] },

    // HARD (5-letter Kindergarten / 1st Grade Words)
    { word: "smile", grade: 1, difficulty: "hard", points: 20, partOfSpeech: "noun", definition: "A happy expression on your face.", exampleSentence: "Her big smile made everyone feel welcome.", hints: ["Starts with 'sm' and has a magic 'e': s-m-i-l-e"] },
    { word: "train", grade: 1, difficulty: "hard", points: 20, partOfSpeech: "noun", definition: "Cars on tracks pulled by a locomotive engine.", exampleSentence: "The toy train chugged around the wooden track.", hints: ["Uses 'ai' in the middle: t-r-a-i-n"] },
    { word: "clock", grade: 1, difficulty: "hard", points: 20, partOfSpeech: "noun", definition: "Something on the wall that tells the time.", exampleSentence: "The wall clock showed that it was noon.", hints: ["Starts with 'cl' and ends with 'ck'"] },
    { word: "plant", grade: 1, difficulty: "hard", points: 20, partOfSpeech: "noun", definition: "A green living thing that grows in soil.", exampleSentence: "We watered the little flower plant every day.", hints: ["Starts with 'pl' and ends with 'nt'"] },
    { word: "happy", grade: 1, difficulty: "hard", points: 20, partOfSpeech: "adjective", definition: "Feeling joyful and glad.", exampleSentence: "The puppy was so happy to play in the yard.", hints: ["Double 'p' in the middle, ends with 'y'"] },
    { word: "green", grade: 1, difficulty: "hard", points: 20, partOfSpeech: "adjective", definition: "The color of grass and leaves in spring.", exampleSentence: "The caterpillar munched on a green leaf.", hints: ["Starts with 'gr' and has double 'ee'"] },
    { word: "cloud", grade: 1, difficulty: "hard", points: 20, partOfSpeech: "noun", definition: "A fluffy white shape floating in the sky.", exampleSentence: "A puffy white cloud drifted across the blue sky.", hints: ["Starts with 'cl' and uses 'ou': c-l-o-u-d"] },
    { word: "truck", grade: 1, difficulty: "hard", points: 20, partOfSpeech: "noun", definition: "A big vehicle used for carrying heavy loads.", exampleSentence: "The red fire truck raced down the street.", hints: ["Starts with 'tr' and ends with 'ck'"] },
    { word: "spoon", grade: 1, difficulty: "hard", points: 20, partOfSpeech: "noun", definition: "A utensil you use to eat soup or cereal.", exampleSentence: "She used a spoon to eat her warm oatmeal.", hints: ["Starts with 'sp' and has double 'oo'"] },
    { word: "brush", grade: 1, difficulty: "hard", points: 20, partOfSpeech: "noun", definition: "A tool with bristles for painting or cleaning teeth.", exampleSentence: "Use your paint brush to add bright yellow stars.", hints: ["Starts with 'br' and ends with 'sh'"] },
    { word: "snack", grade: 1, difficulty: "hard", points: 20, partOfSpeech: "noun", definition: "A small bite of food between meals.", exampleSentence: "We ate apple slices and cheese for our snack.", hints: ["Starts with 'sn' and ends with 'ck'"] },
    { word: "shark", grade: 1, difficulty: "hard", points: 20, partOfSpeech: "noun", definition: "A large ocean fish with a fin on its back.", exampleSentence: "We saw a nurse shark at the aquarium.", hints: ["Starts with 'sh' and ends with 'ark'"] },
    { word: "whale", grade: 1, difficulty: "hard", points: 20, partOfSpeech: "noun", definition: "A giant ocean mammal that breathes through a blowhole.", exampleSentence: "A blue whale spouted water in the ocean.", hints: ["Starts with 'wh' and ends with magic 'e'"] },
    { word: "grape", grade: 1, difficulty: "hard", points: 20, partOfSpeech: "noun", definition: "A small round juicy fruit that grows in bunches.", exampleSentence: "He popped a sweet purple grape into his mouth.", hints: ["Starts with 'gr' and ends with magic 'e'"] },
    { word: "house", grade: 1, difficulty: "hard", points: 20, partOfSpeech: "noun", definition: "A building where a family lives.", exampleSentence: "We painted a picture of our house and garden.", hints: ["Uses 'ou' and ends with 'se': h-o-u-s-e"] },
    { word: "water", grade: 1, difficulty: "hard", points: 20, partOfSpeech: "noun", definition: "Clear liquid that falls as rain and fills rivers and cups.", exampleSentence: "Drink a cool glass of water after running.", hints: ["Starts with 'wa-' and ends with '-ter'"] },

    // STRETCH (Big Kid 6-7 Letter Words for Age 4–5)
    { word: "friend", grade: 2, difficulty: "stretch", points: 25, partOfSpeech: "noun", definition: "Someone you like to play and share with.", exampleSentence: "My friend and I built a tall block tower.", hints: ["Spelled f-r-i-e-n-d"] },
    { word: "school", grade: 2, difficulty: "stretch", points: 25, partOfSpeech: "noun", definition: "The place where children go to learn and play.", exampleSentence: "She carried her new backpack to school.", hints: ["Starts with 'sch' and has double 'oo'"] },
    { word: "yellow", grade: 2, difficulty: "stretch", points: 25, partOfSpeech: "adjective", definition: "The bright color of lemons, bananas, and sunflowers.", exampleSentence: "A yellow butterfly landed on the flower.", hints: ["Double 'l' in the middle, ends with 'ow'"] },
    { word: "garden", grade: 2, difficulty: "stretch", points: 25, partOfSpeech: "noun", definition: "A patch of ground where flowers and vegetables grow.", exampleSentence: "Tomatoes and carrots are growing in our garden.", hints: ["Two syllables: gar-den"] },
    { word: "rabbit", grade: 2, difficulty: "stretch", points: 25, partOfSpeech: "noun", definition: "A furry animal with long ears that loves carrots.", exampleSentence: "A white rabbit hopped into the clover patch.", hints: ["Double 'b' in the middle: rab-bit"] },
    { word: "planet", grade: 2, difficulty: "stretch", points: 25, partOfSpeech: "noun", definition: "A large world in space that orbits a star, like Earth or Mars.", exampleSentence: "Earth is the blue planet that we call home.", hints: ["Two syllables: plan-et"] },
    { word: "kitten", grade: 2, difficulty: "stretch", points: 25, partOfSpeech: "noun", definition: "A baby cat.", exampleSentence: "The playful kitten chased a ball of yarn.", hints: ["Double 't' in the middle: kit-ten"] },
    { word: "purple", grade: 2, difficulty: "stretch", points: 25, partOfSpeech: "adjective", definition: "A color made by mixing red and blue.", exampleSentence: "She colored the plum with a purple crayon.", hints: ["Starts with 'pur-' and ends with '-ple'"] },
    { word: "rocket", grade: 2, difficulty: "stretch", points: 25, partOfSpeech: "noun", definition: "A spacecraft that blasts off into outer space.", exampleSentence: "The silver rocket zoomed up toward the stars.", hints: ["Uses 'ck' in the middle: rock-et"] },
    { word: "family", grade: 2, difficulty: "stretch", points: 25, partOfSpeech: "noun", definition: "Parents, children, and loved ones who care for each other.", exampleSentence: "Our whole family went for a walk on the beach.", hints: ["Three syllables: fam-i-ly"] },
    { word: "summer", grade: 2, difficulty: "stretch", points: 25, partOfSpeech: "noun", definition: "The warmest season of the year.", exampleSentence: "We love swimming at the pool during summer.", hints: ["Double 'm' in the middle: sum-mer"] },
    { word: "winter", grade: 2, difficulty: "stretch", points: 25, partOfSpeech: "noun", definition: "The coolest season of the year when snow falls.", exampleSentence: "We wear warm coats and mittens in winter.", hints: ["Two syllables: win-ter"] },
    { word: "monkey", grade: 2, difficulty: "stretch", points: 25, partOfSpeech: "noun", definition: "A playful tree-climbing animal with a long tail.", exampleSentence: "The clever monkey swung from branch to branch.", hints: ["Starts with 'mon-' and ends with '-key'"] },
    { word: "dragon", grade: 2, difficulty: "stretch", points: 25, partOfSpeech: "noun", definition: "A storybook creature with wings and scales.", exampleSentence: "The friendly dragon flew over the castle.", hints: ["Two syllables: drag-on"] },
    { word: "castle", grade: 2, difficulty: "stretch", points: 25, partOfSpeech: "noun", definition: "A grand stone fortress with towers and a moat.", exampleSentence: "We built a giant sand castle by the waves.", hints: ["Silent 't' in the middle: cas-tle"] },
    { word: "rainbow", grade: 2, difficulty: "stretch", points: 25, partOfSpeech: "noun", definition: "A colorful arch in the sky after rain.", exampleSentence: "A seven-color rainbow appeared after the rainstorm.", hints: ["Compound word: rain + bow"] }
  ];

  const TIER_ORDER = ['easy', 'medium', 'hard', 'stretch'];
  const TIER_LABELS = {
    easy: 'Easy',
    medium: 'Medium',
    hard: 'Hard',
    stretch: 'Stretch'
  };

  const TIER_POINTS = {
    easy: 10,
    medium: 15,
    hard: 20,
    stretch: 25
  };

  const STORAGE_KEYS = {
    score: 'spellbulb_score',
    streak: 'spellbulb_streak',
    tier: 'spellbulb_tier',
    theme: 'spellbulb_theme',
    customWords: 'spellbulb_custom_words',
    ageMode: 'spellbulb_age_mode',
    age4SubMode: 'spellbulb_age4_submode',
    mastery: 'spellbulb_mastery_v1',
    profilesV2: 'spellbulb_profiles_v2',
    weeklyPacksCache: 'spellbulb_weekly_packs_cache_v1'
  };

  const LEGACY_STORAGE_KEYS = {
    score: 'spellingbee_score',
    streak: 'spellingbee_streak',
    tier: 'spellingbee_tier',
    theme: 'spellingbee_theme',
    customWords: 'spellingbee_custom_words',
    ageMode: 'spellingbee_age_mode',
    mastery: 'spellingbee_mastery_v1'
  };

  const DAY_MS = 86400000;
  const BOX_INTERVALS = [0, 1 * DAY_MS, 3 * DAY_MS, 7 * DAY_MS, 21 * DAY_MS];
  const ROUND_LENGTH = 10;

  // ================= Age 4-5 Pre-Reader Constants =================
  const PREREADER_ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const PREREADER_VOWELS = ['A', 'E', 'I', 'O', 'U'];
  const PREREADER_CONSONANTS = 'BCDFGHKLMNPRSTW';
  const PREREADER_DISTINCT_LETTERS = 'abdefghijlmnqrty';
  const PREREADER_LOOKALIKE_GROUPS = [
    ['b', 'd', 'p', 'q'],
    ['m', 'n', 'u', 'w'],
    ['f', 't', 'i', 'l'],
    ['c', 'e', 'o', 'a'],
    ['g', 'j', 'y', 'q'],
    ['h', 'n', 'r', 'k'],
    ['v', 'w', 'x', 'y'],
    ['s', 'z', 'c', 'e']
  ];
  const AGE4_WORD_LABELS = {
    cat: 'Furry pet',
    dog: 'Wags tail',
    sun: 'Day star',
    hat: 'On head',
    pig: 'Farm pet',
    bed: 'Sleep in',
    cup: 'Drink milk',
    bus: 'School ride',
    red: 'Apple color',
    box: 'Hold toys',
    fox: 'Bushy tail',
    map: 'Find way',
    pen: 'Write name',
    run: 'Go fast',
    hop: 'Bunny jump',
    bug: 'Tiny insect',
    fan: 'Blows air',
    jam: 'On toast',
    net: 'Catch bug',
    pot: 'Cook soup',
    sit: 'On chair',
    top: 'High up',
    van: 'Big car',
    wet: 'In rain',
    zip: 'Close coat'
  };
  const PREREADER_EXTRA_3_WORDS = [
    { word: 'box', difficulty: 'easy', hints: ['Starts with b: b-o-x'] },
    { word: 'bug', difficulty: 'easy', hints: ['Short u in the middle: b-u-g'] },
    { word: 'pot', difficulty: 'easy', hints: ['Short o in the middle: p-o-t'] },
    { word: 'run', difficulty: 'easy', hints: ['Short u in the middle: r-u-n'] },
    { word: 'sit', difficulty: 'easy', hints: ['Short i in the middle: s-i-t'] },
    { word: 'top', difficulty: 'easy', hints: ['Short o in the middle: t-o-p'] },
    { word: 'van', difficulty: 'easy', hints: ['Rhymes with fan: v-a-n'] },
    { word: 'wet', difficulty: 'easy', hints: ['Rhymes with net: w-e-t'] },
    { word: 'zip', difficulty: 'easy', hints: ['Starts with z: z-i-p'] }
  ];

  // ================= Application State =================
  const state = {
    wordBank: [...EMBEDDED_WORD_BANK],
    weeklyPacks: [],
    profiles: [],
    activeProfileId: 'p_age8_9',
    ageMode: 'age8_9',
    age4SubMode: 'prereader',
    tier: 'easy',
    score: 0,
    streak: 0,
    roundScore: 0,
    roundWords: [],
    currentIndex: 0,
    submitted: false,
    missedInRound: [],
    usedWordsByTier: {
      easy: new Set(),
      medium: new Set(),
      hard: new Set(),
      stretch: new Set()
    },
    enabledAids: new Set(),
    preferredVoice: null,
    selectedNewAvatar: '👦',
    packsDirtyInModal: false
  };

  // ================= DOM References =================
  const dom = {
    profileSwitcherBtn: document.getElementById('profile-switcher-btn'),
    profileModal: document.getElementById('profile-modal'),
    profileModalClose: document.getElementById('profile-modal-close'),
    profileList: document.getElementById('profile-list'),
    weeklyPacksSection: document.getElementById('weekly-packs-section'),
    weeklyPacksHeading: document.getElementById('weekly-packs-heading'),
    weeklyPacksList: document.getElementById('weekly-packs-list'),
    customWordsSection: document.getElementById('custom-words-section'),
    customWordsCount: document.getElementById('custom-words-count'),
    clearCustomWordsBtn: document.getElementById('clear-custom-words-btn'),
    customWordsInput: document.getElementById('custom-words-input'),
    addCustomWordsBtn: document.getElementById('add-custom-words-btn'),
    focusCustomBtn: document.getElementById('focus-custom-btn'),
    customWordsChips: document.getElementById('custom-words-chips'),
    addProfileForm: document.getElementById('add-profile-form'),
    newProfileName: document.getElementById('new-profile-name'),
    newProfileLevel: document.getElementById('new-profile-level'),
    newProfileAvatars: document.getElementById('new-profile-avatars'),
    createProfileBtn: document.getElementById('create-profile-btn'),
    age4ModePill: document.getElementById('age4-mode-pill'),
    age4SubmodeButtons: Array.from(document.querySelectorAll('.age4-submode-btn')),
    tierButtons: Array.from(document.querySelectorAll('.tier-btn')),
    statusReadout: document.getElementById('status-readout'),
    themeToggle: document.getElementById('theme-toggle'),
    practiceStage: document.getElementById('practice-stage'),
    prereaderStage: document.getElementById('prereader-stage'),
    prereaderPrompt: document.getElementById('prereader-prompt'),
    prereaderHearBtn: document.getElementById('prereader-hear-btn'),
    prereaderChoices: document.getElementById('prereader-choices'),
    hearWordBtn: document.getElementById('hear-word-btn'),
    wordAids: document.getElementById('word-aids'),
    spellForm: document.getElementById('spell-form'),
    spellInput: document.getElementById('spell-input'),
    checkBtn: document.getElementById('check-btn'),
    feedbackArea: document.getElementById('feedback-area'),
    feedbackBanner: document.querySelector('.feedback-banner'),
    feedbackText: document.getElementById('feedback-text'),
    nextBtn: document.getElementById('next-btn'),
    diffContainer: document.getElementById('diff-container'),
    diffYours: document.getElementById('diff-yours'),
    diffCorrect: document.getElementById('diff-correct'),
    summaryStage: document.getElementById('summary-stage'),
    summaryTitle: document.querySelector('.summary-title'),
    summaryScore: document.getElementById('summary-score'),
    summaryCorrect: document.getElementById('summary-correct'),
    summaryAccuracy: document.getElementById('summary-accuracy'),
    reviewEmpty: document.getElementById('review-empty'),
    reviewList: document.getElementById('review-list'),
    practiceMissedBtn: document.getElementById('practice-missed-btn'),
    nextRoundBtn: document.getElementById('next-round-btn'),
    touchKb: document.getElementById('sb-touch-kb')
  };

  function isPrereaderMode() {
    const prof = getActiveProfile();
    if (prof && prof.focusCustomOnly && Array.isArray(prof.customWords) && prof.customWords.length > 0) {
      return false;
    }
    return state.ageMode === 'age4_5' && state.age4SubMode !== 'typing';
  }

  function createDefaultProfiles() {
    return [
      {
        id: 'p_age8_9',
        name: 'Spelling Champ',
        avatar: '👦',
        ageMode: 'age8_9',
        age4SubMode: 'prereader',
        tier: 'easy',
        score: 0,
        streak: 0,
        wordStats: {},
        enabledPacks: [],
        knownPacks: [],
        customWords: [],
        focusCustomOnly: false
      },
      {
        id: 'p_age4_5',
        name: 'Little Learner',
        avatar: '👧',
        ageMode: 'age4_5',
        age4SubMode: 'prereader',
        tier: 'easy',
        score: 0,
        streak: 0,
        wordStats: {},
        enabledPacks: [],
        knownPacks: [],
        customWords: [],
        focusCustomOnly: false
      }
    ];
  }

  function normalizeProfile(raw, fallbackIdx) {
    const base = raw && typeof raw === 'object' ? raw : {};
    const ageMode = base.ageMode === 'age4_5' ? 'age4_5' : 'age8_9';
    const age4SubMode = base.age4SubMode === 'typing' ? 'typing' : 'prereader';
    const tier = base.tier && TIER_POINTS[base.tier] ? base.tier : 'easy';
    const nameStr = typeof base.name === 'string' && base.name.trim()
      ? base.name.trim().slice(0, 24)
      : (ageMode === 'age4_5' ? 'Little Learner' : 'Spelling Champ');
    const avatarStr = typeof base.avatar === 'string' && base.avatar.trim()
      ? base.avatar.trim()
      : (ageMode === 'age4_5' ? '👧' : '👦');
    const scoreNum = typeof base.score === 'number' && !Number.isNaN(base.score) && base.score >= 0
      ? Math.floor(base.score)
      : 0;
    const streakNum = typeof base.streak === 'number' && !Number.isNaN(base.streak) && base.streak >= 0
      ? Math.floor(base.streak)
      : 0;
    const wordStats = {};
    if (base.wordStats && typeof base.wordStats === 'object') {
      Object.keys(base.wordStats).forEach((k) => {
        const cleanKey = String(k || '').trim().toLowerCase();
        const st = base.wordStats[k];
        if (!cleanKey || !st || typeof st !== 'object') return;
        const boxVal = typeof st.box === 'number' ? Math.max(0, Math.min(4, Math.floor(st.box))) : 0;
        wordStats[cleanKey] = {
          box: boxVal,
          attempts: typeof st.attempts === 'number' && st.attempts >= 0 ? Math.floor(st.attempts) : 0,
          correct: typeof st.correct === 'number' && st.correct >= 0 ? Math.floor(st.correct) : 0,
          streak: typeof st.streak === 'number' && st.streak >= 0 ? Math.floor(st.streak) : 0,
          lastSeen: typeof st.lastSeen === 'number' && st.lastSeen >= 0 ? st.lastSeen : 0,
          nextReviewAt: typeof st.nextReviewAt === 'number' && st.nextReviewAt >= 0 ? st.nextReviewAt : 0
        };
      });
    }
    const enabledPacks = Array.isArray(base.enabledPacks)
      ? Array.from(new Set(base.enabledPacks.filter((id) => typeof id === 'string' && id.trim())))
      : [];
    const knownPacks = Array.isArray(base.knownPacks)
      ? Array.from(new Set(base.knownPacks.filter((id) => typeof id === 'string' && id.trim())))
      : [];
    const customWords = [];
    const seenCustom = new Set();
    if (Array.isArray(base.customWords)) {
      base.customWords.forEach((w) => {
        if (typeof w !== 'string') return;
        const clean = w.trim().toLowerCase();
        if (/^[a-z][a-z'-]{1,29}$/.test(clean) && !seenCustom.has(clean)) {
          seenCustom.add(clean);
          customWords.push(clean);
        }
      });
    }
    const focusCustomOnly = Boolean(base.focusCustomOnly) && customWords.length > 0;
    const idStr = typeof base.id === 'string' && base.id.trim()
      ? base.id.trim()
      : ('p_' + (fallbackIdx || 0) + '_' + Date.now());

    return {
      id: idStr,
      name: nameStr,
      avatar: avatarStr,
      ageMode: ageMode,
      age4SubMode: age4SubMode,
      tier: tier,
      score: scoreNum,
      streak: streakNum,
      wordStats: wordStats,
      enabledPacks: enabledPacks,
      knownPacks: knownPacks,
      customWords: customWords,
      focusCustomOnly: focusCustomOnly
    };
  }

  function getActiveProfile() {
    if (!Array.isArray(state.profiles) || state.profiles.length === 0) {
      state.profiles = createDefaultProfiles();
      state.activeProfileId = state.profiles[0].id;
    }
    const found = state.profiles.find((p) => p.id === state.activeProfileId);
    if (found) return found;
    state.activeProfileId = state.profiles[0].id;
    return state.profiles[0];
  }

  function syncStateFromActiveProfile() {
    const prof = getActiveProfile();
    state.ageMode = prof.ageMode === 'age4_5' ? 'age4_5' : 'age8_9';
    state.age4SubMode = prof.age4SubMode === 'typing' ? 'typing' : 'prereader';
    state.tier = prof.tier && TIER_POINTS[prof.tier] ? prof.tier : 'easy';
    state.score = typeof prof.score === 'number' && prof.score >= 0 ? prof.score : 0;
    state.streak = typeof prof.streak === 'number' && prof.streak >= 0 ? prof.streak : 0;
  }

  function syncActiveProfileFromState() {
    const prof = getActiveProfile();
    prof.ageMode = state.ageMode;
    prof.age4SubMode = state.age4SubMode;
    prof.tier = state.tier;
    prof.score = state.score;
    prof.streak = state.streak;
  }

  function normalizeWordEntry(entry, extraFields) {
    if (!entry || typeof entry.word !== 'string') return null;
    const key = entry.word.trim().toLowerCase();
    if (!key) return null;
    const difficulty = TIER_POINTS[entry.difficulty] ? entry.difficulty : 'easy';
    const baseGrade = entry.ageMode === 'age4_5'
      ? (difficulty === 'easy' ? 0 : (difficulty === 'stretch' ? 2 : 1))
      : (difficulty === 'stretch' ? 4 : 3);
    const normalized = {
      word: key,
      grade: typeof entry.grade === 'number' ? entry.grade : baseGrade,
      difficulty: difficulty,
      points: typeof entry.points === 'number' ? entry.points : TIER_POINTS[difficulty],
      phonetic: entry.phonetic || '',
      partOfSpeech: entry.partOfSpeech || '',
      definition: entry.definition || '',
      exampleSentence: entry.exampleSentence || '',
      hints: Array.isArray(entry.hints) ? entry.hints : []
    };
    if (extraFields && typeof extraFields === 'object') {
      Object.assign(normalized, extraFields);
    }
    return normalized;
  }

  function getWeeklyWordsForProfile(profile) {
    const prof = profile || getActiveProfile();
    const ageKey = prof.ageMode === 'age4_5' ? 'age4_5' : 'age8_9';
    const enabledSet = new Set(Array.isArray(prof.enabledPacks) ? prof.enabledPacks : []);
    const baseBank = ageKey === 'age4_5' ? AGE_4_5_WORD_BANK : state.wordBank;
    const seen = new Set(baseBank.map((w) => w.word.toLowerCase()));
    const result = [];

    (Array.isArray(state.weeklyPacks) ? state.weeklyPacks : []).forEach((pack) => {
      if (!pack || !pack.id || !enabledSet.has(pack.id)) return;
      const list = Array.isArray(pack[ageKey]) ? pack[ageKey] : [];
      list.forEach((rawEntry) => {
        const norm = normalizeWordEntry(rawEntry, { isWeekly: true, packId: pack.id });
        if (!norm) return;
        const key = norm.word.toLowerCase();
        if (seen.has(key)) return;
        seen.add(key);
        result.push(norm);
      });
    });

    return result;
  }

  function parseCustomWordsInput(raw) {
    if (typeof raw !== 'string' || !raw.trim()) return [];
    const tokens = raw.split(/[\s,;]+/);
    const seen = new Set();
    const result = [];
    tokens.forEach((tok) => {
      if (!tok) return;
      const cleaned = tok
        .replace(/^(?:\d+[.)]+|[•*"'“”‘’(\[-])+/, '')
        .replace(/[^a-zA-Z]+$/, '')
        .toLowerCase();
      if (/^[a-z][a-z'-]{1,29}$/.test(cleaned) && !seen.has(cleaned)) {
        seen.add(cleaned);
        result.push(cleaned);
      }
    });
    return result;
  }

  function findRichWordEntryAnywhere(wordKey) {
    const clean = (wordKey || '').trim().toLowerCase();
    if (!clean) return null;

    const banks = [state.wordBank, EMBEDDED_WORD_BANK, AGE_4_5_WORD_BANK];
    for (let b = 0; b < banks.length; b++) {
      const list = banks[b];
      if (!Array.isArray(list)) continue;
      for (let i = 0; i < list.length; i++) {
        const entry = list[i];
        if (entry && typeof entry.word === 'string' && entry.word.trim().toLowerCase() === clean) {
          return entry;
        }
      }
    }

    const packs = Array.isArray(state.weeklyPacks) ? state.weeklyPacks : [];
    for (let p = 0; p < packs.length; p++) {
      const pack = packs[p];
      if (!pack) continue;
      const lists = [pack.age8_9, pack.age4_5];
      for (let l = 0; l < lists.length; l++) {
        const arr = lists[l];
        if (!Array.isArray(arr)) continue;
        for (let i = 0; i < arr.length; i++) {
          const entry = arr[i];
          if (entry && typeof entry.word === 'string' && entry.word.trim().toLowerCase() === clean) {
            return entry;
          }
        }
      }
    }

    return null;
  }

  function buildCustomWordEntry(word, profile) {
    const clean = (word || '').trim().toLowerCase();
    if (!clean) return null;
    const prof = profile || getActiveProfile();
    const profTier = prof && prof.tier && TIER_POINTS[prof.tier] ? prof.tier : 'easy';
    const rich = findRichWordEntryAnywhere(clean);
    if (rich) {
      return normalizeWordEntry(rich, { isCustomWord: true });
    }
    return {
      word: clean,
      grade: 3,
      difficulty: profTier,
      points: 15,
      phonetic: '',
      partOfSpeech: '',
      definition: '',
      exampleSentence: '',
      hints: [clean.length + ' letters · starts with "' + clean.charAt(0).toUpperCase() + '"'],
      isCustomWord: true
    };
  }

  function getWordBankForProfile(profile) {
    const prof = profile || getActiveProfile();
    const baseBank = prof.ageMode === 'age4_5' ? AGE_4_5_WORD_BANK : state.wordBank;
    const weeklyWords = getWeeklyWordsForProfile(prof);
    const combined = weeklyWords.length > 0 ? baseBank.concat(weeklyWords) : baseBank.slice();
    const customList = Array.isArray(prof.customWords) ? prof.customWords : [];
    if (customList.length === 0) return combined;

    const customSet = new Set(customList.map((w) => String(w || '').trim().toLowerCase()).filter(Boolean));
    const seen = new Set();
    const result = combined.map((entry) => {
      const key = entry.word.toLowerCase();
      seen.add(key);
      if (customSet.has(key)) {
        return Object.assign({}, entry, { isCustomWord: true });
      }
      return entry;
    });

    customList.forEach((w) => {
      const key = String(w || '').trim().toLowerCase();
      if (!key || seen.has(key)) return;
      seen.add(key);
      const built = buildCustomWordEntry(key, prof);
      if (built) result.push(built);
    });

    return result;
  }

  function getActiveWordBank() {
    return getWordBankForProfile(getActiveProfile());
  }

  function isWordMastered(profile, wordKey) {
    const clean = (wordKey || '').trim().toLowerCase();
    if (!clean || !profile || !profile.wordStats) return false;
    const st = profile.wordStats[clean];
    return Boolean(st && typeof st.box === 'number' && st.box >= 1);
  }

  function isWordDue(profile, wordKey, nowTs) {
    const clean = (wordKey || '').trim().toLowerCase();
    if (!clean || !profile || !profile.wordStats) return false;
    const st = profile.wordStats[clean];
    if (!st) return false;
    const now = typeof nowTs === 'number' ? nowTs : Date.now();
    return st.box === 0 || (typeof st.nextReviewAt === 'number' && st.nextReviewAt <= now);
  }

  function recordWordResult(wordStr, isCorrect) {
    const key = (wordStr || '').trim().toLowerCase();
    if (!key) return;
    const prof = getActiveProfile();
    if (!prof.wordStats || typeof prof.wordStats !== 'object') {
      prof.wordStats = {};
    }
    const now = Date.now();
    const prev = prof.wordStats[key] || {
      box: 0,
      attempts: 0,
      correct: 0,
      streak: 0,
      lastSeen: 0,
      nextReviewAt: 0
    };
    const attempts = (prev.attempts || 0) + 1;

    if (isCorrect) {
      const nextBox = Math.min(4, (prev.box || 0) + 1);
      const interval = BOX_INTERVALS[nextBox] || BOX_INTERVALS[1];
      prof.wordStats[key] = {
        box: nextBox,
        attempts: attempts,
        correct: (prev.correct || 0) + 1,
        streak: (prev.streak || 0) + 1,
        lastSeen: now,
        nextReviewAt: now + interval
      };
    } else {
      prof.wordStats[key] = {
        box: 0,
        attempts: attempts,
        correct: prev.correct || 0,
        streak: 0,
        lastSeen: now,
        nextReviewAt: now
      };
    }
    savePersistedState();
  }

  // ================= Persistence & URL Params =================
  function migrateLegacyStorageKeys() {
    Object.keys(LEGACY_STORAGE_KEYS).forEach((prop) => {
      const newKey = STORAGE_KEYS[prop];
      const oldKey = LEGACY_STORAGE_KEYS[prop];
      if (localStorage.getItem(newKey) === null) {
        const legacyVal = localStorage.getItem(oldKey);
        if (legacyVal !== null) {
          localStorage.setItem(newKey, legacyVal);
        }
      }
    });
  }

  function migrateLegacyMasteryIntoProfile(profile, legacyGroup, now) {
    if (!profile || !legacyGroup || typeof legacyGroup !== 'object') return;
    if (legacyGroup.tier && TIER_POINTS[legacyGroup.tier]) {
      profile.tier = legacyGroup.tier;
    }
    if (Array.isArray(legacyGroup.mastered)) {
      legacyGroup.mastered.forEach((w) => {
        const key = String(w || '').trim().toLowerCase();
        if (!key) return;
        profile.wordStats[key] = {
          box: 4,
          attempts: 1,
          correct: 1,
          streak: 1,
          lastSeen: now,
          nextReviewAt: now + BOX_INTERVALS[4]
        };
      });
    }
    if (Array.isArray(legacyGroup.missed)) {
      legacyGroup.missed.forEach((w) => {
        const key = String(w || '').trim().toLowerCase();
        if (!key) return;
        profile.wordStats[key] = {
          box: 0,
          attempts: 1,
          correct: 0,
          streak: 0,
          lastSeen: now,
          nextReviewAt: 0
        };
      });
    }
  }

  function syncAvailableWeeklyPacksToProfiles() {
    const packs = Array.isArray(state.weeklyPacks) ? state.weeklyPacks : [];
    if (packs.length === 0) return false;
    let changed = false;
    state.profiles.forEach((prof) => {
      if (!Array.isArray(prof.enabledPacks)) prof.enabledPacks = [];
      if (!Array.isArray(prof.knownPacks)) prof.knownPacks = [];
      packs.forEach((pack) => {
        if (!pack || !pack.id) return;
        if (!prof.knownPacks.includes(pack.id)) {
          prof.knownPacks.push(pack.id);
          if (!prof.enabledPacks.includes(pack.id)) {
            prof.enabledPacks.push(pack.id);
          }
          changed = true;
        }
      });
    });
    return changed;
  }

  function parseWeeklyPacksPayload(data) {
    const rawList = Array.isArray(data)
      ? data
      : (data && Array.isArray(data.packs) ? data.packs : []);
    const clean = [];
    const seenIds = new Set();
    rawList.forEach((pack) => {
      if (!pack || typeof pack.id !== 'string' || !pack.id.trim()) return;
      const id = pack.id.trim();
      if (seenIds.has(id)) return;
      seenIds.add(id);
      clean.push({
        id: id,
        title: typeof pack.title === 'string' && pack.title.trim() ? pack.title.trim() : id,
        publishedAt: typeof pack.publishedAt === 'string' ? pack.publishedAt : '',
        age4_5: Array.isArray(pack.age4_5) ? pack.age4_5 : [],
        age8_9: Array.isArray(pack.age8_9) ? pack.age8_9 : []
      });
    });
    return clean;
  }

  function loadPersistedState() {
    try {
      migrateLegacyStorageKeys();

      const cachedPacksRaw = localStorage.getItem(STORAGE_KEYS.weeklyPacksCache);
      if (cachedPacksRaw) {
        const parsedCache = JSON.parse(cachedPacksRaw);
        const parsedPacks = parseWeeklyPacksPayload(parsedCache);
        if (parsedPacks.length > 0) {
          state.weeklyPacks = parsedPacks;
        }
      }

      const rawProfiles = localStorage.getItem(STORAGE_KEYS.profilesV2);
      let loadedV2 = false;
      if (rawProfiles) {
        const parsedProfiles = JSON.parse(rawProfiles);
        if (parsedProfiles && Array.isArray(parsedProfiles.profiles) && parsedProfiles.profiles.length > 0) {
          state.profiles = parsedProfiles.profiles.map((p, idx) => normalizeProfile(p, idx));
          const activeId = typeof parsedProfiles.activeProfileId === 'string' ? parsedProfiles.activeProfileId : '';
          const match = state.profiles.find((p) => p.id === activeId);
          state.activeProfileId = match ? match.id : state.profiles[0].id;
          loadedV2 = true;
        }
      }

      if (!loadedV2) {
        const defaults = createDefaultProfiles();
        const p8 = defaults[0];
        const p4 = defaults[1];
        const now = Date.now();

        const rawMastery = localStorage.getItem(STORAGE_KEYS.mastery);
        let parsedMastery = null;
        if (rawMastery) {
          const mObj = JSON.parse(rawMastery);
          if (mObj && typeof mObj === 'object') {
            parsedMastery = mObj;
          }
        }
        if (parsedMastery) {
          migrateLegacyMasteryIntoProfile(p8, parsedMastery.age8_9, now);
          migrateLegacyMasteryIntoProfile(p4, parsedMastery.age4_5, now);
        }

        const savedSubMode = localStorage.getItem(STORAGE_KEYS.age4SubMode);
        if (savedSubMode === 'typing' || savedSubMode === 'prereader') {
          p4.age4SubMode = savedSubMode;
        }

        const savedAge = localStorage.getItem(STORAGE_KEYS.ageMode);
        const activeProf = savedAge === 'age4_5' ? p4 : p8;

        const savedScore = parseInt(localStorage.getItem(STORAGE_KEYS.score), 10);
        if (!Number.isNaN(savedScore) && savedScore >= 0) {
          activeProf.score = savedScore;
        }

        const savedStreak = parseInt(localStorage.getItem(STORAGE_KEYS.streak), 10);
        if (!Number.isNaN(savedStreak) && savedStreak >= 0) {
          activeProf.streak = savedStreak;
        }

        const savedTier = localStorage.getItem(STORAGE_KEYS.tier);
        const hadMasteryTier = parsedMastery && parsedMastery[activeProf.ageMode] && parsedMastery[activeProf.ageMode].tier;
        if (!hadMasteryTier && savedTier && TIER_POINTS[savedTier]) {
          activeProf.tier = savedTier;
        }

        state.profiles = defaults;
        state.activeProfileId = activeProf.id;
      }

      syncAvailableWeeklyPacksToProfiles();
      syncStateFromActiveProfile();

      if (!loadedV2) {
        savePersistedState();
      }

      const savedTheme = localStorage.getItem(STORAGE_KEYS.theme);
      if (savedTheme === 'dark' || savedTheme === 'light') {
        applyTheme(savedTheme);
      } else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
        applyTheme('dark');
      } else {
        applyTheme('light');
      }

      const customRaw = localStorage.getItem(STORAGE_KEYS.customWords);
      if (customRaw) {
        const customParsed = JSON.parse(customRaw);
        if (Array.isArray(customParsed)) {
          mergeWordsIntoBank(customParsed);
        }
      }
    } catch (_) {
      if (!Array.isArray(state.profiles) || state.profiles.length === 0) {
        state.profiles = createDefaultProfiles();
        state.activeProfileId = state.profiles[0].id;
      }
      syncStateFromActiveProfile();
    }
  }

  function savePersistedState() {
    try {
      syncActiveProfileFromState();
      const payload = {
        activeProfileId: state.activeProfileId,
        profiles: state.profiles
      };
      localStorage.setItem(STORAGE_KEYS.profilesV2, JSON.stringify(payload));
    } catch (_) {
      // Ignore storage write errors
    }
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    dom.themeToggle.textContent = theme === 'dark' ? '☀️' : '🌙';
    try {
      localStorage.setItem(STORAGE_KEYS.theme, theme);
    } catch (_) {}
  }

  function parseUrlAids() {
    try {
      const params = new URLSearchParams(window.location.search);
      const rawAids = params.get('aids');
      if (!rawAids) return;

      const parts = rawAids
        .split(',')
        .map((s) => s.trim().toLowerCase())
        .filter(Boolean);

      if (parts.includes('all')) {
        ['definition', 'sentence', 'phonetic', 'partofspeech', 'hints'].forEach((k) =>
          state.enabledAids.add(k)
        );
      } else {
        parts.forEach((p) => {
          if (p === 'examplesentence') state.enabledAids.add('sentence');
          else if (p === 'pos') state.enabledAids.add('partofspeech');
          else state.enabledAids.add(p);
        });
      }
    } catch (_) {}
  }

  function mergeWordsIntoBank(entries) {
    const existing = new Map(
      state.wordBank.map((item) => [item.word.toLowerCase(), item])
    );

    entries.forEach((entry) => {
      if (!entry || typeof entry.word !== 'string') return;
      const key = entry.word.trim().toLowerCase();
      if (!key) return;
      const difficulty = TIER_POINTS[entry.difficulty] ? entry.difficulty : 'easy';
      const normalized = {
        word: key,
        grade: entry.grade || (difficulty === 'stretch' ? 4 : 3),
        difficulty,
        points: entry.points || TIER_POINTS[difficulty],
        phonetic: entry.phonetic || '',
        partOfSpeech: entry.partOfSpeech || '',
        definition: entry.definition || '',
        exampleSentence: entry.exampleSentence || '',
        hints: Array.isArray(entry.hints) ? entry.hints : []
      };
      existing.set(key, normalized);
    });

    state.wordBank = Array.from(existing.values());
  }

  async function loadExternalWordBank() {
    if (window.location.protocol === 'file:') return;
    try {
      const res = await fetch('data/word_bank.json?v=8', { cache: 'no-cache' });
      if (!res.ok) return;
      const data = await res.json();
      if (Array.isArray(data)) {
        mergeWordsIntoBank(data);
        updateTopBar();
      }
    } catch (_) {
      // Embedded word bank is already active
    }
  }

  function mergeWeeklyPackLists(primaryPacks, otaPacks) {
    const byId = new Map();
    (Array.isArray(primaryPacks) ? primaryPacks : []).forEach((p) => {
      if (p && p.id) byId.set(p.id, p);
    });
    (Array.isArray(otaPacks) ? otaPacks : []).forEach((p) => {
      if (p && p.id) byId.set(p.id, p);
    });
    return Array.from(byId.values());
  }

  function applyLoadedWeeklyPacks(packs) {
    if (!Array.isArray(packs) || packs.length === 0) return;
    state.weeklyPacks = packs;
    try {
      localStorage.setItem(STORAGE_KEYS.weeklyPacksCache, JSON.stringify({ version: 1, packs: packs }));
    } catch (_) {}
    syncAvailableWeeklyPacksToProfiles();
    savePersistedState();
    updateTopBar();
    if (dom.profileModal && !dom.profileModal.hidden) {
      renderProfileModal();
    }
  }

  async function loadWeeklyPacks() {
    if (window.location.protocol === 'file:') return;
    try {
      const res = await fetch('data/weekly_packs.json?v=8', { cache: 'no-cache' });
      if (res.ok) {
        const data = await res.json();
        const parsed = parseWeeklyPacksPayload(data);
        if (parsed.length > 0) {
          applyLoadedWeeklyPacks(mergeWeeklyPackLists(state.weeklyPacks, parsed));
        }
      }
    } catch (_) {
      // Cached or offline packs remain active
    }
  }

  // ================= Web Speech API Pronunciation =================
  function selectPreferredVoice() {
    if (!('speechSynthesis' in window)) return;
    const voices = window.speechSynthesis.getVoices();
    if (!voices || voices.length === 0) return;

    const usVoices = voices.filter((v) =>
      /^en[-_]US/i.test(v.lang)
    );
    const pool = usVoices.length > 0 ? usVoices : voices.filter((v) => /^en/i.test(v.lang));
    if (pool.length === 0) return;

    const preferredPatterns = [
      /Google US English/i,
      /Natural/i,
      /Samantha/i,
      /Ava/i,
      /Aria/i
    ];

    for (const pattern of preferredPatterns) {
      const match = pool.find((v) => pattern.test(v.name));
      if (match) {
        state.preferredVoice = match;
        return;
      }
    }

    state.preferredVoice = pool.find((v) => v.default) || pool[0];
  }

  function pronounceWord(wordText) {
    if (!wordText || !('speechSynthesis' in window)) return;
    try {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(wordText);
      utterance.lang = 'en-US';
      utterance.rate = 0.9;
      utterance.pitch = 1.0;

      if (!state.preferredVoice) {
        selectPreferredVoice();
      }
      if (state.preferredVoice) {
        utterance.voice = state.preferredVoice;
      }

      if (dom.hearWordBtn) dom.hearWordBtn.classList.add('speaking');
      if (dom.prereaderHearBtn) dom.prereaderHearBtn.classList.add('speaking');
      const clearSpeaking = () => {
        if (dom.hearWordBtn) dom.hearWordBtn.classList.remove('speaking');
        if (dom.prereaderHearBtn) dom.prereaderHearBtn.classList.remove('speaking');
      };
      utterance.onend = clearSpeaking;
      utterance.onerror = clearSpeaking;

      window.speechSynthesis.speak(utterance);
    } catch (_) {
      if (dom.hearWordBtn) dom.hearWordBtn.classList.remove('speaking');
      if (dom.prereaderHearBtn) dom.prereaderHearBtn.classList.remove('speaking');
    }
  }

  function pronounceActiveItem(item) {
    if (!item) return;
    if (item.isPrereader && item.speakText) {
      pronounceWord(item.speakText);
    } else if (item.word) {
      pronounceWord(item.word);
    }
  }

  // ================= Longest Common Subsequence (LCS) Character Alignment =================
  /**
   * Computes character-level alignment between user input and target word using LCS.
   * Pairs unmatched segments between LCS anchor characters so substitutions align in place,
   * missing letters render as '_', and extra letters render as '·' without shifting matches.
   */
  function computeLcsAlignment(yoursRaw, correctRaw) {
    const u = (yoursRaw || '').trim().toLowerCase();
    const t = (correctRaw || '').trim().toLowerCase();
    const m = u.length;
    const n = t.length;

    // dp[i][j] = length of LCS of u[i..m-1] and t[j..n-1]
    const dp = Array.from({ length: m + 1 }, () => new Uint16Array(n + 1));
    for (let i = m - 1; i >= 0; i--) {
      for (let j = n - 1; j >= 0; j--) {
        if (u[i] === t[j]) {
          dp[i][j] = 1 + dp[i + 1][j + 1];
        } else {
          dp[i][j] = Math.max(dp[i + 1][j], dp[i][j + 1]);
        }
      }
    }

    // Collect LCS anchor index pairs [uIdx, tIdx]
    const anchors = [];
    let i = 0;
    let j = 0;
    while (i < m && j < n) {
      if (u[i] === t[j] && dp[i][j] === 1 + dp[i + 1][j + 1]) {
        anchors.push([i, j]);
        i++;
        j++;
      } else if (dp[i + 1][j] >= dp[i][j + 1]) {
        i++;
      } else {
        j++;
      }
    }
    anchors.push([m, n]);

    const columns = [];
    let prevI = 0;
    let prevJ = 0;

    for (const [anchorI, anchorJ] of anchors) {
      const uGap = u.slice(prevI, anchorI);
      const tGap = t.slice(prevJ, anchorJ);
      const maxGap = Math.max(uGap.length, tGap.length);

      for (let k = 0; k < maxGap; k++) {
        const uChar = k < uGap.length ? uGap[k] : null;
        const tChar = k < tGap.length ? tGap[k] : null;

        if (uChar !== null && tChar !== null) {
          columns.push({
            yoursChar: uChar,
            yoursClass: 'sub',
            correctChar: tChar,
            correctClass: 'correction'
          });
        } else if (uChar === null && tChar !== null) {
          columns.push({
            yoursChar: '_',
            yoursClass: 'missing',
            correctChar: tChar,
            correctClass: 'correction'
          });
        } else if (uChar !== null && tChar === null) {
          columns.push({
            yoursChar: uChar,
            yoursClass: 'extra',
            correctChar: '·',
            correctClass: 'missing'
          });
        }
      }

      if (anchorI < m && anchorJ < n) {
        columns.push({
          yoursChar: u[anchorI],
          yoursClass: 'match',
          correctChar: t[anchorJ],
          correctClass: 'match'
        });
      }

      prevI = anchorI + 1;
      prevJ = anchorJ + 1;
    }

    return columns;
  }

  function renderLcsDiff(yoursRaw, correctRaw) {
    dom.diffYours.innerHTML = '';
    dom.diffCorrect.innerHTML = '';

    const columns = computeLcsAlignment(yoursRaw, correctRaw);
    columns.forEach((col) => {
      const yTile = document.createElement('span');
      yTile.className = `letter-tile ${col.yoursClass}`;
      yTile.textContent = col.yoursChar;
      dom.diffYours.appendChild(yTile);

      const cTile = document.createElement('span');
      cTile.className = `letter-tile ${col.correctClass}`;
      cTile.textContent = col.correctChar;
      dom.diffCorrect.appendChild(cTile);
    });

    dom.diffContainer.hidden = false;
  }

  // ================= Study Aids (?aids=...) =================
  function renderWordAids(wordObj, revealAnswer) {
    if (state.enabledAids.size === 0 || !wordObj) {
      dom.wordAids.hidden = true;
      dom.wordAids.innerHTML = '';
      return;
    }

    const lines = [];
    if (state.enabledAids.has('partofspeech') && wordObj.partOfSpeech) {
      lines.push(`<div class="aid-item"><strong>Part of speech:</strong> ${escapeHtml(wordObj.partOfSpeech)}</div>`);
    }
    if (state.enabledAids.has('phonetic') && wordObj.phonetic) {
      lines.push(`<div class="aid-item"><strong>Phonetic:</strong> ${escapeHtml(wordObj.phonetic)}</div>`);
    }
    if (state.enabledAids.has('definition') && wordObj.definition) {
      lines.push(`<div class="aid-item"><strong>Definition:</strong> ${escapeHtml(wordObj.definition)}</div>`);
    }
    if (state.enabledAids.has('sentence') && wordObj.exampleSentence) {
      const sentence = revealAnswer
        ? wordObj.exampleSentence
        : maskTargetWord(wordObj.exampleSentence, wordObj.word);
      lines.push(`<div class="aid-item"><strong>Sentence:</strong> ${escapeHtml(sentence)}</div>`);
    }
    if (state.enabledAids.has('hints') && Array.isArray(wordObj.hints) && wordObj.hints.length > 0) {
      lines.push(`<div class="aid-item"><strong>Hint:</strong> ${escapeHtml(wordObj.hints.join(' · '))}</div>`);
    }

    if (lines.length === 0) {
      dom.wordAids.hidden = true;
      dom.wordAids.innerHTML = '';
    } else {
      dom.wordAids.innerHTML = lines.join('');
      dom.wordAids.hidden = false;
    }
  }

  function maskTargetWord(sentence, word) {
    if (!sentence || !word) return sentence;
    const escaped = word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    return sentence.replace(new RegExp(escaped, 'gi'), '_____');
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  // ================= Age 4-5 Pre-Reader RSI Generator =================
  function randomChoice(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  function getPrereaderWordsByLength(wordLen) {
    const byWord = new Map();
    const prof = getActiveProfile();
    const sourceBank = prof.ageMode === 'age4_5' ? getWordBankForProfile(prof) : AGE_4_5_WORD_BANK;
    sourceBank.forEach((entry) => {
      if (entry && typeof entry.word === 'string') {
        const clean = entry.word.trim().toLowerCase();
        if (clean.length === wordLen) {
          byWord.set(clean, {
            word: clean,
            difficulty: entry.difficulty || 'easy',
            hints: Array.isArray(entry.hints) ? entry.hints : [],
            isWeekly: Boolean(entry.isWeekly)
          });
        }
      }
    });
    if (wordLen === 3) {
      PREREADER_EXTRA_3_WORDS.forEach((entry) => {
        const clean = entry.word.trim().toLowerCase();
        if (!byWord.has(clean)) {
          byWord.set(clean, entry);
        }
      });
    }
    return Array.from(byWord.values());
  }

  function findPrereaderWordEntry(wordStr, requiredLen) {
    const clean = (wordStr || '').trim().toLowerCase();
    if (!clean) return null;
    if (requiredLen && clean.length !== requiredLen) return null;
    const pool = getPrereaderWordsByLength(clean.length);
    return pool.find((e) => e.word === clean) || null;
  }

  function pickLetterDistractors(targetCh, uppercase, preferLookalikes) {
    const lowerTarget = (targetCh || 'a').toLowerCase();
    const pool = [];
    if (preferLookalikes) {
      PREREADER_LOOKALIKE_GROUPS.forEach((grp) => {
        if (grp.includes(lowerTarget)) {
          grp.forEach((ch) => {
            if (ch !== lowerTarget && !pool.includes(ch)) {
              pool.push(ch);
            }
          });
        }
      });
    }
    if (pool.length < 3) {
      PREREADER_LOOKALIKE_GROUPS.forEach((grp) => {
        if (grp.includes(lowerTarget)) {
          grp.forEach((ch) => {
            if (ch !== lowerTarget && !pool.includes(ch)) {
              pool.push(ch);
            }
          });
        }
      });
      const rest = shuffleArray(
        PREREADER_ALPHABET.toLowerCase()
          .split('')
          .filter((ch) => ch !== lowerTarget && !pool.includes(ch))
      );
      rest.forEach((ch) => pool.push(ch));
    }
    const chosen = pool.slice(0, 3);
    if (chosen.length < 3) {
      const alphaLower = PREREADER_ALPHABET.toLowerCase().split('');
      for (let i = 0; i < alphaLower.length && chosen.length < 3; i++) {
        if (alphaLower[i] !== lowerTarget && !chosen.includes(alphaLower[i])) {
          chosen.push(alphaLower[i]);
        }
      }
    }
    return chosen.slice(0, 3).map((ch) => (uppercase ? ch.toUpperCase() : ch.toLowerCase()));
  }

  function makeCloseWordChoices(word) {
    const target = (word || '').trim().toUpperCase();
    const variants = [target];
    const seen = new Set([target]);
    const indices = [];
    for (let i = 0; i < target.length; i++) {
      indices.push(i);
    }

    for (let attempt = 0; attempt < 40 && variants.length < 4; attempt++) {
      const pos = randomChoice(indices);
      const origCh = target[pos];
      const replPool = PREREADER_VOWELS.includes(origCh)
        ? PREREADER_VOWELS
        : PREREADER_CONSONANTS.split('');
      const newCh = randomChoice(replPool);
      if (newCh === origCh) continue;
      const cand = target.slice(0, pos) + newCh + target.slice(pos + 1);
      if (!seen.has(cand)) {
        seen.add(cand);
        variants.push(cand);
      }
    }

    for (let idxPos = 0; idxPos < indices.length && variants.length < 4; idxPos++) {
      const pos = indices[idxPos];
      for (let aIdx = 0; aIdx < PREREADER_ALPHABET.length && variants.length < 4; aIdx++) {
        const cand = target.slice(0, pos) + PREREADER_ALPHABET[aIdx] + target.slice(pos + 1);
        if (!seen.has(cand)) {
          seen.add(cand);
          variants.push(cand);
        }
      }
    }

    return shuffleArray(variants.slice(0, 4));
  }

  function pickPrereaderWordEntry(wordLen, reviewTarget, usedTargets) {
    const used = usedTargets || new Set();
    if (reviewTarget) {
      const found = findPrereaderWordEntry(reviewTarget, wordLen);
      if (found) return found;
    }
    const bank = getPrereaderWordsByLength(wordLen);
    const prof = getActiveProfile();
    const stats = prof && prof.wordStats ? prof.wordStats : {};
    const unseenWeekly = bank.filter((e) => e.isWeekly && !used.has(e.word) && !stats[e.word]);
    if (unseenWeekly.length > 0) {
      return randomChoice(unseenWeekly);
    }
    const fresh = bank.filter((e) => !used.has(e.word));
    return randomChoice(fresh.length > 0 ? fresh : bank);
  }

  function buildPrereaderItem(tier, bucket, reviewTarget, usedTargets, fmtOverride) {
    const normTier = TIER_POINTS[tier] ? tier : 'easy';
    const used = usedTargets || new Set();
    const pts = TIER_POINTS[normTier] || 10;

    let fmt = fmtOverride || '';
    if (!fmt) {
      if (reviewTarget && reviewTarget.indexOf('letter:') === 0) {
        fmt = normTier !== 'easy' ? 'match_case' : randomChoice(['match_case', 'abc_next']);
      } else if (reviewTarget) {
        const cleanRw = reviewTarget.trim().toLowerCase();
        if (cleanRw.length === 4) {
          fmt = 'match_word_4';
        } else if (normTier === 'medium') {
          fmt = 'match_word';
        } else if (normTier === 'hard') {
          fmt = randomChoice(['spot_close_word', 'missing_vowel_tap']);
        } else if (normTier === 'stretch') {
          fmt = 'missing_letter_tap';
        } else {
          fmt = 'match_word';
        }
      } else {
        const roll = Math.random();
        if (normTier === 'easy') {
          fmt = roll < 0.5 ? 'match_case' : 'abc_next';
        } else if (normTier === 'medium') {
          if (roll < 0.5) {
            fmt = 'match_word';
          } else if (roll < 0.75) {
            fmt = 'abc_missing';
          } else {
            fmt = 'match_case';
          }
        } else if (normTier === 'hard') {
          fmt = roll < 0.6 ? 'spot_close_word' : 'missing_vowel_tap';
        } else {
          fmt = roll < 0.5 ? 'match_word_4' : 'missing_letter_tap';
        }
      }
    }

    if (fmt === 'match_case') {
      const preferTricky = normTier !== 'easy';
      let targetLower = 'a';
      if (reviewTarget && reviewTarget.indexOf('letter:') === 0) {
        const rawCh = reviewTarget.slice(7, 8).toLowerCase();
        targetLower = /^[a-z]$/.test(rawCh)
          ? rawCh
          : randomChoice(PREREADER_ALPHABET.toLowerCase().split(''));
      } else if (preferTricky) {
        const trickyPool = [];
        PREREADER_LOOKALIKE_GROUPS.slice(0, 3).forEach((grp) => {
          grp.forEach((ch) => trickyPool.push(ch));
        });
        const fresh = trickyPool.filter((ch) => !used.has('letter:' + ch));
        targetLower = randomChoice(fresh.length > 0 ? fresh : trickyPool);
      } else {
        const distinctPool = PREREADER_DISTINCT_LETTERS.split('');
        const fresh = distinctPool.filter((ch) => !used.has('letter:' + ch));
        targetLower = randomChoice(
          fresh.length > 0 ? fresh : PREREADER_ALPHABET.toLowerCase().split('')
        );
      }

      const askSmall = Math.random() < 0.5;
      const modelCh = askSmall ? targetLower.toUpperCase() : targetLower.toLowerCase();
      const ansCh = askSmall ? targetLower.toLowerCase() : targetLower.toUpperCase();
      const distractors = pickLetterDistractors(targetLower, !askSmall, preferTricky);
      const choices = shuffleArray([ansCh].concat(distractors));
      const askLine = askSmall ? 'Find small letter:' : 'Find BIG letter:';
      const rule = askSmall
        ? 'Big ' + modelCh + ' matches small ' + ansCh + '.'
        : 'Small ' + modelCh + ' matches BIG ' + ansCh + '.';
      const wordKey = 'letter:' + targetLower;

      return {
        isPrereader: true,
        format: 'match_case',
        tier: normTier,
        bucket: bucket || 'core',
        word: wordKey,
        displayWord: ansCh,
        speakText: 'Letter ' + targetLower.toUpperCase(),
        choices: choices,
        answer: ansCh,
        clueLine: '',
        spacedLine: '',
        modelLine: modelCh,
        askLine: askLine,
        rule: rule,
        points: pts
      };
    }

    if (fmt === 'abc_next' || fmt === 'abc_missing') {
      const idxCandidates = [];
      for (let k = 0; k <= PREREADER_ALPHABET.length - 3; k++) {
        idxCandidates.push(k);
      }
      const offset = fmt === 'abc_next' ? 2 : 1;
      let idx = 0;

      if (reviewTarget && reviewTarget.indexOf('letter:') === 0) {
        const chUp = reviewTarget.slice(7, 8).toUpperCase();
        const pos = PREREADER_ALPHABET.indexOf(chUp);
        if (pos >= 0) {
          idx = Math.max(0, Math.min(PREREADER_ALPHABET.length - 3, pos - offset));
        } else {
          idx = randomChoice(idxCandidates);
        }
      } else {
        const freshIdx = idxCandidates.filter(
          (i) => !used.has('letter:' + PREREADER_ALPHABET[i + offset].toLowerCase())
        );
        idx = randomChoice(freshIdx.length > 0 ? freshIdx : idxCandidates);
      }

      const l1 = PREREADER_ALPHABET[idx];
      const l2 = PREREADER_ALPHABET[idx + 1];
      const l3 = PREREADER_ALPHABET[idx + 2];
      const ansCh = fmt === 'abc_next' ? l3 : l2;
      const seqLine = fmt === 'abc_next' ? l1 + '  ' + l2 + '  _' : l1 + '  _  ' + l3;
      const askLine = fmt === 'abc_next' ? 'What letter comes next?' : 'Missing letter:';
      const rule = fmt === 'abc_next'
        ? 'In the ABCs: ' + l1 + ', ' + l2 + ', ' + l3 + '.'
        : 'Between ' + l1 + ' and ' + l3 + ' comes ' + l2 + '.';
      const speakText = fmt === 'abc_next'
        ? l1 + ', ' + l2 + ', what letter comes next?'
        : l1 + ', blank, ' + l3 + '. What letter is missing?';

      const distractors = pickLetterDistractors(ansCh, true, false);
      const choices = shuffleArray([ansCh].concat(distractors));
      const wordKey = 'letter:' + ansCh.toLowerCase();

      return {
        isPrereader: true,
        format: fmt,
        tier: normTier,
        bucket: bucket || 'core',
        word: wordKey,
        displayWord: ansCh,
        speakText: speakText,
        choices: choices,
        answer: ansCh,
        clueLine: '',
        spacedLine: '',
        modelLine: seqLine,
        askLine: askLine,
        rule: rule,
        points: pts
      };
    }

    if (fmt === 'match_word') {
      const entry = pickPrereaderWordEntry(3, reviewTarget, used);
      const targetWord = entry.word;
      const targetUp = targetWord.toUpperCase();
      const allThree = getPrereaderWordsByLength(3)
        .map((e) => e.word.toUpperCase())
        .filter((w) => w !== targetUp);
      const distinctFirst = allThree.filter((w) => w[0] !== targetUp[0]);
      const pool = distinctFirst.length >= 3 ? distinctFirst : allThree;
      const distractors = shuffleArray(pool).slice(0, 3);
      const choices = shuffleArray([targetUp].concat(distractors));

      return {
        isPrereader: true,
        format: 'match_word',
        tier: normTier,
        bucket: bucket || 'core',
        word: targetWord,
        displayWord: targetUp,
        speakText: targetWord,
        choices: choices,
        answer: targetUp,
        clueLine: '',
        spacedLine: '',
        modelLine: targetUp,
        askLine: 'Tap the SAME word:',
        rule: 'Match all 3 letters: ' + targetUp + '.',
        points: pts
      };
    }

    if (fmt === 'spot_close_word' || fmt === 'match_word_4') {
      const wordLen = fmt === 'match_word_4' ? 4 : 3;
      const entry = pickPrereaderWordEntry(wordLen, reviewTarget, used);
      const targetWord = entry.word;
      const targetUp = targetWord.toUpperCase();
      const choices = makeCloseWordChoices(targetUp);
      const askLine = fmt === 'match_word_4' ? 'Tap the SAME word:' : 'Tap the exact match:';

      return {
        isPrereader: true,
        format: fmt,
        tier: normTier,
        bucket: bucket || 'core',
        word: targetWord,
        displayWord: targetUp,
        speakText: targetWord,
        choices: choices,
        answer: targetUp,
        clueLine: '',
        spacedLine: '',
        modelLine: targetUp,
        askLine: askLine,
        rule: 'Check every letter in ' + targetUp + '.',
        points: pts
      };
    }

    // missing_vowel_tap (hard) or missing_letter_tap (stretch)
    const entry = pickPrereaderWordEntry(3, reviewTarget, used);
    const targetWord = entry.word;
    const wUp = targetWord.toUpperCase();
    const targetVowel = wUp[1];
    const otherVowels = PREREADER_VOWELS.filter((v) => v !== targetVowel);

    let distractors;
    let clueLine = '';
    let spacedLine = '';
    if (fmt === 'missing_letter_tap') {
      const preferred = ['A', 'O', 'I', 'U'].filter((v) => v !== targetVowel);
      if (preferred.length >= 3) {
        distractors = preferred.slice(0, 3);
      } else {
        const extra = otherVowels.filter((v) => !preferred.includes(v));
        distractors = preferred.concat(extra).slice(0, 3);
      }
      clueLine = AGE4_WORD_LABELS[targetWord] || '3-letter word';
    } else {
      distractors = shuffleArray(otherVowels).slice(0, 3);
      spacedLine = wUp.split('').join(' ');
    }

    const choices = shuffleArray([targetVowel].concat(distractors.slice(0, 3)));
    const modelPattern = wUp[0] + ' _ ' + wUp[2];
    const rule = (Array.isArray(entry.hints) && entry.hints[0])
      ? entry.hints[0]
      : wUp + ' has ' + targetVowel + ' in the middle.';

    return {
      isPrereader: true,
      format: fmt,
      tier: normTier,
      bucket: bucket || 'core',
      word: targetWord,
      displayWord: wUp,
      speakText: targetWord,
      choices: choices,
      answer: targetVowel,
      clueLine: clueLine,
      spacedLine: spacedLine,
      modelLine: modelPattern,
      askLine: 'Tap the missing letter:',
      rule: rule,
      points: pts
    };
  }

  function isValidPrereaderTarget(key) {
    if (!key) return false;
    if (key.indexOf('letter:') === 0) {
      return /^letter:[a-z]$/.test(key);
    }
    return Boolean(findPrereaderWordEntry(key, 3) || findPrereaderWordEntry(key, 4));
  }

  function pickPrereaderRoundItems(tier, count) {
    const prof = getActiveProfile();
    const stats = prof.wordStats && typeof prof.wordStats === 'object' ? prof.wordStats : {};
    const now = Date.now();
    const masteredSet = new Set();
    const dueKeys = [];

    Object.keys(stats).forEach((k) => {
      const st = stats[k];
      if (!st) return;
      if (st.box >= 1) masteredSet.add(k);
      if (isValidPrereaderTarget(k) && (st.box === 0 || (typeof st.nextReviewAt === 'number' && st.nextReviewAt <= now))) {
        dueKeys.push({ key: k, box: st.box || 0, nextReviewAt: st.nextReviewAt || 0 });
      }
    });

    dueKeys.sort((a, b) => {
      if (a.box === 0 && b.box !== 0) return -1;
      if (a.box !== 0 && b.box === 0) return 1;
      return a.nextReviewAt - b.nextReviewAt;
    });

    const items = [];
    const seenTargets = new Set();
    const reviewCap = Math.min(4, Math.round(count * 0.4), dueKeys.length);

    for (let i = 0; i < dueKeys.length && items.length < reviewCap; i++) {
      const target = dueKeys[i].key;
      if (seenTargets.has(target)) continue;
      const usedTargets = new Set(masteredSet);
      seenTargets.forEach((s) => usedTargets.add(s));
      const item = buildPrereaderItem(tier, 'review', target, usedTargets);
      seenTargets.add(item.word);
      items.push(item);
    }

    const curTierIdx = TIER_ORDER.indexOf(tier);
    const hasNextTier = curTierIdx >= 0 && curTierIdx < TIER_ORDER.length - 1;
    const stretchCap = hasNextTier ? Math.min(2, Math.max(0, count - items.length)) : 0;
    const coreTargetTotal = count - stretchCap;

    while (items.length < coreTargetTotal) {
      const usedTargets = new Set(masteredSet);
      seenTargets.forEach((s) => usedTargets.add(s));
      const item = buildPrereaderItem(tier, 'core', null, usedTargets);
      seenTargets.add(item.word);
      items.push(item);
    }

    if (stretchCap > 0) {
      const nextTier = TIER_ORDER[curTierIdx + 1];
      while (items.length < count) {
        const usedTargets = new Set(masteredSet);
        seenTargets.forEach((s) => usedTargets.add(s));
        const item = buildPrereaderItem(nextTier, 'stretch', null, usedTargets);
        seenTargets.add(item.word);
        items.push(item);
      }
    }

    return shuffleArray(items);
  }

  function renderPrereaderPrompt(item) {
    if (!dom.prereaderPrompt || !dom.prereaderChoices) return;
    dom.prereaderPrompt.innerHTML = '';

    if (item.clueLine) {
      const clueEl = document.createElement('div');
      clueEl.className = 'prereader-clue';
      clueEl.textContent = item.clueLine;
      dom.prereaderPrompt.appendChild(clueEl);
    }

    if (item.spacedLine) {
      const spacedEl = document.createElement('div');
      spacedEl.className = 'prereader-spaced';
      spacedEl.textContent = item.spacedLine;
      dom.prereaderPrompt.appendChild(spacedEl);
    }

    const modelEl = document.createElement('div');
    modelEl.className = 'prereader-model';
    modelEl.textContent = item.modelLine;
    dom.prereaderPrompt.appendChild(modelEl);

    const askEl = document.createElement('div');
    askEl.className = 'prereader-ask';
    askEl.textContent = item.askLine;
    dom.prereaderPrompt.appendChild(askEl);

    dom.prereaderChoices.innerHTML = '';
    item.choices.forEach((choiceVal) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'prereader-choice-btn';
      btn.dataset.choice = choiceVal;
      btn.textContent = choiceVal;
      btn.addEventListener('click', () => {
        handlePrereaderChoice(choiceVal, btn);
      });
      dom.prereaderChoices.appendChild(btn);
    });
  }

  function handlePrereaderChoice(chosenValue, chosenBtn) {
    if (state.submitted) return;
    const currentItem = state.roundWords[state.currentIndex];
    if (!currentItem || !currentItem.isPrereader) return;

    state.submitted = true;
    const isCorrect = chosenValue === currentItem.answer;

    if (dom.prereaderChoices) {
      const buttons = Array.from(dom.prereaderChoices.querySelectorAll('.prereader-choice-btn'));
      buttons.forEach((btn) => {
        btn.disabled = true;
        if (btn.dataset.choice === currentItem.answer) {
          btn.classList.add('is-correct');
        }
      });
      if (!isCorrect && chosenBtn) {
        chosenBtn.classList.add('is-wrong');
      }
    }

    dom.feedbackArea.hidden = false;
    dom.feedbackBanner.classList.toggle('is-correct', isCorrect);
    dom.feedbackBanner.classList.toggle('is-wrong', !isCorrect);
    dom.diffContainer.hidden = true;

    if (isCorrect) {
      const basePts = currentItem.points || TIER_POINTS[state.tier] || 10;
      const streakBonus = Math.min(state.streak * 2, 10);
      const earned = basePts + streakBonus;

      state.streak += 1;
      state.score += earned;
      state.roundScore += earned;
      recordWordResult(currentItem.word, true);
      updateTopBar();

      dom.feedbackText.textContent =
        streakBonus > 0
          ? '✓ Correct! +' + earned + ' pts (+' + streakBonus + ' streak)'
          : '✓ Correct! +' + basePts + ' pts';
    } else {
      state.streak = 0;
      recordWordResult(currentItem.word, false);
      updateTopBar();

      state.missedInRound.push({
        wordObj: currentItem,
        attempt: chosenValue
      });

      dom.feedbackText.textContent = '✗ Not quite — ' + currentItem.rule;
    }

    if (dom.nextBtn) {
      dom.nextBtn.focus();
    }
  }

  // ================= Round & Word Selection =================
  function shuffleArray(items) {
    const arr = [...items];
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  function sortCoreCandidates(list, stats, usedSet) {
    const unseenWeekly = [];
    const unseenBase = [];
    const boxZero = [];
    const masteredFresh = [];

    shuffleArray(list).forEach((w) => {
      const key = w.word.toLowerCase();
      const st = stats[key];
      if (!st) {
        if (w.isCustomWord || w.isWeekly) unseenWeekly.push(w);
        else unseenBase.push(w);
      } else if (st.box === 0) {
        boxZero.push(w);
      } else if (!usedSet.has(w.word)) {
        masteredFresh.push(w);
      }
    });

    masteredFresh.sort((a, b) => {
      const sa = stats[a.word.toLowerCase()];
      const sb = stats[b.word.toLowerCase()];
      const la = sa && typeof sa.lastSeen === 'number' ? sa.lastSeen : 0;
      const lb = sb && typeof sb.lastSeen === 'number' ? sb.lastSeen : 0;
      return la - lb;
    });

    return unseenWeekly.concat(unseenBase, boxZero, masteredFresh);
  }

  function pickRoundWordsForTier(tier, count) {
    const bank = getActiveWordBank();
    const prof = getActiveProfile();
    const stats = prof.wordStats && typeof prof.wordStats === 'object' ? prof.wordStats : {};
    const now = Date.now();
    const curTierIdx = TIER_ORDER.indexOf(tier);
    const tierPool = bank.filter((w) => w.difficulty === tier);
    const usedSet = state.usedWordsByTier[tier] || new Set();
    const pickedKeys = new Set();

    // 1. Review bucket (up to 4): box === 0 first, then overdue nextReviewAt <= now
    const dueCandidates = bank.filter((w) => {
      const key = w.word.toLowerCase();
      const wTierIdx = TIER_ORDER.indexOf(w.difficulty);
      if (!w.isCustomWord && curTierIdx >= 0 && wTierIdx > curTierIdx) return false;
      return isWordDue(prof, key, now);
    });
    dueCandidates.sort((a, b) => {
      const sa = stats[a.word.toLowerCase()];
      const sb = stats[b.word.toLowerCase()];
      const aZero = sa && sa.box === 0 ? 0 : 1;
      const bZero = sb && sb.box === 0 ? 0 : 1;
      if (aZero !== bZero) return aZero - bZero;
      const aCur = a.difficulty === tier ? 0 : 1;
      const bCur = b.difficulty === tier ? 0 : 1;
      if (aCur !== bCur) return aCur - bCur;
      const na = sa && typeof sa.nextReviewAt === 'number' ? sa.nextReviewAt : 0;
      const nb = sb && typeof sb.nextReviewAt === 'number' ? sb.nextReviewAt : 0;
      return na - nb;
    });

    const reviewCap = Math.min(4, count);
    const reviewPick = dueCandidates.slice(0, reviewCap).map((w) => {
      pickedKeys.add(w.word.toLowerCase());
      return Object.assign({}, w, { bucket: 'review' });
    });

    // 2. Stretch bucket (up to 2 from next tier up, unless already at stretch)
    const stretchPick = [];
    if (curTierIdx >= 0 && curTierIdx < TIER_ORDER.length - 1) {
      const nextTier = TIER_ORDER[curTierIdx + 1];
      const stretchPool = bank.filter(
        (w) => w.difficulty === nextTier && !pickedKeys.has(w.word.toLowerCase())
      );
      const stretchCap = Math.min(2, Math.max(0, count - reviewPick.length));
      const orderedStretch = sortCoreCandidates(stretchPool, stats, new Set());
      const stretchSource = orderedStretch.length >= stretchCap
        ? orderedStretch
        : orderedStretch.concat(shuffleArray(stretchPool.filter((w) => !orderedStretch.includes(w))));
      stretchSource.slice(0, stretchCap).forEach((w) => {
        pickedKeys.add(w.word.toLowerCase());
        stretchPick.push(Object.assign({}, w, { bucket: 'stretch' }));
      });
    }

    // 3. Core bucket (remaining slots from active tier, weekly unseen first)
    const coreNeeded = Math.max(0, count - reviewPick.length - stretchPick.length);
    const remainingTier = tierPool.filter((w) => !pickedKeys.has(w.word.toLowerCase()));
    let coreOrdered = sortCoreCandidates(remainingTier, stats, usedSet);

    if (coreOrdered.length < coreNeeded) {
      usedSet.clear();
      const extraTier = shuffleArray(remainingTier.filter((w) => !coreOrdered.includes(w)));
      coreOrdered = coreOrdered.concat(extraTier);
    }
    if (coreOrdered.length < coreNeeded) {
      const extraBank = shuffleArray(
        bank.filter((w) => !pickedKeys.has(w.word.toLowerCase()) && !coreOrdered.includes(w))
      );
      coreOrdered = coreOrdered.concat(extraBank);
    }

    const corePick = coreOrdered.slice(0, coreNeeded).map((w) => {
      pickedKeys.add(w.word.toLowerCase());
      usedSet.add(w.word);
      return Object.assign({}, w, { bucket: 'core' });
    });

    return shuffleArray(reviewPick.concat(corePick, stretchPick));
  }

  function updateTopBar() {
    const totalInRound = state.roundWords.length || ROUND_LENGTH;
    const currentNum = Math.min(state.currentIndex + 1, totalInRound);
    const prof = getActiveProfile();
    const stats = prof.wordStats && typeof prof.wordStats === 'object' ? prof.wordStats : {};
    const prereaderActive = isPrereaderMode();
    const bank = getActiveWordBank();
    const totalMastered = prereaderActive
      ? Object.keys(stats).filter((k) => stats[k] && stats[k].box >= 1).length
      : bank.filter((w) => isWordMastered(prof, w.word)).length;

    if (dom.profileSwitcherBtn) {
      dom.profileSwitcherBtn.textContent = prof.avatar + ' ' + prof.name + ' ▾';
    }

    dom.statusReadout.textContent = `Score: ${state.score} · ★ ${totalMastered} Mastered · ${currentNum}/${totalInRound}`;

    if (dom.age4ModePill) {
      dom.age4ModePill.hidden = state.ageMode !== 'age4_5';
    }
    if (dom.age4SubmodeButtons) {
      dom.age4SubmodeButtons.forEach((btn) => {
        btn.classList.toggle('active', btn.dataset.submode === state.age4SubMode);
      });
    }

    dom.tierButtons.forEach((btn) => {
      const t = btn.dataset.tier;
      const isMatch = t === state.tier;
      btn.classList.toggle('active', isMatch);
      btn.setAttribute('aria-selected', isMatch ? 'true' : 'false');
      const baseLabel = TIER_LABELS[t] || t;
      if (prereaderActive) {
        btn.textContent = baseLabel;
      } else {
        const tierWords = bank.filter((w) => w.difficulty === t);
        const tierMastered = tierWords.filter((w) => isWordMastered(prof, w.word)).length;
        btn.textContent = tierMastered > 0 ? `${baseLabel} (${tierMastered}/${tierWords.length})` : baseLabel;
      }
    });
  }

  function pickCustomFocusRound(prof, count) {
    const p = prof || getActiveProfile();
    const stats = p.wordStats && typeof p.wordStats === 'object' ? p.wordStats : {};
    const now = Date.now();
    const customList = Array.isArray(p.customWords) ? p.customWords : [];
    const entries = [];
    const seen = new Set();

    customList.forEach((w) => {
      const clean = String(w || '').trim().toLowerCase();
      if (!clean || seen.has(clean)) return;
      seen.add(clean);
      const entry = buildCustomWordEntry(clean, p);
      if (entry) {
        entries.push(Object.assign({}, entry, { bucket: 'custom' }));
      }
    });

    const boxZero = [];
    const dueOther = [];
    const fresh = [];
    const mastered = [];

    shuffleArray(entries).forEach((entry) => {
      const st = stats[entry.word];
      if (!st) {
        fresh.push(entry);
      } else if (st.box === 0) {
        boxZero.push(entry);
      } else if (typeof st.nextReviewAt === 'number' && st.nextReviewAt <= now) {
        dueOther.push(entry);
      } else {
        mastered.push(entry);
      }
    });

    dueOther.sort((a, b) => {
      const sa = stats[a.word];
      const sb = stats[b.word];
      const na = sa && typeof sa.nextReviewAt === 'number' ? sa.nextReviewAt : 0;
      const nb = sb && typeof sb.nextReviewAt === 'number' ? sb.nextReviewAt : 0;
      return na - nb;
    });

    mastered.sort((a, b) => {
      const sa = stats[a.word];
      const sb = stats[b.word];
      const la = sa && typeof sa.lastSeen === 'number' ? sa.lastSeen : 0;
      const lb = sb && typeof sb.lastSeen === 'number' ? sb.lastSeen : 0;
      return la - lb;
    });

    const ordered = boxZero.concat(dueOther, fresh, mastered);
    const cap = typeof count === 'number' && count > 0 ? count : ROUND_LENGTH;
    return shuffleArray(ordered.slice(0, cap));
  }

  function startRound(customWordList) {
    const prof = getActiveProfile();
    if (Array.isArray(customWordList) && customWordList.length > 0) {
      state.roundWords = [...customWordList];
    } else if (prof && prof.focusCustomOnly && Array.isArray(prof.customWords) && prof.customWords.length > 0) {
      state.roundWords = pickCustomFocusRound(prof, ROUND_LENGTH);
    } else if (isPrereaderMode()) {
      state.roundWords = pickPrereaderRoundItems(state.tier, ROUND_LENGTH);
    } else {
      state.roundWords = pickRoundWordsForTier(state.tier, ROUND_LENGTH);
    }
    state.currentIndex = 0;
    state.roundScore = 0;
    state.missedInRound = [];
    state.submitted = false;

    dom.summaryStage.hidden = true;
    dom.practiceStage.hidden = false;

    presentCurrentWord();
  }

  function presentCurrentWord() {
    const currentWord = state.roundWords[state.currentIndex];
    if (!currentWord) {
      showRoundSummary();
      return;
    }

    state.submitted = false;
    dom.feedbackArea.hidden = true;
    dom.diffContainer.hidden = true;

    if (currentWord.isPrereader && isPrereaderMode()) {
      if (dom.prereaderStage) dom.prereaderStage.hidden = false;
      if (dom.spellForm) dom.spellForm.hidden = true;
      if (dom.wordAids) dom.wordAids.hidden = true;
      if (dom.touchKb) dom.touchKb.hidden = true;

      renderPrereaderPrompt(currentWord);
      updateTopBar();
      pronounceActiveItem(currentWord);
      return;
    }

    if (dom.prereaderStage) dom.prereaderStage.hidden = true;
    if (dom.spellForm) dom.spellForm.hidden = false;
    dom.spellInput.disabled = false;
    dom.spellInput.value = '';
    dom.checkBtn.disabled = false;
    if (dom.touchKb) {
      dom.touchKb.hidden = false;
    }

    updateTopBar();
    renderWordAids(currentWord, false);

    if (!isCoarsePointerDevice()) {
      dom.spellInput.focus();
    }
    pronounceWord(currentWord.word);
  }

  function handleSubmission() {
    if (state.submitted) return;
    const currentWord = state.roundWords[state.currentIndex];
    if (!currentWord) return;

    const rawAttempt = dom.spellInput.value.trim();
    if (!rawAttempt) {
      if (!isCoarsePointerDevice()) {
        dom.spellInput.focus();
      }
      return;
    }

    state.submitted = true;
    dom.spellInput.disabled = true;
    dom.checkBtn.disabled = true;
    if (dom.touchKb) {
      dom.touchKb.hidden = true;
    }

    const isCorrect = rawAttempt.toLowerCase() === currentWord.word.toLowerCase();
    dom.feedbackArea.hidden = false;
    dom.feedbackBanner.classList.toggle('is-correct', isCorrect);
    dom.feedbackBanner.classList.toggle('is-wrong', !isCorrect);

    renderWordAids(currentWord, true);

    if (isCorrect) {
      const basePts = currentWord.points || TIER_POINTS[state.tier] || 10;
      const streakBonus = Math.min(state.streak * 2, 10);
      const earned = basePts + streakBonus;

      state.streak += 1;
      state.score += earned;
      state.roundScore += earned;
      recordWordResult(currentWord.word, true);
      updateTopBar();

      dom.feedbackText.textContent =
        streakBonus > 0
          ? `✓ Correct! +${earned} pts (+${streakBonus} streak)`
          : `✓ Correct! +${basePts} pts`;
      dom.diffContainer.hidden = true;
    } else {
      state.streak = 0;
      recordWordResult(currentWord.word, false);
      updateTopBar();

      state.missedInRound.push({
        wordObj: currentWord,
        attempt: rawAttempt
      });

      dom.feedbackText.textContent = '✗ Not quite';
      renderLcsDiff(rawAttempt, currentWord.word);
    }

    dom.nextBtn.focus();
  }

  function advanceWord() {
    if (!state.submitted) return;
    if (state.currentIndex + 1 < state.roundWords.length) {
      state.currentIndex += 1;
      presentCurrentWord();
    } else {
      showRoundSummary();
    }
  }

  function showRoundSummary() {
    dom.practiceStage.hidden = true;
    dom.summaryStage.hidden = false;

    const totalWords = state.roundWords.length || ROUND_LENGTH;
    const correctCount = totalWords - state.missedInRound.length;
    const accuracyPct = Math.round((correctCount / totalWords) * 100);

    // Auto-advance tier if child achieved >= 80% accuracy on a full round
    const prereaderActive = isPrereaderMode();
    const bank = getActiveWordBank();
    const prof = getActiveProfile();
    const tierWords = bank.filter((w) => w.difficulty === state.tier);
    const tierMastered = tierWords.filter((w) => isWordMastered(prof, w.word)).length;
    const curTierIdx = TIER_ORDER.indexOf(state.tier);
    const meetsMasteryGate = prereaderActive
      ? true
      : tierMastered >= Math.ceil(tierWords.length * 0.5);

    const isCustomFocus = Boolean(prof && prof.focusCustomOnly && Array.isArray(prof.customWords) && prof.customWords.length > 0);
    if (
      !isCustomFocus &&
      totalWords >= 8 &&
      accuracyPct >= 80 &&
      meetsMasteryGate &&
      curTierIdx >= 0 &&
      curTierIdx < TIER_ORDER.length - 1
    ) {
      const nextTier = TIER_ORDER[curTierIdx + 1];
      state.tier = nextTier;
      savePersistedState();
      updateTopBar();
      if (dom.summaryTitle) {
        const suffix = prereaderActive ? 'Letters & Words!' : 'Words!';
        dom.summaryTitle.textContent = `🚀 Level Up! Next: ${TIER_LABELS[nextTier]} ${suffix}`;
      }
    } else if (dom.summaryTitle) {
      dom.summaryTitle.textContent = accuracyPct >= 80 ? 'Awesome Round! 🎉' : 'Round Summary';
    }

    dom.summaryScore.textContent = `${state.score} (+${state.roundScore})`;
    dom.summaryCorrect.textContent = `${correctCount} / ${totalWords}`;
    dom.summaryAccuracy.textContent = `${accuracyPct}%`;

    dom.reviewList.innerHTML = '';
    if (state.missedInRound.length === 0) {
      dom.reviewEmpty.hidden = false;
      dom.practiceMissedBtn.disabled = true;
    } else {
      dom.reviewEmpty.hidden = true;
      dom.practiceMissedBtn.disabled = false;

      state.missedInRound.forEach(({ wordObj, attempt }) => {
        const displayLabel = wordObj.isPrereader
          ? (wordObj.displayWord || wordObj.word)
          : wordObj.word;
        const li = document.createElement('li');
        li.className = 'review-item';
        li.tabIndex = 0;
        li.setAttribute('role', 'button');
        li.setAttribute('aria-label', `Hear ${displayLabel}`);

        const wordSpan = document.createElement('span');
        wordSpan.className = 'review-word';
        wordSpan.textContent = wordObj.isPrereader
          ? `🔊 ${displayLabel} (${wordObj.modelLine})`
          : `🔊 ${displayLabel}`;

        const attemptSpan = document.createElement('span');
        attemptSpan.className = 'review-attempt';
        attemptSpan.textContent = `yours: ${attempt}`;

        li.appendChild(wordSpan);
        li.appendChild(attemptSpan);

        const triggerSpeak = () => pronounceActiveItem(wordObj);
        li.addEventListener('click', triggerSpeak);
        li.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            triggerSpeak();
          }
        });

        dom.reviewList.appendChild(li);
      });
    }

    dom.nextRoundBtn.focus();
  }

  // ================= Built-in 3-Row QWERTY Touch Keyboard =================
  function isCoarsePointerDevice() {
    return Boolean(
      ('ontouchstart' in window) ||
      (navigator.maxTouchPoints && navigator.maxTouchPoints > 0) ||
      (window.matchMedia && window.matchMedia('(pointer: coarse)').matches)
    );
  }

  function initTouchKeyboard() {
    if (!dom.touchKb) return;
    dom.touchKb.innerHTML = '';

    // Prevent mobile/tablet OS soft keyboard from popping up over the stage
    if (isCoarsePointerDevice() && dom.spellInput) {
      dom.spellInput.setAttribute('inputmode', 'none');
      dom.spellInput.setAttribute('readonly', 'readonly');
    }

    const rows = [
      ['q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p'],
      ['a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l'],
      ['BACKSPACE', 'z', 'x', 'c', 'v', 'b', 'n', 'm', 'ENTER']
    ];

    rows.forEach((rowKeys) => {
      const rowEl = document.createElement('div');
      rowEl.className = 'sb-kb-row';

      rowKeys.forEach((key) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'sb-key';
        btn.dataset.key = key;

        if (key === 'BACKSPACE') {
          btn.classList.add('sb-key-wide');
          btn.textContent = '⌫ Del';
          btn.setAttribute('aria-label', 'Backspace');
        } else if (key === 'ENTER') {
          btn.classList.add('sb-key-wide', 'sb-key-enter');
          btn.textContent = '↵ Check';
          btn.setAttribute('aria-label', 'Submit spelling');
        } else {
          btn.textContent = key.toUpperCase();
        }

        let lastTap = 0;
        const handleTap = (e) => {
          e.preventDefault();
          const now = Date.now();
          if (now - lastTap < 60) return;
          lastTap = now;

          btn.classList.add('pressed');
          setTimeout(() => btn.classList.remove('pressed'), 100);

          if (key === 'BACKSPACE') {
            if (!state.submitted && !dom.spellInput.disabled) {
              dom.spellInput.value = dom.spellInput.value.slice(0, -1);
            }
          } else if (key === 'ENTER') {
            if (!state.submitted) {
              handleSubmission();
            } else {
              advanceWord();
            }
          } else if (!state.submitted && !dom.spellInput.disabled) {
            dom.spellInput.value += key;
          }
        };

        btn.addEventListener('touchstart', handleTap, { passive: false });
        btn.addEventListener('mousedown', handleTap);
        rowEl.appendChild(btn);
      });

      dom.touchKb.appendChild(rowEl);
    });
  }

  // ================= Profiles Modal & Switching =================
  function clearSessionUsedWords() {
    Object.keys(state.usedWordsByTier).forEach((t) => {
      if (state.usedWordsByTier[t] && typeof state.usedWordsByTier[t].clear === 'function') {
        state.usedWordsByTier[t].clear();
      }
    });
  }

  function countProfileSrsSummary(prof, nowTs) {
    const now = typeof nowTs === 'number' ? nowTs : Date.now();
    const stats = prof.wordStats && typeof prof.wordStats === 'object' ? prof.wordStats : {};
    const bank = getWordBankForProfile(prof);
    const weeklyCount = getWeeklyWordsForProfile(prof).length;

    let dueCount = 0;
    Object.keys(stats).forEach((k) => {
      const st = stats[k];
      if (!st) return;
      if (st.box === 0 || (typeof st.nextReviewAt === 'number' && st.nextReviewAt <= now)) {
        dueCount += 1;
      }
    });

    const masteredCount = prof.ageMode === 'age4_5'
      ? Object.keys(stats).filter((k) => stats[k] && stats[k].box >= 1).length
      : bank.filter((w) => isWordMastered(prof, w.word)).length;

    return {
      dueCount: dueCount,
      masteredCount: masteredCount,
      weeklyCount: weeklyCount
    };
  }

  function switchProfile(profileId) {
    const target = state.profiles.find((p) => p.id === profileId);
    if (!target) return;
    if (target.id === state.activeProfileId) {
      closeProfileModal();
      return;
    }
    syncActiveProfileFromState();
    state.activeProfileId = target.id;
    syncStateFromActiveProfile();
    clearSessionUsedWords();
    state.packsDirtyInModal = false;
    savePersistedState();
    closeProfileModal();
    startRound();
  }

  function deleteProfile(profileId) {
    if (state.profiles.length <= 1) return;
    const idx = state.profiles.findIndex((p) => p.id === profileId);
    if (idx < 0) return;
    const wasActive = state.profiles[idx].id === state.activeProfileId;
    state.profiles.splice(idx, 1);

    if (wasActive) {
      state.activeProfileId = state.profiles[0].id;
      syncStateFromActiveProfile();
      clearSessionUsedWords();
      savePersistedState();
      renderProfileModal();
      startRound();
    } else {
      savePersistedState();
      renderProfileModal();
    }
  }

  function createProfile(nameRaw, avatarRaw, ageModeRaw) {
    const cleanName = (nameRaw || '').trim().slice(0, 24);
    if (!cleanName) return;
    const ageMode = ageModeRaw === 'age4_5' ? 'age4_5' : 'age8_9';
    const avatar = (avatarRaw || '').trim() || (ageMode === 'age4_5' ? '👧' : '👦');
    const allPackIds = (Array.isArray(state.weeklyPacks) ? state.weeklyPacks : [])
      .map((p) => p.id)
      .filter(Boolean);

    syncActiveProfileFromState();

    const newProfile = {
      id: 'p_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
      name: cleanName,
      avatar: avatar,
      ageMode: ageMode,
      age4SubMode: 'prereader',
      tier: 'easy',
      score: 0,
      streak: 0,
      wordStats: {},
      enabledPacks: allPackIds.slice(),
      knownPacks: allPackIds.slice(),
      customWords: [],
      focusCustomOnly: false
    };

    state.profiles.push(newProfile);
    state.activeProfileId = newProfile.id;
    syncStateFromActiveProfile();
    clearSessionUsedWords();
    state.packsDirtyInModal = false;
    savePersistedState();
    closeProfileModal();
    startRound();
  }

  function toggleProfileWeeklyPack(packId, enabled) {
    const prof = getActiveProfile();
    if (!Array.isArray(prof.enabledPacks)) prof.enabledPacks = [];
    if (!Array.isArray(prof.knownPacks)) prof.knownPacks = [];
    if (!prof.knownPacks.includes(packId)) {
      prof.knownPacks.push(packId);
    }
    if (enabled) {
      if (!prof.enabledPacks.includes(packId)) {
        prof.enabledPacks.push(packId);
      }
    } else {
      prof.enabledPacks = prof.enabledPacks.filter((id) => id !== packId);
    }
    state.packsDirtyInModal = true;
    savePersistedState();
    updateTopBar();
    renderProfileModal();
  }

  function addCustomWordsToProfile(rawText) {
    const words = parseCustomWordsInput(rawText);
    if (words.length === 0) return 0;
    const prof = getActiveProfile();
    if (!Array.isArray(prof.customWords)) prof.customWords = [];
    if (!prof.wordStats || typeof prof.wordStats !== 'object') prof.wordStats = {};

    const existing = new Set(prof.customWords.map((w) => w.toLowerCase()));
    let addedCount = 0;
    words.forEach((w) => {
      if (!existing.has(w)) {
        existing.add(w);
        prof.customWords.push(w);
        addedCount += 1;
      }
      if (!prof.wordStats[w]) {
        prof.wordStats[w] = {
          box: 0,
          attempts: 0,
          correct: 0,
          streak: 0,
          lastSeen: 0,
          nextReviewAt: 0
        };
      }
    });

    savePersistedState();
    updateTopBar();
    renderProfileModal();
    if (prof.focusCustomOnly || state.roundWords.length === 0) {
      startRound();
    } else {
      state.packsDirtyInModal = true;
    }
    return addedCount;
  }

  function removeCustomWordFromProfile(word) {
    const clean = (word || '').trim().toLowerCase();
    if (!clean) return;
    const prof = getActiveProfile();
    if (!Array.isArray(prof.customWords)) prof.customWords = [];
    const prevLen = prof.customWords.length;
    prof.customWords = prof.customWords.filter((w) => w.toLowerCase() !== clean);
    if (prof.customWords.length === prevLen) return;

    const wasFocused = Boolean(prof.focusCustomOnly);
    if (prof.customWords.length === 0) {
      prof.focusCustomOnly = false;
    }
    savePersistedState();
    updateTopBar();
    renderProfileModal();
    if (wasFocused) {
      startRound();
    } else {
      state.packsDirtyInModal = true;
    }
  }

  function clearCustomWordsFromProfile() {
    const prof = getActiveProfile();
    const hadWords = Array.isArray(prof.customWords) && prof.customWords.length > 0;
    const wasFocused = Boolean(prof.focusCustomOnly);
    prof.customWords = [];
    prof.focusCustomOnly = false;
    if (!hadWords && !wasFocused) return;
    savePersistedState();
    updateTopBar();
    renderProfileModal();
    if (wasFocused) {
      startRound();
    } else {
      state.packsDirtyInModal = true;
    }
  }

  function toggleFocusCustomOnly() {
    const prof = getActiveProfile();
    const list = Array.isArray(prof.customWords) ? prof.customWords : [];
    if (list.length === 0) {
      prof.focusCustomOnly = false;
      savePersistedState();
      renderProfileModal();
      if (dom.customWordsInput) {
        dom.customWordsInput.focus();
      }
      return;
    }
    prof.focusCustomOnly = !prof.focusCustomOnly;
    savePersistedState();
    updateTopBar();
    renderProfileModal();
    startRound();
  }

  function renderCustomWordsSection(activeProf) {
    const customWords = Array.isArray(activeProf.customWords) ? activeProf.customWords : [];
    const isFocused = Boolean(activeProf.focusCustomOnly) && customWords.length > 0;

    if (dom.customWordsCount) {
      dom.customWordsCount.textContent = customWords.length === 1 ? '1 word' : (customWords.length + ' words');
    }
    if (dom.clearCustomWordsBtn) {
      dom.clearCustomWordsBtn.disabled = customWords.length === 0;
    }
    if (dom.focusCustomBtn) {
      dom.focusCustomBtn.classList.toggle('active', isFocused);
      dom.focusCustomBtn.setAttribute('aria-pressed', isFocused ? 'true' : 'false');
      dom.focusCustomBtn.disabled = customWords.length === 0;
      dom.focusCustomBtn.textContent = isFocused
        ? '🎯 Practicing Only My List (ON)'
        : '🎯 Practice Only My List';
    }
    if (dom.customWordsChips) {
      dom.customWordsChips.innerHTML = '';
      if (customWords.length === 0) {
        const emptyMsg = document.createElement('p');
        emptyMsg.className = 'custom-words-empty';
        emptyMsg.textContent = 'No school words added yet. Paste a list above to practice.';
        dom.customWordsChips.appendChild(emptyMsg);
      } else {
        customWords.forEach((word) => {
          const chip = document.createElement('span');
          chip.className = isWordMastered(activeProf, word)
            ? 'custom-word-chip mastered'
            : 'custom-word-chip';
          chip.dataset.word = word;

          const textSpan = document.createElement('span');
          textSpan.className = 'custom-word-chip-text';
          textSpan.textContent = word;

          const removeBtn = document.createElement('button');
          removeBtn.type = 'button';
          removeBtn.className = 'chip-remove-btn';
          removeBtn.dataset.word = word;
          removeBtn.textContent = '✕';
          removeBtn.title = 'Remove ' + word;
          removeBtn.setAttribute('aria-label', 'Remove ' + word);

          chip.appendChild(textSpan);
          chip.appendChild(removeBtn);
          dom.customWordsChips.appendChild(chip);
        });
      }
    }
  }

  function renderProfileModal() {
    if (!dom.profileList || !dom.weeklyPacksList) return;
    const activeProf = getActiveProfile();
    const now = Date.now();
    const canDelete = state.profiles.length > 1;

    dom.profileList.innerHTML = '';
    state.profiles.forEach((prof) => {
      const isActive = prof.id === activeProf.id;
      const summary = countProfileSrsSummary(prof, now);

      const itemEl = document.createElement('div');
      itemEl.className = isActive ? 'profile-item is-active' : 'profile-item';

      const mainEl = document.createElement('div');
      mainEl.className = 'profile-item-main';

      const avatarSpan = document.createElement('span');
      avatarSpan.className = 'profile-item-avatar';
      avatarSpan.textContent = prof.avatar;

      const infoEl = document.createElement('div');
      infoEl.className = 'profile-item-info';

      const nameRow = document.createElement('div');
      nameRow.className = 'profile-item-name-row';

      const nameSpan = document.createElement('span');
      nameSpan.className = 'profile-item-name';
      nameSpan.textContent = prof.name;

      const levelBadge = document.createElement('span');
      levelBadge.className = 'profile-level-badge';
      levelBadge.textContent = prof.ageMode === 'age4_5' ? 'Age 4–5 Pre-Reader' : 'Age 8–9 Bee';

      nameRow.appendChild(nameSpan);
      nameRow.appendChild(levelBadge);

      const srsMeta = document.createElement('div');
      srsMeta.className = 'profile-srs-meta';
      srsMeta.textContent =
        'Due: ' + summary.dueCount +
        ' · Mastered: ' + summary.masteredCount +
        ' · Weekly: +' + summary.weeklyCount + ' words';

      infoEl.appendChild(nameRow);
      infoEl.appendChild(srsMeta);

      mainEl.appendChild(avatarSpan);
      mainEl.appendChild(infoEl);

      const actionsEl = document.createElement('div');
      actionsEl.className = 'profile-item-actions';

      const switchBtn = document.createElement('button');
      switchBtn.type = 'button';
      switchBtn.className = isActive ? 'profile-switch-btn is-active' : 'profile-switch-btn';
      switchBtn.textContent = isActive ? '✓ Active' : 'Switch';
      if (!isActive) {
        switchBtn.addEventListener('click', () => switchProfile(prof.id));
      }

      const deleteBtn = document.createElement('button');
      deleteBtn.type = 'button';
      deleteBtn.className = 'profile-delete-btn';
      deleteBtn.textContent = '🗑';
      deleteBtn.title = canDelete ? ('Delete ' + prof.name) : 'At least one profile is required';
      deleteBtn.setAttribute('aria-label', 'Delete ' + prof.name);
      deleteBtn.disabled = !canDelete;
      deleteBtn.addEventListener('click', () => deleteProfile(prof.id));

      actionsEl.appendChild(switchBtn);
      actionsEl.appendChild(deleteBtn);

      itemEl.appendChild(mainEl);
      itemEl.appendChild(actionsEl);
      dom.profileList.appendChild(itemEl);
    });

    if (dom.weeklyPacksHeading) {
      dom.weeklyPacksHeading.textContent = 'Weekly Word Packs · ' + activeProf.name;
    }

    dom.weeklyPacksList.innerHTML = '';
    const ageKey = activeProf.ageMode === 'age4_5' ? 'age4_5' : 'age8_9';
    const matchingPacks = (Array.isArray(state.weeklyPacks) ? state.weeklyPacks : []).filter(
      (pack) => pack && Array.isArray(pack[ageKey]) && pack[ageKey].length > 0
    );

    if (matchingPacks.length === 0) {
      const emptyMsg = document.createElement('p');
      emptyMsg.className = 'weekly-packs-empty';
      emptyMsg.textContent = 'No weekly packs loaded yet.';
      dom.weeklyPacksList.appendChild(emptyMsg);
    } else {
      const enabledSet = new Set(Array.isArray(activeProf.enabledPacks) ? activeProf.enabledPacks : []);
      matchingPacks.forEach((pack) => {
        const labelEl = document.createElement('label');
        labelEl.className = 'weekly-pack-item';

        const leftEl = document.createElement('span');
        leftEl.className = 'weekly-pack-left';

        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.className = 'weekly-pack-checkbox';
        checkbox.checked = enabledSet.has(pack.id);
        checkbox.addEventListener('change', () => {
          toggleProfileWeeklyPack(pack.id, checkbox.checked);
        });

        const titleSpan = document.createElement('span');
        titleSpan.textContent = pack.title || pack.id;

        leftEl.appendChild(checkbox);
        leftEl.appendChild(titleSpan);

        const countSpan = document.createElement('span');
        countSpan.className = 'weekly-pack-count';
        countSpan.textContent = '+' + pack[ageKey].length + ' words';

        labelEl.appendChild(leftEl);
        labelEl.appendChild(countSpan);
        dom.weeklyPacksList.appendChild(labelEl);
      });
    }

    renderCustomWordsSection(activeProf);
  }

  function openProfileModal() {
    if (!dom.profileModal) return;
    state.packsDirtyInModal = false;
    renderProfileModal();
    dom.profileModal.hidden = false;
    if (dom.profileSwitcherBtn) {
      dom.profileSwitcherBtn.setAttribute('aria-expanded', 'true');
    }
    if (dom.profileModalClose) {
      dom.profileModalClose.focus();
    }
  }

  function closeProfileModal() {
    if (!dom.profileModal) return;
    dom.profileModal.hidden = true;
    if (dom.profileSwitcherBtn) {
      dom.profileSwitcherBtn.setAttribute('aria-expanded', 'false');
    }
    if (state.packsDirtyInModal) {
      state.packsDirtyInModal = false;
      if (state.currentIndex === 0 && !state.submitted && state.missedInRound.length === 0) {
        startRound();
      }
    }
  }

  // ================= Event Listeners =================
  function bindEvents() {
    initTouchKeyboard();

    if (dom.profileSwitcherBtn) {
      dom.profileSwitcherBtn.addEventListener('click', () => {
        openProfileModal();
      });
    }

    if (dom.profileModalClose) {
      dom.profileModalClose.addEventListener('click', () => {
        closeProfileModal();
      });
    }

    if (dom.profileModal) {
      dom.profileModal.addEventListener('click', (e) => {
        if (e.target === dom.profileModal) {
          closeProfileModal();
        }
      });
    }

    if (dom.newProfileAvatars) {
      const avatarBtns = Array.from(dom.newProfileAvatars.querySelectorAll('.avatar-choice-btn'));
      avatarBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
          const av = btn.dataset.avatar;
          if (!av) return;
          state.selectedNewAvatar = av;
          avatarBtns.forEach((b) => {
            const isSel = b === btn;
            b.classList.toggle('active', isSel);
            b.setAttribute('aria-pressed', isSel ? 'true' : 'false');
          });
        });
      });
    }

    if (dom.addProfileForm) {
      dom.addProfileForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const nameVal = dom.newProfileName ? dom.newProfileName.value : '';
        const levelVal = dom.newProfileLevel ? dom.newProfileLevel.value : 'age8_9';
        if (!nameVal || !nameVal.trim()) {
          if (dom.newProfileName) dom.newProfileName.focus();
          return;
        }
        createProfile(nameVal, state.selectedNewAvatar, levelVal);
        if (dom.newProfileName) dom.newProfileName.value = '';
      });
    }

    if (dom.addCustomWordsBtn) {
      dom.addCustomWordsBtn.addEventListener('click', () => {
        const raw = dom.customWordsInput ? dom.customWordsInput.value : '';
        if (!raw || !raw.trim()) {
          if (dom.customWordsInput) dom.customWordsInput.focus();
          return;
        }
        addCustomWordsToProfile(raw);
        if (dom.customWordsInput) dom.customWordsInput.value = '';
      });
    }

    if (dom.clearCustomWordsBtn) {
      dom.clearCustomWordsBtn.addEventListener('click', () => {
        clearCustomWordsFromProfile();
      });
    }

    if (dom.focusCustomBtn) {
      dom.focusCustomBtn.addEventListener('click', () => {
        toggleFocusCustomOnly();
      });
    }

    if (dom.customWordsChips) {
      dom.customWordsChips.addEventListener('click', (e) => {
        const btn = e.target && e.target.closest ? e.target.closest('.chip-remove-btn') : null;
        if (!btn) return;
        const word = btn.dataset ? btn.dataset.word : '';
        if (word) {
          removeCustomWordFromProfile(word);
        }
      });
    }

    if (dom.age4SubmodeButtons) {
      dom.age4SubmodeButtons.forEach((btn) => {
        btn.addEventListener('click', () => {
          const newSub = btn.dataset.submode;
          if (!newSub || newSub === state.age4SubMode) return;
          state.age4SubMode = newSub;
          savePersistedState();
          startRound();
        });
      });
    }

    if (dom.prereaderHearBtn) {
      dom.prereaderHearBtn.addEventListener('click', () => {
        const currentWord = state.roundWords[state.currentIndex];
        if (currentWord) {
          pronounceActiveItem(currentWord);
        }
      });
    }

    dom.tierButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const newTier = btn.dataset.tier;
        if (!newTier || !TIER_POINTS[newTier] || newTier === state.tier) return;
        state.tier = newTier;
        savePersistedState();
        startRound();
      });
    });

    dom.themeToggle.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
      applyTheme(current === 'dark' ? 'light' : 'dark');
    });

    dom.hearWordBtn.addEventListener('click', () => {
      const currentWord = state.roundWords[state.currentIndex];
      if (currentWord) {
        pronounceWord(currentWord.word);
      }
      if (!state.submitted) {
        dom.spellInput.focus();
      }
    });

    dom.spellForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!state.submitted) {
        handleSubmission();
      } else {
        advanceWord();
      }
    });

    dom.nextBtn.addEventListener('click', () => {
      advanceWord();
    });

    dom.practiceMissedBtn.addEventListener('click', () => {
      if (state.missedInRound.length === 0) return;
      const missedWords = state.missedInRound.map((m) => m.wordObj);
      startRound(missedWords);
    });

    dom.nextRoundBtn.addEventListener('click', () => {
      startRound();
    });

    window.addEventListener('keydown', (e) => {
      if (dom.profileModal && !dom.profileModal.hidden) {
        if (e.key === 'Escape') {
          e.preventDefault();
          closeProfileModal();
        }
        return;
      }

      const activeTag = document.activeElement && document.activeElement.tagName
        ? document.activeElement.tagName.toUpperCase()
        : '';
      if (
        document.activeElement !== dom.spellInput &&
        (activeTag === 'INPUT' || activeTag === 'SELECT' || activeTag === 'TEXTAREA')
      ) {
        return;
      }

      if (e.altKey && (e.key === 'p' || e.key === 'P')) {
        e.preventDefault();
        const currentWord = state.roundWords[state.currentIndex];
        if (currentWord && !dom.practiceStage.hidden) {
          pronounceActiveItem(currentWord);
        }
        return;
      }

      if (
        e.key === 'Enter' &&
        state.submitted &&
        !dom.practiceStage.hidden &&
        document.activeElement !== dom.nextBtn
      ) {
        e.preventDefault();
        advanceWord();
        return;
      }

      // Support 1-4 quick tap selection in Pre-Reader mode
      if (
        isPrereaderMode() &&
        !state.submitted &&
        !dom.practiceStage.hidden &&
        !e.ctrlKey &&
        !e.metaKey &&
        !e.altKey &&
        /^[1-4]$/.test(e.key)
      ) {
        const idx = parseInt(e.key, 10) - 1;
        if (dom.prereaderChoices) {
          const btns = dom.prereaderChoices.querySelectorAll('.prereader-choice-btn');
          if (btns && btns[idx] && !btns[idx].disabled) {
            e.preventDefault();
            handlePrereaderChoice(btns[idx].dataset.choice, btns[idx]);
          }
        }
        return;
      }

      // Support physical keyboard typing even when input is readonly or unfocused
      if (
        !isPrereaderMode() &&
        !state.submitted &&
        !dom.practiceStage.hidden &&
        !e.ctrlKey &&
        !e.metaKey &&
        !e.altKey &&
        (document.activeElement !== dom.spellInput || dom.spellInput.hasAttribute('readonly'))
      ) {
        if (e.key === 'Backspace') {
          e.preventDefault();
          dom.spellInput.value = dom.spellInput.value.slice(0, -1);
        } else if (e.key === 'Enter') {
          e.preventDefault();
          handleSubmission();
        } else if (/^[a-zA-Z]$/.test(e.key)) {
          e.preventDefault();
          dom.spellInput.value += e.key.toLowerCase();
        }
      }
    });

    if ('speechSynthesis' in window) {
      selectPreferredVoice();
      if (typeof window.speechSynthesis.onvoiceschanged !== 'undefined') {
        window.speechSynthesis.onvoiceschanged = selectPreferredVoice;
      }
    }
  }

  // Expose LCS alignment, Pre-Reader & Custom Words helpers for automated verification
  window.SpellBulbApp = {
    computeLcsAlignment,
    buildPrereaderItem,
    pickPrereaderRoundItems,
    parseCustomWordsInput,
    addCustomWordsToProfile,
    removeCustomWordFromProfile,
    clearCustomWordsFromProfile,
    buildCustomWordEntry,
    toggleFocusCustomOnly,
    startRound,
    getActiveProfile,
    getWordBankForProfile,
    getState: () => state
  };

  // ================= Initialization =================
  async function init() {
    parseUrlAids();
    loadPersistedState();
    bindEvents();
    startRound();
    await loadExternalWordBank();
    await loadWeeklyPacks();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();

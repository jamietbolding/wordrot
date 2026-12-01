/* WordRot content. Edit freely: every game reads from this file only. */
window.WORDROT_DATA = {
  /* Word Age: 10 difficulty levels. "word|part of speech|meaning".
     Wrong answers are drawn from meanings of other words with the same part
     of speech at the same or a neighbouring level, so keep meanings within
     neighbouring levels clearly distinct from one another. */
  age: [
    [ // 1
      'tiny|adjective|very small', 'brave|adjective|not afraid of danger', 'ancient|adjective|very old',
      'gloomy|adjective|dark and sad', 'fragile|adjective|easily broken', 'clever|adjective|quick to understand',
      'whisper|verb|speak very quietly', 'wander|verb|walk around with no fixed goal', 'gather|verb|bring together',
      'vanish|verb|disappear suddenly', 'journey|noun|a long trip', 'feast|noun|a large, special meal',
      'enemy|noun|someone who is against you', 'cottage|noun|a small house in the country'
    ],
    [ // 2
      'reluctant|adjective|unwilling to do something', 'vast|adjective|extremely large in area',
      'obvious|adjective|easy to see or understand', 'timid|adjective|easily frightened; shy',
      'generous|adjective|happy to give more than expected', 'persuade|verb|convince someone to do something',
      'abandon|verb|leave behind for good', 'hesitate|verb|pause before acting',
      'boast|verb|talk with too much pride about yourself', 'drought|noun|a long period without rain',
      'rumour|noun|an unconfirmed story passed around', 'triumph|noun|a great victory',
      'glimpse|noun|a quick, partial look'
    ],
    [ // 3
      'hostile|adjective|unfriendly and aggressive', 'trivial|adjective|of little importance',
      'ambiguous|adjective|open to more than one meaning', 'inevitable|adjective|certain to happen',
      'plausible|adjective|seeming reasonable or likely', 'contemplate|verb|think about deeply',
      'exaggerate|verb|make something seem bigger than it is', 'flourish|verb|grow or develop strongly',
      'retaliate|verb|strike back after being wronged', 'dilemma|noun|a difficult choice between two options',
      'consequence|noun|a result of an action', 'nostalgia|noun|fond longing for the past',
      'prejudice|noun|an opinion formed without fair reason'
    ],
    [ // 4
      'meticulous|adjective|extremely careful about details', 'cynical|adjective|distrusting of people\'s motives',
      'resilient|adjective|able to recover quickly from setbacks', 'candid|adjective|frank and honest',
      'mundane|adjective|dull and ordinary', 'scrutinize|verb|examine very closely',
      'undermine|verb|weaken gradually or secretly', 'advocate|verb|publicly support a cause',
      'alleviate|verb|make less severe', 'empathy|noun|the ability to share another\'s feelings',
      'paradox|noun|a statement that seems to contradict itself', 'hypocrisy|noun|claiming standards you don\'t live by',
      'catalyst|noun|something that sparks a change'
    ],
    [ // 5
      'pragmatic|adjective|practical rather than idealistic', 'ubiquitous|adjective|found everywhere',
      'ephemeral|adjective|lasting a very short time', 'eloquent|adjective|fluent and persuasive in speech',
      'benevolent|adjective|kind and well-meaning', 'exacerbate|verb|make a bad situation worse',
      'corroborate|verb|confirm with supporting evidence', 'procrastinate|verb|keep putting things off',
      'deter|verb|discourage from acting', 'nuance|noun|a subtle difference in meaning',
      'facade|noun|a deceptive outward appearance', 'anomaly|noun|something that deviates from the norm',
      'epitome|noun|a perfect example of something'
    ],
    [ // 6
      'esoteric|adjective|understood by only a small group', 'gregarious|adjective|fond of company; sociable',
      'austere|adjective|severe and without comfort', 'capricious|adjective|given to sudden changes of mood',
      'superfluous|adjective|more than is needed', 'ameliorate|verb|make something better',
      'capitulate|verb|give in; surrender', 'juxtapose|verb|place side by side for contrast',
      'vindicate|verb|clear of blame or suspicion', 'acumen|noun|sharp judgement in practical matters',
      'hubris|noun|excessive pride or self-confidence', 'dichotomy|noun|a division into two opposed parts',
      'zeitgeist|noun|the defining spirit of an era'
    ],
    [ // 7
      'obsequious|adjective|excessively eager to please', 'laconic|adjective|using very few words',
      'magnanimous|adjective|generous and forgiving, especially to a rival',
      'insidious|adjective|harmful in a gradual, hidden way', 'recalcitrant|adjective|stubbornly resistant to authority',
      'obfuscate|verb|deliberately make unclear', 'equivocate|verb|speak vaguely to avoid committing',
      'placate|verb|calm someone\'s anger', 'extol|verb|praise enthusiastically',
      'sycophant|noun|a person who flatters to gain favour', 'vicissitude|noun|an unwelcome change of fortune',
      'proclivity|noun|a natural tendency toward something', 'panacea|noun|a cure for all problems'
    ],
    [ // 8
      'perspicacious|adjective|having keen insight', 'truculent|adjective|eager to argue or fight',
      'mendacious|adjective|habitually dishonest', 'pusillanimous|adjective|lacking courage',
      'lugubrious|adjective|looking or sounding mournful', 'excoriate|verb|criticise severely',
      'inveigle|verb|persuade through flattery or trickery', 'expiate|verb|make amends for wrongdoing',
      'promulgate|verb|make widely known; proclaim', 'opprobrium|noun|harsh public disgrace',
      'alacrity|noun|brisk, cheerful readiness', 'perfidy|noun|deliberate betrayal of trust',
      'sinecure|noun|a paid job needing little work'
    ],
    [ // 9
      'pellucid|adjective|transparently clear', 'tendentious|adjective|pushing a particular point of view',
      'crepuscular|adjective|relating to twilight', 'sesquipedalian|adjective|given to using long words',
      'tenebrous|adjective|dark and shadowy', 'abnegate|verb|renounce something valued',
      'obviate|verb|remove a need or difficulty', 'inculcate|verb|instil by persistent teaching',
      'calumniate|verb|make false, damaging statements about', 'apotheosis|noun|the highest point of development',
      'legerdemain|noun|skilful sleight of hand', 'lacuna|noun|a gap or missing part',
      'sangfroid|noun|composure under pressure'
    ],
    [ // 10
      'nugatory|adjective|of no value or importance', 'sybaritic|adjective|devoted to luxury and pleasure',
      'pulchritudinous|adjective|physically beautiful', 'jejune|adjective|naive and simplistic',
      'lachrymose|adjective|tearful; given to weeping', 'absquatulate|verb|leave abruptly',
      'vitiate|verb|spoil or impair the quality of', 'bloviate|verb|talk at length in a pompous way',
      'susurrate|verb|whisper or rustle softly', 'velleity|noun|a wish too weak to act on',
      'quiddity|noun|the essential nature of a thing', 'logorrhoea|noun|excessive, uncontrollable talkativeness',
      'mumpsimus|noun|a stubborn person who clings to an error'
    ]
  ],

  /* Rot Score, round 1 (Detox): {slang} is highlighted. a = answer, d = decoys. */
  detox: [
    { s: 'He walked in with unreal {rizz}.', a: 'charisma', d: ['wealth', 'luggage'] },
    { s: 'That film was {mid}.', a: 'mediocre', d: ['lengthy', 'terrifying'] },
    { s: 'She\'s being {delulu} about her chances.', a: 'deluded', d: ['modest', 'strategic'] },
    { s: '{No cap}, it\'s the best pizza in town.', a: 'honestly', d: ['allegedly', 'eventually'] },
    { s: 'That whole story sounds {sus}.', a: 'dubious', d: ['tedious', 'heroic'] },
    { s: 'Stop {yapping} and get to the point.', a: 'prattling', d: ['sulking', 'loitering'] },
    { s: 'He\'s {glazing} the boss again.', a: 'flattering', d: ['undermining', 'impersonating'] },
    { s: 'After that email, I\'m {cooked}.', a: 'doomed', d: ['promoted', 'relieved'] },
    { s: 'She has serious {aura}.', a: 'presence', d: ['debt', 'allergies'] },
    { s: 'He\'s still {salty} about losing.', a: 'resentful', d: ['boastful', 'indifferent'] },
    { s: 'They {ghosted} me after the interview.', a: 'ignored', d: ['hired', 'flattered'] },
    { s: 'She loves to {flex} her new watch.', a: 'flaunt', d: ['pawn', 'misplace'] },
    { s: 'His loud chewing gave me {the ick}.', a: 'revulsion', d: ['nostalgia', 'hiccups'] },
    { s: 'Spill the {tea} about last night.', a: 'gossip', d: ['budget', 'blame'] },
    { s: 'Show me the {receipts}.', a: 'evidence', d: ['apology', 'itinerary'] },
    { s: 'That outfit is so {extra}.', a: 'ostentatious', d: ['threadbare', 'practical'] },
    { s: 'I\'m {lowkey} nervous.', a: 'somewhat', d: ['never', 'theatrically'] },
    { s: 'He {fumbled} the job offer.', a: 'squandered', d: ['negotiated', 'celebrated'] },
    { s: 'I\'m {locked in} until exams finish.', a: 'focused', d: ['grounded', 'exhausted'] },
    { s: 'She {ate} that presentation.', a: 'excelled at', d: ['postponed', 'plagiarised'] },
    { s: 'He\'s about to {crash out} over a parking ticket.', a: 'lose composure', d: ['pay up', 'fall asleep'] },
    { s: 'Stop {gatekeeping} the recipe.', a: 'withholding', d: ['improving', 'burning'] },
    { s: 'That speech was {cringe}.', a: 'mortifying', d: ['rousing', 'concise'] },
    { s: 'He\'s the {GOAT} of chess.', a: 'paragon', d: ['novice', 'referee'] },
    { s: 'The party\'s {vibe} was off.', a: 'atmosphere', d: ['catering', 'guest list'] },
    { s: '{Bet}, see you at eight.', a: 'agreed', d: ['sorry', 'perhaps'] },
    { s: 'I was {shook} by the ending.', a: 'astonished', d: ['bored', 'unconvinced'] },
    { s: 'She\'s a total {stan} of that band.', a: 'devotee', d: ['critic', 'roadie'] },
    { s: 'You need to {touch grass}.', a: 'go outside', d: ['apologise', 'study harder'] },
    { s: 'Big {W} for the team.', a: 'triumph', d: ['meeting', 'setback'] }
  ],

  /* Rot Score, round 2 (Real or Rot): genuine dictionary words vs inventions. */
  realWords: [
    'kerfuffle|a fuss or commotion', 'bamboozle|to trick or confuse', 'flibbertigibbet|a flighty, chatty person',
    'lollygag|to dawdle', 'cattywampus|askew; not lined up', 'gobbledygook|meaningless jargon',
    'snollygoster|an unprincipled politician', 'bumfuzzle|to confuse or fluster', 'widdershins|anticlockwise',
    'collywobbles|a nervous stomach', 'skedaddle|to run off quickly', 'discombobulate|to confuse or upset',
    'codswallop|nonsense', 'taradiddle|a petty lie', 'borborygmus|a rumbling stomach',
    'petrichor|the smell of rain on dry ground', 'defenestrate|to throw out of a window',
    'ultracrepidarian|opining beyond one\'s expertise', 'hornswoggle|to swindle', 'flummox|to baffle',
    'blatherskite|a person who talks nonsense', 'sockdolager|a decisive blow', 'snickersnee|a large knife',
    'argle-bargle|a noisy argument', 'brouhaha|an uproar', 'malarkey|foolish talk'
  ],
  fakeWords: [
    'flurbish', 'snazzlement', 'blonkify', 'quindle', 'thrumbly', 'grindlewick', 'plenticate', 'drabulous',
    'snergle', 'flimberous', 'glorptastic', 'perfidulate', 'quasticle', 'zorfle', 'fantabulate',
    'splendiferize', 'wobblecrux', 'crumbustious', 'flabbergastric', 'kerplunctuate', 'hobnocket', 'pifflewick'
  ],

  /* Rot Score, round 3 (Upgrade): "very X" → one sharp word. Answers double as decoys. */
  upgrade: [
    'tired|exhausted', 'hungry|ravenous', 'angry|livid', 'small|minuscule', 'big|colossal', 'scared|petrified',
    'happy|elated', 'wet|drenched', 'clean|immaculate', 'cold|frigid', 'thin|gaunt', 'loud|deafening',
    'old|ancient', 'rich|affluent', 'poor|destitute', 'boring|tedious', 'tasty|delectable', 'careful|meticulous',
    'talkative|loquacious', 'stubborn|obstinate', 'generous|magnanimous', 'lazy|indolent', 'greedy|avaricious',
    'brave|intrepid', 'calm|serene', 'sad|despondent', 'rude|insolent', 'bright|dazzling', 'clever|astute',
    'ugly|hideous', 'dry|parched'
  ],

  /* Heard It: "word|hint|accepted alternates (comma separated)". */
  spell: {
    easy: [
      'weird|strange', 'rhythm|a repeated pattern of beats', 'separate|apart; not joined', 'necessary|needed',
      'definitely|without doubt', 'restaurant|a place you pay to eat', 'vacuum|completely empty space',
      'embarrass|make someone feel awkward'
    ],
    mid: [
      'conscience|your inner sense of right and wrong', 'privilege|a special advantage',
      'occurrence|something that happens', 'accommodate|make room for', 'mischievous|playfully naughty',
      'hierarchy|a ranked order', 'fluorescent|glowing brightly', 'camouflage|disguise that blends in',
      'questionnaire|a list of survey questions', 'pronunciation|the way a word is said'
    ],
    hard: [
      'liaison|a link between groups', 'bureaucracy|rule by officials and paperwork',
      'silhouette|a dark outline against light', 'entrepreneur|someone who starts businesses',
      'surveillance|close observation', 'connoisseur|an expert judge of taste', 'miscellaneous|of mixed kinds',
      'acquiesce|accept without protest', 'idiosyncrasy|a personal quirk',
      'paraphernalia|assorted equipment', 'sacrilegious|disrespecting something sacred',
      'onomatopoeia|a word that sounds like its meaning|onomatopeia', 'fuchsia|a vivid pinkish purple',
      'pharaoh|a ruler of ancient Egypt'
    ]
  },

  /* Odd One Out: three words from one set plus one imposter from another. */
  synonyms: [
    { theme: 'happy', words: ['elated', 'jubilant', 'euphoric', 'gleeful'] },
    { theme: 'sad', words: ['morose', 'despondent', 'forlorn', 'melancholy'] },
    { theme: 'angry', words: ['irate', 'livid', 'incensed', 'wrathful'] },
    { theme: 'brave', words: ['valiant', 'intrepid', 'dauntless', 'plucky'] },
    { theme: 'talkative', words: ['garrulous', 'loquacious', 'verbose', 'voluble'] },
    { theme: 'stingy', words: ['miserly', 'parsimonious', 'tightfisted', 'penurious'] },
    { theme: 'lazy', words: ['indolent', 'slothful', 'lethargic', 'sluggish'] },
    { theme: 'secretive', words: ['clandestine', 'covert', 'furtive', 'surreptitious'] },
    { theme: 'stubborn', words: ['obstinate', 'obdurate', 'intransigent', 'mulish'] },
    { theme: 'short-lived', words: ['ephemeral', 'fleeting', 'transient', 'evanescent'] },
    { theme: 'to praise', words: ['laud', 'extol', 'commend', 'acclaim'] },
    { theme: 'to scold', words: ['berate', 'castigate', 'rebuke', 'admonish'] },
    { theme: 'huge', words: ['colossal', 'immense', 'gargantuan', 'mammoth'] },
    { theme: 'tiny', words: ['minuscule', 'diminutive', 'minute', 'infinitesimal'] },
    { theme: 'shrewd', words: ['astute', 'sagacious', 'canny', 'perceptive'] },
    { theme: 'fake', words: ['spurious', 'bogus', 'counterfeit', 'sham'] },
    { theme: 'calm', words: ['serene', 'placid', 'tranquil', 'unruffled'] },
    { theme: 'wealthy', words: ['affluent', 'opulent', 'prosperous', 'moneyed'] },
    { theme: 'to begin', words: ['commence', 'initiate', 'embark', 'inaugurate'] },
    { theme: 'to hate', words: ['loathe', 'detest', 'abhor', 'despise'] }
  ]
};

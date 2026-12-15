// Eksemplerne er til inspiration efter afsløringen. Alle 15 varepar er lovlige.
// Hvert par peger på to pladser i items, og dets forsvar står på samme plads i examples.
export const SCENARIOS = [
  {
    items: ['gaffatape', 'makrel i tomat', 'tyggegummi', 'fyrfadslys', 'en frysepose', 'en engangsregnfrakke'],
    missions: [
      {
        text: 'Red en første date',
        pairs: [[0, 1], [2, 3]],
        examples: [
          'Jeg lappede picnictæppet og serverede tapas direkte fra dåsen.',
          'Levende lys til middagen. Frisk ånde til desserten.'
        ]
      },
      {
        text: 'Lap en utæt campingvogn',
        pairs: [[0, 4], [2, 5]],
        examples: [
          'Jeg klippede posen op og tapede den over hullet i taget.',
          'Jeg stoppede tyggegummi i revnen og trak regnfrakken over taglugen.'
        ]
      },
      {
        text: 'Bliv venner med naboens kat',
        pairs: [[1, 4], [0, 5]],
        examples: [
          'Jeg havde fisk med i en lille madpakke. Den spiser jo altid ude.',
          'Jeg tapede regnfrakken op som halvtag over dens yndlingsstol.'
        ]
      }
    ]
  },
  {
    items: ['balloner', 'en sprittusch', 'en citronmåne', 'sølvpapir', 'lakridssnører', 'papkrus'],
    missions: [
      {
        text: 'Skaf en pokal til taberen',
        pairs: [[3, 5], [0, 1]],
        examples: [
          'To krus, bund mod bund, og et lag sølvpapir. Ægte sølv så langt øjet rækker.',
          'Jeg skrev SIDSTEPLADS på den største ballon. Så vandt han da noget stort.'
        ]
      },
      {
        text: 'Tryl en 50-årsgave frem',
        pairs: [[2, 4], [0, 3]],
        examples: [
          'Jeg skrev 50 med lakrids på en halv måne. Et halvt århundrede, jo.',
          'Jeg pakkede 50 balloner ind i sølvpapir. Han ønskede sig luft i budgettet.'
        ]
      },
      {
        text: 'Byg en dobbeltgænger af far',
        pairs: [[0, 1], [4, 5]],
        examples: [
          'Jeg pustede en ballon op og tegnede hans læsebriller helt ude på næsetippen.',
          'To papkrus som ører og en lakridssnøre som overskæg. Mor så straks ligheden.'
        ]
      }
    ]
  },
  {
    items: ['isterninger', 'en lommelygte', 'toiletruller', 'flødeskum på dåse', 'kakaopulver', 'gulerødder'],
    missions: [
      {
        text: 'Få det til at spøge på loftet',
        pairs: [[1, 2], [0, 4]],
        examples: [
          'Jeg lyste op gennem lange hvide papirstrimler. Så kom der træk fra tagvinduet.',
          'Jeg lavede fodspor i kakao. De endte brat i en lille iskold vandpyt.'
        ]
      },
      {
        text: 'Bevis, at julemanden var her',
        pairs: [[3, 5], [2, 4]],
        examples: [
          'Et hvidt skægaftryk på ruden og halvspiste gulerødder til rensdyrene.',
          'Hvidt papirskæg i brevsprækken. Store støvleaftryk af kakao i entréen.'
        ]
      },
      {
        text: 'Byg en snemand i juli',
        pairs: [[2, 5], [0, 3]],
        examples: [
          'Jeg stablede tre hvide ruller og stak en gulerod i den øverste.',
          'Jeg stablede isterninger og fugede med flødeskum. Vi nåede lige et billede.'
        ]
      }
    ]
  },
  {
    items: ['en avis', 'solbriller', 'hårgelé', 'en pakke plaster', 'sorte sokker', 'en nakkepude'],
    missions: [
      {
        text: 'Gem dig for din eks i bussen',
        pairs: [[0, 1], [2, 3]],
        examples: [
          'Jeg læste avisen bag mørke glas. På hovedet, viste det sig.',
          'Midterskilning og plaster på næsen. Selv mit rejsekort var i tvivl.'
        ]
      },
      {
        text: 'Vær Elvis til firmafesten',
        pairs: [[0, 2], [1, 4]],
        examples: [
          'Jeg rullede avisen til en mikrofon og brugte hele bøtten på pandelokken.',
          'Jeg klemte en sort sok fast i hver brillestang. Byens længste bakkenbarter.'
        ]
      },
      {
        text: 'Få en lur på banegården',
        pairs: [[0, 4], [1, 5]],
        examples: [
          'Avisen blev til et liggeunderlag. De sammenrullede sokker var hovedpuden.',
          'Støtte til nakken, mørklægning foran øjnene. Jeg sov fra to regionaltog.'
        ]
      }
    ]
  },
  {
    items: ['en grillpølse', 'et glas syltede agurker', 'spegepølse i skiver', 'ketchup', 'træspyd', 'en dåse majs'],
    missions: [
      {
        text: 'Lav en buket til slagteren',
        pairs: [[0, 4], [1, 2]],
        examples: [
          'Jeg skar pølsen i tykke tulipaner og satte dem på træstilke.',
          'Jeg foldede roser af spegepølse og satte dem mellem agurkerne i glasset.'
        ]
      },
      {
        text: 'Start et band i pølsevognen',
        pairs: [[0, 5], [1, 4]],
        examples: [
          'Majsdåsen var stortrommen. Pølsen gav præcis den bløde lyd, vi gik efter.',
          'Jeg spillede på agurkeglasset med to træspyd. Tonen steg for hver agurk, vi solgte.'
        ]
      },
      {
        text: 'Lav sushi uden fisk og ris',
        pairs: [[0, 2], [1, 3]],
        examples: [
          'Jeg rullede spegepølse om grillpølsen og skar den i otte stykker. Dansk maki.',
          'Jeg rullede agurkeskiverne til små roser og satte en rød prik på hver. Luksusrogn.'
        ]
      }
    ]
  },
  {
    items: ['køkkenrulle', 'danskvand', 'en papirdug', 'spillekort', 'farveblyanter', 'vingummibamser'],
    missions: [
      {
        text: 'Skjul rødvin på den hvide dug',
        pairs: [[0, 1], [2, 3]],
        examples: [
          'Jeg duppede pletten med danskvand og papir, mens alle så på brudevalsen.',
          'Jeg dækkede pletten med en ekstra dug og åbnede et lille kasino.'
        ]
      },
      {
        text: 'Opfind et spil til sommerhuset',
        pairs: [[2, 4], [3, 5]],
        examples: [
          'Jeg tegnede en racerbane på dugen. Første krumme over målstregen vandt.',
          'Træk et kort, ryk din bamse. Ved en knægt må du spise en modstander.'
        ]
      },
      {
        text: 'Lav en bordplan til 40 gæster',
        pairs: [[0, 4], [3, 5]],
        examples: [
          'Ét ark pr. gæst. Jeg gav hver familie sin farve og satte hele den blå ende ved baren.',
          'Hver gæst fik et kort. Bamser i fire farver viste, hvor de fire kulører sad.'
        ]
      }
    ]
  }
];

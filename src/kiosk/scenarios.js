// Scenernes indeks gemmes på enheden. Bevar rækkefølgen ved udvidelser.
// Bevar hver missions id på kortet. Gemte spil bruger id’et som facit.
// De to eksempler til hver mission følger vareparrenes rækkefølge.
// Alle 15 kombinationer er tilladt. Første seks scener stammer fra den oprindelige pakke.
export const SCENARIOS = [
  {
    theme: "flirt",
    level: "cozy",
    items: ["gaffatape", "makrel i tomat", "tyggegummi", "fyrfadslys", "en frysepose", "en engangsregnfrakke"],
    missions: [
      {
        id: 0,
        text: "Red en første date",
        pairs: [[0,1],[2,3]],
        examples: [
          "Jeg lappede picnictæppet og serverede tapas direkte fra dåsen.",
          "Levende lys til middagen. Frisk ånde til desserten."
        ]
      },
      {
        id: 1,
        text: "Lap en utæt campingvogn",
        pairs: [[0,4],[2,5]],
        examples: [
          "Jeg klippede posen op og tapede den over hullet i taget.",
          "Jeg stoppede tyggegummi i revnen og trak regnfrakken over taglugen."
        ]
      },
      {
        id: 2,
        text: "Bliv venner med naboens kat",
        pairs: [[1,4],[0,5]],
        examples: [
          "Jeg havde fisk med i en lille madpakke. Den spiser jo altid ude.",
          "Jeg tapede regnfrakken op som halvtag over dens yndlingsstol."
        ]
      }
    ]
  },
  {
    theme: "fest",
    level: "cozy",
    items: ["balloner", "en sprittusch", "en citronmåne", "sølvpapir", "lakridssnører", "papkrus"],
    missions: [
      {
        id: 0,
        text: "Skaf en pokal til taberen",
        pairs: [[3,5],[0,1]],
        examples: [
          "To krus, bund mod bund, og et lag sølvpapir. Ægte sølv så langt øjet rækker.",
          "Jeg skrev SIDSTEPLADS på den største ballon. Så vandt han da noget stort."
        ]
      },
      {
        id: 1,
        text: "Tryl en 50-årsgave frem",
        pairs: [[2,4],[0,3]],
        examples: [
          "Jeg skrev 50 med lakrids på en halv måne. Et halvt århundrede, jo.",
          "Jeg pakkede 50 balloner ind i sølvpapir. Han ønskede sig luft i budgettet."
        ]
      },
      {
        id: 2,
        text: "Byg en dobbeltgænger af far",
        pairs: [[0,1],[4,5]],
        examples: [
          "Jeg pustede en ballon op og tegnede hans læsebriller helt ude på næsetippen.",
          "To papkrus som ører og en lakridssnøre som overskæg. Mor så straks ligheden."
        ]
      }
    ]
  },
  {
    theme: "hjemme",
    level: "cozy",
    items: ["isterninger", "en lommelygte", "toiletruller", "flødeskum på dåse", "kakaopulver", "gulerødder"],
    missions: [
      {
        id: 0,
        text: "Få det til at spøge på loftet",
        pairs: [[1,2],[0,4]],
        examples: [
          "Jeg lyste op gennem lange hvide papirstrimler. Så kom der træk fra tagvinduet.",
          "Jeg lavede fodspor i kakao. De endte brat i en lille iskold vandpyt."
        ]
      },
      {
        id: 1,
        text: "Bevis, at julemanden var her",
        pairs: [[3,5],[2,4]],
        examples: [
          "Et hvidt skægaftryk på ruden og halvspiste gulerødder til rensdyrene.",
          "Hvidt papirskæg i brevsprækken. Store støvleaftryk af kakao i entréen."
        ]
      },
      {
        id: 2,
        text: "Byg en snemand i juli",
        pairs: [[2,5],[0,3]],
        examples: [
          "Jeg stablede tre hvide ruller og stak en gulerod i den øverste.",
          "Jeg stablede isterninger og fugede med flødeskum. Vi nåede lige et billede."
        ]
      }
    ]
  },
  {
    theme: "ude",
    level: "cozy",
    items: ["en avis", "solbriller", "hårgelé", "en pakke plaster", "sorte sokker", "en nakkepude"],
    missions: [
      {
        id: 0,
        text: "Gem dig for din eks i bussen",
        pairs: [[0,1],[2,3]],
        examples: [
          "Jeg læste avisen bag mørke glas. På hovedet, viste det sig.",
          "Midterskilning og plaster på næsen. Selv mit rejsekort var i tvivl."
        ]
      },
      {
        id: 1,
        text: "Vær Elvis til firmafesten",
        pairs: [[0,2],[1,4]],
        examples: [
          "Jeg rullede avisen til en mikrofon og brugte hele bøtten på pandelokken.",
          "Jeg klemte en sort sok fast i hver brillestang. Byens længste bakkenbarter."
        ]
      },
      {
        id: 2,
        text: "Få en lur på banegården",
        pairs: [[0,4],[1,5]],
        examples: [
          "Avisen blev til et liggeunderlag. De sammenrullede sokker var hovedpuden.",
          "Støtte til nakken, mørklægning foran øjnene. Jeg sov fra to regionaltog."
        ]
      }
    ]
  },
  {
    theme: "hjemme",
    level: "cozy",
    items: ["en grillpølse", "et glas syltede agurker", "spegepølse i skiver", "ketchup", "træspyd", "en dåse majs"],
    missions: [
      {
        id: 0,
        text: "Lav en buket til slagteren",
        pairs: [[0,4],[1,2]],
        examples: [
          "Jeg skar pølsen i tykke tulipaner og satte dem på træstilke.",
          "Jeg foldede roser af spegepølse og satte dem mellem agurkerne i glasset."
        ]
      },
      {
        id: 1,
        text: "Start et band i pølsevognen",
        pairs: [[0,5],[1,4]],
        examples: [
          "Majsdåsen var stortrommen. Pølsen gav præcis den bløde lyd, vi gik efter.",
          "Jeg spillede på agurkeglasset med to træspyd. Tonen steg for hver agurk, vi solgte."
        ]
      },
      {
        id: 2,
        text: "Lav sushi uden fisk og ris",
        pairs: [[0,2],[1,3]],
        examples: [
          "Jeg rullede spegepølse om grillpølsen og skar den i otte stykker. Dansk maki.",
          "Jeg rullede agurkeskiverne til små roser og satte en rød prik på hver. Luksusrogn."
        ]
      }
    ]
  },
  {
    theme: "hjemme",
    level: "cozy",
    items: ["køkkenrulle", "danskvand", "en papirdug", "spillekort", "farveblyanter", "vingummibamser"],
    missions: [
      {
        id: 0,
        text: "Skjul rødvin på den hvide dug",
        pairs: [[0,1],[2,3]],
        examples: [
          "Jeg duppede pletten med danskvand og papir, mens alle så på brudevalsen.",
          "Jeg dækkede pletten med en ekstra dug og åbnede et lille kasino."
        ]
      },
      {
        id: 1,
        text: "Opfind et spil til sommerhuset",
        pairs: [[2,4],[3,5]],
        examples: [
          "Jeg tegnede en racerbane på dugen. Første krumme over målstregen vandt.",
          "Træk et kort, ryk din bamse. Ved en knægt må du spise en modstander."
        ]
      },
      {
        id: 2,
        text: "Lav en bordplan til 40 gæster",
        pairs: [[0,4],[3,5]],
        examples: [
          "Ét ark pr. gæst. Jeg gav hver familie sin farve og satte hele den blå ende ved baren.",
          "Hver gæst fik et kort. Bamser i fire farver viste, hvor de fire kulører sad."
        ]
      }
    ]
  },
  {
    theme: "flirt",
    level: "wild",
    items: ["sorte strømpebukser", "en tandbørste", "en croissant", "en stor sort kaffe", "en buket tulipaner", "en hårklemme"],
    missions: [
      {
        id: 0,
        text: "Mød svigermor i gårsdagens tøj",
        pairs: [[0,5],[3,4]],
        examples: [
          "Nye strømpebukser og håret op, så lignede det et bevidst valg at gå i pailletter til brunch.",
          "Jeg stak hende kaffe og tulipaner, så hun manglede en hånd til at pege på mit sugemærke."
        ]
      },
      {
        id: 1,
        text: "Gør ét engangsknald til to",
        pairs: [[1,2],[4,5]],
        examples: [
          "Jeg tog en croissant med i sengen og spurgte, hvilken side af kruset der var ledig til min tandbørste.",
          "Jeg satte blomsterne i vand og glemte min hårklemme så grundigt, at vi allerede har aftalt et tidspunkt."
        ]
      },
      {
        id: 2,
        text: "List ud, før din date vågner",
        pairs: [[2,3],[0,1]],
        examples: [
          "Jeg stillede kaffe og en croissant på natbordet, så der trods alt var noget varmt tilbage.",
          "Jeg tog hælene i hånden, listede ned i strømpesokker og børstede tænder på perronen."
        ]
      }
    ]
  },
  {
    theme: "flirt",
    level: "wild",
    items: ["AA-batterier", "en lommelygte", "et par tykke sokker", "skumfiduser", "gavepapir", "et gavemærke"],
    missions: [
      {
        id: 0,
        text: "Genopliv jeres trofaste vibrator",
        pairs: [[0,1],[0,5]],
        examples: [
          "I lygtens skær fandt jeg endelig det lille plus, der havde stået i vejen for vores store aften.",
          "Jeg lagde friske batterier på puden med kortet »Til os begge fra en, der savner sin kollega«."
        ]
      },
      {
        id: 1,
        text: "Dæmp brummen fra din kuffert",
        pairs: [[2,3],[1,2]],
        examples: [
          "Jeg pakkede synderen ind i to sokker og fyldte hulrummene med skum, som jeg senere spiste.",
          "Jeg fandt slukknappen med lygten og satte en tyk sok over den, så vi kunne få fred resten af sejlturen."
        ]
      },
      {
        id: 2,
        text: "Slør faconen på en sexshopgave",
        pairs: [[4,5],[1,3]],
        examples: [
          "Jeg krøllede papiret til to kæmpe ører og skrev »Til dig fra påskeharen«.",
          "Jeg lagde lygten ved siden af og fyldte æsken med skumfiduser, så det lignede et sæt til en tur i det fri."
        ]
      }
    ]
  },
  {
    theme: "flirt",
    level: "wild",
    items: ["et bilblad", "en køkkensvamp", "hvide stearinlys", "en rulle plaster", "ørepropper", "en æske chokolade"],
    missions: [
      {
        id: 0,
        text: "Få sengen til at knirke mindre",
        pairs: [[0,3],[1,2]],
        examples: [
          "Jeg satte et foldet bilblad fast under det korte ben med plaster, og så var der ro i undervognen.",
          "Jeg gned stearin på samlingerne og satte en svamp bag gavlen, så vi kunne få naboen ud af trekanten."
        ]
      },
      {
        id: 1,
        text: "Sig undskyld for nattens sexlyde",
        pairs: [[4,5],[0,4]],
        examples: [
          "Chokoladen var for i går, ørepropperne var en lille orientering om i aften.",
          "Jeg ringede på med ørepropper og et bilblad slået op på »Sådan dæmper du støj fra bagakslen«."
        ]
      },
      {
        id: 2,
        text: "Skjul bulen efter sengegavlen",
        pairs: [[1,2],[0,3]],
        examples: [
          "Jeg fyldte bulen med hvidt stearin og polerede med svampen til et solidt »godkendt« på tre meters afstand.",
          "Jeg satte midtersiden fast med plaster, så udlejeren nu kan nyde en flot brugt Passat."
        ]
      }
    ]
  },
  {
    theme: "flirt",
    level: "wild",
    items: ["en mikrofiberklud", "en duftgran", "en isskraber", "to varme kakaoer", "en p-skive", "en pose popcorn"],
    missions: [
      {
        id: 0,
        text: "Fjern sporene efter et bagsædeknald",
        pairs: [[0,1],[0,2]],
        examples: [
          "Jeg tørrede fodaftrykkene af sideruden og gav kabinen duften af nyfældet alibi.",
          "Jeg skrabede hjertet af den iskolde rude og pudsede initialerne væk, inden vi afleverede lånebilen."
        ]
      },
      {
        id: 1,
        text: "Bortforklar bilens duggede ruder",
        pairs: [[3,5],[2,4]],
        examples: [
          "Det var selvfølgelig dampen fra kakaoen under vores private bilbio, og her er popcornene som bevis.",
          "Jeg satte p-skiven og skrabede på ydersiden, så længe min svigerfar stod og kiggede."
        ]
      },
      {
        id: 2,
        text: "Hold en hed date på en rasteplads",
        pairs: [[3,4],[1,5]],
        examples: [
          "Jeg satte p-skiven, købte kakao og sagde, at vi havde to timer til at blive enige om morgenmaden.",
          "Jeg bød på popcorn under et lille grønt træ med udsigt til hele den sydgående trafik."
        ]
      }
    ]
  },
  {
    theme: "flirt",
    level: "wild",
    items: ["en banan", "to klementiner", "en fransk hotdog", "ketchup", "en pakke kondomer", "vingummiringe"],
    missions: [
      {
        id: 0,
        text: "Send et stuerent pikbillede",
        pairs: [[0,1],[2,3]],
        examples: [
          "Jeg arrangerede frugten i modlys og skrev »Den ser større ud, når den er moden«.",
          "Jeg tegnede en lineal med ketchup ved siden af min hotdog og rundede kærligt op."
        ]
      },
      {
        id: 1,
        text: "Øv dig i at rulle et kondom på",
        pairs: [[0,4],[2,4]],
        examples: [
          "Jeg tog generalprøven på en banan, som for en gangs skyld var præcis så krum som forventet.",
          "Jeg købte en hotdog uden dressing, for til den pris skulle jeg selv stå for alt det tekniske."
        ]
      },
      {
        id: 2,
        text: "Fri til din bolleven på tanken",
        pairs: [[0,5],[3,5]],
        examples: [
          "Jeg lod ringen glide ned over bananen og spurgte, om vi skulle dele frugtskål resten af livet.",
          "Jeg skrev »OS?« i ketchup, og da ringen var for lille, tog vi en bid af den hver."
        ]
      }
    ]
  },
  {
    theme: "flirt",
    level: "wild",
    items: ["en sprittusch", "en rulle malertape", "kuverter", "saltlakrids", "en ternet blok", "fryseposer"],
    missions: [
      {
        id: 0,
        text: "Del jeres sexlegetøj efter bruddet",
        pairs: [[0,5],[2,4]],
        examples: [
          "Jeg skrev vores navne på hver sin pose og »fælles forældremyndighed« på den med kaninen.",
          "Vi skrev hemmelige bud på ternet papir og åbnede kuverterne som til et meget lille Oscarshow."
        ]
      },
      {
        id: 1,
        text: "Afmærk din halvdel af dobbeltsengen",
        pairs: [[0,1],[3,4]],
        examples: [
          "Jeg trak en stribe tape og skrev »Pas på grænsen« lige dér, hvor min eks plejer at parkere sin røv.",
          "Jeg tegnede en målfast plan og lagde en spiselig grænse af lakrids, som rykkede sig lidt i nat."
        ]
      },
      {
        id: 2,
        text: "Få nøglen fra din eks uden at ses",
        pairs: [[1,2],[3,5]],
        examples: [
          "Jeg tapede en tom kuvert på min dør, og da jeg kom hjem, havde den taget tre nøgler og en oplukker på.",
          "Jeg foreslog en byttehandel i postkassen og lagde en pose af den lakrids, jeg plejede at stjæle."
        ]
      }
    ]
  },
  {
    theme: "flirt",
    level: "cheeky",
    items: ["vaskepulver", "en chokolademuffin", "to cappuccinoer", "et krydsordsblad", "en kuglepen", "tøjklemmer"],
    missions: [
      {
        id: 0,
        text: "Giv dit nummer på møntvaskeriet",
        pairs: [[4,5],[2,4]],
        examples: [
          "Jeg skrev et tal på hver klemme og håbede inderligt, at hun tog tøjet ned fra venstre.",
          "Jeg skrev mit nummer på hendes kaffekop og kaldte det direkte kontakt til maskine fire."
        ]
      },
      {
        id: 1,
        text: "Forlæng flirten med et ekstra skyl",
        pairs: [[2,3],[0,1]],
        examples: [
          "Jeg bød på kaffe og bad om hjælp til »to, der går hjem sammen« på to bogstaver.",
          "Jeg delte min muffin, tabte en krumme på min hvide trøje og havde heldigvis pulver til en hel vask mere."
        ]
      },
      {
        id: 2,
        text: "Find ejeren af de røde trusser",
        pairs: [[3,5],[0,4]],
        examples: [
          "Jeg klemte dem fast på forsiden af bladet lige over overskriften »Ugens store gåde«.",
          "Jeg skrev »Savner du noget rødt?« på pakken og satte den oven på min nu lyserøde skjortevask."
        ]
      }
    ]
  },
  {
    theme: "flirt",
    level: "wild",
    items: ["selvklæbende etiketter", "en kuglepen", "plastkrus", "en lommelampe", "tandtråd", "mintpastiller"],
    missions: [
      {
        id: 0,
        text: "Sortér nøglerne i swingerklubben",
        pairs: [[0,1],[1,2]],
        examples: [
          "Jeg satte navn på hvert bundt, for sidste fredag kom jeg hjem med en nøgle til en kolonihave i Køge.",
          "Jeg skrev bilmærker på krusene og måtte hurtigt ud efter et fad til alle Skodaerne."
        ]
      },
      {
        id: 1,
        text: "Find dine bukser efter et orgie",
        pairs: [[0,3],[3,4]],
        examples: [
          "Jeg lyste efter mærket med mit navn, som jeg af bitter erfaring havde sat lige over gylpen.",
          "I lyskeglen så jeg endelig det stykke tandtråd, jeg havde bundet i bæltestroppen til netop den situation."
        ]
      },
      {
        id: 2,
        text: "Hils på tandlægen til swingerfest",
        pairs: [[4,5],[1,2]],
        examples: [
          "Jeg tog en pastil og viste ham tandtråden, så vi kunne springe den sædvanlige opsang over.",
          "Jeg skrev min fødselsdato på et krus og spurgte, om jeg havde husket at melde afbud til på torsdag."
        ]
      }
    ]
  },
  {
    theme: "flirt",
    level: "wild",
    items: ["gummihandsker", "en karklud", "halspastiller", "en pakke plaster", "et boligblad", "en stor vaskesvamp"],
    missions: [
      {
        id: 0,
        text: "Leg fræk læge efter lukketid",
        pairs: [[0,2],[2,3]],
        examples: [
          "Jeg trak handskerne på med et smæld og ordinerede en pastil mod alle de lyde, der kom fra sengen.",
          "Jeg satte plaster på hans knuste hjerte og tog selv en pastil, for min lægestemme var ret dyb."
        ]
      },
      {
        id: 1,
        text: "Spil VVS’er i et frækt rollespil",
        pairs: [[0,1],[4,5]],
        examples: [
          "Jeg vred kluden iført gule handsker og meddelte, at det her vist blev en af de dyre aftentimer.",
          "Jeg pegede på badekarret i bladet og sagde, at for hans budget kunne det højst blive til et svampebad."
        ]
      },
      {
        id: 2,
        text: "Giv din kæreste en topløs bilvask",
        pairs: [[0,5],[1,4]],
        examples: [
          "Jeg gik i gang med svamp og handsker, og så opdagede vi, hvor godt man kan se ind i carporten.",
          "Jeg pudsede spejlene med kluden og holdt bladet op foran brysterne, hver gang der gik nogen forbi."
        ]
      }
    ]
  },
  {
    theme: "flirt",
    level: "cheeky",
    items: ["hudfarvet plaster", "vådservietter", "en engangsskraber", "en halsedisse", "en lommekam", "en energidrik"],
    missions: [
      {
        id: 0,
        text: "Skjul et sugemærke for chefen",
        pairs: [[0,2],[3,5]],
        examples: [
          "Jeg satte plaster på halsen og lod skraberen ligge fremme som mit eneste vidne.",
          "Jeg mødte i løbetøj med halsedisse og energidrik og påstod, at jeg var begyndt at træne til DHL."
        ]
      },
      {
        id: 1,
        text: "Skjul, at du sov på kontoret",
        pairs: [[1,5],[2,4]],
        examples: [
          "Efter et bad med tre vådservietter og en halv liter koffein var jeg klar til at møde ind for anden gang.",
          "Jeg barberede mig på gæstetoilettet og redte aftrykket af mellemrumstasten ud af pandehåret."
        ]
      },
      {
        id: 2,
        text: "Fjern læbestift før morgenmødet",
        pairs: [[1,3],[1,4]],
        examples: [
          "Jeg tog kinderne med en serviet og gemte det kys, der var gået helt gennem kraven, bag halsedissen.",
          "Jeg viklede en vådserviet om kammen og trak en hel nuance af vinrød ud af mit overskæg."
        ]
      }
    ]
  },
  {
    theme: "flirt",
    level: "wild",
    items: ["en dåse cola", "flæskesvær", "mundskyl", "mentoltyggegummi", "affaldsposer", "en luftfrisker"],
    missions: [
      {
        id: 0,
        text: "Bortforklar en prut midt i akten",
        pairs: [[0,1],[4,5]],
        examples: [
          "Jeg åbnede colaen, klemte posen med flæskesvær og spurgte, hvilken af de to lyde hun mente.",
          "Jeg bandt en knude på posen og sprayede anklagende i retning af skraldespanden."
        ]
      },
      {
        id: 1,
        text: "Skjul din natlige tur på kebabbar",
        pairs: [[4,5],[1,2]],
        examples: [
          "Jeg pakkede sølvpapiret ind i to poser og sørgede for, at hele lejligheden nu dufter af fyrreskov med chili.",
          "Jeg skyllede munden og købte flæskesvær, så jeg havde en officiel forklaring på de fedtede fingre."
        ]
      },
      {
        id: 2,
        text: "Red kysset efter hvidløgsbrødet",
        pairs: [[2,3],[0,1]],
        examples: [
          "Jeg gurglede, tyggede og fik endelig lov at komme tæt nok på til at høre, at hun også havde fået hvidløg.",
          "Vi delte cola og en pose svær, så nu har vi i det mindste samme eftersmag."
        ]
      }
    ]
  },
  {
    theme: "flirt",
    level: "cheeky",
    items: ["chokoladesovs", "flødeskum på dåse", "et bæger vaniljeis", "små træskeer", "kaffefiltre", "en flaske vand"],
    missions: [
      {
        id: 0,
        text: "Servér dig selv som dessert",
        pairs: [[0,1],[2,3]],
        examples: [
          "Jeg tegnede et hjerte på maven med chokolade og gav det en flødeskumsfrisure.",
          "Jeg balancerede isen på maven og rakte min kæreste to skeer, for vi skulle helst nå det før næste nys."
        ]
      },
      {
        id: 1,
        text: "Forklar chokolade på hotelpuden",
        pairs: [[0,2],[3,4]],
        examples: [
          "Jeg viste receptionisten isen og sovsen og forklarede, at min mand var faldet i søvn midt i desserten.",
          "Jeg viste dem skeen og det gennemblødte kaffefilter, jeg så optimistisk havde brugt som tallerken."
        ]
      },
      {
        id: 2,
        text: "Få flødeskummet ud af navlen",
        pairs: [[4,5],[2,3]],
        examples: [
          "Jeg skyllede med vand og lod filteret suge resten, som en meget lille omvendt kaffemaskine.",
          "Jeg skulle bruge den mindste ske i kiosken, og åbenbart følger der en kvart liter vaniljeis med."
        ]
      }
    ]
  },
  {
    theme: "flirt",
    level: "cheeky",
    items: ["en regnponcho", "en badebold", "en stor kop kaffe", "uldsokker", "kildevand", "papirlommetørklæder"],
    missions: [
      {
        id: 0,
        text: "Kom fra nøgenbad til natbus",
        pairs: [[0,3],[1,2]],
        examples: [
          "Jeg trak i poncho og uldsokker og lignede en festivalgæst på vej hjem tre dage for tidligt.",
          "Jeg holdt bolden strategisk foran mig og kaffen i den anden hånd, så chaufføren selv måtte trykke stop."
        ]
      },
      {
        id: 1,
        text: "Varm din flirt op efter vinterbadet",
        pairs: [[2,3],[0,1]],
        examples: [
          "Kaffen var til hænderne og sokkerne til fødderne, så jeg fik ansvaret for alt det midt imellem.",
          "Vi sad på en halvflad badebold under samme poncho, og pludselig var der fjorten grader for meget."
        ]
      },
      {
        id: 2,
        text: "Få sandet ud af røvsprækken",
        pairs: [[4,5],[0,3]],
        examples: [
          "Jeg byggede et lille rejsebidet af en flaske kildevand og klarede resten med tre lag papir.",
          "Bag ponchoen fik den ene uldsok en sidste ærefuld opgave."
        ]
      }
    ]
  },
  {
    theme: "fest",
    level: "cheeky",
    items: ["en sort tusch", "et hvidt kort", "en rulle tape", "papirservietter", "rød læbestift", "et dameblad"],
    missions: [
      {
        id: 0,
        text: "Slet eksen fra bryllupstalen",
        pairs: [[0,4],[2,5]],
        examples: [
          "Jeg stregede Pia ud og satte et kys over plamagen.",
          "Jeg klippede »mit livs kærlighed« ud af en brevkasse og tapede det hen over »hende fra Herning«."
        ]
      },
      {
        id: 1,
        text: "Undgå svigermor som borddame",
        pairs: [[0,1],[2,3]],
        examples: [
          "Jeg lavede et nyt bordkort til mig selv og satte det mellem de to, der havde været med på Ibiza.",
          "Jeg spærrede min stol af med tape og servietter og bad tjeneren finde en, der kunne holde."
        ]
      },
      {
        id: 2,
        text: "Send gommen et frækt telegram",
        pairs: [[1,4],[3,5]],
        examples: [
          "Jeg kyssede kortet og skrev under med »Alle os fra Herning«.",
          "Jeg foldede en serviet om bladets undertøjsannonce og bad toastmasteren læse vaskeanvisningen sensuelt."
        ]
      }
    ]
  },
  {
    theme: "fest",
    level: "cheeky",
    items: ["et glas karrysild", "røde servietter", "pebernødder", "gavepapir", "en juleøl", "smuttede mandler"],
    missions: [
      {
        id: 0,
        text: "Dæk over kysset med chefen",
        pairs: [[1,4],[0,1]],
        examples: [
          "Jeg nåede at fjerne læbestiften med en ølvåd serviet, før HR fik slået blitzen til.",
          "Jeg kom karry på hans krave og duppede begge pletter væk under stor ståhej om sild."
        ]
      },
      {
        id: 1,
        text: "Snyd dig til mandelgaven",
        pairs: [[2,5],[1,5]],
        examples: [
          "Jeg smuglede en mandel ind i munden sammen med årets sidste håndfuld pebernødder.",
          "Jeg gemte en mandel i servietten og tørrede mig meget grundigt om munden efter første skefuld."
        ]
      },
      {
        id: 2,
        text: "Smut tidligt med en kollega",
        pairs: [[3,4],[0,2]],
        examples: [
          "Jeg pakkede én øl ind og spurgte, om han ville hjælpe mig med at bære den hjem.",
          "Vi delte en sild med knuste pebernødder, og ingen stillede spørgsmål, da vi begge fik det skidt."
        ]
      }
    ]
  },
  {
    theme: "fest",
    level: "cheeky",
    items: ["en ternet blok", "en kuglepen", "saltstænger", "en muffin", "vingummiringe", "en pose peanuts"],
    missions: [
      {
        id: 0,
        text: "Forklar bilaget fra stripklubben",
        pairs: [[0,1],[2,3]],
        examples: [
          "Jeg tegnede en stang med en pil opad og bogførte besøget som et kursus i lodret vækst.",
          "Jeg stak en saltstang i kagen og genopførte hele kurset i ergonomi for chefen."
        ]
      },
      {
        id: 1,
        text: "Bluf dig gennem budgetmødet",
        pairs: [[4,5],[0,2]],
        examples: [
          "Jeg viste omsætningen som en stor cirkel af vingummi og lagde lønpuljen i midten, én enkelt nød.",
          "Jeg lagde et søjlediagram af saltstænger på blokken og knækkede lidt af udgifterne, hver gang chefen rynkede panden."
        ]
      },
      {
        id: 2,
        text: "Bed om mere i løn uden et ord",
        pairs: [[1,5],[0,4]],
        examples: [
          "Jeg skrev »Min løn« på posen med peanuts og skubbede den over til chefen.",
          "Jeg lagde tre ekstra nuller af vingummi efter min månedsløn på papiret."
        ]
      }
    ]
  },
  {
    theme: "fest",
    level: "cheeky",
    items: ["en æske vaskepulver", "en bærepose", "et par sorte sokker", "malertape", "gule huskesedler", "en chokoladebar"],
    missions: [
      {
        id: 0,
        text: "Skjul din string i fællesvasken",
        pairs: [[1,2],[0,3]],
        examples: [
          "Jeg stoppede tre gram blonde i en sok og gik hjem med en helt almindelig pose mørk vask.",
          "Jeg tapede den fast bag på vaskepulveret og bar æsken ud med forsiden fremad."
        ]
      },
      {
        id: 1,
        text: "Flirt med naboen via tørresnoren",
        pairs: [[2,4],[3,5]],
        examples: [
          "Jeg hængte en ensom sok op med sedlen »Også single?«",
          "Jeg tapede en Mars fast på snoren og spurgte, om vi skulle dele den under stjernerne."
        ]
      },
      {
        id: 2,
        text: "Snup opgangens bedste vasketid",
        pairs: [[4,5],[0,1]],
        examples: [
          "Jeg lagde chokolade på maskinen og bød en plade til på en seddel, hvis jeg fik lørdag klokken ti.",
          "Jeg reserverede maskinen med pulver på toppen og en fyldt pose foran lågen, præcis som med en liggestol på Mallorca."
        ]
      }
    ]
  },
  {
    theme: "fest",
    level: "cozy",
    items: ["mørke solbriller", "salmiakbolsjer", "lommetørklæder", "chilinødder", "en buket roser", "en æske fyldte chokolader"],
    missions: [
      {
        id: 0,
        text: "Fæld en tåre under fars tale",
        pairs: [[1,2],[0,3]],
        examples: [
          "Jeg havde tre salmiakbomber i munden og lommetørklædet klar, da far sagde »kære alle«.",
          "Jeg tyggede mig igennem de stærkeste nødder og skubbede brillerne op ved første tåre."
        ]
      },
      {
        id: 1,
        text: "Slip for den date, mor har fikset",
        pairs: [[0,4],[2,5]],
        examples: [
          "Jeg ankom i mørke briller med en stor buket og sagde, at jeg ikke måtte røbe hans navn endnu.",
          "Jeg sad og hulkede over en halv æske chokolade, til mor aflyste min date med tandlægen."
        ]
      },
      {
        id: 2,
        text: "Bliv mosters yndlingsarving",
        pairs: [[4,5],[1,3]],
        examples: [
          "Jeg mødte op med roser og fyldte chokolader på den fødselsdag, hvor min bror nøjedes med et like.",
          "Jeg fyldte hendes slikskål med salmiak og chilinødder, for hun elsker at se mine fætre svede."
        ]
      }
    ]
  },
  {
    theme: "fest",
    level: "wild",
    items: ["en pakke kondomer", "en flaske danskvand", "tre bananer", "sugerør", "vingummibamser", "en sovemaske"],
    missions: [
      {
        id: 0,
        text: "Lav en fræk polterabendquiz",
        pairs: [[0,2],[1,3]],
        examples: [
          "Jeg bad dem gætte størrelsen på kondomet ud fra bananen, og brudens mor bad om sværere spørgsmål.",
          "Jeg lavede lyden fra en fræk filmscene med sugerør i danskvand, og gommen gættede den på to bobler."
        ]
      },
      {
        id: 1,
        text: "Byg bryllupsnatten i miniature",
        pairs: [[3,4],[0,4]],
        examples: [
          "Jeg byggede en himmelseng af fire sugerør og lod to splitternøgne bjørne indvie den.",
          "Jeg puttede to bamser i ét kondom, for de havde selv valgt en dobbelt sovepose på bryllupsrejsen."
        ]
      },
      {
        id: 2,
        text: "Arrangér en billig striptease",
        pairs: [[2,3],[1,5]],
        examples: [
          "Jeg gav bananen en stang af sugerør og skrællede den langsomt til Joe Cocker.",
          "Gommen tog sovemasken på, jeg åbnede danskvandet med et hvæs og hviskede »Så røg bukserne«."
        ]
      }
    ]
  },
  {
    theme: "fest",
    level: "cheeky",
    items: ["et ugeblad", "en sprittusch", "vingummimænd", "en foliebakke", "fyrfadslys", "en flaske boblevand"],
    missions: [
      {
        id: 0,
        text: "Få flertal for nøgenbadning i gården",
        pairs: [[2,3],[0,1]],
        examples: [
          "Jeg satte nøgne vingummimænd i en foliebakke og viste, hvor lidt plads et friluftsbad tager.",
          "Jeg stregede alt badetøjet over i sommernummeret og sendte spareforslaget rundt."
        ]
      },
      {
        id: 1,
        text: "Gør årsmødet til en date",
        pairs: [[4,5],[0,2]],
        examples: [
          "Jeg tændte to lys og skænkede bobler til den eneste anden, der var mødt op.",
          "Jeg delte slikket med næstformanden og sprang direkte til ugebladets partest."
        ]
      },
      {
        id: 2,
        text: "Afbryd formandens enetale",
        pairs: [[3,5],[1,4]],
        examples: [
          "Jeg slog på foliebakken med flasken, og for første gang i 19 år holdt formanden en pause.",
          "Jeg skrev »taletid« på et fyrfadslys med fire timers brændetid, og han nåede kun til punkt to."
        ]
      }
    ]
  },
  {
    theme: "fest",
    level: "cozy",
    items: ["en æske tændstikker", "kaffebønner", "en rulle halsbolsjer", "en kuglepen", "et skrabelod", "pastaskruer"],
    missions: [
      {
        id: 0,
        text: "Red dig efter et falsk banko",
        pairs: [[1,4],[0,3]],
        examples: [
          "Jeg skænkede kaffe og et skrabelod til præmiebordet, så vi kunne kalde det en sponsormeddelelse.",
          "Jeg skubbede diskret tændstikken en række op med min kuglepen og bad dem tælle igen."
        ]
      },
      {
        id: 1,
        text: "Scor ham, der råber tallene op",
        pairs: [[3,4],[1,2]],
        examples: [
          "Jeg skrev mit nummer bag på loddet og sagde »Ring, hvis du vil dele gevinsten«.",
          "Jeg tilbød et halsbolsje nu og en kop friskmalet kaffe hos mig bagefter."
        ]
      },
      {
        id: 2,
        text: "Skaf brikker til tre bankoplader",
        pairs: [[0,1],[2,5]],
        examples: [
          "Jeg dækkede tallene med bønner og lagde en tændstik på tværs af hver færdig række.",
          "Jeg brugte pastaskruer på de to første plader og halsbolsjer på den, jeg troede mindst på."
        ]
      }
    ]
  },
  {
    theme: "fest",
    level: "cozy",
    items: ["en pose chips", "en flaske cola", "en pose ris", "papkrus", "en citron", "honningpastiller"],
    missions: [
      {
        id: 0,
        text: "Lav torden til kirkekorets koncert",
        pairs: [[0,1],[2,3]],
        examples: [
          "Jeg knaldede chipsposen sammen og åbnede den rystede cola. Præsten fik første regnbyge.",
          "Jeg hældte ris frem og tilbage mellem krusene og kaldte det regn mod kirketaget."
        ]
      },
      {
        id: 1,
        text: "Gør koret klar til en sømandsvise",
        pairs: [[0,2],[3,4]],
        examples: [
          "Jeg lagde ris i den tomme chipspose og vuggede den, til basserne blev søsyge.",
          "Jeg delte citronbåde ud i krus, så vi kunne synge verset om skørbug med den rette grimasse."
        ]
      },
      {
        id: 2,
        text: "Snup soloen fra førstesopranen",
        pairs: [[4,5],[1,5]],
        examples: [
          "Jeg viste min citron og mine honningpastiller som bevis på, at jeg var den eneste, der investerede i min stemme.",
          "Jeg satte en kold cola og pastiller på hans nodestativ og sagde, at resten kom efter andet vers."
        ]
      }
    ]
  },
  {
    theme: "fest",
    level: "cozy",
    items: ["en sportsdrik", "sportstape", "en engangsskraber", "barberskum", "et par lange strømper", "et lille dannebrogsflag"],
    missions: [
      {
        id: 0,
        text: "Spil skadet før straffesparket",
        pairs: [[0,4],[1,5]],
        examples: [
          "Jeg proppede flasken ned i strømpen og viste træneren min voldsomt hævede læg.",
          "Jeg tapede flaget fast langs knæet som en meget patriotisk skinne."
        ]
      },
      {
        id: 1,
        text: "Vind prisen for holdets bedste ben",
        pairs: [[2,3],[1,4]],
        examples: [
          "Jeg skummede op og barberede kun forsiden af benene, for juryen sad alligevel på samme tribune.",
          "Jeg tapede strømperne fast helt oppe ved lårene og stillede op i kategorien »mest mystik«."
        ]
      },
      {
        id: 2,
        text: "Hold sejrsfest efter et nederlag",
        pairs: [[0,5],[3,4]],
        examples: [
          "Jeg viftede med flaget og tømte sportsdrikken over ham, der endelig fik ram på bolden.",
          "Jeg brugte en strømpe som sprøjtepose og skrev »Vi vandt 3. halvleg« med barberskum på spejlet."
        ]
      }
    ]
  },
  {
    theme: "fest",
    level: "cozy",
    items: ["et bilblad", "et dufttræ", "pilotbriller", "en lommekam", "hårvoks", "en bilnøglering"],
    missions: [
      {
        id: 0,
        text: "Spil rig til 25-årstræffet",
        pairs: [[0,2],[1,5]],
        examples: [
          "Jeg pegede på den dyreste bil i bladet og sænkede pilotbrillerne, da jeg sagde »vinterbilen«.",
          "Jeg lagde nøgleringen og et dufttræ på bordet og brokkede mig over, at læderkabinen stadig lugtede af ny bil."
        ]
      },
      {
        id: 1,
        text: "Skjul månen på gruppebilledet",
        pairs: [[3,4],[0,2]],
        examples: [
          "Jeg redte de seks længste hår ind over midten og brugte en hel dåse voks på at holde broen på plads.",
          "Jeg tog pilotbriller på og holdt bladet som solskærm, selv om vi stod i gymnastiksalen."
        ]
      },
      {
        id: 2,
        text: "Genskab dit look fra gymnasiet",
        pairs: [[0,4],[1,3]],
        examples: [
          "Jeg formede to spidse horn med hårvoks ligesom ham på forsiden af bilbladet.",
          "Jeg redte en midterskilning og hængte dufttræet i øret, for det var fars Opel, de huskede mig på."
        ]
      }
    ]
  },
  {
    theme: "fest",
    level: "cheeky",
    items: ["en tandbørste", "to croissanter", "appelsinjuice", "en søndagsavis", "vådservietter", "en liter mælk"],
    missions: [
      {
        id: 0,
        text: "Få din nattegæst ud i al hemmelighed",
        pairs: [[0,3],[1,2]],
        examples: [
          "Jeg gemte tandbørsten i avisen og sendte ham af sted som avisbud. Vi mødtes ved bageren.",
          "Jeg lokkede svigermor ud i gården med juice og croissanter, mens han smuttede ned på caféen."
        ]
      },
      {
        id: 1,
        text: "Få nattens flirt til at flytte ind",
        pairs: [[0,1],[3,5]],
        examples: [
          "Jeg tilbød egen tandbørste og croissanter på sengen, og det kunne hendes udlejer i Valby ikke matche.",
          "Over et glas mælk viste jeg hende i avisen, hvad et enkeltværelse ellers koster i København."
        ]
      },
      {
        id: 2,
        text: "Forklar din hjemkomst klokken ni",
        pairs: [[3,4],[1,5]],
        examples: [
          "Jeg tørrede diskoteksstemplet af håndleddet og sagde, at jeg havde stået i kø til søndagsavisen.",
          "Jeg har da bare været ude efter morgenbrød og mælk, skat. Ja, siden klokken to."
        ]
      }
    ]
  },
  {
    theme: "fest",
    level: "cheeky",
    items: ["to franske hotdogbrød", "ristede løg", "remoulade", "en dåse baked beans", "en pose flæskesvær", "stærk sennep"],
    missions: [
      {
        id: 0,
        text: "Red grillfestens eneste veganer",
        pairs: [[1,3],[0,5]],
        examples: [
          "Jeg toppede de varme bønner med ristede løg og kaldte retten en engelsk bøf i opløsning.",
          "Jeg fyldte et brød med stærk sennep og præsenterede »Den sygemeldte frankfurter«."
        ]
      },
      {
        id: 1,
        text: "Lav et frækt fad til vejfesten",
        pairs: [[0,2],[1,5]],
        examples: [
          "Jeg lagde de to brød med hullerne opad og lod gæsterne selv styre remouladetuben.",
          "Jeg tegnede en bar bagdel i sennep og gav den en diskret behåring af ristede løg."
        ]
      },
      {
        id: 2,
        text: "Skjul de forkullede grillpølser",
        pairs: [[1,4],[0,2]],
        examples: [
          "Jeg panerede pølserne i knuste flæskesvær og ristede løg, så folk forventede, at det knasede.",
          "Jeg stoppede hver pølse i et lukket brød og forseglede gerningsstedet med remoulade."
        ]
      }
    ]
  },
  {
    theme: "ude",
    level: "wild",
    items: ["gule gummihandsker", "en cykellygte", "en sprittusch", "tøjklemmer", "sorte affaldssække", "stanniol"],
    missions: [
      {
        id: 0,
        text: "Find dit telt efter sidste koncert",
        pairs: [[0,1],[2,5]],
        examples: [
          "Jeg pustede en handske op og lod baglygten blinke i den. Kun ét telt vinkede til mig.",
          "Jeg skrev MIN SENG på et skilt af stanniol. Det lyste op i skæret fra mobilen."
        ]
      },
      {
        id: 1,
        text: "Skjul teltsex for nabolejren",
        pairs: [[3,4],[0,2]],
        examples: [
          "Jeg satte sorte sække fast foran myggenettet. De havde kun købt billet til musikken.",
          "Jeg skrev BANK PÅ SENERE på en gul hånd og stak den ud ad lynlåsen."
        ]
      },
      {
        id: 2,
        text: "Åbn en natklub i festivallejren",
        pairs: [[1,5],[2,4]],
        examples: [
          "Jeg lyste på en kugle af krøllet stanniol og drejede den i takt med bassen.",
          "Jeg skrev VIP på en sort sæk og klippede en dør i den. Der var kø før midnat."
        ]
      }
    ]
  },
  {
    theme: "ude",
    level: "wild",
    items: ["en bøllehat", "et ugeblad", "en bakke jordbær", "solcreme", "et badehåndklæde", "en køletaske"],
    missions: [
      {
        id: 0,
        text: "Skjul en rejsning på nudiststranden",
        pairs: [[0,1],[4,5]],
        examples: [
          "Jeg læste ugebladet i skødet. Da jeg rejste mig, måtte hatten med ned.",
          "Jeg satte køletasken foran mig og hængte håndklædet over det åbne låg. Privat terrasse."
        ]
      },
      {
        id: 1,
        text: "Lav en fræk strandkalender",
        pairs: [[0,2],[3,4]],
        examples: [
          "Et jordbær på hvert bryst og hatten på skrå. Ikke på hovedet.",
          "Jeg tegnede en hvid bikini med faktor 50 og lagde mig på det stribede håndklæde."
        ]
      },
      {
        id: 2,
        text: "Få Blokhus til at ligne Bali",
        pairs: [[1,2],[3,5]],
        examples: [
          "Jeg slog op på en rejseannonce og tog et nærbillede af bærrene med udsigt til palmer.",
          "Jeg stillede mobilen på køletasken og tegnede en palme i solcreme på mit lår. Klik!"
        ]
      }
    ]
  },
  {
    theme: "ude",
    level: "cheeky",
    items: ["en æggesandwich", "et marcipanbrød", "en appelsin", "en pose chips", "lynlåsposer", "en kuglepen"],
    missions: [
      {
        id: 0,
        text: "Skjul en prut i stillezonen",
        pairs: [[0,2],[3,4]],
        examples: [
          "Æggene fik skylden, og jeg skrællede appelsinen som en slags offentlig undskyldning.",
          "Jeg knitrede med chipsene og pressede luften ud af en pose. Så var lyden genskabt."
        ]
      },
      {
        id: 1,
        text: "Spis lydløst i lyntoget",
        pairs: [[0,1],[2,4]],
        examples: [
          "Blødt brød med æg og blødt brød med marcipan. Ingen knas før Nyborg.",
          "Jeg pillede appelsinen i mellemgangen og listede bådene ind i en lydløs pose."
        ]
      },
      {
        id: 2,
        text: "Flirt uden et ord i stillezonen",
        pairs: [[1,5],[0,4]],
        examples: [
          "Jeg skrev mit nummer på marcipanbrødet. Nu lå bolden på klapbordet overfor.",
          "Jeg lagde en halv sandwich i en pose og tegnede et hjerte i duggen på indersiden."
        ]
      }
    ]
  },
  {
    theme: "ude",
    level: "cheeky",
    items: ["ferskenringe", "en citronvand", "et postkort", "en kuglepen", "salte sild", "en lakridspibe"],
    missions: [
      {
        id: 0,
        text: "Hold bryllup på færgen",
        pairs: [[0,1],[2,3]],
        examples: [
          "Vi fik en ferskenring på hver og delte en gul sodavand. Bobler skal der til.",
          "Jeg skrev vielsesattesten bag på et luftfoto af Odden. Vidnerne stod i kø til buffeten."
        ]
      },
      {
        id: 1,
        text: "Invitér din flirt med i kahytten",
        pairs: [[2,5],[0,3]],
        examples: [
          "Jeg lagde en lakridspibe på kortet med teksten »Skal vi lege kaptajn?«",
          "Jeg skrev mit kahytsnummer på posen og tilbød en ring helt uden forpligtelser."
        ]
      },
      {
        id: 2,
        text: "Begrav et forlist forhold til søs",
        pairs: [[1,4],[2,4]],
        examples: [
          "Jeg sank en salt sild for hvert år og skyllede sorgen ned med citronvand.",
          "Jeg lagde en sild på postkortets havudsigt og holdt en tale om ham, der slap væk."
        ]
      }
    ]
  },
  {
    theme: "ude",
    level: "cozy",
    items: ["hårelastikker", "vingummitænder", "en lommekam", "solbriller", "mintpastiller", "vådservietter"],
    missions: [
      {
        id: 0,
        text: "Vind dagens vildeste rutsjebanefoto",
        pairs: [[1,3],[0,2]],
        examples: [
          "Jeg smilede bredt med mørke briller og ti ekstra vingummitænder. Selv mit tandkød var solbrunt.",
          "Jeg touperede to små rottehaler til horn. Tyngdekraften klarede resten."
        ]
      },
      {
        id: 1,
        text: "Bliv kysseklar efter karrusellen",
        pairs: [[4,5],[2,3]],
        examples: [
          "Jeg tørrede hagen og tog en mint. Den sidste tur havde smagt af frokost to gange.",
          "Jeg redte håret tilbage og skjulte de våde øjne bag mørke glas. Ren filmstjerne."
        ]
      },
      {
        id: 2,
        text: "Spil vampyr i Sommerland",
        pairs: [[1,2],[3,4]],
        examples: [
          "Jeg redte en spids i panden og lod to vingummihugtænder hænge over underlæben.",
          "En hvid pastil i hver mundvig og sorte briller mod solen. Så kunne jeg tage dagvagten."
        ]
      }
    ]
  },
  {
    theme: "ude",
    level: "cheeky",
    items: ["et ugeblad", "en toiletrulle", "pakketape", "en tyk tusch", "et dufttræ", "mintchokolade"],
    missions: [
      {
        id: 0,
        text: "Vis, at et wc uden lås er optaget",
        pairs: [[0,2],[1,3]],
        examples: [
          "Jeg tapede forsiden over det grønne felt på døren. »Vi er flyttet sammen« måtte række.",
          "Jeg skrev HER SIDDER JEG og rullede beskeden ud under døren på tre lag ekstra blødt."
        ]
      },
      {
        id: 1,
        text: "Giv havnens lokum fem stjerner",
        pairs: [[1,4],[0,5]],
        examples: [
          "Jeg foldede papiret i en spids og hængte en duft af fyrreskov i vinduet.",
          "Jeg lagde et nyt blad på cisternen med en lille mint på. Der var jo ingen hovedpude."
        ]
      },
      {
        id: 2,
        text: "Læg op til en date i toiletkøen",
        pairs: [[3,5],[0,4]],
        examples: [
          "Jeg skrev mit nummer på chokoladen. Han kunne lige tygge på det, mens han ventede.",
          "Jeg tilbød hende en tur i skoven og viftede med grantræet over en skovsø i bladet."
        ]
      }
    ]
  },
  {
    theme: "ude",
    level: "cozy",
    items: ["en fransk hotdog", "kaffe med låg", "en papirpose", "en kuglepen", "en powerbank", "et ladekabel"],
    missions: [
      {
        id: 0,
        text: "Find festen med en død mobil",
        pairs: [[4,5],[2,3]],
        examples: [
          "Jeg gav mobilen strøm nok til at læse »ny adresse« og de 43 beskeder bagefter.",
          "Jeg fik bartenderen til at tegne ruten på posen. Den brune streg var åen, håber jeg."
        ]
      },
      {
        id: 1,
        text: "Mød din blinddate i taxakøen",
        pairs: [[1,3],[0,2]],
        examples: [
          "Jeg skrev hans navn på koppen og råbte det op som en forelsket barista.",
          "Vi havde aftalt et diskret signal. Jeg vinkede med en fransk i en brun papirpose."
        ]
      },
      {
        id: 2,
        text: "Hold dig vågen i taxaen til Køge",
        pairs: [[0,1],[1,4]],
        examples: [
          "Jeg skiftede mellem sort kaffe og en fransk med ekstra chili. Mine øjne løb til Greve.",
          "Kaffe til mig og strøm til mobilen. Så kunne min mor holde sin tale om taxapriser færdig."
        ]
      }
    ]
  },
  {
    theme: "ude",
    level: "cheeky",
    items: ["en hårbørste", "skumfiduser", "rød læbestift", "en regnponcho", "hårspray", "saltede peanuts"],
    missions: [
      {
        id: 0,
        text: "Få hele bodegaen til at synge med",
        pairs: [[0,5],[2,3]],
        examples: [
          "Jeg sendte hårbørsten ned langs baren og gav en håndfuld nødder for hvert omkvæd.",
          "Jeg skrev LA LA LA med rødt hen over ponchoen og vendte ryggen til publikum."
        ]
      },
      {
        id: 1,
        text: "Posér til dit første dansktopcover",
        pairs: [[0,4],[1,2]],
        examples: [
          "Jeg børstede håret op til loftet og lakerede det fast. Så var der plads til titlen.",
          "Jeg satte et rødt kys på to skumfiduser og holdt dem ved kinderne. Pladen hed Blød på dig."
        ]
      },
      {
        id: 2,
        text: "Dans striptease til krobal",
        pairs: [[1,3],[0,3]],
        examples: [
          "Jeg smed ponchoen i sidste vers og afslørede, hvad 14 skumfiduser kan gøre for et par trusser.",
          "Jeg sang ned i børsten og lod en skulder glide fri af plastikken for hvert »åh«."
        ]
      }
    ]
  },
  {
    theme: "ude",
    level: "cheeky",
    items: ["et net brænde", "sejlgarn", "mariekiks", "skumfiduser", "en plade mørk chokolade", "grillspyd"],
    missions: [
      {
        id: 0,
        text: "Byg et shelter til en mus",
        pairs: [[0,1],[2,3]],
        examples: [
          "Jeg bandt tre stykker brænde sammen til et A. Der blev endda plads til en lille hems.",
          "Jeg byggede vægge af kiks med lune skumfiduser som mørtel. Morgenmaden var inkluderet."
        ]
      },
      {
        id: 1,
        text: "Bed om et kys ved lejrbålet",
        pairs: [[1,5],[3,4]],
        examples: [
          "Jeg lagde et hjerte af snor og stavede KYS med grillspyd. S’et kostede fire knæk.",
          "Jeg dyppede en skumfidus i chokolade og skrev »Møs?« på min håndflade."
        ]
      },
      {
        id: 2,
        text: "Lav en sexet dessert i et shelter",
        pairs: [[3,5],[2,4]],
        examples: [
          "Jeg ristede to skumfiduser på samme spyd, til de var helt klistret sammen. Et diskret hint.",
          "Jeg lagde en lun chokoladeknap midt på hver kiks og serverede dem parvis. Frække Marie."
        ]
      }
    ]
  },
  {
    theme: "ude",
    level: "cheeky",
    items: ["varm kakao", "et par uldsokker", "en appelsin", "pebermyntete", "to kanelsnegle", "et stort håndklæde"],
    missions: [
      {
        id: 0,
        text: "Vind prisen for saunaens bedste røv",
        pairs: [[0,1],[3,5]],
        examples: [
          "Jeg tog kun uldsokker på og skrev mit startnummer med kakao på den ene balle.",
          "Jeg slog håndklædet ud som et scenetæppe og trådte baglæns gennem dampen fra min te."
        ]
      },
      {
        id: 1,
        text: "Opfind en ny duft til saunagus",
        pairs: [[2,3],[4,5]],
        examples: [
          "Jeg lod appelsinskal trække i pebermyntete. Vi døbte den Tandpasta efter morgenjuice.",
          "Jeg viftede duften fra de lune snegle rundt med håndklædet. Næste hold bestilte smør til."
        ]
      },
      {
        id: 2,
        text: "Hold en billig date på badebroen",
        pairs: [[0,4],[2,5]],
        examples: [
          "Vi delte en kop kakao, men fik en snegl hver. Jeg kender grænsen for intimitet.",
          "Vi sad på håndklædet og delte appelsinen båd for båd. En hel havnerundfart for en tier."
        ]
      }
    ]
  },
  {
    theme: "ude",
    level: "wild",
    items: ["en pakke plastre", "en sort tusch", "en rød læbestift", "et postkort", "en æske kondomer", "et rødt tørklæde"],
    missions: [
      {
        id: 0,
        text: "Forklæd dig som en rockstjerne",
        pairs: [[0,1],[2,5]],
        examples: [
          "Jeg tegnede en autograf på et plaster og satte det på kinden. Min første fan var mig selv.",
          "Jeg bandt tørklædet om panden og tegnede en lynstribe med læbestift. Så manglede jeg kun et band."
        ]
      },
      {
        id: 1,
        text: "Giv dit engangsknald en souvenir",
        pairs: [[2,3],[1,4]],
        examples: [
          "Jeg satte et kys bag på et postkort fra Randers. Så var der en seværdighed på begge sider.",
          "Jeg skrev »Tak for i nat« på æsken og satte mit nummer under »Bedst før«."
        ]
      },
      {
        id: 2,
        text: "Husk dit garderobenummer i byen",
        pairs: [[0,2],[1,5]],
        examples: [
          "Jeg skrev 69 med læbestift på et plaster på håndleddet. Tallet havde jeg nu nok husket.",
          "Jeg skrev nummeret på tørklædet og bandt det om armen. Den arm skulle også med hjem."
        ]
      }
    ]
  },
  {
    theme: "ude",
    level: "wild",
    items: ["to nakkepuder", "et fleecetæppe", "to tandbørster", "en pose müslibarer", "en plastikdug", "to kopper kaffe"],
    missions: [
      {
        id: 0,
        text: "Snup en lur på en tysk rasteplads",
        pairs: [[0,1],[2,5]],
        examples: [
          "Jeg lagde sædet ned og pakkede mig ind i fleece. Pude nummer to var til gearstangen.",
          "Tandbørsterne og kaffen stod klar til vækning. Jeg stillede alarmen til næste gang, nogen sagde »Hamborg«."
        ]
      },
      {
        id: 1,
        text: "Servér brunch i bagagerummet",
        pairs: [[4,5],[1,3]],
        examples: [
          "Jeg dækkede op med dug og varm kaffe lige oven på reservehjulet.",
          "Jeg bredte tæppet ud og skar barerne i tynde skiver. Så var der 24 små retter."
        ]
      },
      {
        id: 2,
        text: "Gør klar til et knald i bilen",
        pairs: [[0,4],[1,2]],
        examples: [
          "En pude til hvert knæ og en vaskbar dug i bunden. Den bil var trods alt lejet.",
          "Jeg hængte tæppet over bagruden og bød på fælles tandbørstning. Vi havde fået hvidløg."
        ]
      }
    ]
  },
  {
    theme: "ude",
    level: "cozy",
    items: ["ketchup", "en hvid papirdug", "to papkrus", "en pose popcorn", "en rød sodavand", "en bakke fritter"],
    missions: [
      {
        id: 0,
        text: "Lav et spiseligt Dannebrog",
        pairs: [[0,5],[3,4]],
        examples: [
          "Jeg dækkede fritterne med ketchup og lod to striber kartoffel stå som kors.",
          "Jeg lagde et kors af hvide popcorn på bordet og farvede resten med rød sodavand."
        ]
      },
      {
        id: 1,
        text: "Pisk stemningen op på tribunen",
        pairs: [[2,3],[0,1]],
        examples: [
          "Jeg lukkede popcorn inde mellem to krus og rystede løs. En rangle med indbygget pausemad.",
          "Jeg skrev KOM SÅ med ketchup på dugen. Det sidste bogstav dryppede lidt i overtiden."
        ]
      },
      {
        id: 2,
        text: "Trøst en svensk fan efter 0-5",
        pairs: [[2,4],[1,5]],
        examples: [
          "Vi delte en rød sodavand i to krus. Endelig fik de uafgjort.",
          "Jeg foldede et hvidt flag af dugen og tilbød fred med en stor bakke fritter."
        ]
      }
    ]
  },
  {
    theme: "hjemme",
    level: "wild",
    items: ["en grapefrugt", "en gummihandske", "en dåse ferskner", "en grydeske", "en pose chips", "en tube remoulade"],
    missions: [
      {
        id: 0,
        text: "Dub en pornofilm i dit køkken",
        pairs: [[0,1],[2,5]],
        examples: [
          "Jeg æltede grapefrugten med gummihandske. Lydmanden bad mig tage den lidt mere med ro.",
          "Jeg klemte en næsten tom remouladetube ned i ferskenlagen. Instruktøren bad om et lidt tørrere take."
        ]
      },
      {
        id: 1,
        text: "Indspil et mord til en krimi",
        pairs: [[0,3],[2,4]],
        examples: [
          "Ét dask på grapefrugten med grydeskeen. Så var der en ledig stilling som godsejer.",
          "Jeg trådte på chipsene og væltede dåsen ned ad trappen. Sådan døde en mand på 120 kilo."
        ]
      },
      {
        id: 2,
        text: "Giv en tegnefilmsprut mere bund",
        pairs: [[1,4],[3,5]],
        examples: [
          "Jeg slap luften ud af handsken i en tom chipspose. Nu var der rumklang på.",
          "Jeg trak skaftet på skeen meget langsomt ud af remouladetuben. Sådan lyder en flodhest på første række i teatret."
        ]
      }
    ]
  },
  {
    theme: "hjemme",
    level: "wild",
    items: ["en måtte til bilen", "en buket roser", "et dameblad", "en rulle pakketape", "en flaske hvidvin", "et duftlys"],
    missions: [
      {
        id: 0,
        text: "Skjul hullet efter en stripperstang",
        pairs: [[0,1],[2,3]],
        examples: [
          "Måtten dækkede hullet i gulvet. En langstilket rose hang ned fra hullet i loftet.",
          "Jeg tapede en boligside op over hullet. Lejligheden fik lige et ekstra køkken."
        ]
      },
      {
        id: 1,
        text: "Sælg din sexkælder som wellnessrum",
        pairs: [[1,5],[0,4]],
        examples: [
          "Rosenblade på briksen og duftlys i håndjernene. Ejendomsmægleren skrev parmassage.",
          "Man fik et glas hvidvin og tørrede fødderne på vej ind. Det gav mig tid til at gemme gyngen."
        ]
      },
      {
        id: 2,
        text: "Gør klar til en nøgen fremvisning",
        pairs: [[2,4],[3,5]],
        examples: [
          "Et glas til nerverne og et blad til de steder, der ikke var med i salgsopstillingen.",
          "Jeg tapede gardinerne helt tæt og tændte ét lys. God beliggenhed, begrænset indkig."
        ]
      }
    ]
  },
  {
    theme: "hjemme",
    level: "cheeky",
    items: ["selvbruner", "køkkensvamp", "en dåse tun", "et målebånd", "babyolie", "en proteinbar"],
    missions: [
      {
        id: 0,
        text: "Mal en sixpack til nøgenkalenderen",
        pairs: [[0,1],[4,5]],
        examples: [
          "Jeg duppede seks brune firkanter på maven. Svampen havde lige den størrelse, jeg altid har drømt om.",
          "Jeg tegnede med olie og dryssede barens krummer i stregerne. Endelig kunne man se, at jeg tog protein."
        ]
      },
      {
        id: 1,
        text: "Snyd dig til et før- og efterbillede",
        pairs: [[2,3],[0,4]],
        examples: [
          "Før målte jeg over tunen under trøjen. Efter havde jeg spist den.",
          "Før var jeg bleg. Efter var jeg brun og blank. Min træner lagde straks prisen op."
        ]
      },
      {
        id: 2,
        text: "Sælg et mirakelmiddel til skaldede",
        pairs: [[1,5],[2,4]],
        examples: [
          "Jeg gned baren mod skuresvampen og viste, hvor tæt håret sad på min grønne forsøgsperson.",
          "Jeg hældte olien i tundåsen og skrev havets styrke. Selv mågerne fulgte efter mig."
        ]
      }
    ]
  },
  {
    theme: "hjemme",
    level: "wild",
    items: ["to pitabrød", "en tube mayonnaise", "en chili", "et glas asparges", "en bakke karse", "røde cocktailpølser"],
    missions: [
      {
        id: 0,
        text: "Servér en pølse i negligé",
        pairs: [[1,5],[3,4]],
        examples: [
          "Jeg sprøjtede et blondemønster på pølsen. Den blev serveret med en lille klat selvtillid.",
          "Jeg lod en hvid asparges stikke op af en nederdel af karse. Naturtarmen havde fri."
        ]
      },
      {
        id: 1,
        text: "Servér mandehørm på et fad",
        pairs: [[0,5],[2,4]],
        examples: [
          "Jeg satte to pølser i hvert brød og kaldte retten Fire fyre i en dobbeltseng.",
          "Jeg gav chilien brysthår af karse. Den hed Brian og kørte på knallert."
        ]
      },
      {
        id: 2,
        text: "Pift salt og peber op til en sexfest",
        pairs: [[0,2],[1,3]],
        examples: [
          "Jeg skar to lommer til bøtterne i et pitabrød. Den med chilien i buksen var den stærke.",
          "Jeg limede to asparges fast på hvert låg med mayo. Peberkværnen var pludselig meget efterspurgt."
        ]
      }
    ]
  },
  {
    theme: "hjemme",
    level: "cheeky",
    items: ["en tændstikæske", "et bundt dild", "en kiks med chokolade", "en miniromkugle", "en pakke tandstikkere", "en serviet"],
    missions: [
      {
        id: 0,
        text: "Hold statsbegravelse for en reje",
        pairs: [[0,1],[2,5]],
        examples: [
          "Kisten var af svensk træ. Der lå én krans fra hele fiskeafdelingen.",
          "Jeg rejste kiksen som gravsten og foldede servietten på halv stang."
        ]
      },
      {
        id: 1,
        text: "Byg verdens mindste stripklub",
        pairs: [[0,4],[3,5]],
        examples: [
          "Jeg stak en tandstikker gennem æsken. Scenen kunne skubbes ind, når mor kom på besøg.",
          "En revet serviet blev til frynsegardin. Romkuglen hang i loftet som diskokugle."
        ]
      },
      {
        id: 2,
        text: "Lav en miniature af din eks",
        pairs: [[1,3],[2,4]],
        examples: [
          "Jeg gav romkuglen en lille dusk dild. Præcis så meget hår var der tilbage.",
          "Jeg gav kiksen ben af tandstikkere. Der stod han så, høj og mørk og knækket på midten."
        ]
      }
    ]
  },
  {
    theme: "hjemme",
    level: "wild",
    items: ["rød neglelak", "et par nylonstrømper", "en citron", "en rulle gavebånd", "groft havsalt", "et engangskamera"],
    missions: [
      {
        id: 0,
        text: "Sælg dit første fodfoto",
        pairs: [[0,5],[1,3]],
        examples: [
          "Jeg lakerede kun storetåen og tog ét billede. De fire andre koster ekstra.",
          "Jeg bandt en sløjfe om anklen uden på strømpen. Køberen havde bestilt gaveindpakning."
        ]
      },
      {
        id: 1,
        text: "Gør opvaskebaljen til et fodspa",
        pairs: [[2,4],[1,4]],
        examples: [
          "To skiver citron og en håndfuld salt. Mine tæer troede, de var på badehotel.",
          "Jeg fyldte en strømpe med havsalt og lod den trække som en kæmpe tepose."
        ]
      },
      {
        id: 2,
        text: "Fri til en med en tåfetich",
        pairs: [[0,3],[2,5]],
        examples: [
          "Jeg skrev JA på to negle og bandt ringen på den tå, der svarede bedst.",
          "Jeg fotograferede mine fødder omkring en citron skåret som et hjerte. Vi mødtes jo til tequila."
        ]
      }
    ]
  },
  {
    theme: "hjemme",
    level: "cozy",
    items: ["et ugeblad", "to dåser energidrik", "en citronmåne", "et sæt skosnørebånd", "en pakke røde sugerør", "en pose pebernødder"],
    missions: [
      {
        id: 0,
        text: "Opfind en religion før frokost",
        pairs: [[0,2],[1,5]],
        examples: [
          "Jeg læste horoskopet højt og brød citronmånen i tolv stjernetegn.",
          "Jeg indførte altergang med koffein og knas. Menigheden sad ikke ned én eneste gang."
        ]
      },
      {
        id: 1,
        text: "Uddriv en dæmon af din støvsuger",
        pairs: [[3,5],[0,4]],
        examples: [
          "Jeg bandt et kors af snørebånd og fodrede den med pebernødder, til den hostede min ørering op.",
          "Jeg rullede bladet til en megafon og blæste i sugerørene. Den var åbenbart bange for panfløjter."
        ]
      },
      {
        id: 2,
        text: "Kron dig selv som konge af kollegiet",
        pairs: [[1,3],[2,4]],
        examples: [
          "Jeg snørede de tomme dåser fast på skuldrene. Gardehusarerne har ringet to gange.",
          "Jeg gav citronmånen røde spir af sugerør. Kronen holdt helt til natmaden."
        ]
      }
    ]
  },
  {
    theme: "hjemme",
    level: "wild",
    items: ["tørshampoo", "en øjenbrynsblyant", "et sæt hårelastikker", "en pakke vat", "en lommekam", "en rulle husholdningsfilm"],
    missions: [
      {
        id: 0,
        text: "Giv din kønsbehåring en sideskilning",
        pairs: [[0,4],[1,2]],
        examples: [
          "Jeg redte mod øst og gav det et pust. Det var første gang, der var udsigt til begge sider.",
          "Jeg tegnede en midterstribe og satte hår i to totter. Så flyttede jeg hele vejen lidt til venstre."
        ]
      },
      {
        id: 1,
        text: "Tag hævn over en dårlig permanent",
        pairs: [[3,5],[0,1]],
        examples: [
          "Jeg pakkede vat ind i film og sendte frisøren en naturtro kopi af resultatet.",
          "Jeg sprayede håret gråt og tegnede vrede bryn. Så stillede jeg op som salonens nye profilbillede."
        ]
      },
      {
        id: 2,
        text: "Få brysthår nok til en pornofilm",
        pairs: [[2,3],[4,5]],
        examples: [
          "Jeg snoede vat til krøller og satte dem i små elastikker på undertrøjen. Kameraet var heldigvis fra 1978.",
          "Jeg redte håret fra ryggen om foran og holdt det på plads med film. Der var kun penge til ét take."
        ]
      }
    ]
  },
  {
    theme: "hjemme",
    level: "wild",
    items: ["en fløjte", "en dåse flødeskum", "et billigt armbåndsur", "en pose popcorn", "et kladdehæfte", "sportstape"],
    missions: [
      {
        id: 0,
        text: "Hold DM i falske orgasmer",
        pairs: [[0,2],[1,4]],
        examples: [
          "Tre fløjt og højst 30 sekunder. En fra Silkeborg blev diskvalificeret for tyvstart.",
          "Jeg førte karakterbog og gav et sprøjt flødeskum for kunstnerisk indtryk."
        ]
      },
      {
        id: 1,
        text: "Gør sovekammeret klar til VAR",
        pairs: [[4,5],[0,3]],
        examples: [
          "Jeg tapede midterlinjen op og noterede, hvem der stjal dynen i overtiden.",
          "Ét fløjt og en skål popcorn. Nu skulle vi se den omdiskuterede albue i langsom gengivelse."
        ]
      },
      {
        id: 2,
        text: "Træn op til en fræk spisekonkurrence",
        pairs: [[1,2],[3,5]],
        examples: [
          "Ét minut til at slikke et spejl rent for flødeskum. Jeg fik øjenkontakt med mig selv efter syv sekunder.",
          "Jeg tapede en målstreg på bordet og flyttede popcorn over med tungen. Min teknik vakte en del interesse."
        ]
      }
    ]
  },
  {
    theme: "hjemme",
    level: "cheeky",
    items: ["en karklud", "en flaske vinduesrens", "en sort affaldssæk", "et termometer", "en pakke smør", "en avis med boligannoncer"],
    missions: [
      {
        id: 0,
        text: "Fjern to balletryk fra et vindue",
        pairs: [[0,1],[2,5]],
        examples: [
          "Jeg pudsede begge kinder væk. Nu ved jeg, hvorfor genboen plejer at vinke med begge hænder.",
          "Jeg dækkede ruden med plastik og begyndte at lede efter en stuelejlighed med matteret glas."
        ]
      },
      {
        id: 1,
        text: "Udstil din røv som moderne kunst",
        pairs: [[4,5],[0,2]],
        examples: [
          "Jeg lavede et smøraftryk midt i boligsektionen og kaldte værket To værelser med udsigt.",
          "Jeg klippede en rund åbning i sækken og lod kluden falde ved ferniseringen."
        ]
      },
      {
        id: 2,
        text: "Få din udlejer til at tænde for varmen",
        pairs: [[3,4],[1,3]],
        examples: [
          "Jeg viste ham temperaturen i stuen og bød på et stykke smør, der kunne skære rugbrød.",
          "Jeg pudsede ruden, så han kunne se termometeret udefra. Det var varmere derude."
        ]
      }
    ]
  },
  {
    theme: "hjemme",
    level: "cheeky",
    items: ["en liter letmælk", "kanel", "en dåse ananas", "en halv liter kaffe", "en lakridspibe", "et par engangshandsker"],
    missions: [
      {
        id: 0,
        text: "Åbn en topløs kaffebar hjemme",
        pairs: [[0,3],[1,4]],
        examples: [
          "Jeg øvede mig i at skumme mælken på sikker afstand af begge brystvorter.",
          "Jeg dryssede kanel gennem et hjerte og tog piben i munden. Så havde kunderne noget at kigge op på."
        ]
      },
      {
        id: 1,
        text: "Optag en erotisk vejrudsigt",
        pairs: [[0,5],[2,3]],
        examples: [
          "Jeg fyldte handskerne med mælk og lod to lavtryk mødes over Storebælt.",
          "Jeg lagde en ananasring som sol og hældte kaffen langsomt op. Det blev hedt syd for bæltestedet."
        ]
      },
      {
        id: 2,
        text: "Skab en parfume til en fræk pirat",
        pairs: [[1,2],[4,5]],
        examples: [
          "Jeg blandede kanel med ananasjuice. Den duftede af Caribien og lidt af en tankstation ved Køge.",
          "Jeg lod piben trække i vand i en engangshandske. Et lille klem på lillefingeren gav et diskret pift af lakrids."
        ]
      }
    ]
  },
  {
    theme: "ude",
    level: "cozy",
    items: ["tøjklemmer", "husholdningssnor", "bacon i skiver", "en fiskefrikadelle", "en lille spand", "elastikker"],
    missions: [
      {
        id: 0,
        text: "Fang en krabbe på molen",
        pairs: [[0,1],[2,5]],
        examples: [
          "Jeg bandt en klemme i snoren. Nu manglede jeg bare en klo i den anden ende.",
          "Jeg spændte bacon fast på min pind med en elastik. Der var bid før morgenmad."
        ]
      },
      {
        id: 1,
        text: "Åbn en café for havnens krabber",
        pairs: [[2,4],[0,3]],
        examples: [
          "Jeg vendte spanden på hovedet og serverede små stykker bacon på tagterrassen.",
          "Jeg satte bidder af dellen i klemmer langs kajen. Så var der fri buffet."
        ]
      },
      {
        id: 2,
        text: "Få en krabbe til at posere",
        pairs: [[3,4],[1,5]],
        examples: [
          "Jeg lagde en bid fisk på kanten af spanden. Op kom to kløer og et bredt smil.",
          "Jeg bandt mobilen til en pæl med snor og elastikker. Krabben tog sig god tid."
        ]
      }
    ]
  },
  {
    theme: "ude",
    level: "cozy",
    items: ["rødt gavebånd", "en sadelovertrækker", "reflekstape", "en cykellygte", "et postkort", "tøjklemmer"],
    missions: [
      {
        id: 0,
        text: "Find din cykel på Nørreport",
        pairs: [[0,1],[2,3]],
        examples: [
          "Jeg bandt en sløjfe på sadelbetrækket. Kun én af de 800 damecykler havde hårpynt.",
          "Jeg lyste hen over stativet. Min cykel lyste tilbage med tre striber på kurven."
        ]
      },
      {
        id: 1,
        text: "Pynt fars cykel til fødselsdag",
        pairs: [[0,4],[1,5]],
        examples: [
          "Jeg bandt et kort på styret. Der stod »60 år og stadig i tredje gear«.",
          "Jeg satte klemmer som takker rundt om betrækket. Så var sadlen kronet til dagen."
        ]
      },
      {
        id: 2,
        text: "Lav en brevkasse i cykelkurven",
        pairs: [[4,5],[1,2]],
        examples: [
          "Jeg klemte et postkort på kurven med teksten »Breve her. Regninger i nabokurven«.",
          "Jeg trak betrækket over kurven og markerede en brevsprække med selvlysende striber."
        ]
      }
    ]
  },
  {
    theme: "ude",
    level: "cozy",
    items: ["en papirpose", "sejlgarn", "papirsugerør", "malertape", "en let bærepose", "en avis"],
    missions: [
      {
        id: 0,
        text: "Send en hjemmelavet drage til vejrs",
        pairs: [[1,4],[2,5]],
        examples: [
          "Jeg bandt snor i begge hanke. Det var første gang, indkøbsposen tog mig med ud.",
          "Jeg foldede forsiden om et kryds af sugerør. Nu fløj gårsdagens nyheder over Fanø."
        ]
      },
      {
        id: 1,
        text: "Se hvor vinden kommer fra",
        pairs: [[0,2],[1,5]],
        examples: [
          "Jeg klippede bunden af papirposen og holdt åbningen stiv med sugerør. En hel lille lufthavn.",
          "Jeg bandt en strimmel af vejrudsigten i en snor. Den var uenig med avisen."
        ]
      },
      {
        id: 2,
        text: "Giv dragen en hale på to meter",
        pairs: [[3,5],[0,1]],
        examples: [
          "Jeg tapede sportssiderne sammen på langs. De var alligevel fulde af lange løb.",
          "Jeg rev posen i små sløjfer og bandt dem langs snoren. Én for hver vindstyrke."
        ]
      }
    ]
  },
  {
    theme: "ude",
    level: "cozy",
    items: ["en notesblok", "en blyant", "en lille lup", "madpapir", "farvekridt", "en frysepose"],
    missions: [
      {
        id: 0,
        text: "Find rådyrets vej gennem skoven",
        pairs: [[0,1],[2,5]],
        examples: [
          "Jeg tegnede hvert klovspor ind på blokken. Efter et kvarter var jeg tilbage ved bilen.",
          "Jeg lagde en pose over det våde spor og talte tåspidser med lup. To spidser, nul snørebånd."
        ]
      },
      {
        id: 1,
        text: "Tag et træ med hjem på papir",
        pairs: [[3,4],[0,2]],
        examples: [
          "Jeg lagde papiret på stammen og gned med kridt. Bøgen gav sin autograf.",
          "Jeg tegnede bladets årer gennem luppen. Hele skoven kunne være på blokken."
        ]
      },
      {
        id: 2,
        text: "Tegn en rute til skovens trold",
        pairs: [[0,4],[1,3]],
        examples: [
          "Jeg tegnede røde troldefødder med kridt på hvert ark i blokken og lagde et spor til den hule eg.",
          "Jeg lagde madpapir over det store skovkort og tegnede en genvej for folk med korte ben."
        ]
      }
    ]
  },
  {
    theme: "ude",
    level: "cozy",
    items: ["små klistermærker", "en kuglepen", "en madkasse", "papkrus", "en pose makroner", "en blok papir"],
    missions: [
      {
        id: 0,
        text: "Åbn en loppebod på torvet",
        pairs: [[0,1],[2,3]],
        examples: [
          "Jeg satte priser på alt. Min stol kostede lidt ekstra, så jeg kunne blive siddende.",
          "Madkassen blev kasseapparat med et krus til hver mønt. Der var god plads til sedler."
        ]
      },
      {
        id: 1,
        text: "Opfind en møntfod til markedet",
        pairs: [[0,4],[1,5]],
        examples: [
          "En gul prik kostede én makron. Der gik inflation i det efter kaffen.",
          "Jeg tegnede tikronesedler med torvets springvand på. Kursen var flydende."
        ]
      },
      {
        id: 2,
        text: "Skab kø ved mosters loppebod",
        pairs: [[3,4],[2,5]],
        examples: [
          "Jeg gemte en makron under ét af tre krus. Folk stod i kø for at gætte.",
          "Jeg lagde en seddel på den lukkede madkasse. »Gæt indholdet og vind det hele« blev et hit."
        ]
      }
    ]
  },
  {
    theme: "ude",
    level: "cozy",
    items: ["en kraftig affaldssæk", "en avis", "en tom papkasse", "sejlgarn", "små dannebrogsflag", "flormelis"],
    missions: [
      {
        id: 0,
        text: "Byg en kælk inden tøvejr",
        pairs: [[0,1],[2,3]],
        examples: [
          "Jeg fyldte sækken med gamle nyheder. Det gav blød landing på de hårde fakta.",
          "Jeg bandt en snor i kassen. Så var der både slæde og gratis hjemtransport op ad bakken."
        ]
      },
      {
        id: 1,
        text: "Lav en målstreg på kælkebakken",
        pairs: [[3,4],[1,5]],
        examples: [
          "Jeg målte bredden med snoren og satte et flag i hver side. Snoren kom hjem i lommen.",
          "Jeg skar MÅL ud i avisen og dryssede sukker over den bare plet nederst på bakken."
        ]
      },
      {
        id: 2,
        text: "Byg en skihytte til en nisse",
        pairs: [[2,5],[1,4]],
        examples: [
          "Jeg vendte kassen om og gav taget et drys puddersne. Huset var indflytningsklart i april.",
          "Jeg foldede en hytte af ejendomssektionen og satte flag på taget. Rejsegilde klokken tre."
        ]
      }
    ]
  },
  {
    theme: "ude",
    level: "cozy",
    items: ["vabelplastre", "rene sokker", "en pose rosiner", "en banan", "en sprittusch", "en müslibar"],
    missions: [
      {
        id: 0,
        text: "Få din vandremakker i mål",
        pairs: [[0,1],[3,4]],
        examples: [
          "Jeg pakkede hans hæl ind og gav ham tørre sokker. Så fik vi begge fødder med hjem.",
          "Jeg skrev »Kun ét sving mere« på bananen. Den lignede faktisk ruten."
        ]
      },
      {
        id: 1,
        text: "Tæl kilometerne på Hærvejen",
        pairs: [[1,2],[4,5]],
        examples: [
          "Jeg flyttede en rosin fra den ene rene sok til den anden for hver kilometer.",
          "Jeg satte en streg på indpakningen for hver kilometer. Ved ti åbnede jeg regnskabet."
        ]
      },
      {
        id: 2,
        text: "Uddel en pris for turens bedste ben",
        pairs: [[0,4],[2,3]],
        examples: [
          "Jeg skrev »Guldhæl« på et plaster og overrakte det med stående bifald.",
          "Jeg lagde et ettal af rosiner på en flækket banan. Pokalen var væk før præmiefotoet."
        ]
      }
    ]
  },
  {
    theme: "ude",
    level: "cozy",
    items: ["en strandspand", "en plastikske", "en pakke papkrus", "to ispinde", "sugerør", "en pose vingummibamser"],
    missions: [
      {
        id: 0,
        text: "Byg et slot i vandkanten",
        pairs: [[0,1],[2,3]],
        examples: [
          "Jeg vendte spanden og skar vinduer med skeen. Alle værelser fik havudsigt.",
          "Jeg støbte fire tårne i krusene. Da isen var spist, havde vi også en dobbeltport."
        ]
      },
      {
        id: 1,
        text: "Åbn en færgerute i voldgraven",
        pairs: [[2,5],[3,4]],
        examples: [
          "Jeg skar et krus på langs og satte bamser på dækket. Alle havde købt returbillet.",
          "Jeg lagde sugerør mellem ispindene som pontoner. Isen var broafgiften."
        ]
      },
      {
        id: 2,
        text: "Flyt kongen før højvande",
        pairs: [[0,5],[1,2]],
        examples: [
          "Jeg satte den største røde bamse i spanden og bar hele hoffet op i klitterne.",
          "Skeen var min bærestol til den lille sandkonge. Et omvendt krus blev hans nye palads."
        ]
      }
    ]
  },
  {
    theme: "hjemme",
    level: "cozy",
    items: ["franskbrød", "jordbærmarmelade", "ost i skiver", "blåbær", "en banan", "et æg"],
    missions: [
      {
        id: 0,
        text: "Giv morgenmaden overskæg",
        pairs: [[0,1],[4,5]],
        examples: [
          "Jeg tegnede to røde krøller under den største luftboble i brødet. Godmorgen, oberst!",
          "Jeg lagde to buede bananskiver under blommen. Spejlægget lignede min gamle pedel."
        ]
      },
      {
        id: 1,
        text: "Byg Rundetårn til søndagsbrunch",
        pairs: [[0,2],[3,4]],
        examples: [
          "Jeg stak brød og ost ud i cirkler og stablede dem. Osten blev den gule trappe.",
          "Jeg rejste en halv banan på højkant og satte blåbær i kø ved indgangen."
        ]
      },
      {
        id: 2,
        text: "Servér et ur på en tallerken",
        pairs: [[2,3],[1,5]],
        examples: [
          "Tolv blåbær rundt i kanten og to ostevisere. Vi spiste klokken kvart i ost.",
          "Jeg kogte ægget, delte det og tegnede visere på blommen med marmelade. Et æggeur."
        ]
      }
    ]
  },
  {
    theme: "hjemme",
    level: "cozy",
    items: ["to par sokker", "tøjklemmer", "hårelastikker", "en vaskepose", "et ark klistermærker", "en tusch"],
    missions: [
      {
        id: 0,
        text: "Red sokkerne fra at blive væk",
        pairs: [[2,3],[1,5]],
        examples: [
          "Jeg samlede parrene med elastikker og lagde dem i vaskeposen. Ingen tog på solotur.",
          "Jeg skrev et navn på hver klemme. På tørresnoren var der fast plads til begge tvillinger."
        ]
      },
      {
        id: 1,
        text: "Start en eftersøgning i bryggerset",
        pairs: [[0,1],[4,5]],
        examples: [
          "Jeg hængte den enlige sok op ved maskinen med tre klemmer. Et nøje signalement.",
          "Jeg skrev »Har du set min makker?« på mærkerne og satte dem på alle vasketøjskurvene."
        ]
      },
      {
        id: 2,
        text: "Lav en sokkedukke med rottehaler",
        pairs: [[0,2],[1,4]],
        examples: [
          "Jeg samlede to små totter øverst på sokken med elastikker. Hun hedder Tåve.",
          "Jeg satte to klemmer i hver side af den gamle sok og gav hende øjne med prismærker."
        ]
      }
    ]
  },
  {
    theme: "hjemme",
    level: "cozy",
    items: ["en pose popcorn", "bagepapir", "tøjklemmer", "en lommelygte", "chokoladeknapper", "papkrus"],
    missions: [
      {
        id: 0,
        text: "Hold filmpremiere i stuen",
        pairs: [[0,5],[1,2]],
        examples: [
          "Jeg delte popcornene i krus. Bagerste række kunne få gratis opfyldning ved komfuret.",
          "Jeg klipsede to baner bagepapir op som fortæppe. Det knitrede som i en rigtig biograf."
        ]
      },
      {
        id: 1,
        text: "Lav skyggespil over sofaen",
        pairs: [[1,3],[2,5]],
        examples: [
          "Jeg lyste gennem bagepapiret og lod min hånd spille en kanin med sceneskræk.",
          "Et krus med to klemmeører blev til en kæmpe hare foran læselampen."
        ]
      },
      {
        id: 2,
        text: "Sælg bland selv-slik i entréen",
        pairs: [[0,4],[1,5]],
        examples: [
          "Jeg blandede popcorn med chokoladeknapper. Man måtte selv bestemme, hvad man tog først.",
          "Jeg foldede poser af bagepapir og tog ét krus slik for en tier. Smagsprøver var gratis."
        ]
      }
    ]
  },
  {
    theme: "hjemme",
    level: "cozy",
    items: ["en flaske vand", "bomuldssnor", "en karton mælk", "papirsugerør", "to ispinde", "en kuglepen"],
    missions: [
      {
        id: 0,
        text: "Vand stueplanten i ferien",
        pairs: [[0,1],[2,3]],
        examples: [
          "Jeg lagde en våd snor fra flasken ned i jorden. Planten fik sin egen lille vandledning.",
          "Jeg fyldte kartonen med vand. Naboen fik et sugerør som målepind. To centimeter om tirsdagen."
        ]
      },
      {
        id: 1,
        text: "Giv vindueskarmen navneskilte",
        pairs: [[4,5],[1,2]],
        examples: [
          "Jeg skrev Birger og Birgit på ispindene og gav de to birkefigner hver sit skilt.",
          "Jeg klippede SØDMÆLK ud af kartonen og bandt det om min kaktus. Den er lidt af en blød type."
        ]
      },
      {
        id: 2,
        text: "Støt en forvokset potteplante",
        pairs: [[1,4],[0,3]],
        examples: [
          "Jeg spiste begge is og bandt de to mindste skud til hver sin pind. Hårdt havearbejde.",
          "Jeg satte sugerørene i den fyldte flaske ved potten. Nu havde de trætte stilke et gelænder."
        ]
      }
    ]
  },
  {
    theme: "hjemme",
    level: "cozy",
    items: ["en rulle færdig dej", "kanelsukker", "rosiner", "mandler", "flormelis", "en citron"],
    missions: [
      {
        id: 0,
        text: "Bag et kuld snegle med øjne",
        pairs: [[0,2],[3,4]],
        examples: [
          "Jeg rullede dejen til huse og gav hver snegl to rosinøjne. Én kiggede begge veje.",
          "Jeg limede to mandler på hver kanelsnegl med glasur. De så ret overraskede ud."
        ]
      },
      {
        id: 1,
        text: "Få køkkenet til at dufte af jul",
        pairs: [[0,1],[3,5]],
        examples: [
          "Jeg dryssede dejen med kanel og bagte den. Så kom familien ud af vinterhi.",
          "Jeg ristede mandler med revet citronskal. Selv emhætten lugtede af julemarked."
        ]
      },
      {
        id: 2,
        text: "Skriv en hilsen på bradepanden",
        pairs: [[4,5],[1,2]],
        examples: [
          "Jeg rørte citronglasur og skrev »Tag bare to«. Det sidste ord forsvandt først.",
          "Jeg skrev DAV med rosiner i kanelsukkeret. Det blev til AV, da min bror smagte."
        ]
      }
    ]
  },
  {
    theme: "hjemme",
    level: "cozy",
    items: ["en stak aviser", "pakketape", "kaffefiltre", "en sprittusch", "en dåse småkager", "papkrus"],
    missions: [
      {
        id: 0,
        text: "Få farmors stel helt frem",
        pairs: [[0,1],[2,5]],
        examples: [
          "Jeg tapede avispapir om alle hankene. Tekopperne ankom med hver sin turban.",
          "Jeg lagde filtre mellem underkopperne og papkrus over de fine æggebægre."
        ]
      },
      {
        id: 1,
        text: "Mærk den vigtigste flyttekasse",
        pairs: [[1,3],[0,2]],
        examples: [
          "Jeg skrev »ÅBN FØRST« på tape hen over kassen med elkedlen. Min bror adlød straks.",
          "Jeg klippede ordet KAFFE ud af tilbudsavisen og lagde det i et filter øverst på kassen."
        ]
      },
      {
        id: 2,
        text: "Beløn de sidste flyttefolk",
        pairs: [[4,5],[3,4]],
        examples: [
          "Jeg fyldte krus med småkager. De kunne bæres i én hånd, ligesom ingen af reolerne.",
          "Jeg skrev »Årets løft« på kagedåsen og overrakte den til de to, der tog klaveret."
        ]
      }
    ]
  },
  {
    theme: "hjemme",
    level: "cozy",
    items: ["stanniol", "en lommelygte", "papkrus", "små skumfiduser", "en køkkenrulle", "chokoladelinser"],
    missions: [
      {
        id: 0,
        text: "Forvandl sofaen til et rumskib",
        pairs: [[0,2],[4,5]],
        examples: [
          "Jeg foldede sølv om krusene og satte dem som dyser bag hynderne. Klar til afgang.",
          "Jeg lagde chokoladelinser på et ark køkkenrulle som knapper på instrumentbrættet. Vi spiste os hele vejen til Mars."
        ]
      },
      {
        id: 1,
        text: "Vis månen over spisebordet",
        pairs: [[0,1],[3,5]],
        examples: [
          "Jeg krøllede en sølvkugle og belyste den fra siden. Det var en halvstor halvmåne.",
          "Jeg lavede en hvid skive af skumfiduser med mørke kratere af chokolade på et fad."
        ]
      },
      {
        id: 2,
        text: "Send en besked til rumvæsnerne",
        pairs: [[1,4],[2,3]],
        examples: [
          "Jeg blinkede gennem røret fra køkkenrullen. Genboen svarede straks med sin læselampe.",
          "Jeg lagde et SOS af krus på gulvet og fyldte dem med hvide skyer. Satellitvenligt."
        ]
      }
    ]
  },
  {
    theme: "hjemme",
    level: "cozy",
    items: ["madpapir", "en farveblyant", "små tomater", "knækbrød", "osteskiver", "en agurk"],
    missions: [
      {
        id: 0,
        text: "Få madpakken til at smile",
        pairs: [[0,1],[2,5]],
        examples: [
          "Jeg tegnede et grin på indpakningen. Det blev bredere for hver bid.",
          "To røde kinder og en buet agurkemund. Nu griner leverpostejen også."
        ]
      },
      {
        id: 1,
        text: "Byg et højhus til frokost",
        pairs: [[3,4],[2,4]],
        examples: [
          "Jeg lagde skiftevis knækbrød og ost. Sjette sal var allerede udlejet til min mave.",
          "Jeg satte tomater i hjørnerne som søjler mellem osteskiverne. Der var altan til alle."
        ]
      },
      {
        id: 2,
        text: "Lav et danmarkskort til frokost",
        pairs: [[0,4],[3,5]],
        examples: [
          "Jeg rev små øer af osten og lagde dem på papiret. Fyn var til lige én mundfuld.",
          "Jeg lagde agurk som motorvej mellem to øer af knækbrød. Vi kaldte den Storebæltsbroen."
        ]
      }
    ]
  },
  {
    theme: "fest",
    level: "cozy",
    items: ["en tom kagedåse", "gavebånd", "en sort tusch", "paptallerkener", "lakridssnører", "en pose karameller"],
    missions: [
      {
        id: 0,
        text: "Skaf en tønde til fastelavn",
        pairs: [[0,1],[3,5]],
        examples: [
          "Jeg bandt dåsen op med sløjfer. Vi trak i båndene, til låget gav sig.",
          "Jeg lagde karameller mellem to tallerkener og foldede kanterne sammen. Ét klap var rigeligt."
        ]
      },
      {
        id: 1,
        text: "Få katten på fastelavnsriset",
        pairs: [[1,2],[3,4]],
        examples: [
          "Jeg tegnede små sorte katte på lange hvide bånd. Alle ni liv kom op at hænge.",
          "Jeg klippede spidse ører på en tallerken og stak seks sorte knurhår gennem kinderne."
        ]
      },
      {
        id: 2,
        text: "Kron årets kattekonge",
        pairs: [[1,5],[0,2]],
        examples: [
          "Jeg bandt karamellerne til en krans. Han delte ud af kronjuvelerne på vej hjem.",
          "Jeg skrev KONGE på dåsen og satte den på hans hoved. Den sad som støbt over huen."
        ]
      }
    ]
  },
  {
    theme: "fest",
    level: "cozy",
    items: ["sølvpapir", "en rulle sejlgarn", "hvide kaffefiltre", "en blå kuglepen", "rundstykker", "en pakke smør"],
    missions: [
      {
        id: 0,
        text: "Red æresporten til sølvbrylluppet",
        pairs: [[0,1],[2,3]],
        examples: [
          "Jeg snoede sølv om snoren og hængte et kæmpe 25-tal over hoveddøren.",
          "Jeg duppede blå kanter på filtrene og foldede dem til blomster i hullerne mellem grenene."
        ]
      },
      {
        id: 1,
        text: "Få sølvbrudeparret ud af huset",
        pairs: [[4,5],[1,3]],
        examples: [
          "Jeg flækkede de lune rundstykker og lod smørret smelte. Det virkede bedre end første vers.",
          "Jeg skrev »Morgenmad i gården« på en seddel og firede den ned foran soveværelsesvinduet."
        ]
      },
      {
        id: 2,
        text: "Skriv en morgensang i en fart",
        pairs: [[2,4],[0,3]],
        examples: [
          "Jeg lagde et filter under hvert rundstykke med et rim på bagsiden. Smør rimede på dør.",
          "Jeg ridsede teksten i sølvpapir med kuglepennen. Så fik de da en sølvsang."
        ]
      }
    ]
  },
  {
    theme: "fest",
    level: "cozy",
    items: ["farvede servietter", "en rulle stanniol", "papkrus", "træpinde", "en tyk tusch", "en pose chokoladelinser"],
    missions: [
      {
        id: 0,
        text: "Del tolv point ud i Grand Prix",
        pairs: [[2,4],[0,5]],
        examples: [
          "Jeg skrev 12 på bunden af et krus og holdt det op. Danmark kunne læse det fra sofaen.",
          "Hvert land fik sin farve serviet. Jeg lagde alle tolv linser hos Norge."
        ]
      },
      {
        id: 1,
        text: "Byg en scene til vindersangen",
        pairs: [[1,2],[0,3]],
        examples: [
          "Jeg lagde sølvpapir over fire omvendte krus. Scenen kunne lige bære vores fjernbetjening.",
          "Jeg satte to pinde i sofapuderne og hængte servietter op som scenetæppe."
        ]
      },
      {
        id: 2,
        text: "Lav viftende flag til finalen",
        pairs: [[3,4],[0,1]],
        examples: [
          "Jeg tegnede Dannebrog på bagsiden af bonen og rullede den ene kant om en pind.",
          "Jeg foldede et sølvkors om en rød serviet. Versionen med glimmer vandt naturligvis."
        ]
      }
    ]
  },
  {
    theme: "fest",
    level: "cozy",
    items: ["en rulle serpentiner", "en pakke små lys", "en citronmåne", "vingummiorme", "en brunsviger", "flag på pinde"],
    missions: [
      {
        id: 0,
        text: "Pynt kagen til en lystfisker",
        pairs: [[3,5],[0,2]],
        examples: [
          "Jeg viklede en orm om hver lille flagstang. Nu var der bid i hele fødselsdagen.",
          "Jeg lagde månen som en gul båd i et hav af blå papirbølger på bordet."
        ]
      },
      {
        id: 1,
        text: "Få hele selskabet til at tælle år",
        pairs: [[1,4],[0,5]],
        examples: [
          "Jeg satte lys i brunsvigeren og bad gæsterne tælle efter. Vi løb tør ved 39, som aftalt.",
          "Jeg hængte en lang papirstrimmel op med et flag for hvert år. Vi måtte ud i gangen."
        ]
      },
      {
        id: 2,
        text: "Giv fødselaren et sødt portræt",
        pairs: [[3,4],[2,5]],
        examples: [
          "Jeg lagde krøller af vingummi på brunsvigeren. Det lignede hende lige efter permanenten.",
          "Citronmånen blev til et stort smil, og to små flag markerede smilehullerne."
        ]
      }
    ]
  },
  {
    theme: "fest",
    level: "cozy",
    items: ["en rulle gavepapir", "en saks", "papkrus", "et lille vækkeur", "en pose mandler", "kransekagestænger"],
    missions: [
      {
        id: 0,
        text: "Få nytårsklokken til at slå tolv",
        pairs: [[2,4],[3,5]],
        examples: [
          "Jeg lod tolv mandler falde én ad gangen i et krus tæt på mikrofonen. Dong, dong, dong.",
          "Jeg stillede uret til midnat og byggede et klokketårn af kransekage udenom."
        ]
      },
      {
        id: 1,
        text: "Lav et festligt drys til midnat",
        pairs: [[0,1],[2,5]],
        examples: [
          "Jeg klippede julens sidste gavepapir i bittesmå stjerner. Støvsugeren får dem i morgen.",
          "Jeg smuldrede kransekage i krus og dryssede det over isen klokken tolv. Spiselig konfetti."
        ]
      },
      {
        id: 2,
        text: "Opfind en nedtælling til nytår",
        pairs: [[0,3],[4,5]],
        examples: [
          "Jeg rev en strimmel af papiret for hvert tik fra uret. Til sidst stod der kun GODT NYTÅR.",
          "Jeg lagde ti mandler på række foran kransekagen. Den sidste forsvandt med det gamle år."
        ]
      }
    ]
  },
  {
    theme: "fest",
    level: "cozy",
    items: ["en flaske hyldeblomstsaft", "en bakke hindbær", "en pose isterninger", "en citron", "papirsugerør", "muffinforme"],
    missions: [
      {
        id: 0,
        text: "Åbn en saftebod til vejfesten",
        pairs: [[0,3],[1,2]],
        examples: [
          "Jeg tog fem kroner for hyldeblomst og seks, hvis citronskiven også skulle med hjem.",
          "Jeg mosede bær over is og kaldte det Hindbærvej. Vi bor på Brombærvej."
        ]
      },
      {
        id: 1,
        text: "Giv sommerdrikken en parasol",
        pairs: [[4,5],[3,4]],
        examples: [
          "Jeg satte en omvendt form på sugerøret. Så fik saften skygge før gæsterne.",
          "Jeg skar en tynd citronskive og stak et sugerør gennem midten. Solgul markise!"
        ]
      },
      {
        id: 2,
        text: "Sæt små isbjerge i saftskålen",
        pairs: [[0,5],[2,3]],
        examples: [
          "Jeg frøs hyldeblomstsaft i formene. Selv det sidste glas smagte af sommer.",
          "Jeg stablede knust is på tykke citronskiver. De drev mod Sverige, hver gang nogen øste."
        ]
      }
    ]
  },
  {
    theme: "fest",
    level: "cozy",
    items: ["røde servietter", "appelsinsodavand", "en lyskæde på batteri", "en pose saltstænger", "en pakke papirposer", "gule balloner"],
    missions: [
      {
        id: 0,
        text: "Hold sankthans uden et bål",
        pairs: [[0,3],[2,4]],
        examples: [
          "Jeg rejste et bål af saltstænger og stak røde papirflammer i toppen. Brændet knasede.",
          "Jeg fordelte lyskæden i krøllede poser. Man kunne varme sig på stemningen."
        ]
      },
      {
        id: 1,
        text: "Tryl en solnedgang frem i regnvejr",
        pairs: [[0,5],[1,2]],
        examples: [
          "Jeg lod en gul ballon synke langsomt ned bag en rød serviet. Alle nåede et billede.",
          "Jeg satte lys bag flaskerne i vinduet. Så fik vi solnedgang på hele glasverandaen."
        ]
      },
      {
        id: 2,
        text: "Del midsommerkurve ud til naboerne",
        pairs: [[1,4],[0,4]],
        examples: [
          "Jeg satte en appelsinsodavand i hver pose og foldede kanten ud som en lille kurv.",
          "Jeg flettede hanke af snoede servietter til poserne. De kunne lige bære en snobrødsdej."
        ]
      }
    ]
  },
  {
    theme: "fest",
    level: "cozy",
    items: ["gule huskesedler", "en æske tebreve", "en pakke kiks", "en kuglepen", "en rulle gavebånd", "en æske fyldte chokolader"],
    missions: [
      {
        id: 0,
        text: "Tag afsked med kontorets tekonge",
        pairs: [[1,4],[0,3]],
        examples: [
          "Jeg bandt en krans af tebreve. Han bar kamille med stor værdighed.",
          "Jeg skrev »Tak for trækket« på 38 sedler og dækkede hans skærm i gult."
        ]
      },
      {
        id: 1,
        text: "Saml kollegernes bedste råd",
        pairs: [[1,3],[0,5]],
        examples: [
          "Alle skrev et råd på et tebrev. Så kunne han lade det trække lidt.",
          "Vi gemte et råd under hver chokolade. Under marcipanen stod der »Tag to«."
        ]
      },
      {
        id: 2,
        text: "Uddel medaljer for tro tjeneste",
        pairs: [[2,4],[3,5]],
        examples: [
          "Jeg trak bånd gennem hullerne i kiksene. Guld til den med færrest krummer på skjorten.",
          "Jeg skrev ancienniteten på chokoladernes blanke papir. Der var bonus for runde år."
        ]
      }
    ]
  },
  {
    theme: "flirt",
    level: "cozy",
    items: ["to tebirkes", "en pose morgenboller", "en lille bakke smør", "jordbærsyltetøj", "et postkort", "en kuglepen"],
    missions: [
      {
        id: 0,
        text: "Invitér din nabo på morgenmad",
        pairs: [[0,4],[1,5]],
        examples: [
          "Jeg lagde et kort mellem to tebirkes. »Jeg kan umuligt klare begge to alene.«",
          "Jeg skrev »Har du kaffe?« på posen og bankede på med seks lune argumenter."
        ]
      },
      {
        id: 1,
        text: "Skriv jeres navne på morgenbrødet",
        pairs: [[1,3],[0,2]],
        examples: [
          "Jeg flækkede en bolle og skrev et navn på hver halvdel med jordbær. Perfekt par.",
          "Jeg tegnede vores forbogstaver i smør på birkesene. Mit smeltede først."
        ]
      },
      {
        id: 2,
        text: "Sig det med et spiseligt hjerte",
        pairs: [[2,3],[1,4]],
        examples: [
          "Jeg glattede smørret ud og trak en rød dråbe til et hjerte med knivspidsen.",
          "Jeg lagde bollerne i hjerteform rundt om kortet. Der stod »Skal vi følges?«"
        ]
      }
    ]
  },
  {
    theme: "flirt",
    level: "cozy",
    items: ["en paraply", "en rulle vingummier", "en engangsregnfrakke", "en lokalavis", "to kopper kakao", "en blyant"],
    missions: [
      {
        id: 0,
        text: "Følg dit crush hjem i regnen",
        pairs: [[0,4],[2,3]],
        examples: [
          "Jeg havde én paraply og to kopper. Hun tilbød at holde paraplyen. Perfekt fordeling.",
          "Jeg lånte ham regnfrakken og gik selv med avisen over hovedet. Vi valgte den korte vej."
        ]
      },
      {
        id: 1,
        text: "Få regnvejret til at vare længere",
        pairs: [[3,5],[0,1]],
        examples: [
          "Vi løste krydsord under halvtaget. Jeg påstod, at nedbør var på syv bogstaver.",
          "Under paraplyen spiste vi én vingummi for hver bil med viskerne i gang. Det tog lidt tid."
        ]
      },
      {
        id: 2,
        text: "Aftal at ses i tørvejr",
        pairs: [[4,5],[0,2]],
        examples: [
          "Jeg skrev »Lørdag klokken to?« på mit krus. Svaret kom på hendes.",
          "Vi byttede paraply og regnfrakke. På søndag har vi en aftale om at bytte tilbage."
        ]
      }
    ]
  },
  {
    theme: "flirt",
    level: "cozy",
    items: ["et lykønskningskort", "en blå kuglepen", "en pose lakridsæg", "en lille saks", "hvide kaffefiltre", "en pose chokoladeknapper"],
    missions: [
      {
        id: 0,
        text: "Send et kærligt gækkebrev",
        pairs: [[3,4],[0,1]],
        examples: [
          "Jeg klippede et hjerte i filteret. Så var der en klar hentydning til kaffe.",
          "Jeg skrev »Mit navn det står med prikker« på kortet. Bo er et svært navn at skjule."
        ]
      },
      {
        id: 1,
        text: "Giv din hemmelige ven et spor",
        pairs: [[0,5],[1,4]],
        examples: [
          "Jeg lagde en chokoladeknap på kortet for hvert bogstav i mit navn. En forsvandt undervejs.",
          "Jeg tegnede vores faste cafébord på filteret. Selv den skæve stol kom med."
        ]
      },
      {
        id: 2,
        text: "Betal din gækkebrevsgæld",
        pairs: [[2,4],[0,2]],
        examples: [
          "Jeg foldede et filter til en rede og fyldte det med lakridsæg. Hun gættede rigtigt igen.",
          "Jeg gemte et æg i kortet. »Du har gennemskuet mig. Har du også tid på fredag?«"
        ]
      }
    ]
  },
  {
    theme: "flirt",
    level: "cozy",
    items: ["to vaffelis", "en pakke servietter", "en bakke jordbær", "en lille ske", "chokoladesauce", "et bæger vaniljeis"],
    missions: [
      {
        id: 0,
        text: "Del den sidste is med dit crush",
        pairs: [[3,5],[0,1]],
        examples: [
          "Vi havde ét bæger og én ske. Jeg delte isen med låget, så hun fik skeen.",
          "Jeg tabte min egen is. Vi delte hendes vaffel over to servietter og grinede hele vejen hjem."
        ]
      },
      {
        id: 1,
        text: "Tegn en hilsen til din sommerflirt",
        pairs: [[4,5],[1,2]],
        examples: [
          "Jeg skrev HEJ på vaniljeisen med chokoladesauce. Så måtte jeg skynde mig at sige resten.",
          "Jeg tegnede to små jordbærhjerter på en serviet. Ét til hver side af kioskvinduet."
        ]
      },
      {
        id: 2,
        text: "Opfind jeres helt egen isdessert",
        pairs: [[0,2],[2,3]],
        examples: [
          "Jeg plantede friske jordbær i begge vafler. To toppe, ét navn. Tvillingerne fra Tisvilde.",
          "Jeg udhulede bærrene med skeen og fyldte dem med is fra fryseren. Én mundfuld pr. date."
        ]
      }
    ]
  },
  {
    theme: "flirt",
    level: "cozy",
    items: ["en lille blok papir", "en kuglepen", "en pakke tyggegummi", "et rødt bånd", "en pakke papirlommetørklæder", "en rose"],
    missions: [
      {
        id: 0,
        text: "Byd din gamle flamme op til dans",
        pairs: [[0,1],[3,5]],
        examples: [
          "Jeg tegnede to felter på blokken. Ja og nej. Hun tilføjede »kun hvis det er disco«.",
          "Jeg bandt en sløjfe om rosen og bukkede så dybt, at vi begge begyndte at grine."
        ]
      },
      {
        id: 1,
        text: "Husk trinene til den første vals",
        pairs: [[0,3],[2,4]],
        examples: [
          "Jeg tegnede fødder på papiret og bandt båndet om den fod, der skulle begynde.",
          "Jeg lagde tre lommetørklæder på bordet og flyttede tyggegummipakken rundt i valsetakt."
        ]
      },
      {
        id: 2,
        text: "Gem et minde om jeres første dans",
        pairs: [[0,5],[1,2]],
        examples: [
          "Jeg pressede et rosenblad mellem de sider, hvor jeg havde øvet mig på hendes navn.",
          "Jeg skrev sangtitlen på tyggegummipapiret. Nu dufter vores sang af spearmint."
        ]
      }
    ]
  },
  {
    theme: "flirt",
    level: "cozy",
    items: ["en pose popcorn", "en æske chokolader", "et postkort", "en rulle små klistermærker", "to sodavand", "en tusch"],
    missions: [
      {
        id: 0,
        text: "Invitér til en gammel dansk film",
        pairs: [[2,5],[0,4]],
        examples: [
          "Jeg skrev »Skal vi se en film fra dengang biler havde øjenvipper?« på et kort fra Bakken.",
          "Jeg mødte op med biografmenu til to og foreslog den sort-hvide med vores yndlingspar."
        ]
      },
      {
        id: 1,
        text: "Reservér to pladser i sofaen",
        pairs: [[3,4],[1,5]],
        examples: [
          "Vi valgte hver et mærke til vores flaske og stillede dem ved siden af hinanden på sofabordet.",
          "Jeg skrev række og plads på papiret om to fyldte chokolader og lagde dem på de bedste puder."
        ]
      },
      {
        id: 2,
        text: "Giv filmen to hjerter ud af seks",
        pairs: [[0,2],[1,3]],
        examples: [
          "Jeg lagde to popcorn på kortet. Filmen fik to ud af seks. Selskabet fik resten af posen.",
          "Jeg satte to hjerter på æsken og skrev på indersiden »Dig vil jeg gerne se igen.«"
        ]
      }
    ]
  },
  {
    theme: "flirt",
    level: "cozy",
    items: ["et rør chips", "en lommelygte", "en lille notesbog", "en rød slikpose", "et tæppe", "en pose stjernemix"],
    missions: [
      {
        id: 0,
        text: "Vis din date Karlsvognen",
        pairs: [[0,2],[4,5]],
        examples: [
          "Jeg tegnede vognen i notesbogen og lod hende finde den gennem det tomme chipsrør.",
          "Jeg lagde syv stykker slik på tæppet. Den her Karlsvogn kunne også køre i regnvejr."
        ]
      },
      {
        id: 1,
        text: "Find bænken til jeres stjernestund",
        pairs: [[1,3],[2,4]],
        examples: [
          "Jeg trak den røde pose over lygten. Nu kunne vi finde bænken uden at miste natteblikket.",
          "Jeg tegnede et kort i notesbogen. Ved krydset lå bænken med vores ternede tæppe."
        ]
      },
      {
        id: 2,
        text: "Opfind et stjernebillede sammen",
        pairs: [[0,1],[2,5]],
        examples: [
          "Jeg lyste gennem små huller i låget på chipsrøret. På teltdugen dukkede Den Skæve Tekop op.",
          "Vi lagde slik på en side i notesbogen og forbandt prikkerne. Figuren hedder Store Lakrids."
        ]
      }
    ]
  },
  {
    theme: "flirt",
    level: "cozy",
    items: ["en buket tulipaner", "en rulle gavebånd", "et engangskamera", "to hindbærsnitter", "et postkort", "en kuglepen"],
    missions: [
      {
        id: 0,
        text: "Genskab jeres første møde",
        pairs: [[2,3],[0,4]],
        examples: [
          "Vi delte en snitte på samme bænk og tog et billede. Jeg fik igen glasur på næsen.",
          "Jeg ventede med tulipaner ved fontænen på kortet. Denne gang kom jeg til den rigtige fontæne."
        ]
      },
      {
        id: 1,
        text: "Tæl årene siden første kys",
        pairs: [[0,1],[3,5]],
        examples: [
          "Jeg bandt en lille sløjfe om én stilk for hvert år. Der var lige én stilk i overskud.",
          "Vi tegnede en streg på kageposen for hvert år, vi kunne huske. To snitter senere passede tallet."
        ]
      },
      {
        id: 2,
        text: "Gem en hilsen til næste årsdag",
        pairs: [[4,5],[1,2]],
        examples: [
          "Vi skrev hver vores ønske på kortet og gemte det i vinterfrakken. Mit var mere sommer.",
          "Vi tog et billede med hvert vores hjemmelavede skilt og bandt bånd om kameraet. Åbnes om ét år."
        ]
      }
    ]
  },
  {
    theme: "ude",
    level: "cozy",
    items: ["en ostemad", "en rød snor", "to papkrus", "en sort tusch", "en pose rosiner", "en lille lommelygte"],
    missions: [
      {
        id: 0,
        text: "Åbn et museum for gamle madpakker",
        pairs: [[0,1],[3,4]],
        examples: [
          "Jeg satte snor om ostemaden. Man må kun røre ved den på kulturnatten.",
          "Jeg skrev »Vindruer fra vikingetiden« på posen. Der var én, der ville donere sin frokost."
        ]
      },
      {
        id: 1,
        text: "Få en skoleklasse gennem museet",
        pairs: [[1,5],[2,3]],
        examples: [
          "Jeg var lokomotiv med fjernlys. Alle, der holdt i snoren, var museumstoget.",
          "Jeg tegnede to store ører på krusene og lyttede efter løb. Den virkede også på lærerne."
        ]
      },
      {
        id: 2,
        text: "Skab illusionen af et dinosauræg",
        pairs: [[2,4],[0,5]],
        examples: [
          "Jeg lukkede en rosin inde mellem krusene. Man kunne tydeligt høre, at ungen vendte sig.",
          "Jeg formede madpakken som et æg og lyste gennem osten. Det mørke dér er knæskallen."
        ]
      }
    ]
  },
  {
    theme: "ude",
    level: "cozy",
    items: ["en rulle bogpapir", "en blyant", "en pose skumbananer", "et målebånd", "en pakke gule sedler", "en lille juice"],
    missions: [
      {
        id: 0,
        text: "Skjul din bøde på biblioteket",
        pairs: [[0,4],[1,5]],
        examples: [
          "Jeg pakkede regningen ind som en roman og gav den titlen »Gælden« på en gul seddel.",
          "Jeg tegnede vores årsbudget på kartonen. Bøden stod under kultur, lige under sugerøret."
        ]
      },
      {
        id: 1,
        text: "Byg en bogstøtte til krimihylden",
        pairs: [[0,3],[2,5]],
        examples: [
          "Jeg målte mellemrummet og foldede en harmonika af bogpapir. Så blev der plads til en morder mere.",
          "Juicen holdt de indbundne bøger. Skumbananerne blev klemt ind blandt de bløde sager."
        ]
      },
      {
        id: 2,
        text: "Find den længste bogorm i byen",
        pairs: [[2,3],[1,4]],
        examples: [
          "Vi målte alle med en snor af skumbananer. Vinderen var en hel pose og tre centimeter.",
          "Jeg satte et gult mærke med navn og højde på dørkarmen. Bibliotekaren vandt på knolden."
        ]
      }
    ]
  },
  {
    theme: "hjemme",
    level: "cozy",
    items: ["en agurk", "en pose solsikkekerner", "en vandforstøver", "en bonrulle", "en rød kuglepen", "en bakke karse"],
    missions: [
      {
        id: 0,
        text: "Før regnskab for kolonihaven",
        pairs: [[3,4],[0,5]],
        examples: [
          "Jeg skrev alle udgifter med rødt på bonrullen. Den nåede gennem hækken til min bankrådgiver.",
          "Agurken var årets søjlediagram. Karsen var min opsparing efter køb af drivhus."
        ]
      },
      {
        id: 1,
        text: "Åbn et kurbad for dine radiser",
        pairs: [[0,2],[1,5]],
        examples: [
          "Jeg rev agurken i mundrette ansigtsmasker og lagde en fin tåge hen over bedet.",
          "Jeg bød på en lille skrubbetur i knuste kerner og en solseng med nyklippet grønt betræk."
        ]
      },
      {
        id: 2,
        text: "Vind havens mindste græsplæne",
        pairs: [[4,5],[1,3]],
        examples: [
          "Jeg tegnede en rød startlinje på karsebakken. Plæneklipperen var en neglesaks.",
          "Jeg såede kerner i tre rækker på en stump bonrulle. Den første spire blev straks udnævnt til skov."
        ]
      }
    ]
  },
  {
    theme: "fest",
    level: "cozy",
    items: ["et dameblad", "en hvid papirpose", "to slikkepinde", "en rulle tape", "en pose blandet slik", "en kuglepen med fire farver"],
    missions: [
      {
        id: 0,
        text: "Hold bogklub uden at have læst",
        pairs: [[0,5],[1,4]],
        examples: [
          "Jeg satte farvede streger under ugens horoskop og kaldte det tolv korte personportrætter.",
          "Jeg delte slikket ud af posen. Vi brugte to timer på at diskutere, hvem der havde taget de sorte."
        ]
      },
      {
        id: 1,
        text: "Genopfør romanens store kys",
        pairs: [[2,3],[0,1]],
        examples: [
          "Jeg tapede to slikkepinde sammen. Nu sad hovedpersonerne fast i hinanden indtil næste bind.",
          "Jeg klippede et læsebrev og to munde ud af bladet. Papirposen spillede begge roller."
        ]
      },
      {
        id: 2,
        text: "Uddel en litteraturpris i stuen",
        pairs: [[2,5],[3,4]],
        examples: [
          "Jeg gav vinderen en pen med fire farver og en slikkepind til hver af de to anmeldere.",
          "Jeg tapede slikposen til vinderen som en medalje. Den blev uddelt igen efter kaffen."
        ]
      }
    ]
  },
  {
    theme: "hjemme",
    level: "cozy",
    items: ["et spil kort", "et sæt spisepinde", "en pose ostepops", "en rulle sejlgarn", "seks sodavand med kapsel", "en æske chokoladeknapper"],
    missions: [
      {
        id: 0,
        text: "Hold OL for strikkeklubben",
        pairs: [[1,3],[2,4]],
        examples: [
          "Vi slog ti masker op og løb stafet med garnrullen. Spisepinde er fine, indtil nogen bestiller nudler.",
          "Vi spillede curling med kapsler hen over spisebordet. Ostepopsene var koste med ostesmag."
        ]
      },
      {
        id: 1,
        text: "Genskab de forsvundne skakbrikker",
        pairs: [[0,4],[1,5]],
        examples: [
          "Jeg stillede hver kapsel på et spillekort. Kongen var konge, og bonden var en toer med ambitioner.",
          "Jeg stillede knapperne på række. De to spisepinde var vores langtrækkende løbere."
        ]
      },
      {
        id: 2,
        text: "Træk ludo i langdrag",
        pairs: [[0,3],[2,5]],
        examples: [
          "Jeg bandt kortene sammen med sejlgarn. Før hver tur skulle man finde en sekser i bunken.",
          "Vi indførte en ostetur for hver chokoladeknap. Så længe der var snacks, havde man ekstraslag."
        ]
      }
    ]
  },
  {
    theme: "flirt",
    level: "cheeky",
    items: ["en sort affaldssæk", "tandstikkere", "et postkort", "en kuglepen", "vingummiringe", "en stor varm kakao"],
    missions: [
      {
        id: 0,
        text: "Giv en stjerne din dates navn",
        pairs: [[2,3],[0,1]],
        examples: [
          "Jeg satte en pil på postkortets nattehimmel og skrev »Birthe, lige over Storebæltsbroen«.",
          "Jeg prikkede L-I-V i sækken med en tandstik og holdt den op mod gadelampen."
        ]
      },
      {
        id: 1,
        text: "Lok din flirt ind under tæppet",
        pairs: [[4,5],[0,5]],
        examples: [
          "Jeg åbnede en lille bar med kakao og slik under tæppet. Der var én ledig plads.",
          "Jeg lagde sækken under tæppet mod duggen og tilbød fælles håndvarme om koppen."
        ]
      },
      {
        id: 2,
        text: "Find et frækt stjernebillede",
        pairs: [[1,4],[2,4]],
        examples: [
          "Jeg samlede to vingummiringe med en tandstikker og viste, hvor Orions bh sidder i forhold til bæltet.",
          "Jeg lagde to ringe på himlen over Køge på kortet. Der ligger de, Mælkevejens forlygter."
        ]
      }
    ]
  },
  {
    theme: "flirt",
    level: "cheeky",
    items: ["to caffè latte", "kakaopulver", "en teske", "en pakke servietter", "en kuglepen", "en kanelsnegl"],
    missions: [
      {
        id: 0,
        text: "Gør kaffeskummet lidt uartigt",
        pairs: [[0,1],[1,2]],
        examples: [
          "Jeg satte en lille kakaoprik midt på hver latte og skubbede kopperne helt tæt sammen.",
          "Jeg dryssede kakao på skummet og tegnede to runde baller med skaftet af skeen."
        ]
      },
      {
        id: 1,
        text: "Aftal en ny date før sidste slurk",
        pairs: [[0,4],[3,4]],
        examples: [
          "Jeg skrev »Samme tid i morgen?« under bunden af min kop og tog en meget lang slurk.",
          "Jeg tegnede to felter på servietten. Hun satte kryds ved både morgenmad og aftensmad."
        ]
      },
      {
        id: 2,
        text: "Del en snegl som et filmkys",
        pairs: [[2,5],[3,5]],
        examples: [
          "Jeg løsnede spiralen med skeen, og så startede vi i hver sin ende.",
          "Jeg lagde en lang bane af servietter til vores udstrakte snegl. Vi mødtes ved glasuren."
        ]
      }
    ]
  },
  {
    theme: "flirt",
    level: "cheeky",
    items: ["en gul rose", "en grøn sodavand", "en avis med sportssektion", "en pose popcorn", "et ark klistermærker", "et par solbriller"],
    missions: [
      {
        id: 0,
        text: "Genkend din date på en fyldt bar",
        pairs: [[0,1],[2,5]],
        examples: [
          "Vi havde aftalt en gul rose i en grøn flaske. Resten af baren gik heldigvis i fadøl.",
          "Han skulle læse sport bag mørke glas. Han var den eneste, der holdt stillingen på hovedet."
        ]
      },
      {
        id: 1,
        text: "Forklar rosen til den forkerte",
        pairs: [[0,4],[1,3]],
        examples: [
          "Jeg satte mærket med »Til dig« på rosen og lod diskret navnet blive i lommen.",
          "Jeg bød begge tvillinger på popcorn og grøn sodavand og påstod, at rosen var præmien i en navnequiz."
        ]
      },
      {
        id: 2,
        text: "Vis din flirt, at pladsen er fri",
        pairs: [[2,4],[3,5]],
        examples: [
          "Jeg satte et hjerte ved »ledig stilling« i avisen og pegede på barstolen.",
          "Jeg fjernede solbrillerne fra nabostolen og rykkede popcornene præcis én håndsbredde tættere på ham."
        ]
      }
    ]
  },
  {
    theme: "flirt",
    level: "cheeky",
    items: ["en blyant", "et papkrus", "lakridssnører", "en pose bolcher", "to isvafler", "et lykønskningskort"],
    missions: [
      {
        id: 0,
        text: "Opfind hul 19 på minigolfdaten",
        pairs: [[1,2],[3,4]],
        examples: [
          "Jeg lagde et krus på siden og snoede en hjerteformet bane hen til det med lakrids.",
          "Vi spiste isene og trillede bolcher ned i de tomme vafler. Vinderen fik lov at invitere ud."
        ]
      },
      {
        id: 1,
        text: "Giv taberen en romantisk præmie",
        pairs: [[0,5],[2,3]],
        examples: [
          "Jeg skrev »Et privat kursus i tæt kropsføring« på kortet og tegnede en meget lille golfkølle.",
          "Jeg bandt et kæmpe bolche i en lakridssnor og overrakte hende mit bankende sukkerhjerte."
        ]
      },
      {
        id: 2,
        text: "Foreslå en revanche hjemme hos dig",
        pairs: [[0,1],[4,5]],
        examples: [
          "Jeg skrev min adresse på kruset og forklarede, at det her var hullet i min entré.",
          "Jeg delte isene ud sammen med en invitation til åben stue. Parketgulvet er lynhurtigt."
        ]
      }
    ]
  },
  {
    theme: "ude",
    level: "cheeky",
    items: ["et par strømper", "en skopudsesvamp", "hvid sportstape", "en rulle køkkenpapir", "et bilmagasin", "en sikkerhedsnål"],
    missions: [
      {
        id: 0,
        text: "Red en bukseflænge til bowling",
        pairs: [[2,4],[0,5]],
        examples: [
          "Jeg tapede en hel midterside ind i bukserne. Nu var der lædersæder i begge sider.",
          "Jeg hæftede en sort strømpe over sprækken. Det lignede næsten en baglomme."
        ]
      },
      {
        id: 1,
        text: "Imponér din flirt med lejede sko",
        pairs: [[0,1],[2,3]],
        examples: [
          "Jeg pudsede skoene og viste mine to ens strømper frem. Hun havde mødt mig før.",
          "Jeg foldede en sløjfe af papir og tapede den på skoen, der altid glider frem til sidst."
        ]
      },
      {
        id: 2,
        text: "Dæk over dit knæfald på bane syv",
        pairs: [[1,3],[4,5]],
        examples: [
          "Jeg tog svampen frem og tørrede efter med køkkenrulle, som om jeg altid pudser sko midt i et kast.",
          "Jeg viste hende annoncen for en ring, jeg havde nålet fast i bladet. Bare rolig, det var en stempelring."
        ]
      }
    ]
  },
  {
    theme: "ude",
    level: "cheeky",
    items: ["et par cykellygter", "en rød slikkepind", "to energibarer", "en lappeæske", "en lille notesblok", "en sprittusch"],
    missions: [
      {
        id: 0,
        text: "Flirt på cykel ved det røde lys",
        pairs: [[0,1],[4,5]],
        examples: [
          "Jeg løftede den røde slikkepind og blinkede med forlygten. Han holdt også for grønt.",
          "Jeg viste hende blokken med »Kører du også her hver tirsdag, eller har jeg trænet forgæves?«"
        ]
      },
      {
        id: 1,
        text: "Få en cykeldate ud af en punktering",
        pairs: [[2,3],[3,5]],
        examples: [
          "Jeg tilbød to energibarer for hjælp med lappen og en omvej langs søerne.",
          "Jeg skrev »Tak for lappen, kaffe?« på æsken, inden jeg gav den tilbage."
        ]
      },
      {
        id: 2,
        text: "Vis din flirt vej til kyssebroen",
        pairs: [[0,4],[1,2]],
        examples: [
          "Jeg rev små pile ud af blokken og satte en blinkende baglygte der, hvor jeg ventede.",
          "Jeg lagde en energibar ved hvert sving og satte en rød slikkepind som stopskilt ved broen."
        ]
      }
    ]
  },
  {
    theme: "ude",
    level: "cheeky",
    items: ["en bagagerem", "en pose vingummihjerter", "en kuffertmærkat", "en tandbørste", "en kuglepen", "en stor mulepose"],
    missions: [
      {
        id: 0,
        text: "Fang dine trusser på bagagebåndet",
        pairs: [[0,5],[2,5]],
        examples: [
          "Jeg samlede blondesamlingen i posen og spændte den løbske kuffert sammen.",
          "Jeg satte en mærkat med »Håndvask« på posen og tog imod trusserne som en ansat på renseriet."
        ]
      },
      {
        id: 1,
        text: "Fri ved bagageudleveringen",
        pairs: [[2,4],[0,1]],
        examples: [
          "Jeg skrev »Skal vi ha’ samme efternavn?« i navnefeltet og lod kufferten tage en runde.",
          "Jeg lagde remmen som en kæmpe ring om vores to kufferter og pyntede med røde hjerter."
        ]
      },
      {
        id: 2,
        text: "Gør en flyforsinkelse romantisk",
        pairs: [[1,3],[4,5]],
        examples: [
          "Jeg tilbød hjerter til aftensmad og en ny tandbørste, hvis vi stadig var sammen i morgen.",
          "Jeg skrev »Bryllupssuite« på posen og hængte den over vores to sammenhængende sæder."
        ]
      }
    ]
  },
  {
    theme: "ude",
    level: "cheeky",
    items: ["et teaterblad", "en æske halspastiller", "to papkrus", "et rødt bånd", "en lille lommelygte", "en pakke lommetørklæder"],
    missions: [
      {
        id: 0,
        text: "Send et kys fra operabalkonen",
        pairs: [[3,5],[0,4]],
        examples: [
          "Jeg bandt en rød sløjfe om et lommetørklæde og sendte et luftkys ved hvert vink.",
          "Jeg lyste på billedet af det kyssende par i bladet og pegede på os to."
        ]
      },
      {
        id: 1,
        text: "Få en duet med tenoren i pausen",
        pairs: [[1,2],[0,3]],
        examples: [
          "Jeg tilbød ham en pastil og gav os hver et krus at synge i, så vi kunne lyde dyre.",
          "Jeg satte et rødt bogmærke ved kærlighedsduetten og bad ham hjælpe med de høje toner."
        ]
      },
      {
        id: 2,
        text: "Skjul dit fnis under scenekysset",
        pairs: [[1,5],[2,4]],
        examples: [
          "Jeg hostede ned i et lommetørklæde og lod pastilæsken gå rundt som dokumentation.",
          "Jeg bøjede mig ned med lygten og brugte hele kysset på at lede efter mit tomme krus."
        ]
      }
    ]
  },
  {
    theme: "ude",
    level: "cheeky",
    items: ["en læbepomade", "en pose skumfiduser", "to varme kopper te", "et par vanter", "en chokoladestang", "en engangshåndvarmer"],
    missions: [
      {
        id: 0,
        text: "Tø op til et kys i skiliften",
        pairs: [[0,2],[1,5]],
        examples: [
          "Jeg fik varmen i læberne med te og gav dem en omgang glidevoks i rejsestørrelse.",
          "Jeg bød på en skumfidus og delte min håndvarmer. Vi slap først hinanden på toppen."
        ]
      },
      {
        id: 1,
        text: "Giv din skiflirt et hemmeligt tegn",
        pairs: [[1,4],[0,3]],
        examples: [
          "Jeg satte to skumfiduser på en chokoladestang. Det var vores aftalte nødsignal for mere hygge.",
          "Jeg havde lovet et kys på vanten, og med kirsebærfarvet pomade kunne hun se det på afstand."
        ]
      },
      {
        id: 2,
        text: "Få en ekstra tur med liftpasseren",
        pairs: [[2,4],[3,5]],
        examples: [
          "Jeg tilbød te og chokolade mod en guidet tur i den eneste tomme stol.",
          "Jeg lånte hende en vante med en håndvarmer i og foreslog, at vi fulgtes op efter den anden."
        ]
      }
    ]
  },
  {
    theme: "ude",
    level: "cheeky",
    items: ["en gul regnponcho", "to postkort", "et sæt farveblyanter", "en rulle lakrids", "et lommespejl", "et par hvide sokker"],
    missions: [
      {
        id: 0,
        text: "Posér som museets frække statue",
        pairs: [[0,5],[3,4]],
        examples: [
          "Jeg draperede ponchoen om hoften og tog sokker på hænderne. Ren marmor fra håndleddene og ud.",
          "Jeg øvede statuens kyssemund i spejlet med en lakridskrølle midt i panden."
        ]
      },
      {
        id: 1,
        text: "Tegn en diskret flirt til guiden",
        pairs: [[1,2],[1,3]],
        examples: [
          "Jeg tegnede os hånd i hånd på hvert sit kort. Hun måtte selv skubbe dem sammen.",
          "Jeg lagde lakridsen som et spørgsmålstegn oven på kortet med de to elskende."
        ]
      },
      {
        id: 2,
        text: "Åbn en privat udstilling for to",
        pairs: [[0,4],[2,5]],
        examples: [
          "Jeg trak ponchoen fra som et forhæng og afslørede et lille spejl med os begge i.",
          "Vi trak sokkerne over hænderne og tegnede hinanden med farveblyanter. Museet for moderne kunst har ringet."
        ]
      }
    ]
  },
  {
    theme: "ude",
    level: "cheeky",
    items: ["en dåse majs", "en rulle fiskeline", "en pakke knækbrød", "to fiskefrikadeller", "en tube remoulade", "en bøtte rejer"],
    missions: [
      {
        id: 0,
        text: "Få lystfiskeren til at bide på",
        pairs: [[0,1],[3,4]],
        examples: [
          "Jeg trak majs på linen som en guldkæde og spurgte, om jeg var dagens fangst.",
          "Jeg tegnede et hjerte på hver delle og spurgte, om han var til fast fisk på fredage."
        ]
      },
      {
        id: 1,
        text: "Servér en bid kærlighed på molen",
        pairs: [[2,5],[0,4]],
        examples: [
          "Jeg dækkede et stykke knækbrød med rejer to og to. Den enlige i hjørnet var mig.",
          "Jeg skrev »OS?« med majs i remouladen. Mågerne nåede kun at tage spørgsmålstegnet."
        ]
      },
      {
        id: 2,
        text: "Giv din fiskedate en fin medalje",
        pairs: [[1,3],[2,4]],
        examples: [
          "Jeg trak linen gennem en fiskefrikadelle og hængte sølvfisken om halsen på hende.",
          "Jeg knækkede en rund medalje af brødet og skrev »Bedste kys« med guldtuben."
        ]
      }
    ]
  },
  {
    theme: "fest",
    level: "cheeky",
    items: ["cocktailbær", "isterninger", "to sugerør", "fint salt", "en lime", "en flaske tonic"],
    missions: [
      {
        id: 0,
        text: "Bland en drink med et frækt navn",
        pairs: [[0,1],[3,4]],
        examples: [
          "Jeg lagde to røde bær på en bund af is og serverede »Kolde fødder, varme kinder«.",
          "Jeg gned glassets kant med lime, dyppede den i salt og døbte drinken »Slik mig på kanten«."
        ]
      },
      {
        id: 1,
        text: "Vis bartenderen, at du er ledig",
        pairs: [[2,5],[0,4]],
        examples: [
          "Jeg satte to sugerør i min tonic og spurgte, om han fik fri, inden boblerne forsvandt.",
          "Jeg lagde et ensomt bær på en halv lime og spurgte, om han kendte min bedre halvdel."
        ]
      },
      {
        id: 2,
        text: "Vind barens første kyssekonkurrence",
        pairs: [[0,2],[1,5]],
        examples: [
          "Vi sugede os fast til hver sin side af et bær med sugerørene og vandt på teknik.",
          "Vi skålede i iskold tonic lige før kysset. Dommerne kunne høre det bruse helt nede bagved."
        ]
      }
    ]
  },
  {
    theme: "fest",
    level: "cheeky",
    items: ["sorte servietter", "en pose elastikker", "en hvid rose", "en æske pebermynter", "chokolademønter", "guldbånd"],
    missions: [
      {
        id: 0,
        text: "Forfør på maskebal uden at tale",
        pairs: [[2,5],[3,4]],
        examples: [
          "Jeg bandt rosen om mit håndled med guldbånd og rakte hånden frem til en dans.",
          "Jeg tilbød en mønt for hendes tanker. Hun tog en pebermynte og rykkede tættere på."
        ]
      },
      {
        id: 1,
        text: "Gør din maske mere mystisk",
        pairs: [[0,1],[0,4]],
        examples: [
          "Jeg holdt en sort serviet fast med elastikker og rev kun hul til det øje, jeg blinker med.",
          "Jeg foldede sort papir omkring to guldmønter, så jeg kunne stå der og se dyr ud."
        ]
      },
      {
        id: 2,
        text: "Hjælp din flirt med at finde dig",
        pairs: [[1,2],[3,5]],
        examples: [
          "Jeg fæstnede en rose i mit hår med en elastik. Der var kun to andre mænd med samme idé.",
          "Jeg raslede med en lille æske i en guldsnor. Vi havde aftalt et diskret signal med frisk ånde."
        ]
      }
    ]
  },
  {
    theme: "fest",
    level: "cheeky",
    items: ["en hårbørste", "sølvpapir", "et ugeblad", "en blyant", "en flaske solbærsaft", "en pose saltlakrids"],
    missions: [
      {
        id: 0,
        text: "Få din eks med på en kærlighedsduet",
        pairs: [[0,1],[2,3]],
        examples: [
          "Jeg pakkede børsten ind i sølvpapir og tilbød ham den fine mikrofon for en gangs skyld.",
          "Jeg satte ring om »måske finder I sammen igen« i horoskopet og skrev sangnummeret ved siden af."
        ]
      },
      {
        id: 1,
        text: "Find din dybeste scorestemme",
        pairs: [[4,5],[0,4]],
        examples: [
          "Jeg hviskede »solbær og saltlakrids« så dybt over bordet, at hun troede, vi var til vinsmagning.",
          "Jeg holdt børsten som mikrofon og sang ned i den halvtomme saftflaske. Sikke en bund."
        ]
      },
      {
        id: 2,
        text: "Skriv et frækt ekstra omkvæd",
        pairs: [[1,3],[2,5]],
        examples: [
          "Jeg ridsede »Skal vi smide skjorten?« i folien med blyanten og holdt den op som rulletekst.",
          "Jeg fandt »Mød mig i sengen« i en madrasannonce og lagde lakridser over resten."
        ]
      }
    ]
  },
  {
    theme: "fest",
    level: "cheeky",
    items: ["en rød peberfrugt", "en agurk", "en pose citronbolsjer", "tandstikkere", "en pakke paptallerkener", "grønne vindruer"],
    missions: [
      {
        id: 0,
        text: "Indfør trafiklys til singlefesten",
        pairs: [[0,1],[2,5]],
        examples: [
          "Jeg delte røde og grønne strimler ud. Hvis man var i tvivl, kunne man altid tage dip.",
          "Vindruer betød »byd mig op«, og de gule bolsjer betød »jeg tygger lige færdig«."
        ]
      },
      {
        id: 1,
        text: "Vis din type uden at sige noget",
        pairs: [[1,4],[3,5]],
        examples: [
          "Jeg lagde den lange agurk på den mindste tallerken og pegede op mod ham på to meter.",
          "Jeg byggede et par runde briller af druer og tandstikkere. Bibliotekaren nikkede."
        ]
      },
      {
        id: 2,
        text: "Sæt tænderne i et spiseligt kys",
        pairs: [[0,3],[2,4]],
        examples: [
          "Jeg skar en rød trutmund og satte den på en lille pind, så man kunne kysse på afstand.",
          "Jeg lagde et par kyssemunde af citronbolsjer på paptallerkener. Man fik trutmund helt af sig selv."
        ]
      }
    ]
  },
  {
    theme: "fest",
    level: "cheeky",
    items: ["hårnåle", "en pakke plaster", "et blåt gavebånd", "en flaske vand", "en pakke tyggegummi", "et par nylonstrømper"],
    missions: [
      {
        id: 0,
        text: "Red en bh-strop under brudevalsen",
        pairs: [[0,2],[1,5]],
        examples: [
          "Jeg fæstnede et stykke bånd i kjolen med hårnåle og lod, som om én skulder altid havde haft sløjfe.",
          "Jeg snoede en nylonstrømpe til en ny strop og satte plaster over knuden, der kradsede."
        ]
      },
      {
        id: 1,
        text: "Få en langsom dans med forloveren",
        pairs: [[3,4],[1,2]],
        examples: [
          "Jeg tilbød ham vand til de hurtige numre og tyggegummi til det nummer, hvor vi kom tæt på.",
          "Jeg bandt sløjfe om plasterpakken og spurgte, om han turde risikere tæerne til næste sjæler."
        ]
      },
      {
        id: 2,
        text: "Giv strømpebåndet et ekstra liv",
        pairs: [[2,5],[0,3]],
        examples: [
          "Jeg klippede kanten af strømpen og bandt det blå bånd om den. Så var der styr på noget blåt.",
          "Jeg spændte det om vandflasken med hårnåle. Selv den kedeligste gæst på bordet fik lidt pynt."
        ]
      }
    ]
  },
  {
    theme: "fest",
    level: "cheeky",
    items: ["en køkkenrulle", "en lakridspibe", "to engangskrus", "en rulle bagepapir", "en kringle", "en pose kaffebønner"],
    missions: [
      {
        id: 0,
        text: "Mim jeres allerførste kys",
        pairs: [[0,1],[2,4]],
        examples: [
          "Jeg spillede skipper med lakridspiben og brugte paprøret som den kikkert, vi stødte næserne mod.",
          "Jeg lod to krus kysse hen over kringlen. Hele familien råbte »Bageren i Brønshøj!«"
        ]
      },
      {
        id: 1,
        text: "Spil genert i en fræk stumfilm",
        pairs: [[1,3],[0,5]],
        examples: [
          "Jeg bed i piben og holdt bagepapir op foran mit ansigt. Man kunne lige ane rødmen.",
          "Jeg gemte mig bag et ark køkkenrulle med en pose raslende bønner som nervøse knæ."
        ]
      },
      {
        id: 2,
        text: "Mim jeres nat på café",
        pairs: [[2,5],[3,4]],
        examples: [
          "Jeg fordelte bønnerne i to krus og lod krusene rykke tættere for hver genopfyldning.",
          "Jeg trak bagepapiret over mig som en dyne og lagde mit hoved på kringlen. Vi faldt i søvn før lukketid."
        ]
      }
    ]
  },
  {
    theme: "fest",
    level: "cheeky",
    items: ["en pakke balloner", "en avis", "to klemmer", "en pakke knæklys", "en fløjte", "rødt gavebånd"],
    missions: [
      {
        id: 0,
        text: "Byg en kyssebod til vejfesten",
        pairs: [[0,5],[1,2]],
        examples: [
          "Jeg trak balloner på snor over lågen. Der var gratis luftkys, så længe lager haves.",
          "Jeg hængte avisen op i to klemmer og rev et lille hjerte ud i mundhøjde."
        ]
      },
      {
        id: 1,
        text: "Aftal et kys, når lyset går",
        pairs: [[3,5],[1,4]],
        examples: [
          "Vi bandt ens knæklys om håndleddene med rødt bånd, så vi kunne finde hinanden, når lyset gik.",
          "Vi aftalte et fløjt og et kys bag lokalavisen. Det blev en stor aften for navnestoffet."
        ]
      },
      {
        id: 2,
        text: "Start en flirtende stopdans",
        pairs: [[0,4],[2,3]],
        examples: [
          "Vi dansede med en ballon mellem panderne. Når jeg fløjtede, måtte man sende et luftkys.",
          "Jeg klemte knæklys fast på min skjorte. Når jeg vendte ryggen til, skulle alle fryse i flirtende positur."
        ]
      }
    ]
  },
  {
    theme: "fest",
    level: "cheeky",
    items: ["en rulle sølvpapir", "en blå slushice", "en dåse ananas", "en pakke saltstænger", "en kokosbar", "en flaske solcreme"],
    missions: [
      {
        id: 0,
        text: "Vind festen som fræk havfrue",
        pairs: [[0,5],[1,3]],
        examples: [
          "Jeg foldede sølvskæl om benene og gav skuldrene strandglans med solcreme.",
          "Jeg farvede tungen havblå og satte en krone af saltstænger i håret. Havets fristelse, let saltet."
        ]
      },
      {
        id: 1,
        text: "Hold hvedebrødsdage på altanen",
        pairs: [[2,5],[1,4]],
        examples: [
          "Jeg bød på ananasringe som vielsesringe og duften af charterferie direkte fra tuben.",
          "Jeg serverede en blå lagune med kokosbar og viste vej gennem altandøren til afgang 12."
        ]
      },
      {
        id: 2,
        text: "Kår poolfestens scorekonge",
        pairs: [[0,2],[3,4]],
        examples: [
          "Jeg lavede et sølvdiadem med en stor ananasring til ham, der havde fået flest telefonnumre.",
          "Jeg stak saltstænger i en kokosbar og rakte vinderen hans tropiske scepter."
        ]
      }
    ]
  },
  {
    theme: "hjemme",
    level: "cheeky",
    items: ["en pose snackskruer", "gule huskesedler", "en sprittusch", "en pose vingummiringe", "en rulle tape", "to dåser cola"],
    missions: [
      {
        id: 0,
        text: "Gem et frieri i et samlesæt",
        pairs: [[2,3],[1,4]],
        examples: [
          "Jeg skrev »Sættes på venstre hånd« på posen og lagde en vingummiring ved trin syv.",
          "Jeg tapede en gul seddel over sidste tegning med spørgsmålet »Skal vi samle resten af livet?«"
        ]
      },
      {
        id: 1,
        text: "Forlæng en date med et klædeskab",
        pairs: [[0,5],[1,2]],
        examples: [
          "Jeg stillede colaerne frem og hældte snackskruer i skålen med beslag. Det tog lidt tid at sortere.",
          "Jeg mærkede lågerne med sedlerne »højre« og »endnu mere højre«. Han blev til morgenmad."
        ]
      },
      {
        id: 2,
        text: "Gør samlevejledningen lidt hed",
        pairs: [[1,3],[2,4]],
        examples: [
          "Jeg lagde to ringe på en seddel med »Saml disse dele med et kys, før I fortsætter«.",
          "Jeg tapede to tegninger sammen og tegnede hjerter over de små mænd med unbrakonøglerne."
        ]
      }
    ]
  },
  {
    theme: "hjemme",
    level: "cheeky",
    items: ["en sort affaldspose", "et par sokker", "et boligblad", "en tøjklemme", "en kop kaffe", "en rulle malertape"],
    missions: [
      {
        id: 0,
        text: "Skjul dine boxershorts på Teams",
        pairs: [[0,3],[2,5]],
        examples: [
          "Jeg samlede posen i taljen med klemmen og rejste mig i en nydelig sort nederdel.",
          "Jeg tapede et opslag om egetræsborde fast langs bordkanten. Nu havde jeg også et frontpanel."
        ]
      },
      {
        id: 1,
        text: "Bed din kæreste om bukser i smug",
        pairs: [[1,4],[2,3]],
        examples: [
          "Jeg pegede fra sokkerne op mod navlen, da hun kom med kaffen. Hun kom tilbage med et bælte.",
          "Jeg satte en klemme ved billedet af et åbent klædeskab og skubbede bladet hen til ham."
        ]
      },
      {
        id: 2,
        text: "Markér hjemmekontorets kyssezone",
        pairs: [[1,5],[3,4]],
        examples: [
          "Jeg tapede to sokker på gulvet præcis dér, hvor hun kan stå på tæer uden at komme med i billedet.",
          "Jeg satte en klemme på kaffekoppens hank. Det er vores signal for en pause med påtår."
        ]
      }
    ]
  },
  {
    theme: "hjemme",
    level: "cheeky",
    items: ["en tube tandpasta", "tandtråd", "to tandbørster", "rød læbestift", "vatrondeller", "et stykke sæbe"],
    missions: [
      {
        id: 0,
        text: "Lad jeres tandbørster blive gift",
        pairs: [[1,2],[4,5]],
        examples: [
          "Jeg bandt børsterne sammen med tandtråd og erklærede dem for rette ægtefæller i medgang og mundskyl.",
          "Jeg byggede et alter af sæbe og rev en vatrondel så tynd, at den lignede et slør."
        ]
      },
      {
        id: 1,
        text: "Læg et morgenkys på spejlet",
        pairs: [[0,3],[3,4]],
        examples: [
          "Jeg tegnede en hvid ramme med tandpasta og plantede mine røde læber i midten.",
          "Jeg trykte et lille kys på hver vatrondel og satte dem fugtige på glasset i hans øjenhøjde."
        ]
      },
      {
        id: 2,
        text: "Invitér på et hemmeligt fællesbad",
        pairs: [[1,5],[0,2]],
        examples: [
          "Jeg ridsede »Os to kl. 8?« i sæben med stram tandtråd. Beskeden opløste sig selv.",
          "Jeg tegnede to spor af tandpasta med børsterne. Begge endte bag det samme badeforhæng."
        ]
      }
    ]
  },
  {
    theme: "hjemme",
    level: "cheeky",
    items: ["hundekiks", "en tennisbold", "en rulle hundeposer", "et billigt fleecetæppe", "en pose tørfoder", "en stor papirpose"],
    missions: [
      {
        id: 0,
        text: "Byt din bh tilbage fra hunden",
        pairs: [[0,1],[4,5]],
        examples: [
          "Jeg bød én kiks for hver skål og en bold for at få stropperne med.",
          "Jeg raslede med en håndfuld tørfoder i posen. Så slap han min dyreste blonde og meldte sig ved kassen."
        ]
      },
      {
        id: 1,
        text: "Få hunden ud af dobbeltsengen",
        pairs: [[0,3],[1,2]],
        examples: [
          "Jeg lagde en kiks på et blødt tæppe ved siden af sengen. Vi fik endelig plads til at ligge på tværs.",
          "Jeg tog bolden og poserullen frem. Så stod han selv klar til sidste luftetur."
        ]
      },
      {
        id: 2,
        text: "Gem dit lingeri før første besøg",
        pairs: [[3,5],[0,2]],
        examples: [
          "Jeg kom hele bunken i en papirpose og lagde et tæppe over. Det ligner en dyr skammel.",
          "Jeg puttede trusserne i en ren hundepose og lagde den ved kiksene. Ingen date har endnu ledt dér."
        ]
      }
    ]
  },
  {
    theme: "hjemme",
    level: "cheeky",
    items: ["en potte basilikum", "en dåse flåede tomater", "en pakke spaghetti", "et glas pesto", "et stykke parmesan", "en krydsordsblyant"],
    missions: [
      {
        id: 0,
        text: "Læs en opskrift som en hed roman",
        pairs: [[1,2],[3,4]],
        examples: [
          "Jeg læste kogetiden med dirrende stemme og gav de flåede tomater et øjeblik til at samle sig.",
          "»Riv mig,« hviskede parmesanen. Jeg lod en lang pause falde, inden pestoen kom på."
        ]
      },
      {
        id: 1,
        text: "Skriv et kærestebrev i pasta",
        pairs: [[0,2],[2,5]],
        examples: [
          "Jeg knækkede spaghetti til bogstaver og satte et basilikumblad som prik over i’et i »dig«.",
          "Jeg skrev »Kom tættere på« på den tomme æske og lod spaghettien følge blyantstregerne."
        ]
      },
      {
        id: 2,
        text: "Navngiv en ret efter din flirt",
        pairs: [[1,5],[0,3]],
        examples: [
          "Jeg skrev »Rødmende René« på tomatdåsen, før han kom ud i køkkenet.",
          "Jeg kaldte retten »Pesto à la Pia«. Hun fik både den grønne sauce og sin egen lille basilikumskov."
        ]
      }
    ]
  },
  {
    theme: "hjemme",
    level: "cheeky",
    items: ["en buket tulipaner", "en liter æblemost", "en pakke træspyd", "en kuglepen", "en pose blomsterfrø", "kaffefiltre"],
    missions: [
      {
        id: 0,
        text: "Flirt med genboen fra altankassen",
        pairs: [[0,1],[2,5]],
        examples: [
          "Jeg fik tulipanerne i den tomme mostflaske til at bukke ud over rækværket, hver gang hun smilede.",
          "Jeg satte to kaffefiltre på pinde og vinkede med dem, til han forstod invitationen til kaffe."
        ]
      },
      {
        id: 1,
        text: "Så et lille hint om forlovelse",
        pairs: [[3,4],[0,2]],
        examples: [
          "Jeg skrev »Vores bryllupsbuket, leveres til juni« på frøposen og lagde den ved hans nøgler.",
          "Jeg flettede tulipanerne om to spyd, så de dannede en brudebue mellem to potter karse."
        ]
      },
      {
        id: 2,
        text: "Bed om en date med grønne fingre",
        pairs: [[3,5],[1,4]],
        examples: [
          "Jeg skrev »Sammen om en kande?« på filteret og lod det stikke op af hendes urtepotte.",
          "Jeg tilbød at tage most og blomsterfrø med, hvis han havde tid til at rode i jorden med mig."
        ]
      }
    ]
  },
  {
    theme: "hjemme",
    level: "cheeky",
    items: ["to AA-batterier", "en pose ostepops", "et tv-blad", "en rulle gavebånd", "en plade mørk chokolade", "en pakke papirlommetørklæder"],
    missions: [
      {
        id: 0,
        text: "Få et kys i hver reklamepause",
        pairs: [[0,2],[1,5]],
        examples: [
          "Jeg satte friske batterier i fjernbetjeningen og fandt kanalen med flest afbrydelser i bladet.",
          "Jeg lagde lommetørklæder klar til ostefingrene. Der var kun tyve sekunder, før filmen begyndte igen."
        ]
      },
      {
        id: 1,
        text: "Udskyd godnat til næste afsnit",
        pairs: [[0,1],[2,4]],
        examples: [
          "Jeg lagde batterierne under posen med ostepops. Vi kunne umuligt slukke, før vi havde spist op.",
          "Jeg viste hende, at der kun var fire afsnit tilbage og lige præcis fire rækker chokolade."
        ]
      },
      {
        id: 2,
        text: "Giv sofaens bedste kram en pris",
        pairs: [[3,4],[3,5]],
        examples: [
          "Jeg bandt sløjfe om chokoladen og overrakte den til ham, der aldrig taber mig mellem hynderne.",
          "Jeg foldede et lommetørklæde til en orden, hængte den i bånd om hendes hals og bad om en sejrsrunde."
        ]
      }
    ]
  },
  {
    theme: "fest",
    level: "cheeky",
    items: ["et glas salsa", "en pose tortillachips", "et rødt tørklæde", "to hårnåle", "en lime", "en vådserviet"],
    missions: [
      {
        id: 0,
        text: "Få et hoftevrik ud af din date",
        pairs: [[0,2],[1,4]],
        examples: [
          "Jeg satte glasset på mit hoved og bandt tørklædet om hofterne. Nu var der salsa i begge ender.",
          "Vi dansede kind mod kind med en lime mellem hofterne. De sprøde chips på gulvet holdt takten."
        ]
      },
      {
        id: 1,
        text: "Fisk efter et kys i salsapausen",
        pairs: [[4,5],[1,3]],
        examples: [
          "Jeg tørrede salsaen af kinden og lod en duft af lime blive på læberne.",
          "Jeg satte håret op med begge nåle og rakte ham den sidste chip mellem læberne."
        ]
      },
      {
        id: 2,
        text: "Red kjolen efter et dybt dyk",
        pairs: [[2,3],[0,5]],
        examples: [
          "Vi lavede en ny ryg med to nåle og et tørklæde. Ryggen blev i praksis til en sløjfe.",
          "Jeg duppede pletten med servietten. Da den blev større, brugte jeg resten af salsaen til at lave prikker på hele kjolen."
        ]
      }
    ]
  },
  {
    theme: "fest",
    level: "cheeky",
    items: ["en æske chokoladehjerter", "et æggeur", "en roll-on", "et klistermærkeark", "en notesbog", "en pink highlighter"],
    missions: [
      {
        id: 0,
        text: "Sortér syv kys på en speeddate",
        pairs: [[0,3],[4,5]],
        examples: [
          "Et hjerte til hvert kys og en guldstjerne til den eneste, der ramte munden.",
          "Jeg førte logbog. Med pink fremhævede jeg dem, der var værd at misse sidste tog for."
        ]
      },
      {
        id: 1,
        text: "Køb dig tid med den lækre kok",
        pairs: [[0,1],[2,4]],
        examples: [
          "Jeg stillede uret på syv minutter og bad ham temperere mine chokoladehjerter.",
          "Jeg viste ham min opskriftsbog og min roll-on. Jeg sveder altså, når en mand siger »smør«."
        ]
      },
      {
        id: 2,
        text: "Husk navnet på den lækre i rødt",
        pairs: [[3,5],[1,2]],
        examples: [
          "Jeg skrev mit navn med pink på et klistermærke og lod resten af arket gå over bordet.",
          "Jeg satte uret til fem sekunder og brugte min roll-on som mikrofon. »Navn og civilstand, tak!«"
        ]
      }
    ]
  },
  {
    theme: "flirt",
    level: "cheeky",
    items: ["et ark julemærker", "en pakke røde kuverter", "en lakridsstang", "læbepomade med kirsebær", "en lille pakke kaffe", "et postkort fra Odense"],
    missions: [
      {
        id: 0,
        text: "Bed postbuddet om en ekstra tur",
        pairs: [[0,4],[1,5]],
        examples: [
          "Jeg inviterede ham på kaffe ved at stave »Kom igen« med julemærker på kaffeposen.",
          "Jeg lagde kortet i en rød kuvert til ham. Der stod »Glemt at ringe på? Prøv igen efter fyraften«."
        ]
      },
      {
        id: 1,
        text: "Send et kys uden at slikke på noget",
        pairs: [[1,3],[0,5]],
        examples: [
          "Jeg satte kirsebærkys på en selvklæbende kuvert. Det var min mest velduftende kuvert.",
          "Jeg brugte selvklæbende mærker til at stave MØS hen over H.C. Andersen."
        ]
      },
      {
        id: 2,
        text: "Invitér på et langt fransk kys",
        pairs: [[2,3],[2,4]],
        examples: [
          "Jeg gav lakridsstangen en duft af kirsebær og demonstrerede, hvor i processen jeg manglede en makker.",
          "Jeg satte lakridsoverskæg under næsen og serverede café au lait. Det var alt det fransk, jeg kunne."
        ]
      }
    ]
  },
  {
    theme: "ude",
    level: "cheeky",
    items: ["et engangskamera", "en rød ballon", "en pakke papirclips", "en sølvtusch", "et lommespejl", "en pose skumhjerter"],
    missions: [
      {
        id: 0,
        text: "Tag et pikant foto til din kæreste",
        pairs: [[0,4],[1,3]],
        examples: [
          "Spejlet viste kun min bare skulder. Kameraet tog også min mor med ude i indkørslen.",
          "Jeg skrev »Gæt hvad der gemmer sig« på ballonen og holdt den foran min hjemmestrikkede vest."
        ]
      },
      {
        id: 1,
        text: "Skjul din eks på de nye feriefotos",
        pairs: [[2,3],[4,5]],
        examples: [
          "Jeg hæftede billederne sammen og tegnede ham om til en gennemgående sølvmåge.",
          "Jeg dækkede hans ansigt på billedet med lommespejlet og pyntede kanten med skumhjerter. Nu kan enhver blive min nye flirt."
        ]
      },
      {
        id: 2,
        text: "Få din flirt med i fotoboksen",
        pairs: [[1,5],[0,2]],
        examples: [
          "Jeg bød på en ballon og en pose hjerter. »Tryk på den røde knap, når jeg rødmer.«",
          "Jeg viste hende kameraets løse rem og en clips. Vi valgte en automat med plads til to."
        ]
      }
    ]
  },
  {
    theme: "ude",
    level: "cheeky",
    items: ["en lille flaske mandelolie", "en stor kakao", "to vaskeklude", "en pakke tøjklemmer", "en sovepose", "et krydsordsblad"],
    missions: [
      {
        id: 0,
        text: "Sælg parmassage i forteltet",
        pairs: [[0,2],[1,5]],
        examples: [
          "Jeg varmede olien i hænderne og rullede kludene sammen. To små pølser, og så var det spa.",
          "Jeg lokkede med varm kakao og ledetråden »Nydelse på syv bogstaver«. Min mand gættede massage."
        ]
      },
      {
        id: 1,
        text: "Smugflirt over campinghækken",
        pairs: [[3,5],[0,4]],
        examples: [
          "Jeg hængte en halv krydsordsside på hækken med klemmer. »Jeg mangler en på tværs.«",
          "Jeg lagde olien og en åben sovepose ud i solen. Så råbte jeg, at jeg manglede hjælp til ryggen."
        ]
      },
      {
        id: 2,
        text: "Del én sovepose på en kølig date",
        pairs: [[1,4],[2,3]],
        examples: [
          "Kakaoen kom ind først. Vi andre måtte ligge i ske rundt om koppen.",
          "Jeg hængte to klude foran teltvinduet med klemmer. Så måtte vi gerne ligge meget tæt."
        ]
      }
    ]
  },
  {
    theme: "flirt",
    level: "wild",
    items: ["en p-skive", "en sportsdrik", "en kuglepen", "et skrabelod", "chokolademønter", "en blok"],
    missions: [
      {
        id: 0,
        text: "Ros et knald på ni sekunder",
        pairs: [[0,4],[1,2]],
        examples: [
          "Jeg satte skiven, da vi begyndte, og gav ham guld for at slutte i samme kvarter.",
          "Jeg skrev »Ny dansk rekord« på flasken og spurgte, om jeg måtte få en autograf."
        ]
      },
      {
        id: 1,
        text: "Bed om en omkamp i sengen",
        pairs: [[1,3],[2,5]],
        examples: [
          "Jeg kom med væske til pausen og et lod, for man kan godt være heldig i andet forsøg.",
          "Jeg rev den første side af blokken og skrev »Bedst af tre« på den næste."
        ]
      },
      {
        id: 2,
        text: "Giv dit knald en kontrolafgift",
        pairs: [[0,2],[4,5]],
        examples: [
          "Jeg skrev »For tidlig afgang« på bagsiden af p-skiven og lagde den i hans underbukser.",
          "Jeg rev en bøde ud af blokken og lod ham slippe med en halvtredser i mælkechokolade."
        ]
      }
    ]
  },
  {
    theme: "flirt",
    level: "wild",
    items: ["en tysk avis", "en pakke kiks", "en dåse flødeskum", "bogstavlakrids", "et postkort", "en blyant"],
    missions: [
      {
        id: 0,
        text: "Lær at stønne på tysk",
        pairs: [[0,1],[0,5]],
        examples: [
          "Jeg læste bilsektionen højt med en tør kiks i munden, og pludselig sad mit »Ach, ja« lige i skabet.",
          "Jeg satte vejrtrækningspauser i en annonce for en brugt campingvogn og øvede mig på »volle Länge«."
        ]
      },
      {
        id: 1,
        text: "Skriv et haiku om din pik",
        pairs: [[4,5],[1,3]],
        examples: [
          "Jeg skrev det på et postkort, og der var stadig rigeligt med plads til adressen.",
          "Jeg lagde én stavelse på hver kiks og løb tør for lakrids midt i ordet »beskeden«."
        ]
      },
      {
        id: 2,
        text: "Vind nøgen-Scrabble på et frækt ord",
        pairs: [[2,3],[0,3]],
        examples: [
          "Jeg tegnede felterne med skum og lagde »klitoris« med lakrids på tredobbelt ordværdi.",
          "Vi tillod tyske ord, så jeg slog »Lust« op og spiste de fire brikker, før der kom protester."
        ]
      }
    ]
  },
  {
    theme: "flirt",
    level: "wild",
    items: ["en lommelampe", "et papkrus", "en pakke vådservietter", "en lommekam", "en rulle tape", "en pose peanuts"],
    missions: [
      {
        id: 0,
        text: "Red gebisset fra din dates BH",
        pairs: [[0,1],[1,2]],
        examples: [
          "Hun lyste ned i kløften, mens jeg tog imod med et krus og et tandløst smil.",
          "Hun vippede det ned i kruset, og jeg tilbød en serviet til den brystvorte, der havde fået et aftryk."
        ]
      },
      {
        id: 1,
        text: "Find din toupé efter oralsex",
        pairs: [[0,3],[4,5]],
        examples: [
          "Jeg lyste under sengen og trak fangsten ud med kammen som en lille rive.",
          "Jeg tapede den blanke inderside af posen på en lineal og spejlede mig helt ind under sofaen."
        ]
      },
      {
        id: 2,
        text: "Få en falsk øjenvippe ud af gylpen",
        pairs: [[2,4],[3,5]],
        examples: [
          "Jeg tog mascaraen med en serviet og duppede resten af bevismaterialet af bukserne med tape.",
          "Jeg fik vippen fri med kammen og gemte den i den tomme pose, så jeg nu har spor af nødder i begge øjne."
        ]
      }
    ]
  },
  {
    theme: "flirt",
    level: "wild",
    items: ["et boligblad", "en køkkensvamp", "en rulle malertape", "en tusch", "en citronmåne", "to dåser cola"],
    missions: [
      {
        id: 0,
        text: "Tegn en samlevejledning til sex",
        pairs: [[0,3],[2,4]],
        examples: [
          "Jeg tegnede to tændstikmænd på bladets billige sovesofa og skrev, at det kræver to voksne at samle den.",
          "Jeg lavede pile af tape og brugte kagen til at vise, hvad jeg mente med en halv omgang."
        ]
      },
      {
        id: 1,
        text: "Giv en lapdance med knirkende knæ",
        pairs: [[1,5],[0,2]],
        examples: [
          "Jeg lagde svampen under det ene knæ og åbnede begge dåser på det afgørende knæk.",
          "Jeg tapede bladets glatte sider uden på mine bukser og klarede hele nummeret i ét langt glid."
        ]
      },
      {
        id: 2,
        text: "Læg op til sex midt i sofahyggen",
        pairs: [[1,4],[3,5]],
        examples: [
          "Jeg tog krummerne mellem hynderne med svampen og lagde en halv måne, hvor jeg gerne ville se en hel.",
          "Jeg skrev »Skal vi knalde?« under hendes cola og »Ja tak« i bunden af min."
        ]
      }
    ]
  },
  {
    theme: "flirt",
    level: "wild",
    items: ["en trekantsandwich", "tre juicebrikker", "en pose saltskruer", "en papirdug", "en rød kuglepen", "et lykønskningskort"],
    missions: [
      {
        id: 0,
        text: "Foreslå en trekant over frokosten",
        pairs: [[0,1],[3,4]],
        examples: [
          "Jeg delte sandwichen i tre og spurgte, hvem vi havde lyst til at give den sidste juice.",
          "Jeg tegnede to cirkler på dugen og spurgte, hvem vi skulle tegne ind som den tredje."
        ]
      },
      {
        id: 1,
        text: "Lav husregler for jeres trekant",
        pairs: [[2,4],[1,3]],
        examples: [
          "Jeg skrev »Alle må sige stop« på posen og gav hver deltager en håndfuld løse skruer.",
          "Jeg dækkede op til tre og foldede dugen, så alle havde en lige stor del af dynen til generalprøven."
        ]
      },
      {
        id: 2,
        text: "Meld afbud til aftenens trekant",
        pairs: [[0,5],[2,5]],
        examples: [
          "Jeg sendte et kort med »God fornøjelse som par« og de to halvdele af min sandwich.",
          "Jeg skrev »Jeg mangler en skrue« i kortet og sendte posen med som en dårlig undskyldning."
        ]
      }
    ]
  },
  {
    theme: "flirt",
    level: "wild",
    items: ["en kuvert", "et danmarkskort", "en sprittusch", "en rulle gavebånd", "en toilettaske", "en pose lakridskonfekt"],
    missions: [
      {
        id: 0,
        text: "Send analproppen retur til din eks",
        pairs: [[0,4],[2,3]],
        examples: [
          "Jeg puttede den lukkede taske i kuverten og rettede »Kærlig hilsen« til »Bagudrettet tak«.",
          "Jeg bandt en sløjfe om æsken og skrev »Tak for lån af baglokalet«."
        ]
      },
      {
        id: 1,
        text: "Giv din dildo en falsk identitet",
        pairs: [[1,2],[4,5]],
        examples: [
          "Jeg tegnede et pas på bagsiden af kortet, og nu hedder han Bent og kommer fra Lem.",
          "Jeg lagde ham i tasken med konfekten og præsenterede ham som handelsrejsende i lange stænger."
        ]
      },
      {
        id: 2,
        text: "Invitér din bolleven på piknik",
        pairs: [[1,3],[0,5]],
        examples: [
          "Jeg bandt en sløjfe om kortet og satte en knude lige ved Sæd i Sønderjylland.",
          "Jeg sendte en håndfuld lakrids i kuverten og bad ham selv medbringe det bløde tæppe og den stive pind."
        ]
      }
    ]
  },
  {
    theme: "flirt",
    level: "wild",
    items: ["en lommeregner", "et regnehæfte", "en pakke spillekort", "en rød sodavand", "en rulle møntchokolade", "en kuglepen"],
    missions: [
      {
        id: 0,
        text: "Leg købmand med et blowjob",
        pairs: [[0,1],[4,5]],
        examples: [
          "Jeg regnede på det og førte hele beløbet ind under mundtligt konsulentarbejde.",
          "Jeg skrev »to for éns pris« på rullen og gav byttepenge i mørk chokolade."
        ]
      },
      {
        id: 1,
        text: "Åbn et bordel i Matador",
        pairs: [[2,3],[1,4]],
        examples: [
          "Jeg stillede fire damer og en konge i Rådhusstræde og lavede rødt lys med sodavandsflasken.",
          "Jeg tegnede et ekstra felt i hæftet, hvor et ophold koster to guldmønter og en god undskyldning."
        ]
      },
      {
        id: 2,
        text: "Lav et skatteregnskab for jeres sex",
        pairs: [[0,5],[1,2]],
        examples: [
          "Jeg lagde alle minutterne sammen og skrev et stort nul i feltet for overarbejde.",
          "Vi trak et kort for hvert knald og brugte en hel side på at forklare, hvorfor der kun lå en joker."
        ]
      }
    ]
  },
  {
    theme: "flirt",
    level: "wild",
    items: ["lakridssnører", "en flaske vand", "et liggeunderlag", "et vejkort", "et par snørebånd", "en kuglepen"],
    missions: [
      {
        id: 0,
        text: "Sælg jeres S/M-tur som telttur",
        pairs: [[0,4],[2,3]],
        examples: [
          "Jeg bandt råbåndsknob på bordet og spiste demonstrativt det ene af de to reb.",
          "Jeg pegede på teltpladsen og rullede underlaget ud over alle de ting, der ellers lå på gulvet."
        ]
      },
      {
        id: 1,
        text: "Vælg et safeword til jeres sexleg",
        pairs: [[3,5],[0,1]],
        examples: [
          "Jeg satte ring om Nørre Snede på kortet, for det har ingen af os nogensinde råbt under sex.",
          "Vi øvede »lakrids« og »kildevand« og valgte det sidste, fordi vi begge læsper."
        ]
      },
      {
        id: 2,
        text: "Få sexgyngen forbi receptionen",
        pairs: [[3,4],[1,2]],
        examples: [
          "Jeg bandt kortet om kassen med snørebånd og forklarede, at vi var på cykelferie med egen hængekøje.",
          "Jeg rullede underlaget om tasken, tog vandet i hånden og spurgte om vej til luftyoga."
        ]
      }
    ]
  },
  {
    theme: "flirt",
    level: "wild",
    items: ["et par sokker", "en pose rosiner", "en pose ostepops", "et papkrus", "en gul tusch", "en sprød baguette"],
    missions: [
      {
        id: 0,
        text: "Lad din pik holde en takketale",
        pairs: [[0,1],[3,5]],
        examples: [
          "Jeg gav en sok to rosinøjne og lod den takke for al den støtte, den har fået gennem årene.",
          "Jeg gav brødet et mikrofonstativ af pap og lod det takke bageren for en flot rejsning."
        ]
      },
      {
        id: 1,
        text: "Mim en slap pik til sexcharader",
        pairs: [[0,4],[2,3]],
        examples: [
          "Jeg tegnede et gult ansigt på sokken og opførte verdens korteste dukketeater om en slatten banan.",
          "Jeg dyppede en ostepop i kruset med vand og lod den synke sammen i takt med mit humør."
        ]
      },
      {
        id: 2,
        text: "Giv dit sexlegetøj et kælenavn",
        pairs: [[1,4],[2,5]],
        examples: [
          "Jeg tegnede en gul krone på pakken og døbte den mindste vibrator »Kong Rosin den Første«.",
          "Vi smagte os frem til »Ostehaps« og »Flûte«, og så vandt den med den sprødeste skorpe."
        ]
      }
    ]
  },
  {
    theme: "ude",
    level: "wild",
    items: ["et svedbånd", "en banan", "en lille flaske vand", "en rød cykellygte", "et par sokker", "en müslibar"],
    missions: [
      {
        id: 0,
        text: "Vind nøgenløbet med hængepatter",
        pairs: [[0,1],[2,4]],
        examples: [
          "Jeg flyttede svedbåndet ned til brystet og spiste bananen, så jeg havde begge hænder fri til resten.",
          "Jeg gennemblødte sokkerne og brugte dem som en kold klud til hver af de to, der var mest forpustede."
        ]
      },
      {
        id: 1,
        text: "Gør din bare røv til en baglygte",
        pairs: [[0,3],[3,5]],
        examples: [
          "Jeg satte cykellygten i svedbåndet og flyttede hele molevitten ned på den del, der stikker bagud.",
          "Jeg spændte lygten om livet og brugte sølvpapiret fra baren som ekstra refleks ved røvballerne."
        ]
      },
      {
        id: 2,
        text: "Modtag en pris for længste løg",
        pairs: [[1,4],[2,5]],
        examples: [
          "Jeg takkede med bananen som mikrofon og dedikerede sejren til de to sokker, der altid har støttet mig.",
          "Jeg hævede flasken og knækkede baren over i to, for begge mine løg skulle have lige meget."
        ]
      }
    ]
  },
  {
    theme: "ude",
    level: "wild",
    items: ["en gammeldags vaffel", "en pose bolcher", "en sort affaldssæk", "et krydsordsblad", "en køkkenrulle", "en rulle tape"],
    missions: [
      {
        id: 0,
        text: "Åbn et peepshow på kræmmermarkedet",
        pairs: [[2,5],[3,4]],
        examples: [
          "Jeg tapede sækken op som gardin og øvede min frække »tre kig for en tyver«.",
          "Jeg rullede bladet om paprøret og sendte de nysgerrige lige ind i midtersiden."
        ]
      },
      {
        id: 1,
        text: "Sælg dine brugte trusser fra boden",
        pairs: [[1,2],[3,5]],
        examples: [
          "Jeg klippede små poser af sækken og lagde et bolche i hver som en diskret henstilling om frisk ånde.",
          "Jeg tapede dem fast over den rubrik i bladet, der hedder »Kan du gætte duften?«."
        ]
      },
      {
        id: 2,
        text: "Vind markedets frækkeste slikshow",
        pairs: [[0,1],[0,4]],
        examples: [
          "Jeg fyldte vaflen med bolcher og sugede så højlydt, at selv manden med megafonen gav op.",
          "Jeg rullede papiret om vaflen som en smoking og klædte den langsomt af med tænderne."
        ]
      }
    ]
  },
  {
    theme: "ude",
    level: "wild",
    items: ["en plastmappe", "en kuglepen", "et par solbriller", "en dåse energidrik", "en rulle klistermærker", "en pose skumbananer"],
    missions: [
      {
        id: 0,
        text: "Få en pornostjernes navn på røven",
        pairs: [[0,1],[2,4]],
        examples: [
          "Jeg holdt mappen under den ene balle som støtte, så hun kunne få hele sit kunstnernavn med.",
          "Jeg tog mørke briller på og bad om en signeret mærkat, så den kunne flyttes efter behov."
        ]
      },
      {
        id: 1,
        text: "Søg job som standin i en pornofilm",
        pairs: [[0,4],[3,5]],
        examples: [
          "Jeg samlede mine bedste billeder i mappen og satte en stjerne på de vinkler, der tåler dagslys.",
          "Jeg stillede op med energidrik og en pose mindre erfarne kolleger til frugtscenen."
        ]
      },
      {
        id: 2,
        text: "Gå inkognito på erotikmessen",
        pairs: [[2,3],[1,5]],
        examples: [
          "Jeg gemte øjnene bag briller og resten af ansigtet bag Danmarks højeste dåse.",
          "Jeg skrev »Konfektgrossist« på posen og gik direkte til standen med de store gummivarer."
        ]
      }
    ]
  },
  {
    theme: "ude",
    level: "wild",
    items: ["en engangsske", "en hvid papirdug", "gummihandsker", "en lille håndsæbe", "en æske rosiner", "en opvaskebørste"],
    missions: [
      {
        id: 0,
        text: "Red din røv på et wc uden papir",
        pairs: [[1,3],[1,4]],
        examples: [
          "Jeg ofrede et hjørne af dugen og vaskede hænder, som om jeg skulle operere bagefter.",
          "Jeg rev papirdugen i firkanter og brugte rosinæsken som lommedispenser."
        ]
      },
      {
        id: 1,
        text: "Fjern en lort, der nægter at skylle",
        pairs: [[3,5],[2,5]],
        examples: [
          "Jeg stillede børsten klar og lagde sæben frem til det længste håndvaskeritual i kroens historie.",
          "Jeg trak handskerne på og meddelte børsten, at vi to nok ikke kom hjem sammen."
        ]
      },
      {
        id: 2,
        text: "Kår festivalens flotteste lort",
        pairs: [[0,4],[1,2]],
        examples: [
          "Jeg lavede en model af rosiner på en ske, så juryen slap for turen ud til hegnet.",
          "Vi dækkede op med hvid dug og uddelte handsker, så juryen straks fortrød at have meldt sig."
        ]
      }
    ]
  },
  {
    theme: "ude",
    level: "wild",
    items: ["en pose sukker", "en flaske sirup", "en hotdog", "et bæger risalamande", "en pakke servietter", "en nissehue"],
    missions: [
      {
        id: 0,
        text: "Lav et frækt julekort med din pølse",
        pairs: [[2,5],[2,4]],
        examples: [
          "Jeg trak huen ned over spidsen af min hotdog og skrev »Glædelig jul fra lillefar«.",
          "Jeg klippede hvidt skæg af servietterne og satte det om pølsen til årets mest kødelige hilsen."
        ]
      },
      {
        id: 1,
        text: "Byg et par patter til julemarkedet",
        pairs: [[1,3],[0,5]],
        examples: [
          "Jeg lavede to høje af risalamande og satte to sirupsdråber, hvor mandlerne normalt sidder.",
          "Jeg delte sukkeret i to poser og brugte huen som den slappeste røde BH på torvet."
        ]
      },
      {
        id: 2,
        text: "Forgyld en pik af marcipan",
        pairs: [[0,1],[1,4]],
        examples: [
          "Jeg dryssede sukker over siruppen og kaldte det glimmer til en meget lille julegris.",
          "Jeg duppede gylden sirup på med servietten og måtte holde en pause ved de finere detaljer."
        ]
      }
    ]
  },
  {
    theme: "ude",
    level: "wild",
    items: ["et par regnbukser", "et refleksbånd", "et sadelbetræk", "en flaske danskvand", "en pose vat", "en rød slikkepind"],
    missions: [
      {
        id: 0,
        text: "Polstr skridtet til nøgencykelløbet",
        pairs: [[0,4],[2,4]],
        examples: [
          "Jeg stoppede vat i bukserne og trak dem over sadlen, for reglerne sagde jo nøgen.",
          "Jeg fyldte betrækket med vat og kaldte det en airbag til de ædlere dele."
        ]
      },
      {
        id: 1,
        text: "Markér din bare røv som bred last",
        pairs: [[1,2],[1,5]],
        examples: [
          "Jeg satte refleksbåndet på betrækket, som dækkede lige præcis en fjerdedel af lasten.",
          "Jeg satte slikkepinden i refleksbåndet som en lille rød vimpel ved mit venstre yderpunkt."
        ]
      },
      {
        id: 2,
        text: "Bortforklar en tisseplet i skridtet",
        pairs: [[0,3],[3,5]],
        examples: [
          "Jeg viste de gennemblødte regnbukser og den flaske, jeg påstod var eksploderet i skødet på mig.",
          "Jeg demonstrerede, hvor meget det kan sprøjte, når man taber en slikkepind i en danskvand."
        ]
      }
    ]
  },
  {
    theme: "fest",
    level: "wild",
    items: ["en rulle serpentiner", "en tusch", "en pose knæklys", "et kransekagestykke", "en pakke papkrus", "en partyfløjte"],
    missions: [
      {
        id: 0,
        text: "Lav en nytårsraket med slap pik",
        pairs: [[0,3],[2,5]],
        examples: [
          "Jeg viklede serpentiner om kransekagen og lod den synke sammen allerede ved »tre«.",
          "Jeg holdt et knæklys op ved siden af fløjten, så alle kunne se den klappe sammen igen."
        ]
      },
      {
        id: 1,
        text: "Skål for alle årets dårlige knald",
        pairs: [[1,4],[3,4]],
        examples: [
          "Jeg skrev månedsnavne på krusene og måtte hurtigt købe en hel pakke til juli alene.",
          "Jeg løftede kruset, knækkede kagen og takkede især den, der også kun holdt til første bid."
        ]
      },
      {
        id: 2,
        text: "Foreslå gruppesex som nytårsforsæt",
        pairs: [[1,2],[0,5]],
        examples: [
          "Jeg skrev »Tilmelding« på posen og lod dem, der var friske, tage et grønt knæklys.",
          "Jeg rullede en serpentin ud som gæsteliste og fløjtede, da vi nåede op på tre."
        ]
      }
    ]
  },
  {
    theme: "fest",
    level: "wild",
    items: ["en dåse ananas", "kokosmel", "en karton mælk", "to røde sugerør", "et glas cocktailbær", "en pose isterninger"],
    missions: [
      {
        id: 0,
        text: "Bland en cocktail, der ligner sæd",
        pairs: [[1,2],[0,2]],
        examples: [
          "Jeg rørte kokos i mælken, indtil selv bartenderen spurgte, hvor længe den havde stået.",
          "Jeg blendede ananas med mælk og skrev »Dagens prøve« på kanden."
        ]
      },
      {
        id: 1,
        text: "Servér to stive brystvorter på is",
        pairs: [[4,5],[1,4]],
        examples: [
          "Jeg satte et rødt bær på hver sin isterning og beklagede trækket fra terrassedøren.",
          "Jeg rullede bærrene i kokos og kaldte dem et par hårde vintre på vestkysten."
        ]
      },
      {
        id: 2,
        text: "Lav en drink til jeres trekant",
        pairs: [[0,3],[3,5]],
        examples: [
          "Jeg satte to sugerør i dåsen og gav den tredje gæst en hel ananasring med fri adgang til hullet.",
          "Jeg serverede en spand is med to sugerør, så vi var nødt til at tale om, hvem der delte med hvem."
        ]
      }
    ]
  },
  {
    theme: "fest",
    level: "wild",
    items: ["en pose balloner", "en toiletrulle", "sort lakrids", "en pakke røde pølser", "en hårbøjle", "en rulle tape"],
    missions: [
      {
        id: 0,
        text: "Klæd dig ud som en hængepung",
        pairs: [[0,5],[1,2]],
        examples: [
          "Jeg tapede to halvflade balloner fast på mine bukser og lod tyngdekraften om resten.",
          "Jeg lavede en lang pose af papir og gav den en meget sparsom behåring af lakrids."
        ]
      },
      {
        id: 1,
        text: "Mød op som en kønssygdom",
        pairs: [[0,4],[1,3]],
        examples: [
          "Jeg satte røde balloner på hårbøjlen og præsenterede mig som et ubehageligt udbrud.",
          "Jeg lagde en pølse i en kæmpe papirforbinding og kaldte mig »Det svier stadig«."
        ]
      },
      {
        id: 2,
        text: "Lav et par pikantenner til festen",
        pairs: [[3,4],[2,5]],
        examples: [
          "Jeg satte en pølse på hver side af bøjlen og stillede ind på Radio Liderlig.",
          "Jeg tapede to lakridsstænger fast på huen og var pludselig meget populær ved slikbordet."
        ]
      }
    ]
  },
  {
    theme: "fest",
    level: "wild",
    items: ["en pose chips", "gavepapir", "en pakke batterier", "en julekalender", "en tusch", "et par vanter"],
    missions: [
      {
        id: 0,
        text: "Plant en falsk dildo i pakkelegen",
        pairs: [[1,2],[0,5]],
        examples: [
          "Jeg rullede papiret til et langt rør og lagde batterier i, så selv lyden virkede dyr.",
          "Jeg stoppede den ene vante med chips og lod kun langefingeren stikke op af pakken."
        ]
      },
      {
        id: 1,
        text: "Lav en julekalender med sexgaver",
        pairs: [[3,4],[1,4]],
        examples: [
          "Jeg skrev små tilbud bag lågerne og gav den 24. fri, da jeg så programmet for den 23.",
          "Jeg klippede 24 små gavekort og kom til at love min kæreste to adventssøndage på knæ."
        ]
      },
      {
        id: 2,
        text: "Tilbyd et handjob i mandelgave",
        pairs: [[1,5],[2,3]],
        examples: [
          "Jeg pakkede en enkelt vante ind og sagde, at resten af gaven krævede en privat aftale.",
          "Jeg lagde batterier bag sidste låge og vedlagde beskeden »Du kan også vælge den manuelle løsning«."
        ]
      }
    ]
  },
  {
    theme: "hjemme",
    level: "wild",
    items: ["en fnugrulle", "en flaske vand", "en pose mel", "en pakke kiks", "en mikrofiberklud", "et ugeblad"],
    missions: [
      {
        id: 0,
        text: "Dæk over sæd på den sorte sofa",
        pairs: [[1,4],[2,3]],
        examples: [
          "Jeg duppede pletten med en fugtig klud og skiftede diskret søgningen fra »stof« til »læder«.",
          "Jeg lagde en kiks i en sky af mel og beskyldte den lokale bager for at drysse helt urimeligt."
        ]
      },
      {
        id: 1,
        text: "Forklar kønshår på sofapuden",
        pairs: [[0,5],[0,4]],
        examples: [
          "Jeg rullede hårene af og lagde bladet åbent på »Klip dit eget pandehår«.",
          "Jeg viste, hvor mange krøllede fibre fnugrullen kunne trække ud af en helt uskyldig brun klud."
        ]
      },
      {
        id: 2,
        text: "Skjul dine pornoblade før besøg",
        pairs: [[3,5],[1,2]],
        examples: [
          "Jeg gemte dem i ugebladet og stillede kiksene ovenpå, så ingen turde bladre af hensyn til krummerne.",
          "Jeg stillede dem mellem mel og vand på køkkenbordet og lagde min opskrift på bløde boller øverst."
        ]
      }
    ]
  },
  {
    theme: "hjemme",
    level: "wild",
    items: ["en pakke marcipan", "rød frugtfarve", "chokoladeknapper", "en dåse flødeskum", "to croissanter", "en pose mel"],
    missions: [
      {
        id: 0,
        text: "Bag en tro kopi af din kusse",
        pairs: [[0,1],[2,4]],
        examples: [
          "Jeg farvede marcipanen lyserød og måtte ringe efter et spejl til de sidste detaljer.",
          "Jeg lagde de to croissanter tæt sammen og brugte et kvarter på at finde den lille chokoladeknap."
        ]
      },
      {
        id: 1,
        text: "Red en pikformet kage uden rejsning",
        pairs: [[0,4],[3,5]],
        examples: [
          "Jeg stablede croissanter under kagen og lagde et støttende lag marcipan rundt om foden.",
          "Jeg dryssede mel på bordet, sprøjtede skum over det hele og døbte værket »Bagefter«."
        ]
      },
      {
        id: 2,
        text: "Lav et røvhul i fødselsdagskagen",
        pairs: [[0,2],[1,3]],
        examples: [
          "Jeg trykkede små folder i marcipanen og placerede én mørk knap, hvor ingen ville have det første stykke.",
          "Jeg kom én dråbe rød farve i skummet og sprøjtede verdens mindst appetitlige roset."
        ]
      }
    ]
  },
  {
    theme: "hjemme",
    level: "wild",
    items: ["en rulle bagepapir", "en pakke tøjklemmer", "en pose popcorn", "en rød cykellygte", "et par solbriller", "en dåse makrel"],
    missions: [
      {
        id: 0,
        text: "Slør din røv under webcamsex",
        pairs: [[0,1],[3,4]],
        examples: [
          "Jeg satte bagepapiret foran kameraet med en klemme og fik et overraskende flatterende slør over hele månen.",
          "Jeg holdt et mørkt brilleglas op foran kameraet og skruede ned for mit lille røde bordel på skrivebordet."
        ]
      },
      {
        id: 1,
        text: "Hold premiere på jeres hjemmeporno",
        pairs: [[2,3],[2,4]],
        examples: [
          "Jeg tændte det røde lys og delte popcornene i to skåle, én til hver af filmens eneste seere.",
          "Jeg serverede popcorn i mørke briller, for som instruktør skal man kunne skjule sine tårer."
        ]
      },
      {
        id: 2,
        text: "Opfind en pornofilm med duftspor",
        pairs: [[1,5],[0,5]],
        examples: [
          "Vi åbnede dåsen ved scenen på fiskekutteren og fik hurtigt brug for en klemme til hver næse.",
          "Jeg pakkede makrellen ind i små duftbreve med teksten »Åbnes, når fiskeren tager trøjen af«."
        ]
      }
    ]
  },
  {
    theme: "hjemme",
    level: "wild",
    items: ["et elastikbind", "en køkkenrulle", "en pose frosne ærter", "en kuglepen", "et krydsordsblad", "en flaske håndcreme"],
    missions: [
      {
        id: 0,
        text: "Meld dig syg med onanihånd",
        pairs: [[0,3],[2,4]],
        examples: [
          "Jeg viklede bindet om håndleddet og underskrev erklæringen så grimt med venstre, at chefen troede på mig.",
          "Jeg lagde de frosne ærter på håndleddet og lod krydsordsbladet ligge åbent som alibi."
        ]
      },
      {
        id: 1,
        text: "Indret en fast plads til onani",
        pairs: [[1,5],[1,4]],
        examples: [
          "Jeg stillede papir og creme ved lænestolen og kaldte hjørnet for min lille enmandsvirksomhed.",
          "Jeg lagde bladet oven på rullen og reserverede en halv time til »noget med fem bogstaver«."
        ]
      },
      {
        id: 2,
        text: "Før logbog over dine udløsninger",
        pairs: [[3,4],[3,5]],
        examples: [
          "Jeg skrev datoer i de vandrette felter og gav mig selv point for de lodrette.",
          "Jeg satte en streg på cremen for hver gang, jeg havde holdt et lille møde med mig selv."
        ]
      }
    ]
  },
  {
    theme: "hjemme",
    level: "wild",
    items: ["en pose ris", "en pakke sugerør", "en opvaskebørste", "en rød karklud", "en rulle fryseposer", "et glas syltede agurker"],
    missions: [
      {
        id: 0,
        text: "Skjul en pikpumpe i køkkenskabet",
        pairs: [[0,1],[2,4]],
        examples: [
          "Jeg stillede den mellem ris og sugerør og sagde meget bestemt, at det var til hjemmelavet bubble tea.",
          "Jeg trak en pose over pumpen og stillede den ved siden af børsten som en usædvanligt dyr afløbsrenser."
        ]
      },
      {
        id: 1,
        text: "Gør opvasken til en våd sexfantasi",
        pairs: [[2,3],[1,5]],
        examples: [
          "Jeg lod børsten falde, kastede kluden over skulderen og brugte tre minutter på at bukke mig.",
          "Jeg drak agurkelagen gennem et sugerør med så intens øjenkontakt, at han helt glemte at tørre af."
        ]
      },
      {
        id: 2,
        text: "Giv en agurk en erotisk fotoserie",
        pairs: [[3,5],[0,4]],
        examples: [
          "Jeg lod den største agurk smide sin røde badekåbe foran kameraet.",
          "Jeg fyldte en pose med ris og lod min køkkenskuffes flotteste agurk posere på sin egen sækkestol."
        ]
      }
    ]
  },
  {
    theme: "hjemme",
    level: "wild",
    items: ["en rulle sølvpapir", "gavebånd", "et par grydesvampe", "en tube glasur", "en pakke pebernødder", "en pose julehjerter"],
    missions: [
      {
        id: 0,
        text: "Strik en trøje til din klitoris",
        pairs: [[1,4],[0,1]],
        examples: [
          "Jeg brugte en pebernød som prøvedukke og måtte pille hele den første løkke af gavebånd op igen.",
          "Jeg rullede to bittesmå pinde af folie og slog én maske op, så halsen var på plads."
        ]
      },
      {
        id: 1,
        text: "Lav en jule-BH til tre patter",
        pairs: [[2,5],[0,2]],
        examples: [
          "Jeg klippede svampene til tre skåle og satte et hjerte på den, der var mest til pynt.",
          "Jeg delte svampene i tre og pakkede dem ind i sølvpapir til julens mest ujævne kuglesæt."
        ]
      },
      {
        id: 2,
        text: "Giv dine nosser hver sit julekort",
        pairs: [[3,5],[3,4]],
        examples: [
          "Jeg skrev »Til højre« og »Til venstre« i glasur på hjerterne og kom til at bytte om i spejlet.",
          "Jeg skrev et lille H og V på hver sin pebernød, for der er grænser for, hvad de to gider læse."
        ]
      }
    ]
  },
  {
    theme: "hjemme",
    level: "wild",
    items: ["en æske tændstikker", "et duftlys", "et postkort", "en tusch", "en papirpose", "en pose kaffebønner"],
    missions: [
      {
        id: 0,
        text: "Sælg en prut som luksusparfume",
        pairs: [[3,4],[2,5]],
        examples: [
          "Jeg skrev »Eau de Røv« på posen og satte prisen op, da jeg opdagede, at den holdt hele natten.",
          "Jeg skrev »Noter af mørkristede bønner« på kortet og vedlagde en ganske anden slags bønner til pynt."
        ]
      },
      {
        id: 1,
        text: "Hold en romantisk date på lokummet",
        pairs: [[0,1],[2,4]],
        examples: [
          "Jeg strøg en tændstik til duftlyset og bød velkommen til husets eneste bord med indbygget skyl.",
          "Jeg foldede en rose af posen og skrev »Mød mig på lille hus nummer ét« på kortet."
        ]
      },
      {
        id: 2,
        text: "Skjul lugten af sex i stuen",
        pairs: [[1,5],[4,5]],
        examples: [
          "Jeg satte lyset i vindueskarmen og kværnede så meget kaffe, at gæsterne troede, vi havde åbnet brunchsted.",
          "Jeg rystede bønnerne i posen og stillede den åben ved sofaen som en lille aromatisk syndebuk."
        ]
      }
    ]
  },
  {
    theme: "fest",
    level: "wild",
    items: ["to bananer", "en pakke kondomer", "en rød sprittusch", "en pose lakridskugler", "en blok med tern", "et ringbind"],
    missions: [
      {
        id: 0,
        text: "Hold banko i en sexshop",
        pairs: [[2,4],[0,3]],
        examples: [
          "Vi skrev 69 i alle felterne. For en gangs skyld kom hele salen samtidig.",
          "Jeg trak kugler op af posen med stor alvor. Den krummeste banan var bankohornet."
        ]
      },
      {
        id: 1,
        text: "Sæt pris på en brugt dildo",
        pairs: [[0,5],[1,2]],
        examples: [
          "Jeg åbnede ringbindet med brugtpriser og holdt en banan op på hver side. Vi lå mellem let buet og overmoden.",
          "Jeg skrev »Kun prøvekørt med overtræk« på pakken. Prisen steg med en tyver."
        ]
      },
      {
        id: 2,
        text: "Indfør kondomregnskab i kollektivet",
        pairs: [[1,5],[3,4]],
        examples: [
          "Jeg arkiverede en tom æske pr. måned. Januar kunne ligge i ét plastchartek, februar krævede rygbredde 80.",
          "Jeg lagde en kugle i hvert felt for en vellykket date. Hele onsdag blev spist af kassereren."
        ]
      }
    ]
  },
  {
    theme: "fest",
    level: "wild",
    items: ["en pakke modellervoks", "flødeskum på dåse", "to paptallerkener", "en opvaskebørste", "en rulle bagepapir", "en pose cocktailbær"],
    missions: [
      {
        id: 0,
        text: "Stil nøgenmodel for keramikerne",
        pairs: [[0,4],[1,5]],
        examples: [
          "Jeg formede en miniature af mig selv på et ark bagepapir. Så kunne de se, hvor maven sad, når jeg holdt vejret.",
          "Jeg stillede mig med flødeskum og to røde bær. Holdet havde bedt om et stilleben med lidt liv i."
        ]
      },
      {
        id: 1,
        text: "Udstil en afstøbning af din røv",
        pairs: [[0,2],[3,4]],
        examples: [
          "Jeg fordelte modellervoksen på to tallerkener og satte mig. Værket hed »Stel til to«.",
          "Jeg malede omridset med børsten på bagepapir. Museet skulle tjekke, om afstøbningen kunne komme ind ad døren."
        ]
      },
      {
        id: 2,
        text: "Form en skål til klubbens nosser",
        pairs: [[3,5],[1,2]],
        examples: [
          "Jeg viste med to bær, hvor de skulle ligge. Børsten var modellen for vinterpelsen.",
          "Jeg lagde flødeskum mellem to tallerkener og klemte let. Formanden bad mig straks om en større model."
        ]
      }
    ]
  },
  {
    theme: "hjemme",
    level: "wild",
    items: ["et gravlys", "en tom gaveæske", "en rulle sort tape", "to AAA-batterier", "en buket nelliker", "et kondolencekort"],
    missions: [
      {
        id: 0,
        text: "Hold begravelse for din vibrator",
        pairs: [[0,1],[4,5]],
        examples: [
          "Jeg sænkede låget og tændte lyset. Han havde været min faste støtte i tre dårlige forhold.",
          "Jeg lagde nelliker og et kort fra underboen. »Endelig fred.«"
        ]
      },
      {
        id: 1,
        text: "Skriv en nekrolog for en dildo",
        pairs: [[3,5],[0,2]],
        examples: [
          "Jeg satte batterierne fast på kortet. Der stod »Han efterlader sig to mindre, som ikke længere har energi«.",
          "Jeg skrev med sort tape på lyset, at han var gået bort i en håndevending."
        ]
      },
      {
        id: 2,
        text: "Fordel arven efter dit sexlegetøj",
        pairs: [[1,4],[2,3]],
        examples: [
          "Æsken gik til min nye kæreste. Han fik også blomsterne, for det er noget af en stilling at overtage.",
          "Jeg bandt batterierne sammen med sort tape. De havde ønsket at blive sammen efter skiftet."
        ]
      }
    ]
  },
  {
    theme: "hjemme",
    level: "wild",
    items: ["en pakke ørepropper", "en flaske kildevand", "en dåse tun i olie", "en pose chips", "en lille håndventilator", "to sugerør"],
    missions: [
      {
        id: 0,
        text: "Indtal erotik på klingende jysk",
        pairs: [[0,1],[3,4]],
        examples: [
          "Jeg gav lydmanden ørepropper og tog en tår vand. Det blev et meget langt og frækt »jow«.",
          "Jeg satte blæseren til vestenvind og knasede chips. Sådan lyder en liderlig mand på en grusvej i Thy."
        ]
      },
      {
        id: 1,
        text: "Sæt lyd på et vådt trekantsdrama",
        pairs: [[1,5],[2,3]],
        examples: [
          "To sugerør boblede i flasken. Jeg stod for jalousien.",
          "Jeg lod tunen glide ned i chipsposen. Indlæseren sagde, vi var kommet et kapitel for langt."
        ]
      },
      {
        id: 2,
        text: "Optag en orgasme til en lydbog",
        pairs: [[0,4],[2,5]],
        examples: [
          "Jeg sukkede ind i ventilatoren med propper i ørerne. Det var min første flerstemmige solo.",
          "Jeg pustede luft gennem to sugerør i olien. Instruktøren bad om lidt mindre lystfisker."
        ]
      }
    ]
  },
  {
    theme: "fest",
    level: "wild",
    items: ["rødt gavebånd", "en pose minimarshmallows", "en pakke servietter", "en sølvske af plast", "en dåse ananas", "en flaske ingefærshot"],
    missions: [
      {
        id: 0,
        text: "Skål med din eks i swingerklubben",
        pairs: [[0,5],[3,4]],
        examples: [
          "Vi slog knude på båndet for hvert år sammen. Derefter tog vi ingefær for at få gnisten tilbage.",
          "Vi løftede hver sin ananasring med skeen. Den her gang måtte ringen gerne komme af igen."
        ]
      },
      {
        id: 1,
        text: "Uddel årets pris for oralsex",
        pairs: [[1,3],[0,2]],
        examples: [
          "Jeg bankede på glasset med skeen og tog munden fuld af skum. Vinderen havde bedt om en kort tale.",
          "Jeg foldede servietten som en mund og lod et rødt bånd hænge ud. Juryen gav stående bifald."
        ]
      },
      {
        id: 2,
        text: "Lav en medalje til en trekant",
        pairs: [[1,4],[2,5]],
        examples: [
          "Jeg gav tre skumfiduser en fælles ananasring. Vil man op på skamlen, må man rykke sammen.",
          "Jeg foldede en trekant af servietten og hængte den om halsen på ingefærflasken. Tre vindere, én pokal."
        ]
      }
    ]
  },
  {
    theme: "ude",
    level: "wild",
    items: ["en pakke postkort", "en rulle guldstjerner", "en dåse hårspray", "et par sorte netstrømper", "en vandfast tusch", "en lille rejsepude"],
    missions: [
      {
        id: 0,
        text: "Anmeld en rasteplads til sex",
        pairs: [[0,1],[4,5]],
        examples: [
          "Jeg sendte et postkort med to stjerner. God udsigt, men lastbilchaufførerne havde en endnu bedre.",
          "Jeg skrev »Testet af to voksne« på puden og gav nakkestøtten en sekser."
        ]
      },
      {
        id: 1,
        text: "Spil dominatrix på en rasteplads",
        pairs: [[2,3],[0,4]],
        examples: [
          "Jeg satte håret lodret og tog netstrømperne på. Min mand parkerede snorlige i første forsøg.",
          "Jeg skrev »Sæt dig pænt« på et kort og gav min mand det. Han blev siddende hele vejen til Kassel."
        ]
      },
      {
        id: 2,
        text: "Sælg et frækt foto af din bagsmæk",
        pairs: [[1,3],[2,5]],
        examples: [
          "Jeg trak strømperne over baglygterne og gav kofangeren stjerner. Der var bid fra en mekaniker i Vejle.",
          "Jeg gav pandehåret et pust hårspray og satte mig på puden i det åbne bagagerum. Sælges kun med bilen."
        ]
      }
    ]
  },
  {
    theme: "ude",
    level: "cozy",
    items: ["to rør chips", "elastikker", "en flaske vand", "en pose ris", "en blyant", "et blad om fugle"],
    missions: [
      {
        id: 0,
        text: "Snyd dig til en kikkert i marsken",
        pairs: [[0,1],[2,5]],
        examples: [
          "Jeg samlede de tomme rør med elastikker. Jeg så to stære, muligvis den samme.",
          "Flasken forstørrede fuglen på forsiden. Næbbet var perfekt, fødderne boblede lidt."
        ]
      },
      {
        id: 1,
        text: "Gengiv lyden af tusind stære",
        pairs: [[0,3],[1,2]],
        examples: [
          "Jeg hældte ris i rørene og vippede dem. Hele flokken lettede fra mit skød.",
          "Jeg knipsede på en elastik om flasken i fuld fart. De bagerste stære tabte takten."
        ]
      },
      {
        id: 2,
        text: "Hold tal på fuglene ved diget",
        pairs: [[4,5],[2,3]],
        examples: [
          "Jeg satte en streg i bladet for hver gås. De fløj i ring, så det blev en rekord.",
          "Et riskorn i flasken for hver fugl. Ved solnedgang kunne vi spise risengrød."
        ]
      }
    ]
  },
  {
    theme: "ude",
    level: "cozy",
    items: ["en rulle affaldsposer", "en stor tusch", "en pakke klemmer", "en pose lakrids", "en blok papir", "en appelsinsodavand"],
    missions: [
      {
        id: 0,
        text: "Få styr på hele vejens pant",
        pairs: [[0,1],[2,4]],
        examples: [
          "Jeg skrev husnumre på poserne. Nummer syv havde åbenbart holdt sølvbryllup igen.",
          "Jeg klipsede en seddel på hvert net. På mit stod der »Sparet op siden pinse«."
        ]
      },
      {
        id: 1,
        text: "Hold humøret oppe i pantkøen",
        pairs: [[3,5],[1,4]],
        examples: [
          "Lakrids til dem foran, sodavand til dem bagved. Så fik vi en flaske mere.",
          "Jeg tegnede en bankoplade med fejlmeldinger. »Tilkald personale« gav fuld plade."
        ]
      },
      {
        id: 2,
        text: "Find den sidste flaske i bunken",
        pairs: [[0,2],[1,5]],
        examples: [
          "Jeg lukkede de gennemsøgte sække med klemmer. Til sidst raslede kun én.",
          "Jeg tegnede et ansigt på den sidste sodavand. Så skulle vi bare lede efter Preben."
        ]
      }
    ]
  },
  {
    theme: "ude",
    level: "cozy",
    items: ["en lille lommelygte", "en pose salt", "en vandflaske", "en hvid serviet", "en lille æske pastiller", "et postkort fra Vesterhavet"],
    missions: [
      {
        id: 0,
        text: "Tjek om din strandsten er rav",
        pairs: [[1,2],[0,3]],
        examples: [
          "Jeg rystede godt med salt i flasken. Stenen sank, men mit håb holdt sig flydende.",
          "Jeg lyste gennem stenen på den hvide serviet. Den var gylden som min mormors broche."
        ]
      },
      {
        id: 1,
        text: "Sælg en sten som ferieminde",
        pairs: [[4,5],[1,3]],
        examples: [
          "Jeg lagde fundet i pastilæsken og stillede kortet bagved. Udsigt medfølger.",
          "Jeg pakkede stenen ind med et nip salt. Vesterhavet kunne nu fås til at tage med."
        ]
      },
      {
        id: 2,
        text: "Vis hvor du fandt strandens guld",
        pairs: [[0,5],[2,4]],
        examples: [
          "Jeg lod lyspletten følge kysten på kortet og stoppede lige ud for vaffelboden.",
          "Jeg stillede flasken som fyrtårn i sandet og lagde æsken der, hvor jeg sad fast i en klit."
        ]
      }
    ]
  },
  {
    theme: "ude",
    level: "cozy",
    items: ["en lokalavis", "en rød kuglepen", "to bananer", "en pakke tyggegummi", "en stor pose boller", "en termokop kaffe"],
    missions: [
      {
        id: 0,
        text: "Find togbussen til Tølløse",
        pairs: [[0,1],[2,5]],
        examples: [
          "Jeg skrev destinationen hen over forsiden. Tre andre vildfarne pegede på samme bus.",
          "Jeg pegede med bananen og spurgte chaufføren over en kop kaffe. Det var bussen lige bag mig."
        ]
      },
      {
        id: 1,
        text: "Hold morgenmøde i busskuret",
        pairs: [[4,5],[0,3]],
        examples: [
          "Jeg sendte posen rundt og løftede kaffekoppen. Første punkt var en bus, der ikke kom.",
          "Vi tog avisens debatindlæg ét ad gangen og tyggede grundigt på hvert argument."
        ]
      },
      {
        id: 2,
        text: "Fortæl en pendler hvad klokken er",
        pairs: [[2,3],[1,4]],
        examples: [
          "Jeg lagde bananerne som visere med tyggegummipakken i midten. Kvart i afgang.",
          "Jeg skrev tidspunktet på bagerposen. Inden han læste det, var den to minutter over."
        ]
      }
    ]
  },
  {
    theme: "ude",
    level: "cozy",
    items: ["en stor kartoffel", "tandstikkere", "en pose vat", "et ark guldstjerner", "et rødt æble", "en rulle gavebånd"],
    missions: [
      {
        id: 0,
        text: "Tilmeld et får til dyrskuet",
        pairs: [[0,2],[1,4]],
        examples: [
          "Jeg satte vat på en kartoffel med øjne. Dommeren roste den faste ryg.",
          "Jeg snittede et æble i krøller og satte fire ben under. Racen hed Rød Gråsten."
        ]
      },
      {
        id: 1,
        text: "Giv præmiekoen en fin roset",
        pairs: [[3,5],[1,2]],
        examples: [
          "Jeg foldede båndet i løkker om en guldstjerne og satte det på lågen til vinderen.",
          "Jeg rullede små vatkugler til en blomst på en pind. Den kom på mit skilt med koens navn."
        ]
      },
      {
        id: 2,
        text: "Kår skuets flotteste grøntsag",
        pairs: [[0,3],[4,5]],
        examples: [
          "Jeg satte en stjerne ved hvert øje på kartoflen. Den fik syv ud af fem.",
          "Jeg bandt sløjfe om et æble til andenpræmie. Så vandt guleroden på en teknikalitet."
        ]
      }
    ]
  },
  {
    theme: "ude",
    level: "cozy",
    items: ["en blok ternet papir", "en blyant", "en pose vingummibamser", "en pakke kiks", "en rulle sejlgarn", "en farvet kasket"],
    missions: [
      {
        id: 0,
        text: "Find ud af hæklabyrinten",
        pairs: [[0,1],[4,5]],
        examples: [
          "Jeg tegnede alle svingene ind. Det lignede mest min underskrift, men vi kom ud.",
          "Jeg bandt snoren i kasketten ved indgangen og rullede den ud bag mig. Vi kunne altid bakke."
        ]
      },
      {
        id: 1,
        text: "Vis hvor morfar blev væk",
        pairs: [[0,2],[3,5]],
        examples: [
          "Jeg satte en grøn bamse på tegningen i tredje sving. Han havde selv valgt jakken.",
          "Jeg byggede gangene af kiks på bordet og placerede hans kasket præcis ved blindgyden."
        ]
      },
      {
        id: 2,
        text: "Mål omvejen til kiosken",
        pairs: [[1,4],[2,3]],
        examples: [
          "Jeg satte en streg på snoren for hver meter. Vi gik 84 meter efter én is.",
          "Jeg tog en bamse pr. sving og en kiks pr. blindgyde. Vi måtte købe en pakke mere."
        ]
      }
    ]
  },
  {
    theme: "ude",
    level: "cozy",
    items: ["en rulle sportstape", "en tyk tusch", "en agurk", "et par svedbånd", "en pose rosiner", "en lille flaske juice"],
    missions: [
      {
        id: 0,
        text: "Skaf en depeche til firmaløbet",
        pairs: [[0,2],[1,5]],
        examples: [
          "Jeg viklede tape om midten af agurken. Ingen tabte den, før kokken fik den tilbage.",
          "Jeg skrev FIRMASTAFET på flasken. Den sidste løber fik lov at åbne præmien."
        ]
      },
      {
        id: 1,
        text: "Få løbeholdet til at ligne et lyn",
        pairs: [[0,1],[2,3]],
        examples: [
          "Jeg tegnede zigzag på tapen og gav alle et lyn på ryggen. Nu manglede vi kun farten.",
          "Vi skar grønne lyn af skrællen og stak dem i svedbåndene. Sådan fik Lynagurkerne deres navn."
        ]
      },
      {
        id: 2,
        text: "Byg et depot til den sidste løber",
        pairs: [[4,5],[3,4]],
        examples: [
          "Jeg lagde rosiner rundt om juicen som en lille rundkørsel. Han tog en ekstra omgang.",
          "Jeg puttede en lille rosinpakke under hvert svedbånd. Så var der åbent på begge arme."
        ]
      }
    ]
  },
  {
    theme: "ude",
    level: "cozy",
    items: ["en blank teske", "en solhat", "et postkort med havfruen", "en rulle tape", "to papkrus", "en pose fiskeslik"],
    missions: [
      {
        id: 0,
        text: "Kom med på et billede af havfruen",
        pairs: [[0,2],[1,3]],
        examples: [
          "Jeg holdt skeen foran postkortet og fotograferede mit spejlbillede ved siden af hende.",
          "Jeg tapede mobilen til en bænk og satte selvudløseren. Find mig under den brede hat."
        ]
      },
      {
        id: 1,
        text: "Giv en privat tur rundt i havnen",
        pairs: [[2,4],[0,5]],
        examples: [
          "Jeg rullede kortet til et havneløb mellem to krus. Turen afgik fra mit cafébord.",
          "Jeg sejlede en lille flok lakridsfisk rundt på skeen og pegede på de ægte skibe."
        ]
      },
      {
        id: 2,
        text: "Åbn en bod med havfruesouvenirs",
        pairs: [[1,5],[2,3]],
        examples: [
          "Jeg vendte hatten og fyldte den med fisk. Tre for en tier og en søforklaring gratis.",
          "Jeg tapede kortets ender sammen. Pludselig havde jeg en servietring fra Langelinie."
        ]
      }
    ]
  },
  {
    theme: "ude",
    level: "cozy",
    items: ["en pakke gule svampe", "en lille saks", "en rulle sort tape", "en vandfast tusch", "en pose citronbolsjer", "to sugerør"],
    missions: [
      {
        id: 0,
        text: "Skaf en and til det store andeløb",
        pairs: [[0,1],[2,5]],
        examples: [
          "Jeg klippede en badeand af svampen. Den flød, indtil den blev lidt for tørstig.",
          "Jeg bøjede sugerørene til hals og næb og samlede dem med tape. Det blev en meget slank and."
        ]
      },
      {
        id: 1,
        text: "Giv din and det rigtige startnummer",
        pairs: [[2,3],[1,4]],
        examples: [
          "Jeg skrev 007 på tapen og gav anden et sort brystbånd. Den tog den hemmelige rute.",
          "Jeg klippede syvtallet ud af prisen på bolsjerne og satte det i andens hat."
        ]
      },
      {
        id: 2,
        text: "Lav et heppekor af ællinger",
        pairs: [[0,3],[4,5]],
        examples: [
          "Jeg tegnede næb på alle svampene og satte dem på række. De sugede stemningen til sig.",
          "Jeg satte gule bolsjer i papir på stribede sugerør og lod dem nikke til alle ænderne."
        ]
      }
    ]
  },
  {
    theme: "ude",
    level: "cozy",
    items: ["en bilsvamp", "en rulle køkkenpapir", "rudespray", "en pakke lakridssnører", "et bilblad", "en blyant"],
    missions: [
      {
        id: 0,
        text: "Fordriv tiden ved ladestanderen",
        pairs: [[4,5],[0,2]],
        examples: [
          "Jeg satte kryds ved alle biler med større bagagerum. Min kone satte kryds ved toget.",
          "Jeg pudsede én rude for hver ti procent. Vi kørte hjem med en meget ren forrude."
        ]
      },
      {
        id: 1,
        text: "Byg en model af din næste bil",
        pairs: [[0,3],[1,4]],
        examples: [
          "Jeg skar svampen til en stationcar og rullede fire lakridshjul. Den er bedst i tørvejr.",
          "Jeg foldede karrosseriet af glittede bilsider og gav det bløde sæder af papir."
        ]
      },
      {
        id: 2,
        text: "Vis vejen til næste ladestander",
        pairs: [[1,3],[2,4]],
        examples: [
          "Jeg lagde en snøre som landevej på et ark papir. Vi spiste omvejen.",
          "Jeg pudsede ruden og holdt bladets vejkort op bag den. Chaufføren udenfor gav tommel op."
        ]
      }
    ]
  },
  {
    theme: "ude",
    level: "cozy",
    items: ["en pakke gadekridt", "en rulle snor", "to papkrus", "en pose pebermynter", "en flaske vand", "en lille fejekost"],
    missions: [
      {
        id: 0,
        text: "Åbn en café på fortovet",
        pairs: [[0,2],[3,4]],
        examples: [
          "Jeg tegnede to borde om de tomme krus. Det ene med udsigt til en rigtig altan.",
          "Jeg opløste en pebermynte i koldt vand og serverede husets klareste specialitet."
        ]
      },
      {
        id: 1,
        text: "Lav byens længste hinkerude",
        pairs: [[0,1],[2,5]],
        examples: [
          "Jeg brugte snoren som lineal. Felt nummer 83 havde adgang til bussen.",
          "Jeg fejede firkanter i de gule blade og satte et krus ved start og slut."
        ]
      },
      {
        id: 2,
        text: "Find fortovets skæveste flise",
        pairs: [[1,4],[3,5]],
        examples: [
          "Jeg spændte snoren langs kanten og hældte vand ud. Det tog en afstikker ind til bageren.",
          "Jeg fejede en bane og trillede en rund pastil. Ved nummer ni tog den et skarpt højresving."
        ]
      }
    ]
  },
  {
    theme: "ude",
    level: "cozy",
    items: ["et bykort", "en pose nødder", "en pose saltkringler", "en citron", "en kuglepen", "et plastbæger"],
    missions: [
      {
        id: 0,
        text: "Vær guide på en tur i kano",
        pairs: [[0,4],[2,5]],
        examples: [
          "Jeg tegnede seværdigheder ind langs åen. Den vigtigste hed »Sidste is før slusen«.",
          "Jeg viste de tre broer med saltkringler og råbte gennem bægeret. Husk at dukke jer!"
        ]
      },
      {
        id: 1,
        text: "Se hvilken vej strømmen går",
        pairs: [[3,5],[1,3]],
        examples: [
          "Jeg skar en skive citron ned i bægeret, søsatte den og fulgte den fra kanoen. Sydpå!",
          "Jeg søsatte en lille flåde af nøddeskaller med citronflag. De kom først rundt om svinget."
        ]
      },
      {
        id: 2,
        text: "Husk hvor mange broer I passerer",
        pairs: [[1,2],[3,4]],
        examples: [
          "En nød for hver træbro og en kringle for hver stenbro. Jeg spiste to broer ved frokost.",
          "Jeg tegnede en bue på citronen for hver bro. Den endte som en gul regnbue."
        ]
      }
    ]
  },
  {
    theme: "ude",
    level: "cozy",
    items: ["en æske tandstikkere", "et par skosnører", "en bøtte is", "et sæt klisterøjne", "modellervoks", "en pose små saltstænger"],
    missions: [
      {
        id: 0,
        text: "Gå tur med en kastanjehund",
        pairs: [[0,1],[2,3]],
        examples: [
          "Jeg gav ham fire ben af tandstikkere og en lang line af snørebånd. Han gik pænt ved fod.",
          "Vi spiste isen og gav hunden sin egen bærestol. Klisterøjnene var større end dens hoved."
        ]
      },
      {
        id: 1,
        text: "Byg et pindsvin af kastanjer",
        pairs: [[0,4],[3,5]],
        examples: [
          "Jeg samlede kastanjerne med voks og gav ryggen pigge. Maven kunne stadig krammes.",
          "To øjne på den brede ende og en håndfuld knækkede saltstænger på ryggen. Pjuske var født."
        ]
      },
      {
        id: 2,
        text: "Få hele kastanjeflokken hjem",
        pairs: [[1,2],[1,4]],
        examples: [
          "Jeg bandt snørebånd i bøttens sider. Nu havde de deres egen svævebane op ad trappen.",
          "Jeg trykkede alle dyrene fast på et bånd med voks og bar dem som en meget tung halskæde."
        ]
      }
    ]
  },
  {
    theme: "hjemme",
    level: "cozy",
    items: ["en rulle stanniol", "to batterier", "en lille notesbog", "en blyant", "en pose ostepops", "en lommelygte"],
    missions: [
      {
        id: 0,
        text: "Efterlys sofaens fjernbetjening",
        pairs: [[2,3],[1,5]],
        examples: [
          "Jeg tegnede et portræt i bogen. Kendetegn var 42 knapper og én skæv tand fra hunden.",
          "Jeg lyste ind under sofaen med nye batterier i hånden og lovede den et bedre liv."
        ]
      },
      {
        id: 1,
        text: "Tag fingeraftryk i sofahjørnet",
        pairs: [[0,3],[4,5]],
        examples: [
          "Jeg gned med blyanten på folien og trykkede tommelfingeren ned. En nydelig lille hvirvel.",
          "Jeg lyste langs armlænet. Den skyldige havde efterladt et komplet sæt orange fingeraftryk."
        ]
      },
      {
        id: 2,
        text: "Genskab mysteriet på stuebordet",
        pairs: [[1,2],[0,4]],
        examples: [
          "Notesbogen var sofaen. To batterier spillede de eneste vidner, der stadig havde energi.",
          "Jeg formede en lille lænestol af folie og satte en ostepop i den. Den lignede faktisk far."
        ]
      }
    ]
  },
  {
    theme: "hjemme",
    level: "cozy",
    items: ["en rulle bagepapir", "en pakke smør", "et net appelsiner", "en pose sukker", "en pose havregryn", "et glas marmelade"],
    missions: [
      {
        id: 0,
        text: "Red pandekagen der sad fast",
        pairs: [[0,1],[2,5]],
        examples: [
          "Jeg skubbede lidt smør ind under kanten med foldet bagepapir. Nu skøjtede den frit igen.",
          "Jeg rev resterne i strimler og rullede dem om appelsinbåde med syltetøj. Nye tapas!"
        ]
      },
      {
        id: 1,
        text: "Lav knas til søndagsyoghurten",
        pairs: [[3,4],[2,3]],
        examples: [
          "Jeg ristede havregryn med sukker. De første to portioner nåede kun hen til panden.",
          "Jeg vendte tynde strimler appelsinskal i sukker og tørrede dem. Solskin med bid i."
        ]
      },
      {
        id: 2,
        text: "Bag Danmarks mindste medaljer",
        pairs: [[0,4],[1,5]],
        examples: [
          "Jeg satte små klatter havregrødsdej på bagepapiret med enden af en teske. Tyve på et frimærke.",
          "Jeg samlede to små smørkager med marmelade. Den mindste forsvandt i prøvesmagningen."
        ]
      }
    ]
  },
  {
    theme: "hjemme",
    level: "cozy",
    items: ["et ark små etiketter", "en rød kuglepen", "en rulle malertape", "en frysepose", "en pose pastaskruer", "en pose kaffe"],
    missions: [
      {
        id: 0,
        text: "Sæt navn på fryserens mysterier",
        pairs: [[0,1],[2,3]],
        examples: [
          "Jeg skrev »Måske gullasch« på en etiket. På den næste stod der »Helt sikkert ikke is«.",
          "Jeg lagde et hjørne af emballagen i posen og tapede den udenpå. Så kunne vi genkende lasagnen."
        ]
      },
      {
        id: 1,
        text: "Lok din sambo til at rydde op",
        pairs: [[4,5],[0,2]],
        examples: [
          "Jeg lovede nybrygget kaffe, så snart vi igen kunne se køkkenbordet under alle skruerne.",
          "Jeg byggede en målstreg af tape over køkkendøren og gav en stjerne for hver tømt hylde."
        ]
      },
      {
        id: 2,
        text: "Hold styr på kafferegnskabet",
        pairs: [[1,5],[3,4]],
        examples: [
          "Jeg satte en streg på kaffeposen for hver kop. Onsdag løb den tør for plads.",
          "Vi lagde en skrue i posen for hver kop. Sidst på ugen kunne vi koge regnskabet til to."
        ]
      }
    ]
  },
  {
    theme: "hjemme",
    level: "cozy",
    items: ["en rulle madpapir", "en rulle sejlgarn", "et sæt farveblyanter", "to køkkenruller", "en pakke elastikker", "små papirflag"],
    missions: [
      {
        id: 0,
        text: "Lær en papfigur at vinke",
        pairs: [[1,3],[4,5]],
        examples: [
          "Jeg bandt en snor fra det ene paprør til det andet. Et lille træk, og hun hilste på naboen.",
          "Jeg satte en lille flagstang i en elastik ved håndleddet. Den vinkede længe efter besøget."
        ]
      },
      {
        id: 1,
        text: "Skab en himmel over spisebordet",
        pairs: [[0,2],[1,5]],
        examples: [
          "Jeg tegnede små grå skyer på madpapiret. Lyset bagved gav præcis dansk juli.",
          "Jeg spændte en snor med flag tværs gennem stuen. Vi sad under en hel flåde af drager."
        ]
      },
      {
        id: 2,
        text: "Byg et lille cirkus på kommoden",
        pairs: [[2,3],[0,4]],
        examples: [
          "Jeg tegnede røde striber på to paprør. De høje herrer ved indgangen var på plads.",
          "Jeg spændte papiret over en skål med elastikken. Loppernes første trampolin var klar."
        ]
      }
    ]
  },
  {
    theme: "hjemme",
    level: "cozy",
    items: ["en opvaskebørste", "en pose perler", "en rulle tape", "sorte affaldsposer", "en dåse småkager", "en køleskabsmagnet"],
    missions: [
      {
        id: 0,
        text: "Find den tabte ørering",
        pairs: [[0,2],[1,4]],
        examples: [
          "Jeg satte tape med klæbesiden udad på børsten. På tredje strøg fangede den en lille sølvstjerne.",
          "Vi tømte dåsen og lod en perle trille fra samme bordkant. Den viste os vej til øreringen."
        ]
      },
      {
        id: 1,
        text: "Gør oprydningen til en skattejagt",
        pairs: [[3,4],[0,5]],
        examples: [
          "Jeg pakkede kagedåsen ind i sort og gemte den under tøjbunken. Første præmie var gulvplads.",
          "Jeg satte magneten på børsten og fejede under skrivebordet. Fire clips og en mistet hårnål!"
        ]
      },
      {
        id: 2,
        text: "Saml en halskæde uden lås",
        pairs: [[1,2],[3,5]],
        examples: [
          "Jeg lagde perlerne på en lang strimmel tape og lukkede den klæbende ende med et tryk.",
          "Jeg flettede sorte strimler til en lang snor og satte køleskabets fineste magnet på som vedhæng."
        ]
      }
    ]
  },
  {
    theme: "hjemme",
    level: "cozy",
    items: ["en pose solsikkekerner", "to æbler", "en pose havregryn", "en karton mælk", "sejlgarn", "en lille notesblok"],
    missions: [
      {
        id: 0,
        text: "Åbn et pensionat for gråspurve",
        pairs: [[3,4],[0,2]],
        examples: [
          "Jeg skar en dør i den skyllede karton og hængte den op med snor. Ét værelse med altan.",
          "Jeg strøede kerner og gryn i hver sin ende af fuglebrættet. Fuld pension fra dag ét."
        ]
      },
      {
        id: 1,
        text: "Indfør bordbestilling på altanen",
        pairs: [[1,5],[0,4]],
        examples: [
          "Jeg gav hvert æble et bordnummer i blokken. Solsorten havde reserveret begge to.",
          "Jeg lagde en snor om en lille bunke kerner. Morgenholdet fik bord inden for tovet."
        ]
      },
      {
        id: 2,
        text: "Genskab morgenens fuglekoncert",
        pairs: [[2,3],[1,4]],
        examples: [
          "En håndfuld gryn i en tom karton gav lyden af flaksende vinger i køkkenet.",
          "Jeg hængte to æbler i en snor og lod dem støde sammen. Spætten gik i gang med det samme."
        ]
      }
    ]
  },
  {
    theme: "hjemme",
    level: "cozy",
    items: ["to dåser danskvand", "en pakke plaster", "en rulle gavebånd", "en citron", "et ugeblad", "en gummihandske"],
    missions: [
      {
        id: 0,
        text: "Giv bedstefars lænestol et rat",
        pairs: [[2,4],[0,5]],
        examples: [
          "Jeg rullede bladet til en ring og viklede bånd om den. Han drejede straks mod bageren.",
          "Jeg trak handsken om to dåser og gav ham et styr med fingrene som blinklys."
        ]
      },
      {
        id: 1,
        text: "Lav en lille bilvask i køkkenet",
        pairs: [[3,5],[0,2]],
        examples: [
          "Jeg pudsede legetøjsbilen med citronvand og brugte en finger i handsken som vaskehal.",
          "Sodavandsdåser var søjlerne, og vådt gavebånd blev de bløde børster. Cykler kom også ind."
        ]
      },
      {
        id: 2,
        text: "Byg et værksted til legetøjsbiler",
        pairs: [[1,4],[1,3]],
        examples: [
          "Jeg foldede en rampe af ugebladet. Små buler fik et plaster og et par trøstende ord.",
          "Jeg skar en citronskive til et reservehjul og lappede dækket med plaster. Nu kørte den surt."
        ]
      }
    ]
  },
  {
    theme: "hjemme",
    level: "cozy",
    items: ["en pakke sæbebobler", "en kop te", "et lille spejl", "en lille vaskeklud", "en pose vat", "en pakke vatpinde"],
    missions: [
      {
        id: 0,
        text: "Varsl tåge på badeværelset",
        pairs: [[1,2],[0,4]],
        examples: [
          "Jeg holdt teens damp under spejlet. Varslet gjaldt lokalt omkring overlæben.",
          "Jeg pustede bobler hen over en vatbanke i vasken. Sigten var nede på tre tandbørster."
        ]
      },
      {
        id: 1,
        text: "Skriv en besked i dampen",
        pairs: [[2,5],[1,3]],
        examples: [
          "Jeg skrev »Din tur« på spejlet med vatpinden. Min mand svarede med et spørgsmålstegn.",
          "Jeg lod teen dugge ruden og brugte et hjørne af kluden til at skrive TE. Meget kort reklame."
        ]
      },
      {
        id: 2,
        text: "Lav et skumbad til en gummiand",
        pairs: [[0,5],[3,4]],
        examples: [
          "Jeg rørte boblevæsken op med vatpinden. Anden forsvandt i et højtryk af skum.",
          "Jeg lagde anden i en rede af frotté med totter af vat ovenpå. Hun foretrak sit tørbad."
        ]
      }
    ]
  },
  {
    theme: "hjemme",
    level: "cozy",
    items: ["en rulle pakkepapir", "en pakke elastikker", "tre balloner", "en rød tusch", "en lille æske tyggegummi", "to træskeer"],
    missions: [
      {
        id: 0,
        text: "Pak en gave ind så den lyver",
        pairs: [[0,2],[1,4]],
        examples: [
          "Jeg gav strømperne en oppustet overbygning og pakkede det hele ind som en badebold.",
          "Jeg lagde biografbilletterne i tyggegummiæsken med ti elastikker om. Der blev tygget på sagen."
        ]
      },
      {
        id: 1,
        text: "Gør fødselsdagsgaven musikalsk",
        pairs: [[1,5],[2,4]],
        examples: [
          "Jeg spændte elastikker om pakken og spillede første vers på dem med to små skeer.",
          "Jeg fyldte en ballon med tyggegummipuder. Den raslede i takt, så snart gaven blev rystet."
        ]
      },
      {
        id: 2,
        text: "Vis hvilken ende der skal op",
        pairs: [[0,3],[3,5]],
        examples: [
          "Jeg tegnede røde skyer øverst på papiret og et par træsko forneden. Far tog den på hovedet.",
          "Jeg tegnede pile på de flade skeer og stak dem ind under sløjfen. Begge stemte for loftet."
        ]
      }
    ]
  },
  {
    theme: "hjemme",
    level: "cozy",
    items: ["en avis", "en pakke træskeer", "en pose kakaopulver", "en pakke havrekiks", "en dåse flødeskum", "et glas kirsebær"],
    missions: [
      {
        id: 0,
        text: "Servér dessert uden at vaske op",
        pairs: [[3,4],[1,5]],
        examples: [
          "Jeg satte en top skum på hver kiks. Man kunne spise tallerkenen i to bidder.",
          "Vi tog en ske hver direkte i kirsebærglasset. Skeerne var af træ, glasset blev tomt."
        ]
      },
      {
        id: 1,
        text: "Servér dessert på dagens avis",
        pairs: [[0,2],[0,5]],
        examples: [
          "Jeg lagde kagen på madsektionen og sigtede kakao gennem et udklip fra dagens stjernetegn.",
          "Jeg satte glasset på sportssektionen. Søndagens resultat blev 14 kirsebær og nul sten."
        ]
      },
      {
        id: 2,
        text: "Efterlign en sneklædt bjergtop",
        pairs: [[2,4],[1,3]],
        examples: [
          "Jeg dryssede kakao på den ene side af skumbjerget. Det var sydsiden efter en lun dag.",
          "Jeg stablede kiks i etaper og skubbede skeerne ind som skilifte. Turen ned tog et sekund."
        ]
      }
    ]
  },
  {
    theme: "hjemme",
    level: "cozy",
    items: ["en lille malerpensel", "en pose kaffebønner", "en pakke fryseposer", "et glas honning", "en citron", "en kuglepen"],
    missions: [
      {
        id: 0,
        text: "Afslør køkkenets kiksespor",
        pairs: [[0,2],[1,3]],
        examples: [
          "Jeg fejede krummerne i hver sin pose. Bevis A og B passede med min mands hjemmesko.",
          "Jeg lagde bønner ved hvert klæbrigt aftryk. Den skyldige havde fået honning på hælen."
        ]
      },
      {
        id: 1,
        text: "Lav en hemmelig indkøbsseddel",
        pairs: [[0,4],[2,5]],
        examples: [
          "Jeg malede listen med citronsaft. Det var første gang, den så ud til at holde budgettet.",
          "Jeg skrev ét ord på hver gennemsigtig pose. Først oven på hinanden gav de »KØB IS«."
        ]
      },
      {
        id: 2,
        text: "Gem en kode i kaffeskabet",
        pairs: [[1,5],[3,4]],
        examples: [
          "Jeg satte prikker på bønnerne i låget. En bred bønne var en streg, sagde morseeksperten.",
          "Jeg lagde citronbåde i en urskive om honningen. En dråbe honning pegede på tiden for næste kop."
        ]
      }
    ]
  },
  {
    theme: "hjemme",
    level: "cozy",
    items: ["et bloklys", "en pose pebernødder", "en rød farveblyant", "små papirposer", "en pose nelliker", "to appelsiner"],
    missions: [
      {
        id: 0,
        text: "Tæl ned til jul uden kalender",
        pairs: [[0,2],[1,3]],
        examples: [
          "Jeg tegnede 24 små felter på lyset. Vi var to dage foran, da gæsterne gik.",
          "Jeg lagde en pebernød i hver pose. Nogen nåede frem til den 12. allerede ved frokost."
        ]
      },
      {
        id: 1,
        text: "Få stuen til at dufte af december",
        pairs: [[4,5],[1,5]],
        examples: [
          "Jeg satte nelliker i appelsinerne i form af en snegl. Den duftede helt ud på trappen.",
          "Jeg knuste en pebernød over frisk appelsinskal. Min far ledte straks efter æbleskiverne."
        ]
      },
      {
        id: 2,
        text: "Gæt hvem der er nisse i år",
        pairs: [[2,3],[1,4]],
        examples: [
          "Jeg bad alle skrive HO på en pose med samme blyant. Kun oldefar skrev med skråskrift.",
          "Jeg stillede en nellike ved siden af én af de fem små bunker pebernødder. Nissen tog den med duft."
        ]
      }
    ]
  },
  {
    theme: "hjemme",
    level: "cozy",
    items: ["et sæt papirclips", "en køkkenrulle", "æg", "en pose kartoffelmel", "en pakke margarine", "en pakke tandstikkere"],
    missions: [
      {
        id: 0,
        text: "Red frikadellerne fra at flyde ud",
        pairs: [[2,3],[4,5]],
        examples: [
          "Et æg og en skefuld kartoffelmel samlede farsen. Nu kunne vi spise med gaffel igen.",
          "Jeg smurte små forme og satte en pind i hver delle. En bakke frikadellemuffins!"
        ]
      },
      {
        id: 1,
        text: "Hold styr på familiens opskrifter",
        pairs: [[0,1],[3,5]],
        examples: [
          "Jeg samlede sedlerne med clips og rullede dem om paprøret. Familiens første kogebog på rulle.",
          "Jeg rullede farmors seddel om en tandstikker og stak den i falsen på pakken med kartoffelmel."
        ]
      },
      {
        id: 2,
        text: "Lav et æggeløb rundt om bordet",
        pairs: [[1,2],[0,4]],
        examples: [
          "Jeg lagde køkkenrulle som autoværn og sendte to kogte æg af sted. Det mindste tog indersiden.",
          "En tom margarinebakke blev målområdet. Hver omgang gav en clips på kanten."
        ]
      }
    ]
  },
  {
    theme: "fest",
    level: "cozy",
    items: ["en pakke kort", "små dannebrogsflag", "en pakke servietter", "en pose lakridskonfekt", "en blok papir", "et rør pebermynter"],
    missions: [
      {
        id: 0,
        text: "Fordel pladser til fætterfesten",
        pairs: [[0,1],[2,3]],
        examples: [
          "Jeg gav hver gren af familien en kulør og satte et flag hos den ældste knægt.",
          "Man skulle finde sin tvilling i konfekten på servietterne. De helt sorte satte sig sammen."
        ]
      },
      {
        id: 1,
        text: "Forklar slægten for den nye kæreste",
        pairs: [[3,4],[0,5]],
        examples: [
          "Jeg byggede stamtræet på papir af lakridskonfekt. Papfar var den med kokos.",
          "Kongen var morfar, damerne var hans søstre. Jeg brugte alle pastillerne på fætrene."
        ]
      },
      {
        id: 2,
        text: "Giv festen en familiehemmelighed",
        pairs: [[2,4],[1,5]],
        examples: [
          "Alle skrev en sand historie på papir og gemte den i servietten. Vi trak lod om at læse højt.",
          "Jeg stak flag i røret med det hemmelige arvestykke. Indeni lå farmors sidste pebermynte."
        ]
      }
    ]
  },
  {
    theme: "fest",
    level: "cozy",
    items: ["en pakke hvide lys", "en pose rosiner", "safran", "en rulle sølvpapir", "en pakke boller", "et hvidt viskestykke"],
    missions: [
      {
        id: 0,
        text: "Få luciaoptoget gennem køkkenet",
        pairs: [[0,5],[1,4]],
        examples: [
          "Jeg svingede viskestykket ved døren og dirigerede med et slukket lys. Køleskabet holdt tilbage.",
          "Jeg satte en lille rosinpil på hver bolle. Optoget fulgte duften rundt om køkkenøen."
        ]
      },
      {
        id: 1,
        text: "Lav en lysende krans til lucia",
        pairs: [[0,3],[2,5]],
        examples: [
          "Jeg formede en sølvring på bordet og satte lysene rundt om. Hovedet fik fri i år.",
          "Jeg farvede små stofstrimler gule med safran og bandt dem til en krans med solstråler."
        ]
      },
      {
        id: 2,
        text: "Skaf en luciabolle i en fart",
        pairs: [[2,4],[1,3]],
        examples: [
          "Jeg dryppede safranvand på de lyse boller og skar dem i sving. Svensk genvej.",
          "Jeg lavede et stort S af sølvpapir med en rosin i hver krølle. Det var kun til pynt."
        ]
      }
    ]
  },
  {
    theme: "fest",
    level: "cozy",
    items: ["en pakke paptallerkener", "en pose saltkringler", "et glas rødbeder", "en pose kartofler", "en pakke karse", "en rulle madpapir"],
    missions: [
      {
        id: 0,
        text: "Gør kartoffelmad til festmad",
        pairs: [[1,3],[2,4]],
        examples: [
          "Jeg stak en lille kringle i hver kartoffelskive. Smørrebrød med egen hank.",
          "Jeg foldede en rose af rødbedeskiver og lod den stå i en dusk karse. Højtbelagt botanik."
        ]
      },
      {
        id: 1,
        text: "Lav en buffet i lyserødt",
        pairs: [[2,3],[0,2]],
        examples: [
          "Jeg vendte kartoflerne i rødbedelage. Nu passede de til fødselarens skjorte.",
          "Jeg tegnede en lyserød kant med rødbede på hver tallerken. Selv rugbrødet så fint ud."
        ]
      },
      {
        id: 2,
        text: "Åbn en bod med smørrebrød",
        pairs: [[0,5],[1,4]],
        examples: [
          "Jeg foldede madpapir om hver tallerken som i den gamle slagterbutik. Nummer næste!",
          "Jeg satte en tot karse i hver kringle og brugte dem som spiselige prøver ved disken."
        ]
      }
    ]
  },
  {
    theme: "fest",
    level: "cozy",
    items: ["en blok lodsedler", "en pose karameller", "to kuglepenne", "en dåse kaffe", "en pakke sugerør", "en avis"],
    missions: [
      {
        id: 0,
        text: "Træk den første tombolavinder",
        pairs: [[0,3],[2,4]],
        examples: [
          "Jeg bryggede kaffen og lod formanden fiske et lod op af dåsen. Der fulgte en gammel måleske med.",
          "Jeg farvede ét strå rødt og resten blå i bunden. Hun trak det røde og vandt en spegepølse."
        ]
      },
      {
        id: 1,
        text: "Skjul hovedpræmien til pausen",
        pairs: [[1,5],[3,4]],
        examples: [
          "Jeg pakkede karamellerne ind i finanssiderne. Ingen mistænkte børskurserne for at være søde.",
          "Jeg gemte præmien i en dåse fyldt med sugerør. To gæster ville købe en milkshake."
        ]
      },
      {
        id: 2,
        text: "Skriv en annonce for tombolaen",
        pairs: [[0,2],[2,5]],
        examples: [
          "Jeg skrev »Bliv byens næste millionær« på første lod. Den anden pen tilføjede »i øre«.",
          "Jeg rettede »Hus sælges« til »Hus støttes« i avisen. Pengene gik til det lokale klubhus."
        ]
      }
    ]
  },
  {
    theme: "fest",
    level: "cozy",
    items: ["en stor skumbanan", "en kam", "bagepapir", "en pakke træskeer", "en pose bønner", "en dåse sodavand"],
    missions: [
      {
        id: 0,
        text: "Start et orkester ved langbordet",
        pairs: [[1,2],[4,5]],
        examples: [
          "Jeg lagde bagepapir over kammen og nynnede. Nu havde vi messingblæsere til ni kroner.",
          "Jeg tømte dåsen og kom bønner i. Solisten kaldte min indsats for rasende god."
        ]
      },
      {
        id: 1,
        text: "Find en dirigent til fællessangen",
        pairs: [[0,3],[1,4]],
        examples: [
          "Jeg trak lod med to skeer og en skumbanan. Den bløde pind fik lov at bestemme tempoet.",
          "Vi gættede hvor mange bønner der lå på en kam. Den nærmeste fik lov at svinge kammen."
        ]
      },
      {
        id: 2,
        text: "Lav et omkvæd med lydeffekter",
        pairs: [[0,5],[2,3]],
        examples: [
          "I første pause åbnede jeg dåsen. I resten sang jeg PSSST i min bananmikrofon.",
          "Jeg spillede på det stramme papir med skeerne. Det lød som regn på et sommerhustag."
        ]
      }
    ]
  },
  {
    theme: "fest",
    level: "cozy",
    items: ["en pakke marengskys", "en rulle marcipan", "grøn frugtfarve", "mørk pålægschokolade", "en dåse ferskner", "en bøtte is"],
    missions: [
      {
        id: 0,
        text: "Byg et spiseligt kirkespir",
        pairs: [[0,1],[1,3]],
        examples: [
          "Jeg stablede marengs med marcipan mellem lagene. Klokkerne måtte vi forestille os.",
          "Jeg rullede et spidst marcipantårn og taglagde det med knækkede chokoladeplader."
        ]
      },
      {
        id: 1,
        text: "Giv dommerne et falsk spejlæg",
        pairs: [[4,5],[1,4]],
        examples: [
          "Jeg satte en halv fersken i en flad skive vaniljeis. Solsiden op, fryseren i bund.",
          "Jeg rullede marcipanen tynd og lagde en halv fersken i midten. Ingen savnede peber."
        ]
      },
      {
        id: 2,
        text: "Skab en spiselig fodboldbane",
        pairs: [[2,5],[0,3]],
        examples: [
          "Jeg farvede isen græsgrøn og trak midterlinjen med skeen. Kampen blev kort i varmen.",
          "De hvide kys mødte chokoladeholdet. Der var bid i kampen helt frem til desserten."
        ]
      }
    ]
  },
  {
    theme: "fest",
    level: "cozy",
    items: ["gule servietter", "en bakke æg", "en rulle køkkenfolie", "en pose karry", "en dåse sild", "en pose lakridsæg"],
    missions: [
      {
        id: 0,
        text: "Dæk op til byens påskefrokost",
        pairs: [[0,4],[1,3]],
        examples: [
          "Jeg foldede servietterne som sild og satte den ægte vare midt i stimen.",
          "Jeg rørte æg og karry sammen til en salat i samme farve som alle gæsternes trøjer."
        ]
      },
      {
        id: 1,
        text: "Gem et påskeæg til hver gæst",
        pairs: [[2,5],[0,1]],
        examples: [
          "Jeg pakkede hvert lakridsæg ind i folie. På afstand lignede det en mindre sølvskat.",
          "Jeg gemte et hårdkogt æg i hver servietkanin. De fik pludselig meget runde kinder."
        ]
      },
      {
        id: 2,
        text: "Lav en påskekylling til midten",
        pairs: [[2,3],[0,5]],
        examples: [
          "Jeg formede en fugl af folie og gav den et forsigtigt drys karry. Den duftede af frokost.",
          "Jeg foldede et næb af den gule serviet og gav kyllingen to store lakridsøjne."
        ]
      }
    ]
  },
  {
    theme: "fest",
    level: "cozy",
    items: ["en rulle gavebånd", "en hvid papirpose", "to røde tuscher", "en pakke kiks", "en dåse ananas", "en flaske sportsvand"],
    missions: [
      {
        id: 0,
        text: "Red studenterhuen i sidste øjeblik",
        pairs: [[0,1],[1,2]],
        examples: [
          "Jeg foldede en hvid skygge af posen og lagde et bånd om pulden. Topkarakter i sløjd.",
          "Jeg tegnede det røde bånd hele vejen rundt om posen. Begge tuscher måtte i brug."
        ]
      },
      {
        id: 1,
        text: "Send en hilsen til studentervognen",
        pairs: [[0,2],[1,4]],
        examples: [
          "Vi skrev ét bogstav hver på et langt bånd og spændte det ud i haven. HURAR! Næsten.",
          "Jeg lagde frugtringe som tre store nuller på posen. Det var antallet af lektier til i morgen."
        ]
      },
      {
        id: 2,
        text: "Fyld studenternes maddepot op",
        pairs: [[3,5],[3,4]],
        examples: [
          "Jeg lagde kiks og vand klar. To stop senere lå der kun et takkekort og krummer.",
          "Jeg lagde ananas på hver kiks og erklærede sidste stop for Hawaii."
        ]
      }
    ]
  },
  {
    theme: "fest",
    level: "cozy",
    items: ["en æske småkager", "en rulle rødt bånd", "en pakke sukkerknalder", "kaffefiltre", "en pose mandler", "en stak servietter"],
    missions: [
      {
        id: 0,
        text: "Få plads til syv slags småkager",
        pairs: [[0,4],[3,5]],
        examples: [
          "Jeg flyttede mandlerne over på kagerne. Så var skålen fri til en omgang fedtebrød.",
          "Jeg foldede filtre og servietter til små poser. Der var plads til syv slags ved hver kuvert."
        ]
      },
      {
        id: 1,
        text: "Tæl hvor mange kager moster tog",
        pairs: [[2,4],[1,5]],
        examples: [
          "En sukkerknald for de bløde, en mandel for de hårde. Hun endte med en lille købmandsbutik.",
          "Jeg bandt en knude på båndet under servietten for hvert stykke. Til sidst stod servietten selv."
        ]
      },
      {
        id: 2,
        text: "Giv kaffebordet en rød tråd",
        pairs: [[0,1],[1,3]],
        examples: [
          "Jeg lod det røde bånd sno sig fra småkage til småkage. Gæsterne fulgte ruten slavisk.",
          "Jeg klippede hjerter af filtre og trak dem på båndet. Det nåede fra kaffe til påtår."
        ]
      }
    ]
  },
  {
    theme: "fest",
    level: "cozy",
    items: ["et ark talmærker", "en sodavandsflaske", "en pose bordtennisbolde", "en pakke papkrus", "en pose saltstænger", "en lille tavle chokolade"],
    missions: [
      {
        id: 0,
        text: "Åbn en femkamp i beboerhuset",
        pairs: [[2,3],[1,4]],
        examples: [
          "Vi lod boldene hoppe ned i krusene. Tre ramte, én søgte ind under radiatoren.",
          "Hver deltager skulle ramme flaskehalsen med en saltstang. Knækkede forsøg måtte spises."
        ]
      },
      {
        id: 1,
        text: "Hold styr på de skiftende hold",
        pairs: [[0,2],[0,5]],
        examples: [
          "Et nummer på hver bold. Alle lige numre skulle til venstre. Halvdelen gik forkert.",
          "Jeg satte numre på chokoladepapiret og delte pladen i felter. Hold tre blev spist ved en fejl."
        ]
      },
      {
        id: 2,
        text: "Uddel en præmie for godt humør",
        pairs: [[3,5],[3,4]],
        examples: [
          "Jeg rejste et tårn af krus og skjulte chokoladen i toppen. Vinderen tog æresrunden meget langsomt.",
          "Jeg fyldte et papkrus med en hel buket saltstænger. Den blev delt med publikum."
        ]
      }
    ]
  },
  {
    theme: "fest",
    level: "cozy",
    items: ["et musikblad", "en stor blyant", "en hvid papirdug", "en pose tøjklemmer", "en lommelygte", "en rulle gavepapir"],
    missions: [
      {
        id: 0,
        text: "Vis feriebilleder til familiefesten",
        pairs: [[2,3],[1,4]],
        examples: [
          "Jeg klipsede dugen på tørresnoren som lærred. Første billede blafrede som en rigtig færge.",
          "Jeg stak huller i et feriekort med blyanten og lyste ruten op på væggen. Vi stoppede tit."
        ]
      },
      {
        id: 1,
        text: "Indfør fællessang på campingmanér",
        pairs: [[0,3],[2,4]],
        examples: [
          "Jeg hængte siderne med sangtekster på snoren. Man skulle gå fire skridt til næste vers.",
          "Jeg spillede lejrbål med lygten bag dugen. Hænderne blev et skyggekor af gamle spejdere."
        ]
      },
      {
        id: 2,
        text: "Gør entré som aftenens filmstjerne",
        pairs: [[1,5],[0,4]],
        examples: [
          "Jeg rullede gavepapiret ud som løber og skrev min autograf på de første tre meter.",
          "Jeg holdt bladets forside op ved siden af mig i lyskeglen. Endelig mødte jeg min dobbeltgænger."
        ]
      }
    ]
  },
  {
    theme: "fest",
    level: "cozy",
    items: ["to opvaskebørster", "en rulle farvet tape", "sorte sække", "en pakke servietter", "en pose vingummibiler", "en æske tandstikkere"],
    missions: [
      {
        id: 0,
        text: "Sæt fart i oprydningen efter festen",
        pairs: [[0,2],[1,4]],
        examples: [
          "Jeg gav hver sæk en børste som makker. De to hold tog hver sin ende af salen.",
          "En bane af tape på køkkenbordet og én bil pr. hold. Hvert rent fad gav en billængde."
        ]
      },
      {
        id: 1,
        text: "Udpeg den der tager opvasken",
        pairs: [[3,5],[0,1]],
        examples: [
          "Jeg gemte tandstikkerne i servietten. Den korte fik første tur ved vasken.",
          "Jeg mærkede den ene børste med tape under håndtaget og lod de to frivillige vælge."
        ]
      },
      {
        id: 2,
        text: "Åbn en vaskehal til festens glas",
        pairs: [[2,3],[4,5]],
        examples: [
          "Jeg lagde en sæk under våde servietter på bordet. Der var også en tørrebane til højre.",
          "Jeg satte vingummibiler med små pinde som vejskilte på vejen fra vandhane til viskestykke."
        ]
      }
    ]
  },
  {
    theme: "flirt",
    level: "cozy",
    items: ["to æbler", "en pose kanel", "en lille dåse honning", "to paptallerkener", "en hovedpude til bilen", "et tæppe"],
    missions: [
      {
        id: 0,
        text: "Få en æbleplukker til at smile",
        pairs: [[0,1],[2,3]],
        examples: [
          "Jeg dryssede kanel på de to skæveste æbler og kaldte dem os på en mandag.",
          "Jeg tegnede et smil med honning på hver tallerken. Han fik straks en sød tand."
        ]
      },
      {
        id: 1,
        text: "Gør plads til to under æbletræet",
        pairs: [[4,5],[0,3]],
        examples: [
          "Jeg bredte tæppet ud og lagde puden midt på. Den var lige bred nok til to ører.",
          "Jeg lagde et æble på hver tallerken og rykkede kuverterne en lille smule tættere på hinanden."
        ]
      },
      {
        id: 2,
        text: "Fortæl hvem der er sødest i haven",
        pairs: [[0,2],[1,3]],
        examples: [
          "Vi sammenlignede æblet og honningen. Hun vandt med et enkelt smil.",
          "Jeg dryssede DU i kanel på hans tallerken. Han nøs og var sød alligevel."
        ]
      }
    ]
  },
  {
    theme: "flirt",
    level: "cozy",
    items: ["en pakke hundekiks", "en tennisbold", "en lille notesblok", "en blyant", "et sæt refleksbånd", "en pose lakridsstænger"],
    missions: [
      {
        id: 0,
        text: "Aftal en gåtur med hundeejeren",
        pairs: [[2,3],[0,1]],
        examples: [
          "Jeg skrev »Samme bænk i morgen?« på en side. Han tegnede et poteaftryk under aftalen.",
          "Jeg havde en bold og en kiks klar til Buster. Hans menneske fik en invitation til kaffe."
        ]
      },
      {
        id: 1,
        text: "Genkend din aftendate i parken",
        pairs: [[1,4],[3,5]],
        examples: [
          "Jeg aftalte en bold i venstre hånd og refleks om højre arm. Så skiftede jeg hånd tre gange.",
          "Jeg havde en blyant bag det ene øre og en lakridsstang bag det andet. Han fandt mig straks."
        ]
      },
      {
        id: 2,
        text: "Lad hunden lege Kirsten Giftekniv",
        pairs: [[0,2],[0,4]],
        examples: [
          "Buster fik en kiks, da han afleverede blokken med mit nummer. Han ville gerne tage en tur til.",
          "Jeg lagde en kiks ved hvert vores refleksbånd på bænken. Buster sørgede for, at vi deltes om midten."
        ]
      }
    ]
  },
  {
    theme: "flirt",
    level: "cozy",
    items: ["en pakke modellervoks", "en lille æske tændstikker", "en kop kaffe", "en pose chokoladeknapper", "et par farveblyanter", "en hvid papirpose"],
    missions: [
      {
        id: 0,
        text: "Imponér din date på keramikcaféen",
        pairs: [[0,1],[2,4]],
        examples: [
          "Jeg formede en tekande i voks og gav den en hank så lille, at kun en tændstik kunne følge med.",
          "Jeg tegnede hendes kop fra tre vinkler. Den blev mere og mere tom, mens jeg arbejdede."
        ]
      },
      {
        id: 1,
        text: "Skab et portræt af din nye flirt",
        pairs: [[0,3],[4,5]],
        examples: [
          "Jeg rullede tre små krøller i voks. Øjnene fik samme farve som hans yndlingschokolade.",
          "Jeg tegnede hende på papirposen. Hun satte den på hovedet og spurgte, om jeg savnede hende."
        ]
      },
      {
        id: 2,
        text: "Pak den skæve kop ind til din date",
        pairs: [[1,5],[3,5]],
        examples: [
          "Jeg skød den lille æske ind under hanken i posen. Nu stod koppen lige for første gang.",
          "Jeg skjulte bulen i posen med en håndfuld chokolade. Min date troede, det var ekstraudstyr."
        ]
      }
    ]
  },
  {
    theme: "flirt",
    level: "cozy",
    items: ["to appelsiner", "en pose energibarer", "en refleksvest", "en blok papir", "en kuglepen", "et par snørebånd"],
    missions: [
      {
        id: 0,
        text: "Invitér løbeklubbens sødeste ud",
        pairs: [[3,4],[0,1]],
        examples: [
          "Jeg skrev »Må jeg løbe med dig?« på første side. Hun skrev »Hvis du kan fange mig« på næste.",
          "Jeg tilbød appelsiner på udturen og energibarer på hjemturen. Vi gik det meste af vejen."
        ]
      },
      {
        id: 1,
        text: "Få en romantisk pause på løbeturen",
        pairs: [[0,5],[1,2]],
        examples: [
          "Jeg gav mig god tid til at binde snørebånd. Han nåede at skrælle en appelsin til os.",
          "Jeg bredte vesten ud som dug og delte en bar. To minutter ved søen talte som intervaltræning."
        ]
      },
      {
        id: 2,
        text: "Bliv fundet i løbefeltet",
        pairs: [[2,5],[0,4]],
        examples: [
          "Orange vest og neongule snørebånd. Hun sagde, hun kunne se mig helt fra sidste tirsdag.",
          "Jeg skrev mit navn på en appelsin og holdt den højt. Han mødte op med en mandarin."
        ]
      }
    ]
  },
  {
    theme: "flirt",
    level: "cozy",
    items: ["en pakke croissanter", "en termokop kaffe", "et par tykke sokker", "en orange sodavandsis", "et postkort", "en rød blyant"],
    missions: [
      {
        id: 0,
        text: "Få et B-menneske med til solopgang",
        pairs: [[0,1],[4,5]],
        examples: [
          "Jeg satte en lun croissant ved kaffen og åbnede døren. På tredje duft var hun i jakken.",
          "Jeg farvede solen på kortet rød og skrev »Kom som du er«. Han kom i nattøj."
        ]
      },
      {
        id: 1,
        text: "Vis morgenhimlen fra jeres vindue",
        pairs: [[3,4],[1,4]],
        examples: [
          "Jeg holdt den orange is op over hustagene på kortet. Vores køkken havde aldrig ligget bedre.",
          "Jeg stillede kortet i vindueskarmen, hvor en sky af kaffedamp gled hen over fjorden."
        ]
      },
      {
        id: 2,
        text: "Hold hænderne varme på morgendaten",
        pairs: [[1,2],[0,2]],
        examples: [
          "Vi tog hver én sok på og holdt om kaffekoppen med de to frie hænder.",
          "Jeg brugte sokkerne som vanter og pakkede de lune croissanter i papir. Mit bedste varmegreb."
        ]
      }
    ]
  },
  {
    theme: "flirt",
    level: "cozy",
    items: ["et kort over Bornholm", "en pose lakrids", "en flaske hindbærbrus", "to rugbrødsboller", "et rødt bånd", "en blyant"],
    missions: [
      {
        id: 0,
        text: "Planlæg en kærestetur på Bornholm",
        pairs: [[0,5],[1,4]],
        examples: [
          "Jeg satte kryds ved alle de steder, hvor vi kunne holde i hånd. Hele øen blev skraveret.",
          "Jeg bandt bånd om lakridsen fra Svaneke. Hver gang vi tog et stykke, valgte vi næste stop."
        ]
      },
      {
        id: 1,
        text: "Gør første stop til en skovtur",
        pairs: [[2,3],[0,1]],
        examples: [
          "Jeg fordelte de to madder og lod sodavanden stå i midten. Vi kaldte stedet for Hindbærhavn.",
          "Vi bredte kortet ud som dug og spiste os gennem en pose lakrids fra øst til vest."
        ]
      },
      {
        id: 2,
        text: "Vælg føreren af jeres tandem",
        pairs: [[2,4],[3,5]],
        examples: [
          "Vi snurrede flasken med bånd om halsen. Den pegede på ham med den bedste retningssans.",
          "Jeg skrev FOR og BAG på de to brødposer. Min date valgte førersædet og det største brød."
        ]
      }
    ]
  },
  {
    theme: "flirt",
    level: "cozy",
    items: ["et krydsordsblad", "en blyant", "en blyantspidser", "en æske rosiner", "en pakke bogstavkiks", "en kop te"],
    missions: [
      {
        id: 0,
        text: "Gem et frieri i et krydsord",
        pairs: [[0,1],[3,4]],
        examples: [
          "Jeg ændrede »Japansk mønt« til »Vil du gifte dig med mig?« Hun skrev JA og fik ét felt tilovers.",
          "Jeg stavede VIL DU med kiks og lagde rosinerne i en ring. Hun svarede med to bogstaver."
        ]
      },
      {
        id: 1,
        text: "Bed den søde pendler om hjælp",
        pairs: [[1,2],[0,5]],
        examples: [
          "Jeg viste min knækkede blyant og den drilske spidser. Min sidemand tilbød en spids bemærkning.",
          "Jeg pegede på »Varm drik for to« og holdt koppen frem. Han fandt ordet kaffe."
        ]
      },
      {
        id: 2,
        text: "Send en besked på fire bogstaver",
        pairs: [[1,4],[0,3]],
        examples: [
          "Jeg skrev KRAM med kiks og brugte blyanten som udråbstegn. Udråbstegnet måtte jeg beholde.",
          "Jeg dækkede en linje i bladet med rosiner, så der kun stod SØDE. Han læste den højt."
        ]
      }
    ]
  },
  {
    theme: "flirt",
    level: "cozy",
    items: ["en pizzabund", "et glas tomatsauce", "en pose revet ost", "en pakke pepperoni", "en rød peber", "en dåse majs"],
    missions: [
      {
        id: 0,
        text: "Tegn din flirt på en pizza",
        pairs: [[2,3],[1,4]],
        examples: [
          "Jeg lagde to store pølseskiver som briller og en overdådig pandehårsdusk af ost.",
          "Jeg malede røde kinder med saucen og skar et pebersmil. Han havde heldigvis humor."
        ]
      },
      {
        id: 1,
        text: "Sæt jeres første kys på menuen",
        pairs: [[0,4],[3,5]],
        examples: [
          "Jeg skar bunden til et hjerte og lagde en rød pebermund midt i det. Første bid gav genlyd.",
          "Jeg lagde to pepperonier helt tæt med en lille gnist af majs imellem. Sådan husker jeg det."
        ]
      },
      {
        id: 2,
        text: "Del pizzaen uden at blive uvenner",
        pairs: [[0,5],[1,2]],
        examples: [
          "Jeg markerede midten af bunden med en stribe majs. Den smuttede lidt til min fordel.",
          "Hun tegnede to felter i saucen, og jeg byggede en mur af ost. Ved bagning mødtes vi på midten."
        ]
      }
    ]
  },
  {
    theme: "flirt",
    level: "cozy",
    items: ["et musikblad", "en rød kuglepen", "to røde lakridssnører", "et postkort", "en flaske cola", "en pose saltstænger"],
    missions: [
      {
        id: 0,
        text: "Vælg en sang til jeres årsdag",
        pairs: [[0,1],[3,5]],
        examples: [
          "Jeg satte ring om den første sang i bladet, vi begge kunne huske teksten til. Det blev en jingle.",
          "Jeg skrev sangtitler på et kort, og vi trak lod med saltstænger. Den korte vandt en lang ballade."
        ]
      },
      {
        id: 1,
        text: "Spil en serenade for din nabo",
        pairs: [[2,4],[0,5]],
        examples: [
          "Jeg spændte lakridssnører om flasken og klimprede. Det lød lidt som en kærlig elastik.",
          "Jeg rullede bladet til et horn og trommede på gelænderet med salte stikker. Hun åbnede vinduet."
        ]
      },
      {
        id: 2,
        text: "Afslør hvem ønskesangen er til",
        pairs: [[1,3],[2,3]],
        examples: [
          "Jeg skrev »Til ham på tredje med den blå cykel« på kortet. Han ringede midt i første vers.",
          "Jeg lagde vores initialer af lakridssnører på postkortet fra vores første ferie. Han sang med."
        ]
      }
    ]
  },
  {
    theme: "flirt",
    level: "cozy",
    items: ["en pakke kuverter", "en blå kuglepen", "en pose pebermynter", "et danmarkskort", "to papirclips", "en lille chokoladeplade"],
    missions: [
      {
        id: 0,
        text: "Halvér afstanden til din kæreste",
        pairs: [[1,3],[3,4]],
        examples: [
          "Jeg tegnede en streg mellem vores byer og satte et hjerte i midten. Det var i en rundkørsel.",
          "Jeg satte en clips ved hver adresse og foldede kortet. Så boede vi endelig på samme vej."
        ]
      },
      {
        id: 1,
        text: "Send fredagshygge med posten",
        pairs: [[0,5],[1,2]],
        examples: [
          "Jeg lagde en flad plade chokolade i kuverten. Weekendens bedste brev kunne gå gennem sprækken.",
          "Jeg skrev et rim på posen. »Fredag i hver sin by. Mandag er vi to på ny.«"
        ]
      },
      {
        id: 2,
        text: "Tæl dagene til næste gensyn",
        pairs: [[0,2],[4,5]],
        examples: [
          "Jeg lagde en pebermynte i hver kuvert. Den sidste skulle vi åbne sammen på perronen.",
          "Jeg satte to clips på chokoladepapiret og rykkede dem en række nærmere hinanden hver dag."
        ]
      }
    ]
  },
  {
    theme: "flirt",
    level: "cozy",
    items: ["et engangskamera", "en rød paraply", "en lille notesbog", "en sort tusch", "en pose kaffebønner", "en buket roser"],
    missions: [
      {
        id: 0,
        text: "Gør en grå mandag romantisk",
        pairs: [[1,5],[2,4]],
        examples: [
          "Jeg mødte ham med roser under en knaldrød paraply. Vi gik den lange vej hjem.",
          "Jeg gemte en bønne mellem hver side med en kaffeaftale i kalenderen. Den duftede af os."
        ]
      },
      {
        id: 1,
        text: "Tag et parbillede uden stativ",
        pairs: [[0,4],[0,5]],
        examples: [
          "Jeg formede kaffeposen som en lille bakke under kameraet. Vi var begge i billedet fra næsen og op.",
          "Jeg anbragte kameraet midt i buketten på bordet. Tjeneren tog billedet mellem roserne."
        ]
      },
      {
        id: 2,
        text: "Skab en fælles ønskeliste",
        pairs: [[2,3],[1,3]],
        examples: [
          "Vi skrev et ønske på hver sin side. De første syv var ens, så vi bestilte pizza.",
          "Vi skrev et rejsemål i hvert felt under paraplyen. Nu tager vi sydpå, når det regner."
        ]
      }
    ]
  },
  {
    theme: "flirt",
    level: "cozy",
    items: ["en pose hjertevafler", "en pakke tebreve", "to chokoladefrøer", "et lille hæfte", "en kuglepen", "et rør lakrids"],
    missions: [
      {
        id: 0,
        text: "Spørg om I skal være kærester",
        pairs: [[0,1],[3,4]],
        examples: [
          "Jeg satte et vaffelhjerte ved hver kop te og spurgte, om vi skulle købe resten af stellet sammen.",
          "Jeg skrev en ansøgning på én linje i hæftet. Han underskrev og spurgte om tiltrædelsesdato."
        ]
      },
      {
        id: 1,
        text: "Fortæl hvor mange frøer du kyssede",
        pairs: [[2,3],[4,5]],
        examples: [
          "Jeg lagde frøerne på første side i hæftet. Resten af kapitlerne var sat af til hende.",
          "Jeg satte et kryds for hver frø på lakridsrøret. Jeg havde brug for et længere rør."
        ]
      },
      {
        id: 2,
        text: "Fejr en måned som officielt par",
        pairs: [[0,4],[1,5]],
        examples: [
          "Jeg skrev datoen på posen og delte hjerterne i to bunker. Den sidste fik fælles bopæl.",
          "Vi drak te og spiste en lakrids for hver uge. Den femte delte vi på forskud."
        ]
      }
    ]
  },
  {
    theme: "ude",
    level: "cheeky",
    items: ["en pose frosne ærter", "en håndvarmer", "lange snørebånd", "to kopper kakao", "en pakke lommetørklæder", "et par vanter"],
    missions: [
      {
        id: 0,
        text: "Gør dit fald på isen romantisk",
        pairs: [[2,4],[0,3]],
        examples: [
          "Jeg bandt et hvidt lommetørklæde på snørebåndet og overgav mig på ét knæ.",
          "Vi sad på hver sin side af ærteposen med varm kakao. Jeg kaldte det en picnic på is."
        ]
      },
      {
        id: 1,
        text: "Få din skøjteflirt i hånden",
        pairs: [[1,5],[2,3]],
        examples: [
          "Jeg lagde håndvarmeren i vanten og spurgte, om han ville prøve min sædevarme til fingre.",
          "Jeg tilbød kakao, hvis han bandt mine skøjter. Vi gav aldrig helt slip bagefter."
        ]
      },
      {
        id: 2,
        text: "Forklar den våde plet på bukserne",
        pairs: [[0,4],[3,5]],
        examples: [
          "Jeg duppede bukserne med et lommetørklæde og fremviste ærterne som utæt kølepose.",
          "Jeg dyppede vanten i kakao og viste, hvor galt det går, når man skåler i fart."
        ]
      }
    ]
  },
  {
    theme: "ude",
    level: "cheeky",
    items: ["to plastkrus", "en frysepose", "en flaske hyldeblomstsaft", "en svamp", "en rød regnponcho", "en rulle sejlgarn"],
    missions: [
      {
        id: 0,
        text: "Gør kanoen til en gondol for to",
        pairs: [[4,5],[0,2]],
        examples: [
          "Jeg bandt ponchoen op som rød baldakin. Gudenåen lignede Venedig, hvis man kneb øjnene sammen.",
          "Jeg hældte hyldeblomst i krusene og sang, til hun tilbød at ro hjem."
        ]
      },
      {
        id: 1,
        text: "Hold dine tørre trusser hemmelige",
        pairs: [[1,3],[0,4]],
        examples: [
          "Jeg lagde dem i en frysepose under svampen. Ingen andre meldte sig til at øse.",
          "Jeg rullede dem ned i et krus og dækkede åbningen med hætten på ponchoen."
        ]
      },
      {
        id: 2,
        text: "Hold jeres romance flydende",
        pairs: [[0,3],[1,5]],
        examples: [
          "Jeg øste med et krus og vred svampen. Hun ville gerne se mine overarme i arbejde.",
          "Jeg bandt en pose fuld af luft i kanoens snude. Det var min redningskrans til romantikken."
        ]
      }
    ]
  },
  {
    theme: "ude",
    level: "cheeky",
    items: ["en pose jordnødder", "en baguette", "en blok papir", "en sort tusch", "en citron", "to dåser appelsinvand"],
    missions: [
      {
        id: 0,
        text: "Giv saxofonisten dit nummer",
        pairs: [[2,3],[1,3]],
        examples: [
          "Jeg skrev alle otte cifre på blokken. Han troede, det var ønsket til næste nummer.",
          "Jeg skrev det på brødposen og tilbød ham en lang fransk pause."
        ]
      },
      {
        id: 1,
        text: "Spil en fræk solo uden instrument",
        pairs: [[0,5],[1,4]],
        examples: [
          "Jeg rystede nødderne og lod dåserne åbne med et lille suk lige før omkvædet.",
          "Jeg bed i citronen og spillede lufttrompet på brødet. Læberne sad perfekt."
        ]
      },
      {
        id: 2,
        text: "Lok jazzflirten hen til dit bord",
        pairs: [[2,5],[0,4]],
        examples: [
          "Jeg foldede en papirpil mellem to kolde sodavand. Den pegede på den ledige stol.",
          "Jeg lagde en mund af jordnødder under to citronøjne og lod det ene blinke."
        ]
      }
    ]
  },
  {
    theme: "ude",
    level: "cheeky",
    items: ["et svedbånd", "en pakke sportstape", "en banan", "et par rene sokker", "en flaske vand", "en pose vingummibolde"],
    missions: [
      {
        id: 0,
        text: "Bliv valgt som padelmakker",
        pairs: [[1,5],[0,4]],
        examples: [
          "Jeg tapede to vingummibolde sammen og rakte ham dem. Vi fungerer bedst som par.",
          "Jeg tog svedbåndet på og hældte lidt vand i håret. Hun bad om en, der gav sig fuldt ud."
        ]
      },
      {
        id: 1,
        text: "Slør et svedigt hjerte på brystet",
        pairs: [[0,3],[1,4]],
        examples: [
          "Jeg tørrede trøjen med en sok og trak svedbåndet op på overarmen, hvor næste dråbe kom fra.",
          "Med tape som skabelon og lidt vand lavede jeg hjertet om til klubbens logo."
        ]
      },
      {
        id: 2,
        text: "Lær din flirt et smukt baghåndsslag",
        pairs: [[2,3],[2,5]],
        examples: [
          "Jeg trak en sok over bananen som greb og viste hende, hvor blødt man må holde om skaftet.",
          "Han fik bananen som bat og én vingummibold ad gangen. De skæve måtte vi spise."
        ]
      }
    ]
  },
  {
    theme: "ude",
    level: "cheeky",
    items: ["en pose gulerødder", "en flaske rød saft", "en pakke smør", "et ugeblad", "to frosne pizzaer", "en blå kuglepen"],
    missions: [
      {
        id: 0,
        text: "Læg op til en date ved kassebåndet",
        pairs: [[4,5],[0,3]],
        examples: [
          "Jeg skrev »Din ovn eller min?« på den øverste pizza og lod den køre forbi.",
          "Jeg pegede på ugens opskrift for to og tilbød at stå for alle gulerødderne."
        ]
      },
      {
        id: 1,
        text: "Forklar, hvorfor du står og rødmer",
        pairs: [[1,2],[3,4]],
        examples: [
          "Jeg pressede det kolde smør mod kinden og sagde, at saftflasken havde smittet af.",
          "Jeg viftede mig med bladet og påstod, at jeg var løbet hele vejen for at redde pizzaerne."
        ]
      },
      {
        id: 2,
        text: "Vis, at din kurv tilhører en single",
        pairs: [[2,3],[0,5]],
        examples: [
          "Jeg lagde smørret på bladets kontaktannoncer. Det er der, jeg plejer at finde noget til brødet.",
          "Jeg skrev »Søger én mere at dele med« på posen. Der er grænser for råkost til én."
        ]
      }
    ]
  },
  {
    theme: "ude",
    level: "cheeky",
    items: ["en vandfast tusch", "en hvid papirdug", "fire sikkerhedsnåle", "en energigel", "appelsinbåde", "en pose karameller"],
    missions: [
      {
        id: 0,
        text: "Giv løber nummer 69 et heppekys",
        pairs: [[0,1],[2,4]],
        examples: [
          "Jeg skrev »Kys her« midt på dugen. Min kæreste løb lige igennem den med spids mund.",
          "Jeg satte et 69-skilt på trøjen med en nål i hvert hjørne. Kysset smagte af appelsin."
        ]
      },
      {
        id: 1,
        text: "Giv løbetrøjen en dybere udskæring",
        pairs: [[1,2],[0,4]],
        examples: [
          "Jeg nålede en hvid papirkrave om det nye V. Det blev løbets første smoking med udsigt.",
          "Jeg tegnede to runde buer efter appelsinbådene og klippede en fin hjerteudskæring."
        ]
      },
      {
        id: 2,
        text: "Lok en flot løber til dit depot",
        pairs: [[3,5],[1,5]],
        examples: [
          "Jeg tilbød gel på udturen og karameller på hjemturen. Han tog en runde ekstra.",
          "Jeg bredte dugen ud og lagde en pil af karameller hen til min ende af bordet."
        ]
      }
    ]
  },
  {
    theme: "ude",
    level: "cheeky",
    items: ["en klase blå druer", "et par fryseposer", "en flaske vand", "en hvid serviet", "et glas æblegelé", "et stykke brie"],
    missions: [
      {
        id: 0,
        text: "Træd druer med din sommerflirt",
        pairs: [[0,1],[2,3]],
        examples: [
          "Vi tog poser om fødderne og delte en klase. Årgangen gav lige knap en mundfuld.",
          "Jeg hævede servietten som startflag og tømte vandflasken, så der var plads til vores første pres."
        ]
      },
      {
        id: 1,
        text: "Kald din plet et kys fra vinbonden",
        pairs: [[0,3],[4,5]],
        examples: [
          "Jeg trykkede to halve druer mod servietten. Se selv, det ligner hans læber.",
          "Jeg lagde gelé på brien og viste, hvor klistret et fransk kys kan være."
        ]
      },
      {
        id: 2,
        text: "Invitér på ost i vinmarken",
        pairs: [[0,5],[1,4]],
        examples: [
          "Jeg stak druerne i osten som bordkort og bad ham finde den drue, der lignede ham.",
          "Jeg pakkede geléen i dobbelt pose, for hun havde lovet ost, hvis jeg tog noget sødt med."
        ]
      }
    ]
  },
  {
    theme: "ude",
    level: "cheeky",
    items: ["et rør chips", "en rulle malertape", "en lille notesbog", "en pose solsikkekerner", "en blyant", "en gul regnfrakke"],
    missions: [
      {
        id: 0,
        text: "Spot en sjælden scorefugl",
        pairs: [[0,1],[2,4]],
        examples: [
          "Jeg tapede to halve chipsrør sammen til en kikkert. Der sad han med sin termokande.",
          "Jeg noterede gul strube, rank ryg og intet tegn på ringmærkning."
        ]
      },
      {
        id: 1,
        text: "Lok din mage ind i fugleskjulet",
        pairs: [[3,5],[1,2]],
        examples: [
          "Jeg viftede med den gule hætte og raslede med kernerne. Han kendte mit parringskald.",
          "Jeg tapede en side fra bogen på døren. »Ledig siddepind tæt på vinduet og mig.«"
        ]
      },
      {
        id: 2,
        text: "Skjul rødmen på en fugletur",
        pairs: [[0,5],[3,4]],
        examples: [
          "Jeg slog hætten op og stak næsen i chipsrøret, til han var færdig med at rose min sang.",
          "Jeg bøjede mig over kernerne og sorterede dem med blyantspidsen. Det var et meget langt kompliment."
        ]
      }
    ]
  },
  {
    theme: "ude",
    level: "cheeky",
    items: ["et kulørt ugeblad", "to plastikskeer", "en pose bolcher", "et bredt hårbånd", "en pakke kiks", "en rød tusch"],
    missions: [
      {
        id: 0,
        text: "Vind travbanens frækkeste hat",
        pairs: [[0,3],[1,3]],
        examples: [
          "Jeg foldede undertøjssiden til en vifte og stak den i hårbåndet. God luft i nakken.",
          "Jeg satte to skeer i hårbåndet som ører. Det var en hoppe med ben i næsen."
        ]
      },
      {
        id: 1,
        text: "Sæt en date på højkant i løb fire",
        pairs: [[2,5],[0,4]],
        examples: [
          "Jeg skrev »Vinderen inviterer« på posen og satte tre bolcher på outsideren.",
          "Vi lagde hver en kiks på en hest i bladets travtips. Taberen skulle bage næste gang."
        ]
      },
      {
        id: 2,
        text: "Hep på din yndlingshingst",
        pairs: [[1,5],[2,3]],
        examples: [
          "Jeg tegnede røde hjerter på skeerne og slog dem sammen, da min mand kom ind på en flot sidsteplads.",
          "Jeg fyldte hårbåndets knude med bolcher. Hele tribunen kunne høre, når jeg rystede på hovedet."
        ]
      }
    ]
  },
  {
    theme: "ude",
    level: "cheeky",
    items: ["en pakke hundekiks", "en rulle hundeposer", "en flaske kildevand", "to papkrus", "et postkort", "en kuglepen"],
    missions: [
      {
        id: 0,
        text: "Lad hunden invitere din flirt ud",
        pairs: [[0,4],[1,5]],
        examples: [
          "Jeg lagde et kort med potetryk og en kiks ved døren. »Må din ejer komme ud og lege?«",
          "Jeg skrev mit nummer på en ren pose og bandt den som sløjfe på snoren. Han leverede selv beskeden."
        ]
      },
      {
        id: 1,
        text: "Start en dobbeltdate i hundeskoven",
        pairs: [[2,3],[0,5]],
        examples: [
          "Jeg hældte vand i et krus til hver hund. Vi andre måtte tale sammen, til de var færdige.",
          "Jeg skrev vores fire navne på kiksepakken. De to med hale stod allerede ved bordet."
        ]
      },
      {
        id: 2,
        text: "Undskyld for et vådt kys fra Fido",
        pairs: [[1,3],[2,4]],
        examples: [
          "Jeg tilbød et rent krus i stedet for det, han havde slikket på, og tog det gamle med i en pose.",
          "Jeg rakte ham vand til kinden og viftede ham tør med et postkort fra Vesterhavet."
        ]
      }
    ]
  },
  {
    theme: "ude",
    level: "cheeky",
    items: ["en flaske kildevand", "en æske myntepastiller", "et postkort med palmer", "en grøntsagssandwich", "en papirvifte", "to flasker iste"],
    missions: [
      {
        id: 0,
        text: "Sæt din flirt på tropehusets menu",
        pairs: [[2,3],[1,5]],
        examples: [
          "Jeg lagde palmekortet ved sandwichen og viste ham dagens tilbud på bagsiden. Mig til halv pris.",
          "Vi delte iste og myntepastiller. Jeg tilbød et frisk kys som husets dessert."
        ]
      },
      {
        id: 1,
        text: "Red frisuren i det hede palmehus",
        pairs: [[0,4],[1,2]],
        examples: [
          "Jeg stænkede vand i pandehåret, satte det på plads og kaldte viften en rejseføntørrer.",
          "Jeg rullede lokken om pastilæsken og holdt kortet foran, til krøllen sad."
        ]
      },
      {
        id: 2,
        text: "Gør en bænk til jeres ferieø",
        pairs: [[0,5],[3,4]],
        examples: [
          "Jeg lavede havgus med sprøjt fra flasken og gav hende en iste i strandbaren.",
          "Jeg bød på sandwich med udsigt til en viftende palmegren af papir."
        ]
      }
    ]
  },
  {
    theme: "ude",
    level: "cheeky",
    items: ["en hvid T-shirt", "en avis", "en pakke tandstikkere", "en croissant", "to små juice", "et sæt snørebånd"],
    missions: [
      {
        id: 0,
        text: "Slør din morgenkåbe ved buffeten",
        pairs: [[0,5],[1,2]],
        examples: [
          "Jeg tog trøjen udenpå og snørede kåben ind som en nederdel. Hotellets første gallakjole i frotté.",
          "Jeg foldede avisen til et bredt slips med en tandstik som nål. Nu var det en morgenhabit."
        ]
      },
      {
        id: 1,
        text: "Skaf en morgenplads hos din flirt",
        pairs: [[3,4],[1,4]],
        examples: [
          "Jeg stod med en croissant og to juice. Han havde tilfældigvis et bord og to hænder.",
          "Jeg bød på juice og den halvdel af avisen, der vender rigtigt på den anden side af bordet."
        ]
      },
      {
        id: 2,
        text: "Vink din nattegæst op til dig",
        pairs: [[2,3],[0,1]],
        examples: [
          "Jeg ridsede »Vågen?« i croissanten med tandstikken. Svaret kom i form af en stor bid.",
          "Jeg hængte den hvide trøje ud af vinduet og vinkede med avisen. Det betød, at mine forældre var gået."
        ]
      }
    ]
  },
  {
    theme: "ude",
    level: "cheeky",
    items: ["en fransk hotdog", "et stykke parmesan", "et krydsordsblad", "en blyant", "en chokoladecroissant", "en æske halspastiller"],
    missions: [
      {
        id: 0,
        text: "Lær at flirte på aftenskolefransk",
        pairs: [[0,4],[2,3]],
        examples: [
          "Jeg øvede »mon amour« på min hotdog og gemte croissanten til det første svar.",
          "Jeg skrev »kys« på tre bogstaver i bladet. Hun rettede det til »bisou« og gav mig privatundervisning."
        ]
      },
      {
        id: 1,
        text: "Forklar en hed sms til fransklæreren",
        pairs: [[2,5],[1,3]],
        examples: [
          "Jeg viste min opgave om pastiller og hævdede, at »slik« var et navneord hele vejen igennem.",
          "Jeg pegede på osten med blyanten. Det var den, jeg havde kaldt både moden og uimodståelig."
        ]
      },
      {
        id: 2,
        text: "Øv din mest forførende udtale",
        pairs: [[0,5],[3,4]],
        examples: [
          "Jeg tog en pastil og bestilte en fransk hotdog, som om jeg talte direkte i øret på Paris.",
          "Jeg fik et hak med blyanten i papirposen for hvert perfekt fransk r. Kagen nåede at blive kold."
        ]
      }
    ]
  },
  {
    theme: "flirt",
    level: "cheeky",
    items: ["en ugeavis", "en rød kuglepen", "et målebånd", "en citronmåne", "et par sokker", "en madpakke med rugbrød"],
    missions: [
      {
        id: 0,
        text: "Lev op til din vilde datingprofil",
        pairs: [[2,4],[0,3]],
        examples: [
          "Jeg målte mig med to oprullede sokker under hælene. Så passede de sidste tre centimeter.",
          "På profilen stod der »egen bolig med udsigt til månen«. Jeg fandt boligen i avisen og tog selv månen med."
        ]
      },
      {
        id: 1,
        text: "Svar på din eks’ kontaktannonce",
        pairs: [[0,1],[1,3]],
        examples: [
          "Jeg overstregede »søger en som dig« og tilføjede »bare med eget abonnement på sport«.",
          "Jeg skrev »Savner nu kun min halve kage« på emballagen og sendte teksten til ugeavisen."
        ]
      },
      {
        id: 2,
        text: "Bevis, at du er en god forsørger",
        pairs: [[2,5],[4,5]],
        examples: [
          "Jeg målte rugbrødet op. Hun fik både den største halvdel og den gode endeskive.",
          "Jeg havde pakket frokost og tørre sokker. Det gjorde større indtryk end mit lånebevis."
        ]
      }
    ]
  },
  {
    theme: "flirt",
    level: "cheeky",
    items: ["en lommelygte", "en pose lakridsstænger", "en pose chokoladeknapper", "to papkrus", "en rulle sejlgarn", "et postkort"],
    missions: [
      {
        id: 0,
        text: "Blink et frækt forslag i morse",
        pairs: [[0,5],[1,2]],
        examples: [
          "Jeg holdt kortet foran lygten og blinkede »Kys?«. Spørgsmålstegnet tog det meste af aftenen.",
          "Jeg lagde prikker og streger af chokolade og lakrids. Hun spiste straks mellemrummet mellem os."
        ]
      },
      {
        id: 1,
        text: "Åbn en privat linje til din flirt",
        pairs: [[3,4],[0,3]],
        examples: [
          "Jeg bandt snor mellem to krus. Min dybeste stemme fik hele ledningen til at dirre.",
          "Jeg lyste på min mund og talte gennem kruset. Han sad så tæt, at forbindelsen var fremragende."
        ]
      },
      {
        id: 2,
        text: "Send en spiselig besked i kode",
        pairs: [[1,5],[2,3]],
        examples: [
          "Jeg knækkede lakridsen til bogstaver oven på kortet. Adressen var min mund.",
          "Vi aftalte én chokoladeknap i kruset for hvert kys. Jeg måtte hente en større kop."
        ]
      }
    ]
  },
  {
    theme: "flirt",
    level: "cheeky",
    items: ["seks flasker danskvand", "en blå affaldssæk", "en avis", "to ispinde", "en rulle brun tape", "en kuglepen"],
    missions: [
      {
        id: 0,
        text: "Få en date ud af en pantbon",
        pairs: [[0,5],[0,3]],
        examples: [
          "Jeg skrev »Skal vi slå vores formuer sammen?« på bonen fra de seks flasker.",
          "Jeg byttede panten til to is og tilbød ham halvdelen af afkastet."
        ]
      },
      {
        id: 1,
        text: "Flirt ved papircontaineren",
        pairs: [[2,5],[2,4]],
        examples: [
          "Jeg satte ring om et romantisk biograftilbud i avisen og håbede, hun ville hjælpe med at genbruge det.",
          "Jeg tapede to halve kontaktannoncer sammen til »Savner du mig fra tredje?«"
        ]
      },
      {
        id: 2,
        text: "Gem dit kærestebrev i skraldet",
        pairs: [[1,4],[1,2]],
        examples: [
          "Jeg forseglede den blå sæk med tre lag tape. Selv jeg skal jo kunne modstå fristelsen.",
          "Jeg pakkede brevet ind i finanssiderne og lagde det nederst i sækken. Et gammelt fejlkøb."
        ]
      }
    ]
  },
  {
    theme: "flirt",
    level: "cheeky",
    items: ["en flaske druesaft", "en pose saltmandler", "et glas kirsebær", "en lille notesbog", "et par kaffefiltre", "et stykke mørk chokolade"],
    missions: [
      {
        id: 0,
        text: "Beskriv din date som en dyr vin",
        pairs: [[2,3],[1,5]],
        examples: [
          "Jeg skrev »mørke kirsebær, lang eftersmag« i bogen. Så læste jeg det højt med øjenkontakt.",
          "Jeg smagte på mandler og chokolade og sagde, at hun også var lidt salt udenpå og sød inderst inde."
        ]
      },
      {
        id: 1,
        text: "Bluf dig til endnu en vinsmagning",
        pairs: [[0,4],[1,3]],
        examples: [
          "Jeg hældte druesaften gennem et filter og inviterede ham til en privat smagning af anden presning.",
          "Jeg førte omhyggeligt regnskab over mandlerne. De andre troede, jeg var fra vinguiden."
        ]
      },
      {
        id: 2,
        text: "Få en undskyldning for røde læber",
        pairs: [[0,2],[2,4]],
        examples: [
          "Jeg blandede kirsebær i saften og satte glasset ved siden af hans meget røde kind.",
          "Jeg duppede kirsebærsaft af munden med et kaffefilter. Kyssetrykket passede præcis."
        ]
      }
    ]
  },
  {
    theme: "flirt",
    level: "cheeky",
    items: ["en pose hvedemel", "et glas syltetøj", "en træske", "et viskestykke", "en rulle madpapir", "en sort tusch"],
    missions: [
      {
        id: 0,
        text: "Find en mage til din surdej",
        pairs: [[4,5],[1,5]],
        examples: [
          "Jeg skrev »Boblende single søger varme hænder« på madpapiret og lagde det over skålen.",
          "Jeg tømte glasset og skrev »Moden, syrlig og klar til at flytte sammen« på etiketten."
        ]
      },
      {
        id: 1,
        text: "Få bageren til at ælte med dig",
        pairs: [[0,2],[1,3]],
        examples: [
          "Jeg mødte op med mel og ske og bad ham vise mig, hvornår man går over til at bruge hænderne.",
          "Jeg kom med hjemmelavet syltetøj under et klæde. Han fik kun lov at smage, hvis vi bagte bollerne sammen."
        ]
      },
      {
        id: 2,
        text: "Sæt et frækt aftryk i melet",
        pairs: [[0,3],[2,4]],
        examples: [
          "Jeg rullede viskestykket til en trutmund og trykkede et stort kys i det hvide bord.",
          "Jeg tegnede to runde bagdele i melet med skaftet og trykkede mønstret af på madpapir."
        ]
      }
    ]
  },
  {
    theme: "flirt",
    level: "cheeky",
    items: ["en pose blandet slik", "en håndlygte", "et ugeblad", "en rulle prismærker", "en kuglepen", "to flasker vand"],
    missions: [
      {
        id: 0,
        text: "Få en elevatorflirt med hjem",
        pairs: [[3,4],[0,2]],
        examples: [
          "Jeg skrev »Kaffe på femte?« på et mærke og satte det på min jakke i øjenhøjde.",
          "Jeg bød på slik og viste udsigten fra min altan i boligreportagen. Han ville gerne se resten."
        ]
      },
      {
        id: 1,
        text: "Gør elevatorstoppet til en date",
        pairs: [[1,5],[2,4]],
        examples: [
          "Jeg stillede flaskerne over lygten. Hyggeligere vandbar finder man ikke mellem anden og tredje.",
          "Vi udfyldte bladets partest med den samme pen. Da døren gik op, havde vi lige købt hund."
        ]
      },
      {
        id: 2,
        text: "Sæt et kys på hver etage",
        pairs: [[0,3],[1,4]],
        examples: [
          "Jeg mærkede posens vingummimunde med etagenumre. Der var to til penthouselejligheden.",
          "Jeg tegnede små læber på lampens klare folie og sendte et lysende kys ud på hver repos."
        ]
      }
    ]
  },
  {
    theme: "flirt",
    level: "cheeky",
    items: ["en æske ternet lakridskonfekt", "en pakke vaniljekranse", "et æg", "en rulle sølvpapir", "en avis med skakopgaver", "en læbestift"],
    missions: [
      {
        id: 0,
        text: "Sæt din skakflirt i kyssemat",
        pairs: [[4,5],[0,1]],
        examples: [
          "Jeg satte et læbeaftryk ved løsningen i avisen. Den kloge spiller tog præmien med det samme.",
          "Jeg lagde vaniljekranse på konfektens sorte felter. Så kunne hun kun flytte munden hen til min."
        ]
      },
      {
        id: 1,
        text: "Byt dronningen ud med dig selv",
        pairs: [[2,3],[2,5]],
        examples: [
          "Jeg tegnede mit ansigt på ægget og foldede en sølvkrone. Jeg måtte holde mig i ro på feltet.",
          "Jeg gav ægget min præcise læbefarve. Kongen havde ingen indvendinger."
        ]
      },
      {
        id: 2,
        text: "Foreslå en usædvanlig rokade",
        pairs: [[1,3],[0,4]],
        examples: [
          "Jeg gav to vaniljekranse sølvkroner og foreslog, at vi byttede ringe i stedet for pladser.",
          "Jeg lagde slik på tegningen i avisens skakspalte. Når kongen flyttede, rykkede vi selv en stol tættere på."
        ]
      }
    ]
  },
  {
    theme: "flirt",
    level: "cheeky",
    items: ["to dåser tun", "en pose proteinpulver", "et håndklæde", "en pakke tyggegummi", "et svedbånd", "en halv liter mælk"],
    missions: [
      {
        id: 0,
        text: "Vis dine muskler for holdets flirt",
        pairs: [[0,2],[1,4]],
        examples: [
          "Jeg lagde en dåse i hver ende af håndklædet og løftede min første tunge vægt.",
          "Jeg bar posen under armen og tørrede panden med svedbåndet. Han måtte selv gætte, hvor tung den var."
        ]
      },
      {
        id: 1,
        text: "Bed om hjælp til den sidste øvelse",
        pairs: [[2,4],[1,5]],
        examples: [
          "Jeg sad fast med svedbåndet i håndklædet. Hun måtte gerne vise mig ud af den omvendte svane.",
          "Jeg bad ham ryste den sidste klump pulver ud i mælken. Det er den øvelse, jeg nyder at se på."
        ]
      },
      {
        id: 2,
        text: "Bliv klar til et kys efter tunmad",
        pairs: [[0,3],[3,5]],
        examples: [
          "Jeg tog et stykke tyggegummi for hver dåse. Han skulle nødig kunne gætte farvandet.",
          "Jeg skyllede efter med mælk og tyggede mig helt frem til den friske del af eftersmagen."
        ]
      }
    ]
  },
  {
    theme: "flirt",
    level: "cheeky",
    items: ["et sæt spillekort", "en pose lykkekager", "en rød tusch", "en citron", "en pakke sukkerknalder", "et lille lommespejl"],
    missions: [
      {
        id: 0,
        text: "Spå din date en hed weekend",
        pairs: [[0,2],[1,5]],
        examples: [
          "Jeg tegnede en sol på hjerter konge og sagde, at hun skulle pakke meget lidt tøj.",
          "Jeg læste »En hemmelig beundrer venter på dig« og holdt spejlet, så hun kunne se mig bag sin skulder."
        ]
      },
      {
        id: 1,
        text: "Vis, hvem du ender med at kysse",
        pairs: [[0,5],[1,2]],
        examples: [
          "Jeg bad ham trække ét kort. Under hele bunken lå spejlet med dagens vinder.",
          "Jeg mærkede én lykkekage med en rød prik. Han tog den, før jeg nåede at forklare reglerne."
        ]
      },
      {
        id: 2,
        text: "Forudsig dit kærlighedsliv i teen",
        pairs: [[3,4],[0,4]],
        examples: [
          "Jeg lod en sukkerknald sejle på en citronbåd. Ved første bølge var jeg tilbage på markedet.",
          "Jeg balancerede en sukkerknald på hjerter to over koppen. Så længe den blev der, var vi et par."
        ]
      }
    ]
  },
  {
    theme: "flirt",
    level: "cheeky",
    items: ["en pakke ørepropper", "en opladerledning", "et par høretelefoner", "et musikblad", "en rulle tape", "en lille kakaomælk"],
    missions: [
      {
        id: 0,
        text: "Del en sjæler på bagsædet",
        pairs: [[1,2],[3,5]],
        examples: [
          "Jeg fik strøm på mobilen, og vi tog en øresnegl hver. Ledningen var dejlig kort.",
          "Jeg slog op på sangteksten og sang den med ham over en fælles kakao. Vi delte også sugerøret."
        ]
      },
      {
        id: 1,
        text: "Gør klar til en fræk ønskekoncert",
        pairs: [[0,3],[2,4]],
        examples: [
          "Jeg viste hende bladets ti bedste sange til et kys og gav resten af bilen ørepropper.",
          "Jeg tapede høretelefonerne fast som hjerte på instrumentbrættet, mens vi holdt parkeret. Hun måtte vælge sangen."
        ]
      },
      {
        id: 2,
        text: "Fortæl, at du vil være mere end ven",
        pairs: [[1,3],[4,5]],
        examples: [
          "Jeg lagde ledningen som et hjerte om »Vi to« på bladets forside og ventede på et tegn.",
          "Jeg tapede to sugerør fast til den lille karton. På det ene skrev jeg »kun for kærester«."
        ]
      }
    ]
  },
  {
    theme: "flirt",
    level: "cheeky",
    items: ["en turguide til Danmark", "en pose saltfisk", "en rød kuglepen", "et par uldsokker", "to kaffekrus", "en lille pose sandkager"],
    missions: [
      {
        id: 0,
        text: "Flyt din flirt fra Fyn til Jylland",
        pairs: [[0,2],[3,5]],
        examples: [
          "Jeg tegnede en pil fra hendes by til min adresse. Afstanden var kun fire centimeter.",
          "Jeg lokkede med hjemmebag og varme sokker. Det med hjemmebag krydsede vi af i kiosken."
        ]
      },
      {
        id: 1,
        text: "Kys på halvvejen til Jylland",
        pairs: [[1,4],[0,5]],
        examples: [
          "Vi lagde en streg af saltfisk mellem krusene og lænede os ind over, da kaffen var kold.",
          "Vi fandt midten af broen i bogen og kyssede hen over sidste sandkage på kortet."
        ]
      },
      {
        id: 2,
        text: "Send en pakke til din fjernflirt",
        pairs: [[1,3],[2,4]],
        examples: [
          "Jeg fyldte sokkerne med saltfisk. Hun savnede både Vesterhavet og mine varme tæer.",
          "Jeg skrev »Her mangler du« på det ene krus og sendte det andet med, så jeg havde en grund til at komme."
        ]
      }
    ]
  },
  {
    theme: "flirt",
    level: "cheeky",
    items: ["to små æbletærter", "en pose nødder", "en æske fyrfadslys", "en pakke servietter", "en tegneserie", "en blyant"],
    missions: [
      {
        id: 0,
        text: "Tryl en blinddate om til en tegning",
        pairs: [[4,5],[1,3]],
        examples: [
          "Jeg brugte sidste stribe som model og gav os selv hver sin tankeboble. Begge tænkte »Endelig«.",
          "Jeg lagde mit ansigt i nødder på servietten. Hun genkendte ørerne først."
        ]
      },
      {
        id: 1,
        text: "Smugl et kompliment ind på bonen",
        pairs: [[3,5],[0,4]],
        examples: [
          "Jeg skrev »Dejligt smil, uvurderligt« på servietten og lod beløbet stå åbent.",
          "Jeg rev »Hvilken lækkerbisken!« ud af bladet og lagde det på hendes bon for to tærter."
        ]
      },
      {
        id: 2,
        text: "Varm fire kolde fødder på en date",
        pairs: [[0,2],[1,4]],
        examples: [
          "Jeg satte lysene på bordet og serverede æbletærterne, mens vi talte os varme.",
          "Vi knækkede nødder over tegneserien og lo så højt, at vi glemte, vi begge havde overvejet at aflyse."
        ]
      }
    ]
  },
  {
    theme: "flirt",
    level: "cheeky",
    items: ["en nøglesnor", "en lille hængelås", "et cykelkort", "en pakke klistermærker", "en rød kuglepen", "en mikrofiberklud"],
    missions: [
      {
        id: 0,
        text: "Lås jeres forelskelse fast",
        pairs: [[1,3],[0,4]],
        examples: [
          "Jeg satte to små hjerter på låsen og lukkede den om vores egne cykler.",
          "Jeg skrev begge navne på snoren og bandt en knude. Vi fik brug for naboens negle til at komme fri."
        ]
      },
      {
        id: 1,
        text: "Giv en ekstranøgle på en fræk måde",
        pairs: [[0,2],[3,5]],
        examples: [
          "Jeg lagde nøglen ved vores første kys på kortet og lod snoren vise vejen hen til mit soveværelse.",
          "Jeg pakkede nøglen i en blød klud med mærket »Til blankpolerede hensigter«."
        ]
      },
      {
        id: 2,
        text: "Vis din date, at vejen er åben",
        pairs: [[2,4],[1,5]],
        examples: [
          "Jeg tegnede den smukkeste cykelrute til mit hus og satte et stort kryds ved den ulåste havelåge.",
          "Jeg gned låsen blank og lod den stå åben. Hun kaldte det en meget jysk invitation."
        ]
      }
    ]
  },
  {
    theme: "fest",
    level: "cheeky",
    items: ["en pose peberkorn", "en rulle gavepapir", "en pakke kanelstænger", "en sort tusch", "en pose vingummihjerter", "en dåse paprika"],
    missions: [
      {
        id: 0,
        text: "Slip for peber på din 30-årsdag",
        pairs: [[0,3],[2,4]],
        examples: [
          "Jeg skrev »Gift i går« på peberposen. Mine venner bad straks om at se billeder.",
          "Jeg lagde kanelstænger som et 25-tal og bestak vidnerne med hjerter. Fem år mere, tak."
        ]
      },
      {
        id: 1,
        text: "Giv en pebersvend lidt håb",
        pairs: [[1,4],[3,5]],
        examples: [
          "Jeg pakkede et enkelt hjerte ind i så meget papir, at han fik en hel aften til at finde kærligheden.",
          "Jeg skrev »Reserveret til vielsesringe« på den tømte dåse. Der var plads til begge to."
        ]
      },
      {
        id: 2,
        text: "Gør krydderihylden til en flirt",
        pairs: [[0,5],[1,2]],
        examples: [
          "Jeg kom et enkelt peberkorn i paprikaen. »Også alene på hylden?« spurgte jeg hende.",
          "Jeg rullede invitationen til kanelsnegle rundt om en kanelstang og gav ham mit bedste bagersmil."
        ]
      }
    ]
  },
  {
    theme: "fest",
    level: "cheeky",
    items: ["et sæt spillekort", "rød frugtfarve", "et hvidt lommetørklæde", "en lille lup", "en rulle tape", "en flaske kirsebærsaft"],
    missions: [
      {
        id: 0,
        text: "Giv mordgåden et utroligt alibi",
        pairs: [[0,2],[3,5]],
        examples: [
          "Jeg foreviste hjerter dame og et broderet lommetørklæde. Hun kunne bekræfte, at jeg var i rosenhaven.",
          "Jeg bad detektiven undersøge vores to læbeaftryk på flasken. Vi var optaget ved baren."
        ]
      },
      {
        id: 1,
        text: "Plant et falsk spor af læbestift",
        pairs: [[1,2],[4,5]],
        examples: [
          "Jeg trykkede en rød mund på stoffet med en finger dyppet i frugtfarve.",
          "Jeg satte tape over et aftryk i kirsebærsaft og løftede det som bevis. Det smagte mistænkeligt sødt."
        ]
      },
      {
        id: 2,
        text: "Afslør festens hemmelige beundrer",
        pairs: [[0,3],[2,4]],
        examples: [
          "Jeg undersøgte hjerter knægt med luppen. Det var tjenerens overskæg helt ned i mindste krølle.",
          "Jeg fjernede et fnug fra brevet med tape. Det matchede hans hvide lommetørklæde, og han tilstod med et buk."
        ]
      }
    ]
  },
  {
    theme: "fest",
    level: "cheeky",
    items: ["en rulle køkkenpapir", "to citroner", "en bakke rejer", "en pose chips", "en pakke engangshandsker", "en tube mayonnaise"],
    missions: [
      {
        id: 0,
        text: "Spis rejer uden at miste charmen",
        pairs: [[2,4],[0,1]],
        examples: [
          "Jeg pillede rejerne med handsker og tog den ene af med et elegant lille svirp.",
          "Jeg foldede en papirsmæk og gemte en citron i lommen. Jeg duftede af sommer hele aftenen."
        ]
      },
      {
        id: 1,
        text: "Giv skaldyrsfadet kyssemund",
        pairs: [[2,5],[1,3]],
        examples: [
          "Jeg lagde rejer i en bue og satte en lille skønhedsplet af mayonnaise på overlæben.",
          "Jeg lagde to store chips med krumningen mod hinanden. Et par dråber citron gav publikum samme mund."
        ]
      },
      {
        id: 2,
        text: "Vind prisen for aftenens bedste dyp",
        pairs: [[3,5],[0,4]],
        examples: [
          "Jeg dyppede hele chippen på højkant i mayonnaisen og trak den op uden én dråbe på skjorten.",
          "Jeg bukkede dybt med handskerne på og lod den lange papirserviet glide hen over gulvet som et slæb."
        ]
      }
    ]
  },
  {
    theme: "fest",
    level: "cheeky",
    items: ["en hvid papirdug", "en pakke sikkerhedsnåle", "en klase vindruer", "laurbærblade", "en pose hårelastikker", "en flaske danskvand"],
    missions: [
      {
        id: 0,
        text: "Red din toga, før den falder",
        pairs: [[0,1],[2,4]],
        examples: [
          "Jeg fæstnede dugen med to nåle. Rom blev heller ikke bygget med én hånd på hoften.",
          "Jeg samlede stoffet med elastikker og hængte en drueklase på knuden som kejserligt segl."
        ]
      },
      {
        id: 1,
        text: "Byd den romerske gudinde til bords",
        pairs: [[2,5],[1,3]],
        examples: [
          "Jeg serverede druer i danskvand og kaldte det en meget ung mousserende vin.",
          "Jeg satte to laurbærblade på min skulder og udnævnte mig selv til hendes personlige tjener."
        ]
      },
      {
        id: 2,
        text: "Kron den mest afklædte kejser",
        pairs: [[3,4],[0,5]],
        examples: [
          "Jeg flettede en krans af laurbærblade og elastikker. Den var aftenens mest solide beklædningsdel.",
          "Jeg snoede en strimmel dug om flasken som et diadem. Da det sad, fik han både krone og bobler."
        ]
      }
    ]
  },
  {
    theme: "fest",
    level: "cheeky",
    items: ["et franskbrød", "en pakke træspyd", "en pose revet ost", "et glas perleløg", "en rød peberfrugt", "en dåse ananas"],
    missions: [
      {
        id: 0,
        text: "Indfør kyssebøder ved fonduen",
        pairs: [[0,1],[3,5]],
        examples: [
          "Jeg skar mit brød lige lovlig småt til spyddet. Min kæreste havde selv foreslået bøden.",
          "Perleløg og ananas på samme gaffel gav ét kys. Vi løb overraskende hurtigt tør for løg."
        ]
      },
      {
        id: 1,
        text: "Red en lang ostetråd over bordet",
        pairs: [[1,2],[0,4]],
        examples: [
          "Jeg drejede spyddet som en garnvinde. Hele posen havde åbenbart smeltet sig til én tråd.",
          "Jeg fangede tråden på brødet og dækkede hullet i min borddames mad med et rødt peberhjerte."
        ]
      },
      {
        id: 2,
        text: "Servér et frækt par i gryden",
        pairs: [[1,4],[2,3]],
        examples: [
          "Jeg skar to lange ben af peberfrugten og stak dem på spyd. De dansede cancan i osten.",
          "Jeg lagde to perleløg under et tæppe af revet ost og lod gæsterne gætte, hvem der puttede."
        ]
      }
    ]
  },
  {
    theme: "fest",
    level: "cheeky",
    items: ["en glimmertusch", "en rulle tape", "et ark klistermærker", "en pakke vådservietter", "en dåse ananasringe", "et lille lommespejl"],
    missions: [
      {
        id: 0,
        text: "Skjul det forkerte navn på din arm",
        pairs: [[0,2],[3,5]],
        examples: [
          "Jeg dækkede navnet med en hjertemærkat og skrev »ledig plads« med glimmer.",
          "Jeg brugte spejlet og en serviet til at rette »Lone« til »Lo«. Det blev til en samtale om vilde katte."
        ]
      },
      {
        id: 1,
        text: "Tilbyd en tatovering for én dans",
        pairs: [[1,5],[2,4]],
        examples: [
          "Jeg holdt spejlet, mens hun prøvede min diskrete tatovering af tape. Den var helt gennemsigtig.",
          "Hun valgte et gult klistermærke, og jeg tilbød en ægte ananasring med i prisen."
        ]
      },
      {
        id: 2,
        text: "Afslør festens glitrende dobbeltliv",
        pairs: [[0,3],[1,4]],
        examples: [
          "Jeg tørrede glimmernavnet af mit håndled og præsenterede mig igen. Om dagen hedder jeg faktisk Bente.",
          "Jeg tapede dåsens etiket over mit navneskilt. Mit kunstnernavn er »Sød i egen saft«."
        ]
      }
    ]
  },
  {
    theme: "fest",
    level: "cheeky",
    items: ["et par ørepropper", "en gul cykelvest", "et knæklys", "to papkrus", "en rulle malertape", "en tyk tusch"],
    missions: [
      {
        id: 0,
        text: "Få en date på lydløst diskotek",
        pairs: [[1,5],[2,3]],
        examples: [
          "Jeg skrev »Danser du med mig?« på vesten. Svaret kunne ses helt henne ved garderoben.",
          "Jeg gemte lyset i det ene krus. Han fandt det på første forsøg og vandt en sjæler."
        ]
      },
      {
        id: 1,
        text: "Vis, at du er på den frække kanal",
        pairs: [[1,2],[0,4]],
        examples: [
          "Jeg satte lyset i vestens lynlås og lod det synke ét hak ved hvert omkvæd.",
          "Jeg tapede propperne uden på mine høretelefoner som små horn. Nu kunne alle se, hvad jeg hørte."
        ]
      },
      {
        id: 2,
        text: "Advar din flirt om din sangstemme",
        pairs: [[0,3],[4,5]],
        examples: [
          "Jeg rakte hende et krus med ørepropper lige inden de høje toner.",
          "Jeg skrev »Undskyld på forhånd« på et stykke tape og satte det tværs over min mund."
        ]
      }
    ]
  },
  {
    theme: "fest",
    level: "cheeky",
    items: ["en pose saltkringler", "en pakke hvide snørebånd", "et blåternet viskestykke", "en flaske æblebrus", "en pose radiser", "to paptallerkener"],
    missions: [
      {
        id: 0,
        text: "Snør dig ind til oktoberfest",
        pairs: [[1,2],[0,1]],
        examples: [
          "Jeg trak snørebånd på kryds over viskestykket. Min barm fik sin egen lille biergarten.",
          "Jeg trak kringler på snøren i skjorten. Jo flere snacks jeg bød på, jo mere luft fik jeg."
        ]
      },
      {
        id: 1,
        text: "Giv en bayersk kærlighedsgave",
        pairs: [[0,4],[2,3]],
        examples: [
          "Jeg lagde et hjerte af kringler med en radise i midten. Det blev rødt, før jeg gjorde.",
          "Jeg svøbte æblebrusen i blå tern og overrakte den til hende, der fik mig til at boble."
        ]
      },
      {
        id: 2,
        text: "Slå takten til en fræk tyrolerpolka",
        pairs: [[3,5],[2,4]],
        examples: [
          "Jeg brugte flasken som mikrofon og to tallerkener som bækkener. Hofterne tog resten.",
          "Jeg bandt radiser i hvert hjørne af viskestykket og lod det svinge i takt med mit skørt."
        ]
      }
    ]
  },
  {
    theme: "fest",
    level: "cheeky",
    items: ["en pose pastasløjfer", "en perlehvid ballonsnor", "en rød læbestift", "en lille æske rosiner", "en pakke sugerør", "en sort serviet"],
    missions: [
      {
        id: 0,
        text: "Bliv festens farligste 20’er-dame",
        pairs: [[0,1],[2,5]],
        examples: [
          "Jeg trak pastasløjfer på snoren og lod min meget italienske perlekæde dingle til knæene.",
          "Jeg satte en sort serviet i håret og gav mig selv en mund så rød, at orkestret tabte takten."
        ]
      },
      {
        id: 1,
        text: "Gem et kys i jazzklubbens garderobe",
        pairs: [[2,3],[1,4]],
        examples: [
          "Jeg kyssede låget på rosinæsken og afleverede den som glemt hjerte under hans nummer.",
          "Jeg rullede en besked ind i et sugerør og bandt det om min flirts hatteæske. »Mød mig bag frakkerne.«"
        ]
      },
      {
        id: 2,
        text: "Sy en herresløjfe uden nål og tråd",
        pairs: [[4,5],[0,3]],
        examples: [
          "Jeg foldede en sort serviet om et sugerør og stak det gennem kraven som afstivning.",
          "Jeg satte pastasløjfer fast på skjorten med klistrede rosiner. Dansegulvet duftede af Italien."
        ]
      }
    ]
  },
  {
    theme: "fest",
    level: "cheeky",
    items: ["en pose pebernødder", "en blok papir", "en blyant", "et hvidt gavebånd", "en pakke misteltenpynt", "en æske chokolader"],
    missions: [
      {
        id: 0,
        text: "Flyt misteltenen hen til din flirt",
        pairs: [[3,4],[0,4]],
        examples: [
          "Jeg bandt en lang snor i pynten og trak december måneds bedste fangst hen over loftet.",
          "Jeg lagde et spor af pebernødder frem til grenen. Han foreslog selv at tage pynten med til sofaen."
        ]
      },
      {
        id: 1,
        text: "Indfør tidsbestilling til julekys",
        pairs: [[1,2],[2,5]],
        examples: [
          "Jeg tegnede en kalender med ti minutter mellem kyssene. Der skal også være tid til æbleskiver.",
          "Jeg skrev tider i chokoladelåget. Han valgte klokken otte med nougat."
        ]
      },
      {
        id: 2,
        text: "Send en diskret juleflirt på job",
        pairs: [[1,3],[0,5]],
        examples: [
          "Jeg rullede en seddel med »Glædelig jul« om et hvidt bånd. På bagsiden stod der »Kaffe i januar?«",
          "Jeg gemte en pebernød blandt de fine chokolader. Hun var den eneste, der kendte min interne nissekode."
        ]
      }
    ]
  },
  {
    theme: "fest",
    level: "cheeky",
    items: ["en flaske hindbærbrus", "en rulle klistermærker", "et sæt terninger", "en pose vingummilæber", "en dåse peanuts", "et lille målebæger"],
    missions: [
      {
        id: 0,
        text: "Vind en dyst i kyssekunst",
        pairs: [[2,3],[1,5]],
        examples: [
          "Vi slog om, hvem der kunne holde flest vingummilæber på næsen. Det var en meget nøgtern jury.",
          "Jeg klistrede et lille hjerte på bægeret for hvert luftkys, der ramte helt ned i bunden."
        ]
      },
      {
        id: 1,
        text: "Lad terningerne vælge din bordflirt",
        pairs: [[2,4],[1,2]],
        examples: [
          "Jeg gav hver plads et antal nødder og slog en sekser. Ved bord seks sad min egen kone.",
          "Jeg mærkede terningerne med initialer. Da to ens bogstaver landede øverst, rødmede vi begge."
        ]
      },
      {
        id: 2,
        text: "Skænk en smagsprøve på romantik",
        pairs: [[0,5],[0,3]],
        examples: [
          "Jeg målte præcis to fingerbredder hindbærbrus op. Mere kunne jeg ikke love på første date.",
          "Jeg lod to vingummimunde flyde rundt i det røde brus. Efter ti minutter hang de sammen."
        ]
      }
    ]
  },
  {
    theme: "fest",
    level: "cheeky",
    items: ["en rulle gavebånd", "en æske figenstænger", "en pose balloner", "en flaske alkoholfri cider", "en køkkenrulle", "en pose tørrede abrikoser"],
    missions: [
      {
        id: 0,
        text: "Giv en flyttekasse lidt sexappeal",
        pairs: [[0,2],[1,4]],
        examples: [
          "Jeg snørede et korset om kassen og satte to balloner bagpå. Den skulle jo bæres med begge hænder.",
          "Jeg rullede to figenstænger i papir som lange øjenvipper og gav kassen et dovent blik."
        ]
      },
      {
        id: 1,
        text: "Indvi jeres nye lejlighed med manér",
        pairs: [[0,3],[4,5]],
        examples: [
          "Vi klippede snoren til køkkenet og skålede for, at der faktisk var plads til os begge.",
          "Jeg satte abrikoser på et stykke køkkenrulle og indviede vores eneste hylde med en lille buffet."
        ]
      },
      {
        id: 2,
        text: "Hold en tale for husets frække par",
        pairs: [[1,2],[3,5]],
        examples: [
          "Jeg talte om modsætninger med en lang figenstang i den ene hånd og en rund ballon i den anden.",
          "Jeg løftede cideren for de to søde abrikoser, der havde fundet sammen i en svær tid med tørke."
        ]
      }
    ]
  },
  {
    theme: "hjemme",
    level: "cheeky",
    items: ["en rulle gavepapir", "en rød sløjfe", "en tom papæske", "en rulle tape", "en pose bomuldsvat", "en sort tusch"],
    missions: [
      {
        id: 0,
        text: "Beløn din robot for at finde trusser",
        pairs: [[0,1],[2,5]],
        examples: [
          "Jeg pakkede trusserne pænt ind med sløjfe. Den var jo den eneste i huset, der altid samlede dem op.",
          "Jeg satte en æske med »Dagens fangst« på ryggen af robotten og lagde mit fineste undertøj i."
        ]
      },
      {
        id: 1,
        text: "Skjul en fræk ridse i stuegulvet",
        pairs: [[0,3],[2,4]],
        examples: [
          "Jeg tapede et stykke papir hen over det hjerte, sengen havde tegnet i parketten.",
          "Jeg stillede en kasse med vat over mærket og sagde, at det var kattens nye penthouse."
        ]
      },
      {
        id: 2,
        text: "Send en kørende invitation til kys",
        pairs: [[1,5],[0,4]],
        examples: [
          "Jeg skrev »Kys chaufføren« på sløjfen og satte den på støvsugeren. Jeg havde fjernbetjeningen.",
          "Jeg rullede et hjerte af rødt papir, fyldte det med vat og sendte det med robotten ind under hans stol."
        ]
      }
    ]
  },
  {
    theme: "hjemme",
    level: "cheeky",
    items: ["en lommelygte", "en pose skumfiduser", "to fyrfadslys", "en pakke spillekort", "en pose salte mandler", "en lille radio"],
    missions: [
      {
        id: 0,
        text: "Gør strømsvigtet til en fræk aften",
        pairs: [[0,3],[2,5]],
        examples: [
          "Jeg lyste på hjerterne i kortspillet. Vi havde aftalt et kys for hvert rødt kort.",
          "Jeg fandt en sjæler på radioen og dækkede op med levende lys. Strømmen kom igen alt for tidligt."
        ]
      },
      {
        id: 1,
        text: "Få en romantisk skygge på væggen",
        pairs: [[0,1],[2,3]],
        examples: [
          "Jeg lod to skumfiduser mødes foran lygten. På væggen lignede det et meget langt filmkys.",
          "Jeg rejste hjerter konge og dame et stykke fra lysene, så skyggerne kunne holde i hånd."
        ]
      },
      {
        id: 2,
        text: "Find din kærestes mund i mørket",
        pairs: [[1,4],[4,5]],
        examples: [
          "Jeg fulgte lyden af salte mandler og rakte en sød skumfidus frem til samme adresse.",
          "Vi skruede ned for radioen. Så kunne jeg høre nøjagtig, hvor den næste mandel blev knust."
        ]
      }
    ]
  },
  {
    theme: "hjemme",
    level: "cheeky",
    items: ["en pakke tøjklemmer", "en engangsdug", "en rulle aluminiumsfolie", "en opvaskebørste", "en rød cykellygte", "et viskestykke"],
    missions: [
      {
        id: 0,
        text: "Giv dit morgenbad et scenetæppe",
        pairs: [[0,1],[2,5]],
        examples: [
          "Jeg klemte dugen op i døråbningen. Min kæreste havde købt billet til premieren på håndklædedansen.",
          "Jeg foldede en sølvstang omkring viskestykket. Det dækkede lige nok til en forpremiere."
        ]
      },
      {
        id: 1,
        text: "Hold koncert i brusekabinen",
        pairs: [[3,4],[2,3]],
        examples: [
          "Jeg sang i børsten og lod baglygten blinke uden for kabinen. Min nabo bad om en bedre trommeslager.",
          "Jeg svøbte skaftet i sølvpapir. Min blanke mikrofon havde opvaskegaranti."
        ]
      },
      {
        id: 2,
        text: "Vis, at der er plads til to i badet",
        pairs: [[0,4],[1,5]],
        examples: [
          "Jeg klemte baglygten på døren. Min kæreste ved, at fast lys betyder »kom ind med kaffe«.",
          "Jeg rullede dugen ud som løber og viftede med viskestykket, da jeg hørte hende i gangen."
        ]
      }
    ]
  },
  {
    theme: "hjemme",
    level: "cheeky",
    items: ["et indretningsblad", "en tommestok", "en rulle malertape", "en rød neglelak", "en mikrofiberklud", "en pose lakridsstænger"],
    missions: [
      {
        id: 0,
        text: "Del din badehylde med kæresten",
        pairs: [[1,2],[0,4]],
        examples: [
          "Jeg målte en hel hylde op med tape. Hun fik 58 centimeter mere end min sidste kæreste.",
          "Jeg pudsede spejlet og lagde bladet åbent på »Plads til to«. Han kom hjem med tre flyttekasser."
        ]
      },
      {
        id: 1,
        text: "Tegn en fræk plan for soveværelset",
        pairs: [[0,5],[1,3]],
        examples: [
          "Jeg lagde lakridsstænger på bladets plantegning. Nu gik der en direkte rute fra døren til puderne.",
          "Jeg tegnede to små røde krydser præcis en kysseafstand fra hinanden på min tommestok."
        ]
      },
      {
        id: 2,
        text: "Dæk over kys på det nymalede skab",
        pairs: [[2,4],[0,3]],
        examples: [
          "Jeg tørrede læberne af med kluden og lagde et stykke malertape hen over de sidste spor.",
          "Jeg fandt en side om prikkede låger i bladet og satte små prikker med lak oven på kysset."
        ]
      }
    ]
  },
  {
    theme: "hjemme",
    level: "cheeky",
    items: ["en pose røde elastikker", "tre plastikposer", "en lommekalender", "en nylonstrømpe", "to bagagemærker", "en tusch"],
    missions: [
      {
        id: 0,
        text: "Sæt jeres undertøj på turnus",
        pairs: [[2,5],[0,1]],
        examples: [
          "Jeg noterede striber mandag og blonder fredag. Min kæreste forhandlede sig til en ekstra fredag.",
          "Jeg sorterede ugens sæt i tre poser. Røde elastikker betød, at jeg også forventede pæne sokker til."
        ]
      },
      {
        id: 1,
        text: "Pak den frække weekends taske",
        pairs: [[3,4],[1,5]],
        examples: [
          "Jeg satte en mærkat med »Aftenkjole« på strømpen. Resten af tøjet var hans overraskelse.",
          "Jeg skrev »Fredag«, »lørdag« og »hvis vi bliver« på poserne og håbede især på den sidste."
        ]
      },
      {
        id: 2,
        text: "Gem datoen for et hemmeligt gensyn",
        pairs: [[0,2],[4,5]],
        examples: [
          "Jeg lagde en rød elastik om den rette uge i kalenderen. Han ved godt, hvad den farve betyder.",
          "Jeg skrev datoen bag på et bagagemærke og lod det stikke ud af lommen på hans taske."
        ]
      }
    ]
  },
  {
    theme: "hjemme",
    level: "cheeky",
    items: ["to hvide T-shirts", "en avis", "en pakke elastikker", "en chokoladebar", "en sprittusch", "en rulle bagepapir"],
    missions: [
      {
        id: 0,
        text: "Genfind din flirt i dynebetrækket",
        pairs: [[1,5],[2,3]],
        examples: [
          "Jeg råbte gennem røret fra bagepapiret og raslede med sportssektionen. Stillingen kom straks fra den anden ende.",
          "Jeg fastgjorde en chokoladebar til åbningen med elastikker. Tre sekunder senere var han ude."
        ]
      },
      {
        id: 1,
        text: "Stop nattens store pudetyveri",
        pairs: [[0,4],[0,1]],
        examples: [
          "Jeg skrev »Din« og »Også din, åbenbart« på to T-shirts og trak én over hver pude. Det hjalp én nat.",
          "Jeg trak en T-shirt over puden og fyldte aviser ind under den. Nu kan jeg høre tyveriet."
        ]
      },
      {
        id: 2,
        text: "Bestil en flirtende vækning",
        pairs: [[3,4],[2,5]],
        examples: [
          "Jeg skrev »Kys mig kl. 7« på chokoladen ved hendes pude. Den første vækning kom kvart i seks.",
          "Jeg bandt et brev om rullen med en elastik og lod den trille hen til hans vækkeur."
        ]
      }
    ]
  },
  {
    theme: "hjemme",
    level: "cheeky",
    items: ["en frossen pizza", "en tube tomatpuré", "tørret oregano", "to små stearinlys", "en pose mel", "et stykke mozzarella"],
    missions: [
      {
        id: 0,
        text: "Påstå, du har æltet hele aftenen",
        pairs: [[0,4],[2,5]],
        examples: [
          "Jeg duppede mel i ansigtet og gemte pizzakassen. Hun bad mig forklare den stive firkant i fryseren.",
          "Jeg rev mozzarella med fingrene og dryssede oregano i håret. En kok skal kunne duftes."
        ]
      },
      {
        id: 1,
        text: "Skriv en fræk besked med ost",
        pairs: [[1,5],[0,5]],
        examples: [
          "Jeg skrev »Smelt for mig« med tynde ostestrimler på en rød bund. Den tog det meget bogstaveligt.",
          "Jeg lagde ekstra ost på frysepizzaen som et par læber. Varmen forvandlede dem til en invitation til tungekys."
        ]
      },
      {
        id: 2,
        text: "Åbn et italiensk spisested for to",
        pairs: [[2,3],[1,4]],
        examples: [
          "To lys og lidt oregano i en underkop var nok til at forvandle min entré til Napoli.",
          "Jeg blandede mel og vand til bordskilte og skrev vores navne med tomatpuré. Der var kun én reservation."
        ]
      }
    ]
  },
  {
    theme: "hjemme",
    level: "cheeky",
    items: ["en flaske appelsinjuice", "en køleskabsmagnet", "en pakke smør", "et rødt æble", "en notesblok", "en pakke vindruer"],
    missions: [
      {
        id: 0,
        text: "Find en mage til den sidste frugt",
        pairs: [[2,3],[0,5]],
        examples: [
          "Jeg skar et hjerte af smørret og satte det på mit ensomme æble. Første par i køkkenet.",
          "Jeg sænkede den sidste grønne drue ned i juicen og bød hende på husets eneste ledige svømmer."
        ]
      },
      {
        id: 1,
        text: "Læg op til en natlig køkkendate",
        pairs: [[1,4],[0,3]],
        examples: [
          "Jeg hængte en seddel op på køleskabet. »Mød mig ved lyset klokken ét, dresscode badekåbe.«",
          "Jeg stillede to glas juice og ét æble frem. Vi havde aftalt at mødes og dele noget forbuden frugt."
        ]
      },
      {
        id: 2,
        text: "Hæv huslejen med et kys",
        pairs: [[2,4],[1,5]],
        examples: [
          "Jeg lagde regningen på smørret. Fra nu af kostede min side af dobbeltsengen ét kys mere om måneden.",
          "Jeg satte en klase fast med magneten. Det var min måde at sige, at afgiften nu kom i små bidder."
        ]
      }
    ]
  },
  {
    theme: "hjemme",
    level: "cheeky",
    items: ["en plade mørk chokolade", "en dåse flødeskum", "en appelsin", "en pose skumfiduser", "en pakke havrekiks", "en dåse kakao"],
    missions: [
      {
        id: 0,
        text: "Skyd skylden for kysset på kakaoen",
        pairs: [[1,5],[0,5]],
        examples: [
          "Jeg viste ham skægget af skum på min kakao. Jeg havde jo bare brug for hjælp til overskægget.",
          "Jeg lagde et stykke chokolade på kanten af hendes kakao. Vi gik begge efter det samme hjørne."
        ]
      },
      {
        id: 1,
        text: "Byg et spiseligt kærestebad",
        pairs: [[3,4],[1,2]],
        examples: [
          "Jeg lagde to skumfiduser i en lille balje af havrekiks og gav dem fri resten af dagen.",
          "Jeg satte to appelsinbåde op ad kanten og dækkede dem anstændigt med skum til hagen."
        ]
      },
      {
        id: 2,
        text: "Få to travle munde til at mødes",
        pairs: [[0,2],[1,3]],
        examples: [
          "Jeg dyppede begge ender af en appelsinskive i chokolade. Ingen ville vente på sin tur.",
          "Vi spiste skummet fra hver sin side af en stor skumfidus. Så slap afstanden op."
        ]
      }
    ]
  },
  {
    theme: "hjemme",
    level: "cheeky",
    items: ["en rulle hvidt papir", "en pose tørrede ærter", "en sort tusch", "to tomme papkrus", "en tepose", "en pakke chokolademønter"],
    missions: [
      {
        id: 0,
        text: "Forhandl en højere kysseprocent",
        pairs: [[0,2],[1,5]],
        examples: [
          "Jeg tegnede vores kyssekurve. Hun spurgte straks, hvorfor søndage ikke gav dobbelt.",
          "Jeg lagde en ært for hvert kys og en guldmønt for hvert langt. Der var plads til investeringer."
        ]
      },
      {
        id: 1,
        text: "Opkræv gebyr for kolde fødder",
        pairs: [[3,5],[0,4]],
        examples: [
          "Jeg stillede et krus med guldmønter ved hver sengekant. En mønt pr. iskold tå.",
          "Jeg farvede regningen med te, så den lignede en gammel bestemmelse i husordenen."
        ]
      },
      {
        id: 2,
        text: "Lav et hemmeligt regnskab for to",
        pairs: [[1,3],[2,4]],
        examples: [
          "Jeg lagde en ært i mit krus, når hun flirtede, og en i hendes, når jeg rødmede. Det gik lige op.",
          "Jeg skrev det endelige resultat på tebrevets mærkat. Et varmt regnskab med kort trækketid."
        ]
      }
    ]
  },
  {
    theme: "hjemme",
    level: "cheeky",
    items: ["en opvaskebørste", "en rød karklud", "en lille flaske opvaskemiddel", "et par gummihandsker", "en pakke balloner", "to sugerør"],
    missions: [
      {
        id: 0,
        text: "Lav en fræk reklame for skum",
        pairs: [[0,2],[3,4]],
        examples: [
          "Jeg sang »Du gør mig helt blød« i børsten, mens sæben løb ned ad flasken i nærbillede.",
          "Jeg trak gule handsker over de to balloner og bad dem bifalde mine blanke tallerkener."
        ]
      },
      {
        id: 1,
        text: "Invitér på et boblebad for hænder",
        pairs: [[2,5],[1,3]],
        examples: [
          "Jeg pustede et helt skydække af sæbebobler gennem sugerøret, før hun stak fingerspidserne i.",
          "Jeg anrettede handskerne på en rød klud som to badekåber i miniature. Puha, sikke en spa."
        ]
      },
      {
        id: 2,
        text: "Flirt hen over opvaskestativet",
        pairs: [[0,1],[4,5]],
        examples: [
          "Jeg gav børsten en rød kjole og lod den bukke for ham, der havde taget gryderne.",
          "Jeg stak et sugerør i hver ballonknude som flagstang og hev både rødt og grønt frem. Hun valgte grønt."
        ]
      }
    ]
  },
  {
    theme: "hjemme",
    level: "cheeky",
    items: ["en rulle toiletpapir", "et blomsterblad", "en pakke tebreve", "to syrlige æbler", "en pose sukker", "en blyant"],
    missions: [
      {
        id: 0,
        text: "Skriv en fræk klumme til din sambo",
        pairs: [[0,5],[1,5]],
        examples: [
          "Jeg skrev én linje på hvert ark. Han blev hængende på badeværelset til sidste afsnit.",
          "Jeg skrev mine bedste scorereplikker i kanten af »Sådan får du gang i forårsløgene«."
        ]
      },
      {
        id: 1,
        text: "Lad som om du læser dit horoskop",
        pairs: [[1,2],[3,4]],
        examples: [
          "Jeg slog op på månedens blomst og lod tebladene bekræfte, at jeg var klar til at springe ud.",
          "Jeg delte et æble og strøede sukker på min halvdel. Min fremtid så lidt sødere ud end hendes."
        ]
      },
      {
        id: 2,
        text: "Opfind en morgengave efter ét kys",
        pairs: [[2,3],[0,4]],
        examples: [
          "Jeg bød på varm æblete med friske både og en tale om vores fire lykkelige minutter sammen.",
          "Jeg foldede papir til en lille pose og fyldte den med sukker. Han fik præcis, hvad han havde kaldt mig."
        ]
      }
    ]
  },
  {
    theme: "ude",
    level: "wild",
    items: ["en blyant", "en pose rosiner", "en lille blok", "to håndvarmere", "en sort tusch", "en papirdug"],
    missions: [
      {
        id: 0,
        text: "Bed om større papir til din pik",
        pairs: [[2,5],[0,4]],
        examples: [
          "Jeg gav krokilæreren blokken retur og rullede papirdugen ud i fuld længde.",
          "Jeg viste længden med blyanten og præciserede tykkelsen med den brede tusch."
        ]
      },
      {
        id: 1,
        text: "Stå nøgenmodel i en iskold hal",
        pairs: [[1,3],[3,5]],
        examples: [
          "Én varmer i hver hånd og rosiner til at vise, hvordan jeg så ud før pausen.",
          "Jeg svøbte mig i dugen og gav begge varmere til den del, der havde trukket sig fra kurset."
        ]
      },
      {
        id: 2,
        text: "Tegn din røv uden at vende dig",
        pairs: [[0,2],[1,5]],
        examples: [
          "Jeg sad på blokken og tegnede langs kanten, så langt armen rakte.",
          "Jeg fordelte rosiner på dugen, satte mig og talte de overlevende."
        ]
      }
    ]
  },
  {
    theme: "ude",
    level: "wild",
    items: ["en rulle gul tape", "en sprittusch", "et par arbejdshandsker", "en orange sodavand", "en avis", "to røde pølser"],
    missions: [
      {
        id: 0,
        text: "Afspær et akut håndværkertilbud",
        pairs: [[0,1],[2,4]],
        examples: [
          "Jeg skrev »Nyligt fraskilt« på tapen og slog den om mit eget stillads.",
          "Jeg tog handskerne på og stillede mig ved siden af min egen kontaktannonce."
        ]
      },
      {
        id: 1,
        text: "Advar om blottede rør i herrelogen",
        pairs: [[0,5],[1,3]],
        examples: [
          "Jeg satte pølserne i kryds med gul tape på døren til vores private omklædning.",
          "Jeg skrev »Slut på arbejdstøjet« på flasken og brugte den som advarselskegle."
        ]
      },
      {
        id: 2,
        text: "Tag et frækt foto til fagbladet",
        pairs: [[2,3],[4,5]],
        examples: [
          "Jeg poserede kun i handsker med en strategisk placeret appelsinvand.",
          "To pølser stak ud af avisen under overskriften »Pres på byggeriet«."
        ]
      }
    ]
  },
  {
    theme: "ude",
    level: "wild",
    items: ["en proteinbar", "en pakke plaster", "en rød saft", "en sportssok", "en kuglepen", "et fitnessblad"],
    missions: [
      {
        id: 0,
        text: "Forklar blodet på spinningcyklen",
        pairs: [[1,2],[2,3]],
        examples: [
          "Jeg stod med plaster på tomlen og åben saft i hånden, så de havde to teorier.",
          "Jeg tørrede sadlen med sokken og viste dem min utætte safteflaske."
        ]
      },
      {
        id: 1,
        text: "Dæmp dine sexlyde i fitness",
        pairs: [[0,5],[3,4]],
        examples: [
          "Jeg lagde baren på bladets side om åndedræt og holdt en meget lang læsepause.",
          "Jeg skrev »Træk vejret, Bente« på sokken, som var det eneste, jeg kunne se under planken."
        ]
      },
      {
        id: 2,
        text: "Skjul en brystvorte på holdfotoet",
        pairs: [[0,1],[4,5]],
        examples: [
          "Jeg satte proteinbaren fast på trøjen med plaster og kaldte det et sponsorat.",
          "Jeg skrev mit navn på bladet og holdt det op som et meget stort navneskilt."
        ]
      }
    ]
  },
  {
    theme: "ude",
    level: "wild",
    items: ["en pose nødder", "små kuverter", "en rulle etiketter", "en agurk", "et bæger skyr", "en kuglepen"],
    missions: [
      {
        id: 0,
        text: "Sælg sæd på erhvervsmessen",
        pairs: [[2,4],[0,1]],
        examples: [
          "Jeg satte et skilt med »Små portioner, stor fremtid« på skyrbægeret.",
          "Ingen ville have en smagsprøve, før jeg viste dem, at kuverterne kun indeholdt nødder."
        ]
      },
      {
        id: 1,
        text: "Uddel visitkort til din pik",
        pairs: [[3,5],[1,2]],
        examples: [
          "Jeg skrev direkte på agurken, for mit mellemnavn kræver plads.",
          "På hver kuvert sad et mærke med »Ring efter klokken seks, så er jeg oppe«."
        ]
      },
      {
        id: 2,
        text: "Mål interessen for dine nosser",
        pairs: [[0,5],[1,4]],
        examples: [
          "Jeg satte en streg på posen, hver gang nogen bad om at se indholdet.",
          "Jeg delte kuverter ud til hemmelig afstemning og brugte det tomme bæger som stemmeurne."
        ]
      }
    ]
  },
  {
    theme: "ude",
    level: "wild",
    items: ["et sæt høretelefoner", "en pose flæskesvær", "en cola", "en dåse makrel", "en blyant", "en lokalavis"],
    missions: [
      {
        id: 0,
        text: "Ring til lokalradioen under sex",
        pairs: [[0,4],[0,5]],
        examples: [
          "Øretelefonerne holdt hænderne fri, og med blyanten satte jeg kryds ved vores ønskesang.",
          "Vi delte øretelefonerne og slog nummeret op under »Hvad sker der i byen?«."
        ]
      },
      {
        id: 1,
        text: "Vind radioens frækkeste bøvs",
        pairs: [[1,2],[2,5]],
        examples: [
          "Cola til tilløbet og svær til det lille knas på vej ud.",
          "Jeg drak colaen og bøvsede forsiden af lokalavisen direkte til redaktøren."
        ]
      },
      {
        id: 2,
        text: "Lav lyden af et vådt tungekys",
        pairs: [[1,3],[3,4]],
        examples: [
          "Jeg dyppede et svær i tomatsovsen og slap det langsomt inde foran mikrofonen.",
          "Jeg rørte i makrellen med blyanten og fik straks en anmodning om en dedikation."
        ]
      }
    ]
  },
  {
    theme: "ude",
    level: "wild",
    items: ["en tandbørste", "en blå kuglepen", "et postkort", "en lille shampoo", "en dåse ananas", "en pakke lommetørklæder"],
    missions: [
      {
        id: 0,
        text: "Find værelset fra nattens trekant",
        pairs: [[1,2],[0,3]],
        examples: [
          "Vi skrev hvert vores bud på kortet, og alle tre havde sovet på forskellige etager.",
          "Vi spurgte efter det værelse, hvor to havde glemt tandbørsten og én sin skælshampoo."
        ]
      },
      {
        id: 1,
        text: "Send dit knald en sur anmeldelse",
        pairs: [[1,5],[2,4]],
        examples: [
          "Jeg skrev »Fin udsigt, elendig betjening« på et lommetørklæde og tørrede en tåre væk.",
          "Jeg sendte et postkort med en flad ananasring som symbol på madrassens tilstand."
        ]
      },
      {
        id: 2,
        text: "Genopfyld swingerfestens minibar",
        pairs: [[3,4],[0,5]],
        examples: [
          "Jeg fyldte hylden med en tropisk anretning af dåsefrugt og kokosshampoo.",
          "Efter tolv drinks var vi løbet tør for penge, så nu har hotellet en minibar med personlig pleje."
        ]
      }
    ]
  },
  {
    theme: "ude",
    level: "wild",
    items: ["to citroner", "en rød slikkepind", "et billigt halstørklæde", "en pose saltstænger", "en sort tusch", "et æble"],
    missions: [
      {
        id: 0,
        text: "Træn et frækt stød på billardbaren",
        pairs: [[0,3],[1,5]],
        examples: [
          "Jeg lagde kuglerne tæt og knækkede fire spiselige køer, før jeg kom imellem.",
          "Jeg satte slikkepinden mod æblet og øvede mit »hov, den smuttede« i spejlet."
        ]
      },
      {
        id: 1,
        text: "Forklæd pik og kugler som billard",
        pairs: [[0,4],[2,3]],
        examples: [
          "Jeg skrev seks og ni på citronerne og lagde dem præcis dér på bukserne, hvor de manglede.",
          "Jeg rullede tørklædet om saltstængerne og lod spidsen af køen titte frem fra skødet."
        ]
      },
      {
        id: 2,
        text: "Fri til din eks på bord nummer otte",
        pairs: [[4,5],[1,2]],
        examples: [
          "Jeg tegnede en sort otter på æblet og skar det i en ring med lidt for meget frugtkød.",
          "Jeg gik på knæ på tørklædet og tilbød en rubin, der smagte af hindbær."
        ]
      }
    ]
  },
  {
    theme: "ude",
    level: "wild",
    items: ["en flaske vand", "en pose lakrids", "en pakke lommetørklæder", "et fitnessblad", "en køleskabsmagnet", "et postkort"],
    missions: [
      {
        id: 0,
        text: "Omdøb en yogastilling til en sexleg",
        pairs: [[1,3],[4,5]],
        examples: [
          "Jeg lagde lakridssnører i to løkker over billedet og døbte den »Den villige kringle«.",
          "Jeg hængte kortet med Himmelbjerget op som illustration til »Den bestegne dansker«."
        ]
      },
      {
        id: 1,
        text: "Undskyld din svedpøl til nøgenyoga",
        pairs: [[0,2],[2,5]],
        examples: [
          "Jeg tørrede op og tilbød at fylde vandflasken igen, hvis gulvet stadig var tørstigt.",
          "Jeg vedlagde et tørt lommetørklæde og skrev »Undskyld min indre Vesterhavskyst« på kortet."
        ]
      },
      {
        id: 2,
        text: "Slip for at stritte med røven",
        pairs: [[0,3],[1,4]],
        examples: [
          "Jeg lagde flasken på billedet af øvelsen og kaldte det en ekstra lang vandpause.",
          "Jeg udlovede lakrids og en souvenir til den, der frivilligt ville stå for min del af månen."
        ]
      }
    ]
  },
  {
    theme: "ude",
    level: "wild",
    items: ["en notesbog", "en pose mel", "en pakke tyggegummi", "et par solbriller", "en engangsskraber", "en sort kaffe"],
    missions: [
      {
        id: 0,
        text: "Forklar din pornokarriere til HR",
        pairs: [[0,5],[3,4]],
        examples: [
          "Over kaffen åbnede jeg bogen på kapitlet om mine mange års erfaring med kundetilfredshed.",
          "Jeg tog brillerne af og viste skraberen fra min sidste film, »Glat ansøger søger fast stilling«."
        ]
      },
      {
        id: 1,
        text: "Bluf dig til jobbet som nøgenbager",
        pairs: [[1,4],[0,1]],
        examples: [
          "Jeg troppede op med mel og skraber og sagde, at jeg var klar til at holde hårene ude af dejen.",
          "Jeg slog op på min opskrift på nøgne boller og dryssede mel på siderne for troværdighedens skyld."
        ]
      },
      {
        id: 2,
        text: "Skjul morgenens tungekys med chefen",
        pairs: [[2,3],[2,5]],
        examples: [
          "Brillerne skjulte blikket, og vi tyggede begge to demonstrativt i hver sin ende af gangen.",
          "Jeg tog kaffen uden sukker og tyggede, til min mund igen duftede af mandagsmøde."
        ]
      }
    ]
  },
  {
    theme: "ude",
    level: "wild",
    items: ["to kanelgifler", "en pakke smør", "en ternet blok", "en blyant", "en pose vingummi", "et papkrus"],
    missions: [
      {
        id: 0,
        text: "Tegn din drømmemand på sædbanken",
        pairs: [[2,3],[0,4]],
        examples: [
          "Jeg gav ham et tern pr. centimeter og måtte bede om en blok mere til hans følsomhed.",
          "Jeg lagde hans omrids med vingummi og brugte begge gifler dér, hvor krøllerne skulle være."
        ]
      },
      {
        id: 1,
        text: "Skriv en salgstale for dine gener",
        pairs: [[3,4],[1,2]],
        examples: [
          "Jeg skrev på posen, at familiens stramme bagdele skyldes mange års tyggearbejde.",
          "Jeg tegnede stamtræet i blokken og lod smørret illustrere, hvor let vi smelter for hinanden."
        ]
      },
      {
        id: 2,
        text: "Hold en afskedsfest for din sæd",
        pairs: [[0,5],[1,5]],
        examples: [
          "Jeg hævede kruset og delte giflerne med den eneste anden gæst, min højre hånd.",
          "Jeg smurte kanten på festens skål og lod mit papkrus holde talen »God vind til alle svømmere«."
        ]
      }
    ]
  },
  {
    theme: "ude",
    level: "wild",
    items: ["en dåse kiks", "en hængelås", "en tusch", "en lille lygte", "en rulle tape", "en pose salte fisk"],
    missions: [
      {
        id: 0,
        text: "Opfind et escape room for liderlige",
        pairs: [[1,2],[3,4]],
        examples: [
          "Jeg skrev »Hvor mange knald i juli?« på låsen og håbede, at begge huskede samme tal.",
          "Jeg tapede lygten fast under sengen, hvor de næste spor lå mellem to glemte sokker."
        ]
      },
      {
        id: 1,
        text: "Gem en kode i et frækt natmåltid",
        pairs: [[0,2],[3,5]],
        examples: [
          "Jeg skrev »Stilling nr. 69« under låget. De gættede koden før den sidste kiks.",
          "I lygtens skær stavede fiskene til PIK, bortset fra det I, min makker allerede havde spist."
        ]
      },
      {
        id: 2,
        text: "Lås jeres kyskhedsløfte inde",
        pairs: [[1,4],[0,5]],
        examples: [
          "Jeg samlede æsken med tape og låste den, så vi først kunne bryde løftet efter midnat.",
          "Jeg gemte papiret i kiksedåsen og lagde salte fisk ovenpå som et meget effektivt kysseværn."
        ]
      }
    ]
  },
  {
    theme: "ude",
    level: "wild",
    items: ["en pose røde æbler", "en avis", "en pakke gær", "en pakke smør", "et fint gavebånd", "en blå kuglepen"],
    missions: [
      {
        id: 0,
        text: "Fri til din eks ved pantautomaten",
        pairs: [[0,4],[1,5]],
        examples: [
          "Jeg bandt et bånd om æblet og tilbød endnu en bid af det, vi engang havde.",
          "På bagsiden af avisen skrev jeg »Skal vi også give os selv en tur til?«."
        ]
      },
      {
        id: 1,
        text: "Bortforklar gæren i underbukserne",
        pairs: [[2,3],[1,2]],
        examples: [
          "Jeg viste smørret og forklarede, at det var indkøbsposen, der var revnet, da jeg satte mig.",
          "Jeg pegede på avisens opskrift om hævning et lunt sted og indrømmede, at jeg var ny i køkkenet."
        ]
      },
      {
        id: 2,
        text: "Vis indkøbslisten fra et sexretreat",
        pairs: [[0,5],[3,4]],
        examples: [
          "Jeg skrev »to om dagen« på æbleposen og måtte understrege, at det gjaldt frugt.",
          "Jeg bandt listen fast til smørret, så folk forstod, at der altså også var morgenmad."
        ]
      }
    ]
  },
  {
    theme: "ude",
    level: "wild",
    items: ["en lille notesblok", "en pose fuglefrø", "en karton æg", "en rød pølse", "et madblad", "en blyant"],
    missions: [
      {
        id: 0,
        text: "Lær dit knald om fugle og bier",
        pairs: [[1,2],[4,5]],
        examples: [
          "Jeg begyndte med et æg og en håndfuld frø, men hun bad mig springe direkte til parringen.",
          "Jeg tegnede to små vinger på en grillkylling i bladet og kaldte det erotisk naturformidling."
        ]
      },
      {
        id: 1,
        text: "Få din pik med i fuglebogen",
        pairs: [[0,3],[3,5]],
        examples: [
          "På blokken tegnede jeg pølsen i naturlig størrelse under overskriften »Sjælden spætte«.",
          "Jeg tegnede et næb på pølsen og sendte redaktionen et foto af den rødhovedede morgenfugl."
        ]
      },
      {
        id: 2,
        text: "Kår ornitologernes flotteste æg",
        pairs: [[0,2],[1,4]],
        examples: [
          "Vi gav seks æg fra bakken karakterer i blokken, før herrerne opdagede, at de kunne beholde bukserne på.",
          "Jeg brugte frø som stemmer og talte dem op på bladets midterside med de flotte rugbrødsmadder."
        ]
      }
    ]
  },
  {
    theme: "hjemme",
    level: "wild",
    items: ["en flaske skyllemiddel", "en vaskepose", "en pose vingummibamser", "en tube håndcreme", "et par sokker", "en hvid tusch"],
    missions: [
      {
        id: 0,
        text: "Befri en g-streng fra fars skjorte",
        pairs: [[0,1],[4,5]],
        examples: [
          "Jeg skilte parret ad og gav trusserne både egen vaskepose og lidt lavendel til at komme videre på.",
          "Jeg fiskede dem ud med en sok på hånden og skrev »Kun sokker« på min fars vasketøjskurv."
        ]
      },
      {
        id: 1,
        text: "Lav et orgie i vaskemaskinen",
        pairs: [[1,2],[0,4]],
        examples: [
          "Jeg samlede bamserne i netposen, så ingen små gule deltagere blev væk i gummilisten.",
          "To forelskede sokker og en hætte med duft af forår fik deres helt egen tur på uldprogrammet."
        ]
      },
      {
        id: 2,
        text: "Giv onanisokken sin egen adresse",
        pairs: [[1,5],[3,4]],
        examples: [
          "Jeg skrev »Højre hånd, anden sal« på vaskeposen og hængte den i bryggerset.",
          "Jeg lod sokken flytte ind ved siden af cremen, så de kunne spare turen frem og tilbage."
        ]
      }
    ]
  },
  {
    theme: "hjemme",
    level: "wild",
    items: ["en sæbe", "en pose havregryn", "to tandbørster", "en rulle køkkenfilm", "en frysepose", "en blå sodavand"],
    missions: [
      {
        id: 0,
        text: "Gem et aftryk af dit bryst i badet",
        pairs: [[0,3],[1,4]],
        examples: [
          "Jeg trykkede brystet i den bløde sæbe og pakkede mesterværket ind som et levn fra oldtiden.",
          "Jeg fyldte posen med fugtige gryn og pressede forsigtigt en lille havregrøft i midten."
        ]
      },
      {
        id: 1,
        text: "Lav et nøgenbad for tandbørsterne",
        pairs: [[2,5],[2,3]],
        examples: [
          "Jeg hældte blå sodavand i glasset og lod dem hoppe i uden rejseetui.",
          "Jeg spændte filmen ud over vasken som hængekøje til to afklædte børster."
        ]
      },
      {
        id: 2,
        text: "Sælg dit brugte badevand",
        pairs: [[4,5],[0,1]],
        examples: [
          "Jeg hældte en dråbe blå farve fra sodavanden i posen og døbte den »Rivieraen, bagfra«.",
          "Sæbe og lidt havre i vandet fordoblede prisen på min personlige spaoplevelse."
        ]
      }
    ]
  },
  {
    theme: "hjemme",
    level: "wild",
    items: ["en rulle alufolie", "en agurk", "et madblad", "en dåse sardiner", "et salathoved", "et par gummihandsker"],
    missions: [
      {
        id: 0,
        text: "Forklar en agurk i natbordsskuffen",
        pairs: [[1,2],[1,4]],
        examples: [
          "Jeg lagde bladet åbent ved opskriften på agurkevand og sagde, jeg læste på sengen.",
          "Jeg flyttede salaten derind og kaldte skuffen for min nye grøntsagsskuffe."
        ]
      },
      {
        id: 1,
        text: "Lav en pornofilm for pescetarer",
        pairs: [[0,3],[3,4]],
        examples: [
          "Jeg foldede en dobbeltseng i sølv til de to sardiner, der allerede lå meget tæt.",
          "Jeg lagde sardinerne på sprød salat og kaldte scenen »Våd i det grønne«."
        ]
      },
      {
        id: 2,
        text: "Spil gynækolog på en hovedsalat",
        pairs: [[4,5],[0,2]],
        examples: [
          "Jeg tog handskerne på og bad hovedsalaten slappe af i de yderste blade.",
          "Jeg rullede en lille lampe af folie og slog op under »Sådan kommer du ind til hjertet«."
        ]
      }
    ]
  },
  {
    theme: "hjemme",
    level: "wild",
    items: ["et par ørepropper", "en papirtallerken", "en pakke servietter", "en tyk tusch", "en pose chips", "et gavekort"],
    missions: [
      {
        id: 0,
        text: "Lav et dørskilt om igangværende sex",
        pairs: [[1,3],[0,5]],
        examples: [
          "Jeg skrev »Bank kun på, hvis du vil afløse« på tallerkenen og hængte den indvendigt for en sikkerheds skyld.",
          "Vi klemte ørepropperne fast på et kort med »Undskyld, vi tester madrassen igen«."
        ]
      },
      {
        id: 1,
        text: "Bestil en skilsmisse til levering",
        pairs: [[2,5],[3,4]],
        examples: [
          "Jeg pakkede kortet ind i en serviet med ordene »Til et måltid for én«.",
          "Jeg skrev »Du kan beholde resten« på chipsposen og sendte den sammen med nøglerne."
        ]
      },
      {
        id: 2,
        text: "Del ét toilet efter en stærk chili",
        pairs: [[0,2],[1,4]],
        examples: [
          "Jeg gav hende servietterne og satte propper i ørene i god tid, før hun overtog tronen.",
          "Vi trak chips på en tallerken, og den med det mest brændte eksemplar fik lov at gå først."
        ]
      }
    ]
  },
  {
    theme: "hjemme",
    level: "wild",
    items: ["sovsekulør", "et glas sennep", "en pakke køkkenrulle", "en rulle snor", "en lille dåse majs", "en pakke rugbrød"],
    missions: [
      {
        id: 0,
        text: "Forfalsk en lort til VVS-manden",
        pairs: [[0,5],[1,4]],
        examples: [
          "Jeg æltede rugbrødet med kulør og lagde min model på et fad mærket »faktisk størrelse«.",
          "Jeg rørte sennep og majs sammen, og så tilbød han selv at nøjes med min mundtlige forklaring."
        ]
      },
      {
        id: 1,
        text: "Mål længden på familiens rekordlort",
        pairs: [[2,3],[3,5]],
        examples: [
          "Jeg spændte snoren fra ende til anden og talte efter i ark, for vi ejer ingen tommestok.",
          "Jeg lagde snoren på rugbrødet og kunne med stolthed meddele, at rekorden var halvanden pakke."
        ]
      },
      {
        id: 2,
        text: "Afslør nattens toiletbandit",
        pairs: [[0,2],[4,5]],
        examples: [
          "Jeg tegnede et signalement med kulør på køkkenrullen og efterlyste en brun sag på flugt.",
          "Jeg satte majs og rugbrød på bordet og spurgte, hvem der havde spist præcis den kombination i går."
        ]
      }
    ]
  },
  {
    theme: "hjemme",
    level: "wild",
    items: ["en termokop", "en terning", "en pose bolcher", "en kuglepen", "en blok", "en pose havsalt"],
    missions: [
      {
        id: 0,
        text: "Hold familieråd om din sugardaddy",
        pairs: [[3,4],[0,2]],
        examples: [
          "Jeg tegnede et stamtræ med en stiplet linje til ham, der betaler min husleje.",
          "Jeg satte en kop kaffe og bolcher frem, så de kunne hilse på manden bag alt det søde."
        ]
      },
      {
        id: 1,
        text: "Fordel mors samling af frække film",
        pairs: [[1,4],[2,3]],
        examples: [
          "Vi slog om titlerne og skrev alle ned, der frivilligt ville overtage serien om vinduespudseren.",
          "Jeg skrev ét nummer på hvert bolchepapir, så ingen kunne beskylde mig for at have valgt »Bagvejen«."
        ]
      },
      {
        id: 2,
        text: "Fæld en tåre over den tabte arv",
        pairs: [[0,5],[1,5]],
        examples: [
          "Jeg viste min familie en termokop fuld af saltvand og sagde, at det bare var fra i formiddags.",
          "Jeg lagde ét saltkorn ved terningen for hver million, der gik til mors nye poleklub."
        ]
      }
    ]
  },
  {
    theme: "hjemme",
    level: "wild",
    items: ["en pakke kaffefiltre", "en pakke smør", "en pakke knækbrød", "en karton kakaopulver", "en pose ris", "en rulle tape"],
    missions: [
      {
        id: 0,
        text: "Lav en hjemmelavet skridtparyk",
        pairs: [[0,5],[3,5]],
        examples: [
          "Jeg tapede strimler af kaffefilter på mine trusser og kaldte frisuren »Den lyse blanding«.",
          "Jeg dryssede kakao på den klæbrige side af tapen, så mit undertøj fik en flot brun midterskilning."
        ]
      },
      {
        id: 1,
        text: "Genskab lyden af et smadret bækken",
        pairs: [[2,4],[1,2]],
        examples: [
          "Jeg knækkede brødet og lod ris drysse ned i en skål, mens min kæreste øvede sit »aldrig igen«.",
          "Først en hånd i smørret og så et knæk, så havde vi lyden af vores første forsøg på sex i køkkenet."
        ]
      },
      {
        id: 2,
        text: "Byg et spiseligt par mandebryster",
        pairs: [[0,3],[1,4]],
        examples: [
          "Jeg brugte filterposerne som forme og dryssede kakao øverst på begge bakker.",
          "Jeg trykkede ris i to smurte skåle og vendte dem ud på et særligt bredt spækkebræt."
        ]
      }
    ]
  },
  {
    theme: "hjemme",
    level: "wild",
    items: ["en pakke magneter", "en sprittusch", "en dåse flødeskum", "en pose perleløg", "en pakke skinke", "en tube remoulade"],
    missions: [
      {
        id: 0,
        text: "Sæt en fræk madplan på køleskabet",
        pairs: [[0,1],[4,5]],
        examples: [
          "Jeg skrev »Torsdag tager vi hinanden« og satte en magnet over resten af ugen.",
          "Jeg lagde to skinker på en tallerken og skrev »I aften?« med remoulade."
        ]
      },
      {
        id: 1,
        text: "Giv en skinkemad en kønslæbe",
        pairs: [[2,4],[3,5]],
        examples: [
          "Jeg foldede skiven på midten og pyntede med en diskret stribe skum.",
          "Jeg skar et løg i tynde blade og satte dem fast med en prik remoulade."
        ]
      },
      {
        id: 2,
        text: "Forklar snakken om dine kolde løg",
        pairs: [[1,3],[0,2]],
        examples: [
          "Jeg skrev »Mine løg« på posen for at vise, hvad jeg mente, da jeg råbte fra køkkenet.",
          "Jeg flyttede magneten på køleskabet og viste, hvor langt jeg bøjede mig ind efter skummet i morges."
        ]
      }
    ]
  },
  {
    theme: "hjemme",
    level: "wild",
    items: ["en pudseklud", "en pakke skrabere", "en pose kammerjunkere", "en liter koldskål", "et ugeblad", "en køkkenrulle"],
    missions: [
      {
        id: 0,
        text: "Skjul morgenknaldet for flyttemænd",
        pairs: [[0,4],[3,5]],
        examples: [
          "Jeg tørrede spejlet af og lagde bladet over de to nøgne selfies i den åbne flyttekasse.",
          "Jeg spildte koldskål på lagnet og bad om papir, før nogen fik tid til at gætte."
        ]
      },
      {
        id: 1,
        text: "Sælg en seng med røven i facon",
        pairs: [[1,2],[2,4]],
        examples: [
          "Jeg satte skraberen på højkant i fordybningen og lagde småkagerne langs kanten som målestok.",
          "Jeg dækkede krateret med kammerjunkere og slog op på »Lyst til morgenmad på sengen?«."
        ]
      },
      {
        id: 2,
        text: "Få sæd af den nye glasplade",
        pairs: [[0,1],[0,5]],
        examples: [
          "Jeg tørrede glasset og skrabede de sidste pletter af med kanten af den uåbnede pakke.",
          "Jeg tog det værste med papir og pudsede efter med kluden, mens han læste returreglerne op."
        ]
      }
    ]
  },
  {
    theme: "hjemme",
    level: "wild",
    items: ["en pose sorte oliven", "en dåse ferskner", "en rød serviet", "et glas kapers", "en leverpostej", "en citron"],
    missions: [
      {
        id: 0,
        text: "Genskab din date som nøgen buffet",
        pairs: [[0,1],[2,4]],
        examples: [
          "Jeg lagde oliven på to halve ferskner og bad min date nikke, når afstanden passede.",
          "Jeg svøbte den nøgne postej i rødt og lod kun de to ender stikke ud."
        ]
      },
      {
        id: 1,
        text: "Lav et hæmoridefad til læseklubben",
        pairs: [[0,3],[1,2]],
        examples: [
          "Vi fyldte oliven med kapers og kaldte første kapitel »Det svier ved tanken«.",
          "Jeg arrangerede de to halve frugter på en serviet, der lige akkurat stak frem i sprækken."
        ]
      },
      {
        id: 2,
        text: "Skær en fræk citron til fiskebordet",
        pairs: [[3,5],[4,5]],
        examples: [
          "Jeg skar citronen i to buer og gav den én lille kaper som prikken over i’et.",
          "Jeg tegnede to læber med leverpostej og pressede citron ud over dem. Sikke en sur mine."
        ]
      }
    ]
  },
  {
    theme: "hjemme",
    level: "wild",
    items: ["en snor", "en strikket hue", "en pose pebermynter", "en lille saks", "en gaveæske", "en rulle bagepapir"],
    missions: [
      {
        id: 0,
        text: "Pak din stive pik ind som gave",
        pairs: [[0,4],[3,5]],
        examples: [
          "Jeg bandt snor om en lang æske og trådte frem bag den, da min kæreste gættede forkert.",
          "Jeg klippede en kegle efter mål og lagde den på bukserne som verdens mindst diskrete gave."
        ]
      },
      {
        id: 1,
        text: "Lav en nathue til dit sexlegetøj",
        pairs: [[1,3],[0,5]],
        examples: [
          "Jeg klippede spidsen af huen, så kun kaninens ører stak ud.",
          "Jeg foldede papiret som en lille hjelm og lod en snor hænge som kvast."
        ]
      },
      {
        id: 2,
        text: "Fyld din julesok med sexløfter",
        pairs: [[2,4],[1,2]],
        examples: [
          "Jeg lagde et frækt ønske under hver pastil i æsken og skrev »Kun til voksne med frisk ånde«.",
          "Jeg brugte huen som sok og lovede et kys for hver pebermynte, hun kunne finde med bind for øjnene."
        ]
      }
    ]
  },
  {
    theme: "hjemme",
    level: "wild",
    items: ["en dåse tomatpuré", "en pakke servietter", "en rød tusch", "en glasflaske", "en pose nødder", "et par blå strømper"],
    missions: [
      {
        id: 0,
        text: "Forklar din mens for din bolleven",
        pairs: [[0,1],[2,3]],
        examples: [
          "Jeg lagde en klat tomat på en serviet og mindede ham om, at vaskemaskiner er opfundet.",
          "Jeg satte en lille rød streg på flasken og forklarede, at det her var månedens gæst, ikke en gyserfilm."
        ]
      },
      {
        id: 1,
        text: "Lav et stilleben af to blå nosser",
        pairs: [[4,5],[3,4]],
        examples: [
          "Jeg stoppede to nødder ned i tåen på den blå strømpe og døbte værket »Hun skulle tidligt op«.",
          "Jeg balancerede nødderne ved foden af flasken, så hele opstillingen lignede en skuffet mand."
        ]
      },
      {
        id: 2,
        text: "Red en blodplettet madrasannonce",
        pairs: [[0,2],[1,5]],
        examples: [
          "Jeg satte ring om pletten og lagde puréen ved siden af som mit knaldrøde alibi.",
          "Jeg duppede pletten og lagde en enkelt strømpe over resten som bevis på hygge."
        ]
      }
    ]
  },
  {
    theme: "hjemme",
    level: "wild",
    items: ["en lommekalender", "en flaske opvaskemiddel", "et par vanter", "en æske chokolade", "en kuglepen", "et vaskeskind"],
    missions: [
      {
        id: 0,
        text: "Sæt oralsex på rengøringsplanen",
        pairs: [[0,4],[1,4]],
        examples: [
          "Jeg skrev »oral service« ind efter støvsugning og satte en hel time af til kanterne.",
          "Jeg stregede »opvask« ud på flasken og skrev »afslut med et kys, hvis begge vil«."
        ]
      },
      {
        id: 1,
        text: "Undskyld for at kalde sex en pligt",
        pairs: [[0,3],[3,5]],
        examples: [
          "Jeg pakkede kalenderen væk og serverede chokolade helt uden afkrydsningsfelter.",
          "Jeg gav hende chokoladen og overtog alle ruderne med et skind som tegn på, at jeg havde forstået forskellen."
        ]
      },
      {
        id: 2,
        text: "Hold en uge fri fra onani",
        pairs: [[0,2],[1,5]],
        examples: [
          "Jeg tog vanterne på og satte et nyt mærke i kalenderen for hver dag, jeg ikke fik dem af.",
          "Jeg satte mine hænder i arbejde med opvask og polering, og nu kan jeg spejle mig i hver en teske."
        ]
      }
    ]
  },
  {
    theme: "flirt",
    level: "wild",
    items: ["en flaske jordbærsaft", "to ispinde", "et glas cocktailbær", "en avis", "en pakke isterninger", "en rød kuglepen"],
    missions: [
      {
        id: 0,
        text: "Fortæl, at du tænder på rødhårede",
        pairs: [[3,5],[0,2]],
        examples: [
          "Jeg tegnede røde krøller på alle avisens kandidater og bad hende gætte min mærkesag.",
          "Jeg serverede røde bær i rød saft og sagde, at kun hendes hår manglede på farvekortet."
        ]
      },
      {
        id: 1,
        text: "Afvis et knald med en kold skulder",
        pairs: [[1,4],[4,5]],
        examples: [
          "Jeg lagde en pose is på skulderen og rakte ham den anden ispind som plaster på såret.",
          "Jeg skrev »Nej tak« med rød pen på posen, så selv en isbryder kunne forstå det."
        ]
      },
      {
        id: 2,
        text: "Få din date til at slikke om kap",
        pairs: [[1,2],[0,3]],
        examples: [
          "Vi satte et bær på hver is, og min date fik point for at redde sit før første dryp.",
          "Jeg frøs saften i små glas og spredte avisen ud over bordet, for vi kendte begge vores teknik."
        ]
      }
    ]
  },
  {
    theme: "flirt",
    level: "wild",
    items: ["en købmandsavis", "et målebånd", "en blyant", "en papirpose", "en pose lakridsstænger", "en stor agurk"],
    missions: [
      {
        id: 0,
        text: "Indrøm, at du løj om de 20 cm",
        pairs: [[1,5],[0,2]],
        examples: [
          "Jeg lagde målebåndet ved siden af agurken og forklarede, hvem af os billedet forestillede.",
          "Jeg satte en pil på avisens »før og nu« og rettede tallet med en meget kort blyant."
        ]
      },
      {
        id: 1,
        text: "Aftal en øvre grænse for dildoer",
        pairs: [[1,4],[3,5]],
        examples: [
          "Vi knækkede lakridsen ved den valgte streg på båndet og delte resten i fred og ro.",
          "Vi lagde agurken i posen og foldede kanten ned, indtil vi begge begyndte at grine."
        ]
      },
      {
        id: 2,
        text: "Giv din flirt håndværkerfradrag",
        pairs: [[0,1],[2,4]],
        examples: [
          "Jeg målte hans hånd og slog prisen på en grundig omgang op i byggemarkedets tilbud.",
          "Jeg noterede prisen på lakridsposen og gav rabat på alt arbejde udført med to hænder."
        ]
      }
    ]
  },
  {
    theme: "flirt",
    level: "wild",
    items: ["et spil kort", "en ordbog", "en æske pastiller", "en pakke kridt", "en hvid papirdug", "en kuglepen"],
    missions: [
      {
        id: 0,
        text: "Afslør antallet af dine sexpartnere",
        pairs: [[1,4],[0,4]],
        examples: [
          "Jeg viste listen i bogen og bredte dugen ud til de navne, vi skulle være to om at huske.",
          "Jeg lagde kortene på dugen ét ad gangen og løb tør kort efter min første sommer på højskole."
        ]
      },
      {
        id: 1,
        text: "Bed din date vælge et frækt alias",
        pairs: [[0,1],[2,5]],
        examples: [
          "Vi trak et billedkort og slog op på en tilfældig side, og nu hedder hun Dronning Skabsplads.",
          "Jeg skrev tre muligheder under låget og lod ham vælge mellem Hr. Frisk, Hr. Stærk og Mentol-Mogens."
        ]
      },
      {
        id: 2,
        text: "Kortlæg dine erogene zoner",
        pairs: [[3,4],[1,5]],
        examples: [
          "Jeg lagde mig på dugen og lod hende tegne omridset med kridt, før jeg satte krydserne.",
          "Jeg tegnede mig selv i bogen og lavede et lille udsnit i dobbelt størrelse af hensyn til læseren."
        ]
      }
    ]
  },
  {
    theme: "flirt",
    level: "wild",
    items: ["skumfiduser", "en pakke smør", "en franskbrødsbolle", "en tube kaviar", "et æg", "en citron"],
    missions: [
      {
        id: 0,
        text: "Undskyld din eks’ navn midt i sex",
        pairs: [[0,2],[1,3]],
        examples: [
          "Jeg fyldte munden med en bolle og skumfiduser og demonstrerede, hvor ens Mette og Morten kan lyde.",
          "Jeg skrev det rigtige navn i kaviar på smørpakken, så jeg kunne øve mig til morgenmaden."
        ]
      },
      {
        id: 1,
        text: "Tilbered en spiselig morgenrejsning",
        pairs: [[2,4],[0,3]],
        examples: [
          "Jeg satte ægget på højkant mellem to halve boller og bad straks om et foto til mindebogen.",
          "Jeg stablede hvide skumfiduser og gav toppen en lyserød hue af kaviar."
        ]
      },
      {
        id: 2,
        text: "Forklar et surt opstød under sex",
        pairs: [[1,5],[4,5]],
        examples: [
          "Jeg pegede på citronen og smørret og forklarede, at det var min indre hollandaisesovs, der kaldte.",
          "Jeg tog æg og citron frem og sagde, at det var min måde at bede om mayo i sengen."
        ]
      }
    ]
  },
  {
    theme: "flirt",
    level: "wild",
    items: ["en pakke tandtråd", "friske jordbær", "en rød papirserviet", "et bæger fløde", "en stak papkrus", "en mintpastil"],
    missions: [
      {
        id: 0,
        text: "Få et kønshår væk fra fortænderne",
        pairs: [[0,2],[4,5]],
        examples: [
          "Jeg gemte mig bag servietten og lod tandtråden afgøre, om der var tale om en blondine.",
          "Jeg skyllede efter i et krus og rakte tungen ud for at vise min nye pastil og tjekke resultatet."
        ]
      },
      {
        id: 1,
        text: "Bed om fræk servering i sengen",
        pairs: [[1,3],[2,4]],
        examples: [
          "Jeg lagde jordbær og fløde på hendes pude og sagde, at jeg godt selv kunne være tallerken.",
          "Jeg dækkede op med krus og servietter oven på dynen og tog langsomt forklædet af."
        ]
      },
      {
        id: 2,
        text: "Indfør smagstest før et fransk kys",
        pairs: [[1,5],[3,4]],
        examples: [
          "Vi prøvede først jordbær og så mint, og begge stemte for en ny blindtest.",
          "Jeg hældte fløde i to krus og foreslog, at vi byttede overskæg."
        ]
      }
    ]
  },
  {
    theme: "flirt",
    level: "wild",
    items: ["en plastrose", "en genbrugspose", "to sorte sokker", "en gul tusch", "en indkøbsblok", "et gavekort"],
    missions: [
      {
        id: 0,
        text: "Giv din bolleven bytteret",
        pairs: [[1,5],[3,4]],
        examples: [
          "Jeg lagde kortet i posen og sagde, at jeg kunne byttes til en hyggelig aften alene.",
          "Jeg skrev »Ingen binding« under indkøbene og satte en gul ring om den frie weekend."
        ]
      },
      {
        id: 1,
        text: "Dump din date for en vibrator",
        pairs: [[0,2],[3,5]],
        examples: [
          "Jeg gav hende blomsten og bar min nye flamme hjem i to sokker, så den ikke fik kolde fødder.",
          "Jeg skrev »Til dig fra mig og Duracell« på kortet og håbede, at han fangede brummelyden."
        ]
      },
      {
        id: 2,
        text: "Bed om en skuffe til frækt undertøj",
        pairs: [[1,2],[0,4]],
        examples: [
          "Jeg stillede posen med mine sorte sokker ved sengen og antydede, at der kom langt mindre tøj i morgen.",
          "Jeg rullede min ønskeliste om rosen og tegnede en pil hen til den tomme skuffe."
        ]
      }
    ]
  },
  {
    theme: "flirt",
    level: "wild",
    items: ["en notesblok", "en dåse flødeskum", "et kaffefilter", "en blyant", "en pose saltlakrids", "en agurk"],
    missions: [
      {
        id: 0,
        text: "Anmeld din dates evner i sengen",
        pairs: [[0,3],[1,4]],
        examples: [
          "På blokken fik han fem stjerner for fremmøde og én for at spørge, hvornår dommeren gik hjem.",
          "Jeg lavede en smiley i skum og gav den et lidt skævt lakridssmil for realismen."
        ]
      },
      {
        id: 1,
        text: "Tegn et cirkeldiagram over din kink",
        pairs: [[2,3],[1,5]],
        examples: [
          "Jeg foldede filteret ud og tegnede et ganske lille lagkagestykke til almindelig missionær.",
          "Jeg tegnede en skumcirkel og brugte agurken som pegepind, indtil hun bad om en praktisk prøve."
        ]
      },
      {
        id: 2,
        text: "Aftal regler for et åbent forhold",
        pairs: [[0,4],[2,5]],
        examples: [
          "Vi skrev aftalerne ned og lagde en salt sild ud for de punkter, som kunne blive svære at sluge.",
          "Vi delte en agurk i to og trak sedler fra et filter for at afgøre, hvem der skulle starte samtalen."
        ]
      }
    ]
  },
  {
    theme: "flirt",
    level: "wild",
    items: ["en pakke håndvarmere", "to kartoffelkager", "en papirrulle", "en pose is", "en sort tusch", "et blad om biler"],
    missions: [
      {
        id: 0,
        text: "Gør veteranbilen klar til et knald",
        pairs: [[0,5],[2,4]],
        examples: [
          "Jeg tjekkede bagsædets mål i bladet og smed varme i betrækket, for man er vel gentleman.",
          "Jeg skrev »På værksted« på et ark og hængte det på min lukkede garageport."
        ]
      },
      {
        id: 1,
        text: "Bortforklar bulen i dine bukser",
        pairs: [[0,1],[3,5]],
        examples: [
          "Jeg tømte bukselommen for to håndvarmere og en kage, jeg havde gemt som dessert.",
          "Jeg tømte den ene lomme for is og den anden for et sammenrullet særnummer om Porsche."
        ]
      },
      {
        id: 2,
        text: "Sælg dine nosser som brugte biler",
        pairs: [[1,5],[3,4]],
        examples: [
          "Jeg stillede de to kager på siden med brugte biler og kaldte dem et pænt sæt med lavt kilometertal.",
          "Jeg skrev »Kører bedst ved kølig opbevaring« på isposen og pegede ned mod mit understel."
        ]
      }
    ]
  },
  {
    theme: "flirt",
    level: "wild",
    items: ["en rulle stanniol", "to lakridspiber", "en avis", "en pakke smør", "et net appelsiner", "en opvaskesvamp"],
    missions: [
      {
        id: 0,
        text: "Opklar et erotisk mysterium sammen",
        pairs: [[1,2],[0,5]],
        examples: [
          "Jeg rakte ham den ene pibe og slog op under »Mistet og fundet« på jagt efter mine trusser.",
          "Jeg lavede et skilt af folie og tog svampen med som den eneste, der havde set mig i bad."
        ]
      },
      {
        id: 1,
        text: "Afprøv din flirt som privat kok",
        pairs: [[3,4],[2,3]],
        examples: [
          "Jeg gav hende smør og appelsiner og bad om en sauce, der kunne få mig til at smide tøjet.",
          "Jeg slog op på smørrebrød i avisen og bad ham lave den frækkeste mad med et tykt lag smør."
        ]
      },
      {
        id: 2,
        text: "Forklæd to appelsiner som bryster",
        pairs: [[0,4],[1,5]],
        examples: [
          "Jeg formede folieskåle om frugten og kaldte sættet for »Brystpanser med frugtkød«.",
          "Jeg skar en BH af svampen til appelsinerne og gav dem brystvorter af lakrids."
        ]
      }
    ]
  },
  {
    theme: "flirt",
    level: "wild",
    items: ["en pakke boller", "et glas nutella", "en engangsske", "en billig roman", "en blyant", "en lille flaske vand"],
    missions: [
      {
        id: 0,
        text: "Fortæl, at du kun vil bolle",
        pairs: [[0,1],[0,4]],
        examples: [
          "Jeg satte boller på bordet og skrev »Kun dem her« med chokolade på den største.",
          "Jeg stregede alt andet end bollerne ud på bonen og lod tilbuddet stå åbent."
        ]
      },
      {
        id: 1,
        text: "Brug en dårlig roman som forspil",
        pairs: [[3,4],[3,5]],
        examples: [
          "Vi satte en streg under hver kliché og kyssede, når den dukkede op igen på næste side.",
          "Jeg åbnede vandet på side et, for at læse så mange fugtige blikke højt kræver en våd gane."
        ]
      },
      {
        id: 2,
        text: "Beløn din dates beskidte mund",
        pairs: [[1,2],[2,5]],
        examples: [
          "For hver rigtig slem replik fik hun en skefuld chokolade og en endnu mere beskidt mund.",
          "Jeg overrakte ham en sølvske af plast og vand til at skylle det værste sprog væk med."
        ]
      }
    ]
  },
  {
    theme: "flirt",
    level: "wild",
    items: ["en opvaskebørste", "en flaske opvaskemiddel", "en pose slikringe", "to citroner", "en glasflaske", "en klud"],
    missions: [
      {
        id: 0,
        text: "Leg liderlig vinduespudser",
        pairs: [[1,5],[0,4]],
        examples: [
          "Jeg tegnede et hjerte i skummet og fjernede det med kluden ét lille hoftevrik ad gangen.",
          "Jeg spejlede mig i glasset og spurgte med børsten over skulderen, om han også ville have taget bagsiden."
        ]
      },
      {
        id: 1,
        text: "Fri til din dates kæmpe ego",
        pairs: [[2,4],[2,3]],
        examples: [
          "Jeg satte en ring om flaskehalsen og takkede min kommende ægtefælle på hans selvtillids vegne.",
          "Jeg valgte posens største ring, men måtte bruge en citron som standin for hendes enorme ego."
        ]
      },
      {
        id: 2,
        text: "Giv en erotisk frugtmassage",
        pairs: [[0,3],[3,5]],
        examples: [
          "Jeg gav citronerne en grundig omgang med børsten og spurgte, om trykket var tilpas.",
          "Jeg lagde frugten på en ren klud og forklarede min date, at hun gerne måtte afbryde demonstrationen."
        ]
      }
    ]
  },
  {
    theme: "flirt",
    level: "wild",
    items: ["en pakke papkrus", "en karton kakao", "to klemmer", "en lille blok", "en pose vingummi", "en grøn tusch"],
    missions: [
      {
        id: 0,
        text: "Foreslå et knald uden ord",
        pairs: [[0,5],[2,3]],
        examples: [
          "Jeg tegnede en seng på kruset og løftede spørgende begge øjenbryn over kanten.",
          "Jeg viste hende en tegning af to klemmer, der slap tøjet på samme tid."
        ]
      },
      {
        id: 1,
        text: "Lav et grønt kort til nøgenkram",
        pairs: [[3,5],[4,5]],
        examples: [
          "Jeg farvede en side i blokken grøn og skrev »Kan indløses hos mig med eller uden bukser«.",
          "Jeg tegnede en pil på den grønne vingummipose og brugte indersiden som gavekort."
        ]
      },
      {
        id: 2,
        text: "Gæt din dates hemmelige fetich",
        pairs: [[1,2],[0,4]],
        examples: [
          "Hun satte en klemme på kakaoen, så jeg lagde hårdt ud med »mand i køkkenforklæde«.",
          "Jeg gemte vingummi under krusene og gættede på en svaghed for gummi, indtil han nikkede."
        ]
      }
    ]
  },
  {
    theme: "fest",
    level: "wild",
    items: ["en blok lodsedler", "et spil kort", "en pose saltstænger", "en sort tusch", "en citron", "en borddug"],
    missions: [
      {
        id: 0,
        text: "Sælg pladser til din skilsmissefest",
        pairs: [[0,3],[1,5]],
        examples: [
          "Jeg skrev »Forreste række ved bodelingen« på hvert tredje lod og satte prisen op.",
          "Jeg fordelte kort som bordnumre på dugen og solgte pladsen ved den nybagte single som trumf."
        ]
      },
      {
        id: 1,
        text: "Del en trekant op i to hold",
        pairs: [[1,2],[0,4]],
        examples: [
          "Vi trak kort, og jokeren blev siddende som neutral dommer med alle saltstængerne.",
          "Vi trak tre numre, og den, der trak det midterste, blev sur linjedommer med en citron."
        ]
      },
      {
        id: 2,
        text: "Åbn en bod med salte ekskys",
        pairs: [[2,4],[3,5]],
        examples: [
          "Vi solgte et kys med salt på læben og en skive til den bitre eftersmag.",
          "Jeg skrev »Et sidste kys, halv pris« på dugen og lod resten af bordet stå gabende tomt."
        ]
      }
    ]
  },
  {
    theme: "fest",
    level: "wild",
    items: ["en bagekartoffel", "en pose kartoffelchips", "en tyk tusch", "en rulle tape", "et par sokker", "et net løg"],
    missions: [
      {
        id: 0,
        text: "Vælg aftenens frækkeste kartoffel",
        pairs: [[0,2],[1,4]],
        examples: [
          "Jeg tegnede et par netstrømper på den største knold og gav hende scenenavnet Bintje.",
          "Vi trak to chips i sokker og bedømte dem på benarbejde, indtil den ene knækkede."
        ]
      },
      {
        id: 1,
        text: "Giv festens største løg en pokal",
        pairs: [[3,5],[0,1]],
        examples: [
          "Jeg tapede løgnettet om en pokal og lod vinderen selv foretage kontrolmålingen.",
          "Jeg rejste kartoflen på en sokkel af chips og døbte den »Den gyldne pung«."
        ]
      },
      {
        id: 2,
        text: "Dæk dine nosser til kartoffelfesten",
        pairs: [[3,4],[2,5]],
        examples: [
          "Jeg satte en sok fast uden på bukserne med tape som min egen lille kartoffelsæk.",
          "Jeg skrev »I må kigge på de her« på løgposen og stillede den foran skødet."
        ]
      }
    ]
  },
  {
    theme: "fest",
    level: "wild",
    items: ["en pakke kiks", "en karton kakaomælk", "en pose rosiner", "en lille flaske vand", "en tube tandpasta", "en papirserviet"],
    missions: [
      {
        id: 0,
        text: "Dyst om at slikke renest",
        pairs: [[0,1],[2,5]],
        examples: [
          "Vi dyppede hver sin kiks i kakaomælk, og dommeren måtte afvise mit resultat som gennemtygget.",
          "Jeg fordelte rosiner på en serviet og fik med ét slikkeslag hele arket med i købet."
        ]
      },
      {
        id: 1,
        text: "Stop festen med en grim tunge",
        pairs: [[0,2],[1,4]],
        examples: [
          "Jeg smuldrede kiks og rosiner i munden og bad om en frivillig til at se min nye piercing.",
          "Jeg tog en slurk kakao, satte en klat tandpasta på hagen og spurgte, om det så normalt ud."
        ]
      },
      {
        id: 2,
        text: "Genskab en pinlig sprøjteorgasme",
        pairs: [[3,5],[3,4]],
        examples: [
          "Jeg stod med vandflasken i skødet og én lille serviet som forgæves beredskab.",
          "På badeværelset genskabte jeg scenen med en vandstråle og en for højrøstet tube tandpasta."
        ]
      }
    ]
  },
  {
    theme: "fest",
    level: "wild",
    items: ["en pakke spaghetti", "en citronmåne", "et franskbrød", "et rør chips", "en rød tusch", "en papirpose"],
    missions: [
      {
        id: 0,
        text: "Lav et penismål til bagedysten",
        pairs: [[2,4],[0,3]],
        examples: [
          "Jeg tegnede centimeter på brødet og lagde en streg ved personlig rekord.",
          "Vi brugte spaghettien som målepind og røret til en noget optimistisk kontrol af omkredsen."
        ]
      },
      {
        id: 1,
        text: "Giv kagedommeren baghjul i slikning",
        pairs: [[1,3],[1,5]],
        examples: [
          "Jeg øvede mig på glasuren og fejrede bagefter med alle de krydderier, der sad i bunden af røret.",
          "Jeg trak kageposen op om månen, så ingen kunne beskylde mig for at have taget en bid."
        ]
      },
      {
        id: 2,
        text: "Vær nøgen kok med nul råvarer",
        pairs: [[4,5],[0,2]],
        examples: [
          "Jeg skrev »Dagens ret« på posen og stillede mig bag den iført mit venligste smil.",
          "Jeg lagde sidste uges brød og en enkelt spaghetti på fadet og kaldte retten »Nødtørftigt dækket«."
        ]
      }
    ]
  },
  {
    theme: "fest",
    level: "wild",
    items: ["et fødselsdagskort", "sukkerstjerner", "en dåse flødeskum", "et net appelsiner", "en kuglepen", "to sugerør"],
    missions: [
      {
        id: 0,
        text: "Hold tale for dit første blowjob",
        pairs: [[0,4],[2,5]],
        examples: [
          "Jeg skrev »Tak, fordi du troede på mig, da jeg selv havde svært ved at få vejret«.",
          "Jeg illustrerede teknikken med et sugerør og lod resten af skummet gøre arbejdet for fantasien."
        ]
      },
      {
        id: 1,
        text: "Pynt festen til en brystreduktion",
        pairs: [[1,3],[0,2]],
        examples: [
          "Jeg dryssede stjerner over to appelsiner og sagde farvel til det gamle format.",
          "Jeg skrev »Til lykke med de nye« i flødeskum og gjorde bogstaverne en størrelse mindre."
        ]
      },
      {
        id: 2,
        text: "Giv dit knald en Michelinstjerne",
        pairs: [[1,4],[3,5]],
        examples: [
          "Jeg tegnede en stjerne på posen og dryssede de små sukkerudgaver over hædersgæsten efter aftale.",
          "Jeg stak to sugerør i en appelsin og roste evnen til at servere en saftig oplevelse for to."
        ]
      }
    ]
  },
  {
    theme: "fest",
    level: "wild",
    items: ["en flaske danskvand", "en pakke postkort", "en dåse bønner", "en pakke servietter", "en sølvtusch", "en dåse ristede løg"],
    missions: [
      {
        id: 0,
        text: "Sæt en prut på auktion",
        pairs: [[1,2],[0,4]],
        examples: [
          "Jeg lagde et billede af selve ophavsmanden oven på dåsen med råmaterialet.",
          "Jeg skrev »Årgang 2026, let perlende« på flasken og åbnede for bud."
        ]
      },
      {
        id: 1,
        text: "Skjul en bønneprut under talen",
        pairs: [[0,5],[2,3]],
        examples: [
          "Jeg åbnede bruset og knasede løg, til taleren bad mig larme lidt mindre med mit tilbehør.",
          "Jeg gemte dåsen i en serviet og fik den til at skrabe mod bordet på det afgørende tidspunkt."
        ]
      },
      {
        id: 2,
        text: "Server luft i maven som gourmetret",
        pairs: [[2,5],[3,4]],
        examples: [
          "Jeg hældte bønner i dåsen med løg og præsenterede det som to meget lovende timer på egen hånd.",
          "Jeg skrev »Aftenens eftertryk serveres hjemme« i sølv på hver enkelt serviet."
        ]
      }
    ]
  },
  {
    theme: "fest",
    level: "wild",
    items: ["en stak papkrus", "en pose chokolademønter", "en lang lakridssnøre", "en papirdug", "et spil kort", "en sort tusch"],
    missions: [
      {
        id: 0,
        text: "Åbn et kasino for nøgne gæster",
        pairs: [[1,4],[3,5]],
        examples: [
          "Jeg delte kort og chokolade ud, for ingen havde lommer til rigtige penge.",
          "Jeg tegnede felter på dugen og skrev »Din eneste indsats er din sidste sok«."
        ]
      },
      {
        id: 1,
        text: "Vind din BH tilbage på et væddemål",
        pairs: [[0,2],[4,5]],
        examples: [
          "Jeg gemte snøren under et krus og satsede den sidste strop på, at jeg kunne følge med.",
          "Jeg skrev »Tilbage til ejeren« på hjerter dame og trak den ved rent held, cirka i syvende forsøg."
        ]
      },
      {
        id: 2,
        text: "Udnævn en dealer til dine nosser",
        pairs: [[0,1],[2,3]],
        examples: [
          "Jeg stillede to krus over guldet og spurgte, hvem der ville forvalte kronjuvelerne.",
          "Jeg lagde en lang snøre på dugen og bad om en frivillig til at skubbe kuglerne på plads."
        ]
      }
    ]
  },
  {
    theme: "fest",
    level: "wild",
    items: ["en pose hvedemel", "en pose mandler", "en æske kanel", "et æg", "skumfiduser", "en pakke tændstikker"],
    missions: [
      {
        id: 0,
        text: "Få to bagere til at måle boller",
        pairs: [[0,1],[4,5]],
        examples: [
          "Vi trillede en dej med mel og mandler og bad dem hver især vise størrelsen på deres sæt.",
          "Vi lagde tændstikker som måleskala langs de to største fiduser og bedømte spændstigheden."
        ]
      },
      {
        id: 1,
        text: "Lav festens frækkeste snemand",
        pairs: [[1,4],[2,3]],
        examples: [
          "Han fik en krop af skumfiduser og et par langt mere veludviklede mandler.",
          "Jeg tegnede en lille brun busk med kanel på underdelen af et hvidt æg."
        ]
      },
      {
        id: 2,
        text: "Bag en kage med skæve patter",
        pairs: [[0,3],[1,2]],
        examples: [
          "Jeg delte dejen med mel og æg i to forme, men glemte at sige stop ved den første.",
          "Jeg satte to mandler på kanelkagen i hver sin højde og kaldte det naturlig asymmetri."
        ]
      }
    ]
  },
  {
    theme: "fest",
    level: "wild",
    items: ["en lille flaske sirup", "en dåse majs", "en pakke ispinde", "to papkrus", "en kvart piskefløde", "en pose lakrids"],
    missions: [
      {
        id: 0,
        text: "Hold polterabend for din klitoris",
        pairs: [[0,3],[2,5]],
        examples: [
          "Jeg hældte sirup i små krus og skålede for en gæst, alle havde hørt om, men ingen kunne finde.",
          "Jeg byggede en scene af ispinde og lod den mindste lakrids få sit livs første bifald."
        ]
      },
      {
        id: 1,
        text: "Hold en dyst i tungekraft",
        pairs: [[1,3],[0,4]],
        examples: [
          "Vi flyttede majs fra krus til krus med tungen, og jeg havde åbenbart spist halvdelen i kampens hede.",
          "Jeg lagde to spor med sirup og fløde og udnævnte det reneste fad til vinder."
        ]
      },
      {
        id: 2,
        text: "Byg et oralt forhindringsløb",
        pairs: [[1,2],[4,5]],
        examples: [
          "Majsene skulle balancere på ispindene, før vi fik lov at bruge hænderne igen.",
          "Først gennem et bjerg af flødeskum og så hen til den berygtede mur af lakrids."
        ]
      }
    ]
  },
  {
    theme: "fest",
    level: "wild",
    items: ["en gammeldags isvaffel", "en pose boller", "en dåse ferskner", "en kuglepen", "en blok", "et par sokker"],
    missions: [
      {
        id: 0,
        text: "Døm en duel på rystende baller",
        pairs: [[3,4],[2,5]],
        examples: [
          "Jeg gav et point for rytme og skrev et ekstra i margen for selvstændig bevægelse.",
          "Jeg lagde en fersken i hver sok og viste juryen, hvad der skulle til for at få et tital."
        ]
      },
      {
        id: 1,
        text: "Sæt navn på festen for store røve",
        pairs: [[1,4],[0,3]],
        examples: [
          "Jeg lagde to boller på blokken som logo og bestemte mig for »Bageriets baglokale«.",
          "Jeg skrev »Baller med ekstra guf« på papiret om isen, og så var invitationen klar."
        ]
      },
      {
        id: 2,
        text: "Uddel trøstegaver til flade røve",
        pairs: [[1,5],[0,2]],
        examples: [
          "Jeg fyldte sokkerne med boller og overrakte sættet til mig selv uden kamp.",
          "Jeg satte to runde ferskner på en vaffel og døbte den »Bagdelen, du altid har ønsket dig«."
        ]
      }
    ]
  },
  {
    theme: "fest",
    level: "wild",
    items: ["en pakke tebreve", "to små honningglas", "en karton kakao", "en pakke servietter", "en pose sukkerknalder", "et fyrfadslys"],
    missions: [
      {
        id: 0,
        text: "Få teklubben til at sige teabagging",
        pairs: [[0,3],[0,4]],
        examples: [
          "Jeg foldede en lille seng af servietter og lod tebrevet lægge sig hen over hovedpuden.",
          "Jeg udlovede en sukkerknald til den, der kunne oversætte min meget langsomme tur med posen."
        ]
      },
      {
        id: 1,
        text: "Hold en fræk tesmagning i mørke",
        pairs: [[1,5],[2,3]],
        examples: [
          "Jeg stillede honningen frem og pustede lyset ud, da gæsterne havde fundet hver deres ske.",
          "Vi lagde servietter over øjnene og prøvede at gætte, hvem der havde fået kakao i stedet for te."
        ]
      },
      {
        id: 2,
        text: "Lad som om klubben er et bordel",
        pairs: [[1,2],[4,5]],
        examples: [
          "Jeg anrettede to glas i kakaostøv og skiltede med »Husets sødeste sager, to for én«.",
          "Jeg byggede en reception af sukkerknalder og kaldte stearinlyset for vores røde lygte."
        ]
      }
    ]
  },
  {
    theme: "fest",
    level: "wild",
    items: ["en kuglepen", "en pakke postkort", "et rødt æble", "en rulle tape", "et par solbriller", "en pose vingummi"],
    missions: [
      {
        id: 0,
        text: "Send en hilsen fra sexafvænning",
        pairs: [[0,1],[2,3]],
        examples: [
          "Jeg skrev »Dag to, savner jer alle, især din venstre hånd« på kortet fra sommerhuset.",
          "Jeg tapede æblet fast til min gave og bad dem holde fristelsen langt væk fra værelse seks."
        ]
      },
      {
        id: 1,
        text: "Spil en pornostjerne på pension",
        pairs: [[0,4],[1,5]],
        examples: [
          "Jeg tog brillerne på og tilbød at skrive autografer på alt, der kunne tages med på plejehjem.",
          "Jeg delte gamle billeder og bløde vingummier ud, for vi var flere, der havde fået nye tænder."
        ]
      },
      {
        id: 2,
        text: "Afslør festens hemmelige nøgenklub",
        pairs: [[1,3],[2,5]],
        examples: [
          "Jeg tapede deres postkort op på opslagstavlen med teksten »Åbent hus, lukket garderobe«.",
          "Jeg klædte æblet helt af til kernehuset og delte de grønne vingummier ud som klubbens medlemskort."
        ]
      }
    ]
  }
];

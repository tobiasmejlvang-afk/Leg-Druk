// Scenernes indeks gemmes på enheden. Bevar rækkefølgen ved udvidelser.
// De to eksempler til hver mission følger vareparrenes rækkefølge.
// Alle 15 kombinationer er tilladt. Første seks scener stammer fra den oprindelige pakke.
export const SCENARIOS = [
  {
    theme: "flirt",
    level: "cozy",
    items: ["gaffatape", "makrel i tomat", "tyggegummi", "fyrfadslys", "en frysepose", "en engangsregnfrakke"],
    missions: [
      {
        text: "Red en første date",
        pairs: [[0,1],[2,3]],
        examples: [
          "Jeg lappede picnictæppet og serverede tapas direkte fra dåsen.",
          "Levende lys til middagen. Frisk ånde til desserten."
        ]
      },
      {
        text: "Lap en utæt campingvogn",
        pairs: [[0,4],[2,5]],
        examples: [
          "Jeg klippede posen op og tapede den over hullet i taget.",
          "Jeg stoppede tyggegummi i revnen og trak regnfrakken over taglugen."
        ]
      },
      {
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
        text: "Skaf en pokal til taberen",
        pairs: [[3,5],[0,1]],
        examples: [
          "To krus, bund mod bund, og et lag sølvpapir. Ægte sølv så langt øjet rækker.",
          "Jeg skrev SIDSTEPLADS på den største ballon. Så vandt han da noget stort."
        ]
      },
      {
        text: "Tryl en 50-årsgave frem",
        pairs: [[2,4],[0,3]],
        examples: [
          "Jeg skrev 50 med lakrids på en halv måne. Et halvt århundrede, jo.",
          "Jeg pakkede 50 balloner ind i sølvpapir. Han ønskede sig luft i budgettet."
        ]
      },
      {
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
        text: "Få det til at spøge på loftet",
        pairs: [[1,2],[0,4]],
        examples: [
          "Jeg lyste op gennem lange hvide papirstrimler. Så kom der træk fra tagvinduet.",
          "Jeg lavede fodspor i kakao. De endte brat i en lille iskold vandpyt."
        ]
      },
      {
        text: "Bevis, at julemanden var her",
        pairs: [[3,5],[2,4]],
        examples: [
          "Et hvidt skægaftryk på ruden og halvspiste gulerødder til rensdyrene.",
          "Hvidt papirskæg i brevsprækken. Store støvleaftryk af kakao i entréen."
        ]
      },
      {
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
        text: "Gem dig for din eks i bussen",
        pairs: [[0,1],[2,3]],
        examples: [
          "Jeg læste avisen bag mørke glas. På hovedet, viste det sig.",
          "Midterskilning og plaster på næsen. Selv mit rejsekort var i tvivl."
        ]
      },
      {
        text: "Vær Elvis til firmafesten",
        pairs: [[0,2],[1,4]],
        examples: [
          "Jeg rullede avisen til en mikrofon og brugte hele bøtten på pandelokken.",
          "Jeg klemte en sort sok fast i hver brillestang. Byens længste bakkenbarter."
        ]
      },
      {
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
        text: "Lav en buket til slagteren",
        pairs: [[0,4],[1,2]],
        examples: [
          "Jeg skar pølsen i tykke tulipaner og satte dem på træstilke.",
          "Jeg foldede roser af spegepølse og satte dem mellem agurkerne i glasset."
        ]
      },
      {
        text: "Start et band i pølsevognen",
        pairs: [[0,5],[1,4]],
        examples: [
          "Majsdåsen var stortrommen. Pølsen gav præcis den bløde lyd, vi gik efter.",
          "Jeg spillede på agurkeglasset med to træspyd. Tonen steg for hver agurk, vi solgte."
        ]
      },
      {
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
        text: "Skjul rødvin på den hvide dug",
        pairs: [[0,1],[2,3]],
        examples: [
          "Jeg duppede pletten med danskvand og papir, mens alle så på brudevalsen.",
          "Jeg dækkede pletten med en ekstra dug og åbnede et lille kasino."
        ]
      },
      {
        text: "Opfind et spil til sommerhuset",
        pairs: [[2,4],[3,5]],
        examples: [
          "Jeg tegnede en racerbane på dugen. Første krumme over målstregen vandt.",
          "Træk et kort, ryk din bamse. Ved en knægt må du spise en modstander."
        ]
      },
      {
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
        text: "Mød svigermor i gårsdagens tøj",
        pairs: [[0,5],[3,4]],
        examples: [
          "Nye strømpebukser og håret op, så lignede det et bevidst valg at gå i pailletter til brunch.",
          "Jeg stak hende kaffe og tulipaner, så hun manglede en hånd til at pege på mit sugemærke."
        ]
      },
      {
        text: "Gør ét engangsknald til to",
        pairs: [[1,2],[4,5]],
        examples: [
          "Jeg tog en croissant med i sengen og spurgte, hvilken side af kruset der var ledig til min tandbørste.",
          "Jeg satte blomsterne i vand og glemte min hårklemme så grundigt, at vi allerede har aftalt et tidspunkt."
        ]
      },
      {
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
        text: "Genopliv jeres trofaste vibrator",
        pairs: [[0,1],[0,5]],
        examples: [
          "I lygtens skær fandt jeg endelig det lille plus, der havde stået i vejen for vores store aften.",
          "Jeg lagde friske batterier på puden med kortet »Til os begge fra en, der savner sin kollega«."
        ]
      },
      {
        text: "Dæmp brummen fra din kuffert",
        pairs: [[2,3],[1,2]],
        examples: [
          "Jeg pakkede synderen ind i to sokker og fyldte hulrummene med skum, som jeg senere spiste.",
          "Jeg fandt slukknappen med lygten og satte en tyk sok over den, så vi kunne få fred resten af sejlturen."
        ]
      },
      {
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
        text: "Få sengen til at knirke mindre",
        pairs: [[0,3],[1,2]],
        examples: [
          "Jeg satte et foldet bilblad fast under det korte ben med plaster, og så var der ro i undervognen.",
          "Jeg gned stearin på samlingerne og satte en svamp bag gavlen, så vi kunne få naboen ud af trekanten."
        ]
      },
      {
        text: "Sig undskyld for nattens sexlyde",
        pairs: [[4,5],[0,4]],
        examples: [
          "Chokoladen var for i går, ørepropperne var en lille orientering om i aften.",
          "Jeg ringede på med ørepropper og et bilblad slået op på »Sådan dæmper du støj fra bagakslen«."
        ]
      },
      {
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
        text: "Fjern sporene efter et bagsædeknald",
        pairs: [[0,1],[0,2]],
        examples: [
          "Jeg tørrede fodaftrykkene af sideruden og gav kabinen duften af nyfældet alibi.",
          "Jeg skrabede hjertet af den iskolde rude og pudsede initialerne væk, inden vi afleverede lånebilen."
        ]
      },
      {
        text: "Bortforklar bilens duggede ruder",
        pairs: [[3,5],[2,4]],
        examples: [
          "Det var selvfølgelig dampen fra kakaoen under vores private bilbio, og her er popcornene som bevis.",
          "Jeg satte p-skiven og skrabede på ydersiden, så længe min svigerfar stod og kiggede."
        ]
      },
      {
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
        text: "Send et stuerent pikbillede",
        pairs: [[0,1],[2,3]],
        examples: [
          "Jeg arrangerede frugten i modlys og skrev »Den ser større ud, når den er moden«.",
          "Jeg tegnede en lineal med ketchup ved siden af min hotdog og rundede kærligt op."
        ]
      },
      {
        text: "Øv dig i at rulle et kondom på",
        pairs: [[0,4],[2,4]],
        examples: [
          "Jeg tog generalprøven på en banan, som for en gangs skyld var præcis så krum som forventet.",
          "Jeg købte en hotdog uden dressing, for til den pris skulle jeg selv stå for alt det tekniske."
        ]
      },
      {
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
        text: "Del jeres sexlegetøj efter bruddet",
        pairs: [[0,5],[2,4]],
        examples: [
          "Jeg skrev vores navne på hver sin pose og »fælles forældremyndighed« på den med kaninen.",
          "Vi skrev hemmelige bud på ternet papir og åbnede kuverterne som til et meget lille Oscarshow."
        ]
      },
      {
        text: "Afmærk din halvdel af dobbeltsengen",
        pairs: [[0,1],[3,4]],
        examples: [
          "Jeg trak en stribe tape og skrev »Pas på grænsen« lige dér, hvor min eks plejer at parkere sin røv.",
          "Jeg tegnede en målfast plan og lagde en spiselig grænse af lakrids, som rykkede sig lidt i nat."
        ]
      },
      {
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
        text: "Giv dit nummer på møntvaskeriet",
        pairs: [[4,5],[2,4]],
        examples: [
          "Jeg skrev et tal på hver klemme og håbede inderligt, at hun tog tøjet ned fra venstre.",
          "Jeg skrev mit nummer på hendes kaffekop og kaldte det direkte kontakt til maskine fire."
        ]
      },
      {
        text: "Forlæng flirten med et ekstra skyl",
        pairs: [[2,3],[0,1]],
        examples: [
          "Jeg bød på kaffe og bad om hjælp til »to, der går hjem sammen« på to bogstaver.",
          "Jeg delte min muffin, tabte en krumme på min hvide trøje og havde heldigvis pulver til en hel vask mere."
        ]
      },
      {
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
        text: "Sortér nøglerne i swingerklubben",
        pairs: [[0,1],[1,2]],
        examples: [
          "Jeg satte navn på hvert bundt, for sidste fredag kom jeg hjem med en nøgle til en kolonihave i Køge.",
          "Jeg skrev bilmærker på krusene og måtte hurtigt ud efter et fad til alle Skodaerne."
        ]
      },
      {
        text: "Find dine bukser efter et orgie",
        pairs: [[0,3],[3,4]],
        examples: [
          "Jeg lyste efter mærket med mit navn, som jeg af bitter erfaring havde sat lige over gylpen.",
          "I lyskeglen så jeg endelig det stykke tandtråd, jeg havde bundet i bæltestroppen til netop den situation."
        ]
      },
      {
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
        text: "Leg fræk læge efter lukketid",
        pairs: [[0,2],[2,3]],
        examples: [
          "Jeg trak handskerne på med et smæld og ordinerede en pastil mod alle de lyde, der kom fra sengen.",
          "Jeg satte plaster på hans knuste hjerte og tog selv en pastil, for min lægestemme var ret dyb."
        ]
      },
      {
        text: "Spil VVS’er i et frækt rollespil",
        pairs: [[0,1],[4,5]],
        examples: [
          "Jeg vred kluden iført gule handsker og meddelte, at det her vist blev en af de dyre aftentimer.",
          "Jeg pegede på badekarret i bladet og sagde, at for hans budget kunne det højst blive til et svampebad."
        ]
      },
      {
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
        text: "Skjul et sugemærke for chefen",
        pairs: [[0,2],[3,5]],
        examples: [
          "Jeg satte plaster på halsen og lod skraberen ligge fremme som mit eneste vidne.",
          "Jeg mødte i løbetøj med halsedisse og energidrik og påstod, at jeg var begyndt at træne til DHL."
        ]
      },
      {
        text: "Skjul, at du sov på kontoret",
        pairs: [[1,5],[2,4]],
        examples: [
          "Efter et bad med tre vådservietter og en halv liter koffein var jeg klar til at møde ind for anden gang.",
          "Jeg barberede mig på gæstetoilettet og redte aftrykket af mellemrumstasten ud af pandehåret."
        ]
      },
      {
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
        text: "Bortforklar en prut midt i akten",
        pairs: [[0,1],[4,5]],
        examples: [
          "Jeg åbnede colaen, klemte posen med flæskesvær og spurgte, hvilken af de to lyde hun mente.",
          "Jeg bandt en knude på posen og sprayede anklagende i retning af skraldespanden."
        ]
      },
      {
        text: "Skjul din natlige tur på kebabbar",
        pairs: [[4,5],[1,2]],
        examples: [
          "Jeg pakkede sølvpapiret ind i to poser og sørgede for, at hele lejligheden nu dufter af fyrreskov med chili.",
          "Jeg skyllede munden og købte flæskesvær, så jeg havde en officiel forklaring på de fedtede fingre."
        ]
      },
      {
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
        text: "Servér dig selv som dessert",
        pairs: [[0,1],[2,3]],
        examples: [
          "Jeg tegnede et hjerte på maven med chokolade og gav det en flødeskumsfrisure.",
          "Jeg balancerede isen på maven og rakte min kæreste to skeer, for vi skulle helst nå det før næste nys."
        ]
      },
      {
        text: "Forklar chokolade på hotelpuden",
        pairs: [[0,2],[3,4]],
        examples: [
          "Jeg viste receptionisten isen og sovsen og forklarede, at min mand var faldet i søvn midt i desserten.",
          "Jeg viste dem skeen og det gennemblødte kaffefilter, jeg så optimistisk havde brugt som tallerken."
        ]
      },
      {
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
        text: "Kom fra nøgenbad til natbus",
        pairs: [[0,3],[1,2]],
        examples: [
          "Jeg trak i poncho og uldsokker og lignede en festivalgæst på vej hjem tre dage for tidligt.",
          "Jeg holdt bolden strategisk foran mig og kaffen i den anden hånd, så chaufføren selv måtte trykke stop."
        ]
      },
      {
        text: "Varm din flirt op efter vinterbadet",
        pairs: [[2,3],[0,1]],
        examples: [
          "Kaffen var til hænderne og sokkerne til fødderne, så jeg fik ansvaret for alt det midt imellem.",
          "Vi sad på en halvflad badebold under samme poncho, og pludselig var der fjorten grader for meget."
        ]
      },
      {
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
        text: "Slet eksen fra bryllupstalen",
        pairs: [[0,4],[2,5]],
        examples: [
          "Jeg stregede Pia ud og satte et kys over plamagen.",
          "Jeg klippede »mit livs kærlighed« ud af en brevkasse og tapede det hen over »hende fra Herning«."
        ]
      },
      {
        text: "Undgå svigermor som borddame",
        pairs: [[0,1],[2,3]],
        examples: [
          "Jeg lavede et nyt bordkort til mig selv og satte det mellem de to, der havde været med på Ibiza.",
          "Jeg spærrede min stol af med tape og servietter og bad tjeneren finde en, der kunne holde."
        ]
      },
      {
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
        text: "Dæk over kysset med chefen",
        pairs: [[1,4],[0,1]],
        examples: [
          "Jeg nåede at fjerne læbestiften med en ølvåd serviet, før HR fik slået blitzen til.",
          "Jeg kom karry på hans krave og duppede begge pletter væk under stor ståhej om sild."
        ]
      },
      {
        text: "Snyd dig til mandelgaven",
        pairs: [[2,5],[1,5]],
        examples: [
          "Jeg smuglede en mandel ind i munden sammen med årets sidste håndfuld pebernødder.",
          "Jeg gemte en mandel i servietten og tørrede mig meget grundigt om munden efter første skefuld."
        ]
      },
      {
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
        text: "Forklar bilaget fra stripklubben",
        pairs: [[0,1],[2,3]],
        examples: [
          "Jeg tegnede en stang med en pil opad og bogførte besøget som et kursus i lodret vækst.",
          "Jeg stak en saltstang i kagen og genopførte hele kurset i ergonomi for chefen."
        ]
      },
      {
        text: "Bluf dig gennem budgetmødet",
        pairs: [[4,5],[0,2]],
        examples: [
          "Jeg viste omsætningen som en stor cirkel af vingummi og lagde lønpuljen i midten, én enkelt nød.",
          "Jeg lagde et søjlediagram af saltstænger på blokken og knækkede lidt af udgifterne, hver gang chefen rynkede panden."
        ]
      },
      {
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
        text: "Skjul din string i fællesvasken",
        pairs: [[1,2],[0,3]],
        examples: [
          "Jeg stoppede tre gram blonde i en sok og gik hjem med en helt almindelig pose mørk vask.",
          "Jeg tapede den fast bag på vaskepulveret og bar æsken ud med forsiden fremad."
        ]
      },
      {
        text: "Flirt med naboen via tørresnoren",
        pairs: [[2,4],[3,5]],
        examples: [
          "Jeg hængte en ensom sok op med sedlen »Også single?«",
          "Jeg tapede en Mars fast på snoren og spurgte, om vi skulle dele den under stjernerne."
        ]
      },
      {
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
        text: "Fæld en tåre under fars tale",
        pairs: [[1,2],[0,3]],
        examples: [
          "Jeg havde tre salmiakbomber i munden og lommetørklædet klar, da far sagde »kære alle«.",
          "Jeg tyggede mig igennem de stærkeste nødder og skubbede brillerne op ved første tåre."
        ]
      },
      {
        text: "Slip for den date, mor har fikset",
        pairs: [[0,4],[2,5]],
        examples: [
          "Jeg ankom i mørke briller med en stor buket og sagde, at jeg ikke måtte røbe hans navn endnu.",
          "Jeg sad og hulkede over en halv æske chokolade, til mor aflyste min date med tandlægen."
        ]
      },
      {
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
        text: "Lav en fræk polterabendquiz",
        pairs: [[0,2],[1,3]],
        examples: [
          "Jeg bad dem gætte størrelsen på kondomet ud fra bananen, og brudens mor bad om sværere spørgsmål.",
          "Jeg lavede lyden fra en fræk filmscene med sugerør i danskvand, og gommen gættede den på to bobler."
        ]
      },
      {
        text: "Byg bryllupsnatten i miniature",
        pairs: [[3,4],[0,4]],
        examples: [
          "Jeg byggede en himmelseng af fire sugerør og lod to splitternøgne bjørne indvie den.",
          "Jeg puttede to bamser i ét kondom, for de havde selv valgt en dobbelt sovepose på bryllupsrejsen."
        ]
      },
      {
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
        text: "Få flertal for nøgenbadning i gården",
        pairs: [[2,3],[0,1]],
        examples: [
          "Jeg satte nøgne vingummimænd i en foliebakke og viste, hvor lidt plads et friluftsbad tager.",
          "Jeg stregede alt badetøjet over i sommernummeret og sendte spareforslaget rundt."
        ]
      },
      {
        text: "Gør årsmødet til en date",
        pairs: [[4,5],[0,2]],
        examples: [
          "Jeg tændte to lys og skænkede bobler til den eneste anden, der var mødt op.",
          "Jeg delte slikket med næstformanden og sprang direkte til ugebladets partest."
        ]
      },
      {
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
        text: "Red dig efter et falsk banko",
        pairs: [[1,4],[0,3]],
        examples: [
          "Jeg skænkede kaffe og et skrabelod til præmiebordet, så vi kunne kalde det en sponsormeddelelse.",
          "Jeg skubbede diskret tændstikken en række op med min kuglepen og bad dem tælle igen."
        ]
      },
      {
        text: "Scor ham, der råber tallene op",
        pairs: [[3,4],[1,2]],
        examples: [
          "Jeg skrev mit nummer bag på loddet og sagde »Ring, hvis du vil dele gevinsten«.",
          "Jeg tilbød et halsbolsje nu og en kop friskmalet kaffe hos mig bagefter."
        ]
      },
      {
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
        text: "Lav torden til kirkekorets koncert",
        pairs: [[0,1],[2,3]],
        examples: [
          "Jeg knaldede chipsposen sammen og åbnede den rystede cola. Præsten fik første regnbyge.",
          "Jeg hældte ris frem og tilbage mellem krusene og kaldte det regn mod kirketaget."
        ]
      },
      {
        text: "Gør koret klar til en sømandsvise",
        pairs: [[0,2],[3,4]],
        examples: [
          "Jeg lagde ris i den tomme chipspose og vuggede den, til basserne blev søsyge.",
          "Jeg delte citronbåde ud i krus, så vi kunne synge verset om skørbug med den rette grimasse."
        ]
      },
      {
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
        text: "Spil skadet før straffesparket",
        pairs: [[0,4],[1,5]],
        examples: [
          "Jeg proppede flasken ned i strømpen og viste træneren min voldsomt hævede læg.",
          "Jeg tapede flaget fast langs knæet som en meget patriotisk skinne."
        ]
      },
      {
        text: "Vind prisen for holdets bedste ben",
        pairs: [[2,3],[1,4]],
        examples: [
          "Jeg skummede op og barberede kun forsiden af benene, for juryen sad alligevel på samme tribune.",
          "Jeg tapede strømperne fast helt oppe ved lårene og stillede op i kategorien »mest mystik«."
        ]
      },
      {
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
        text: "Spil rig til 25-årstræffet",
        pairs: [[0,2],[1,5]],
        examples: [
          "Jeg pegede på den dyreste bil i bladet og sænkede pilotbrillerne, da jeg sagde »vinterbilen«.",
          "Jeg lagde nøgleringen og et dufttræ på bordet og brokkede mig over, at læderkabinen stadig lugtede af ny bil."
        ]
      },
      {
        text: "Skjul månen på gruppebilledet",
        pairs: [[3,4],[0,2]],
        examples: [
          "Jeg redte de seks længste hår ind over midten og brugte en hel dåse voks på at holde broen på plads.",
          "Jeg tog pilotbriller på og holdt bladet som solskærm, selv om vi stod i gymnastiksalen."
        ]
      },
      {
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
        text: "Få din nattegæst ud i al hemmelighed",
        pairs: [[0,3],[1,2]],
        examples: [
          "Jeg gemte tandbørsten i avisen og sendte ham af sted som avisbud. Vi mødtes ved bageren.",
          "Jeg lokkede svigermor ud i gården med juice og croissanter, mens han smuttede ned på caféen."
        ]
      },
      {
        text: "Få nattens flirt til at flytte ind",
        pairs: [[0,1],[3,5]],
        examples: [
          "Jeg tilbød egen tandbørste og croissanter på sengen, og det kunne hendes udlejer i Valby ikke matche.",
          "Over et glas mælk viste jeg hende i avisen, hvad et enkeltværelse ellers koster i København."
        ]
      },
      {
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
        text: "Red grillfestens eneste veganer",
        pairs: [[1,3],[0,5]],
        examples: [
          "Jeg toppede de varme bønner med ristede løg og kaldte retten en engelsk bøf i opløsning.",
          "Jeg fyldte et brød med stærk sennep og præsenterede »Den sygemeldte frankfurter«."
        ]
      },
      {
        text: "Lav et frækt fad til vejfesten",
        pairs: [[0,2],[1,5]],
        examples: [
          "Jeg lagde de to brød med hullerne opad og lod gæsterne selv styre remouladetuben.",
          "Jeg tegnede en bar bagdel i sennep og gav den en diskret behåring af ristede løg."
        ]
      },
      {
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
        text: "Find dit telt efter sidste koncert",
        pairs: [[0,1],[2,5]],
        examples: [
          "Jeg pustede en handske op og lod baglygten blinke i den. Kun ét telt vinkede til mig.",
          "Jeg skrev MIN SENG på et skilt af stanniol. Det lyste op i skæret fra mobilen."
        ]
      },
      {
        text: "Skjul teltsex for nabolejren",
        pairs: [[3,4],[0,2]],
        examples: [
          "Jeg satte sorte sække fast foran myggenettet. De havde kun købt billet til musikken.",
          "Jeg skrev BANK PÅ SENERE på en gul hånd og stak den ud ad lynlåsen."
        ]
      },
      {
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
        text: "Skjul en rejsning på nudiststranden",
        pairs: [[0,1],[4,5]],
        examples: [
          "Jeg læste ugebladet i skødet. Da jeg rejste mig, måtte hatten med ned.",
          "Jeg satte køletasken foran mig og hængte håndklædet over det åbne låg. Privat terrasse."
        ]
      },
      {
        text: "Lav en fræk strandkalender",
        pairs: [[0,2],[3,4]],
        examples: [
          "Et jordbær på hvert bryst og hatten på skrå. Ikke på hovedet.",
          "Jeg tegnede en hvid bikini med faktor 50 og lagde mig på det stribede håndklæde."
        ]
      },
      {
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
        text: "Skjul en prut i stillezonen",
        pairs: [[0,2],[3,4]],
        examples: [
          "Æggene fik skylden, og jeg skrællede appelsinen som en slags offentlig undskyldning.",
          "Jeg knitrede med chipsene og pressede luften ud af en pose. Så var lyden genskabt."
        ]
      },
      {
        text: "Spis lydløst i lyntoget",
        pairs: [[0,1],[2,4]],
        examples: [
          "Blødt brød med æg og blødt brød med marcipan. Ingen knas før Nyborg.",
          "Jeg pillede appelsinen i mellemgangen og listede bådene ind i en lydløs pose."
        ]
      },
      {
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
        text: "Hold bryllup på færgen",
        pairs: [[0,1],[2,3]],
        examples: [
          "Vi fik en ferskenring på hver og delte en gul sodavand. Bobler skal der til.",
          "Jeg skrev vielsesattesten bag på et luftfoto af Odden. Vidnerne stod i kø til buffeten."
        ]
      },
      {
        text: "Invitér din flirt med i kahytten",
        pairs: [[2,5],[0,3]],
        examples: [
          "Jeg lagde en lakridspibe på kortet med teksten »Skal vi lege kaptajn?«",
          "Jeg skrev mit kahytsnummer på posen og tilbød en ring helt uden forpligtelser."
        ]
      },
      {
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
        text: "Vind dagens vildeste rutsjebanefoto",
        pairs: [[1,3],[0,2]],
        examples: [
          "Jeg smilede bredt med mørke briller og ti ekstra vingummitænder. Selv mit tandkød var solbrunt.",
          "Jeg touperede to små rottehaler til horn. Tyngdekraften klarede resten."
        ]
      },
      {
        text: "Bliv kysseklar efter karrusellen",
        pairs: [[4,5],[2,3]],
        examples: [
          "Jeg tørrede hagen og tog en mint. Den sidste tur havde smagt af frokost to gange.",
          "Jeg redte håret tilbage og skjulte de våde øjne bag mørke glas. Ren filmstjerne."
        ]
      },
      {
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
        text: "Vis, at et wc uden lås er optaget",
        pairs: [[0,2],[1,3]],
        examples: [
          "Jeg tapede forsiden over det grønne felt på døren. »Vi er flyttet sammen« måtte række.",
          "Jeg skrev HER SIDDER JEG og rullede beskeden ud under døren på tre lag ekstra blødt."
        ]
      },
      {
        text: "Giv havnens lokum fem stjerner",
        pairs: [[1,4],[0,5]],
        examples: [
          "Jeg foldede papiret i en spids og hængte en duft af fyrreskov i vinduet.",
          "Jeg lagde et nyt blad på cisternen med en lille mint på. Der var jo ingen hovedpude."
        ]
      },
      {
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
        text: "Find festen med en død mobil",
        pairs: [[4,5],[2,3]],
        examples: [
          "Jeg gav mobilen strøm nok til at læse »ny adresse« og de 43 beskeder bagefter.",
          "Jeg fik bartenderen til at tegne ruten på posen. Den brune streg var åen, håber jeg."
        ]
      },
      {
        text: "Mød din blinddate i taxakøen",
        pairs: [[1,3],[0,2]],
        examples: [
          "Jeg skrev hans navn på koppen og råbte det op som en forelsket barista.",
          "Vi havde aftalt et diskret signal. Jeg vinkede med en fransk i en brun papirpose."
        ]
      },
      {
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
        text: "Få hele bodegaen til at synge med",
        pairs: [[0,5],[2,3]],
        examples: [
          "Jeg sendte hårbørsten ned langs baren og gav en håndfuld nødder for hvert omkvæd.",
          "Jeg skrev LA LA LA med rødt hen over ponchoen og vendte ryggen til publikum."
        ]
      },
      {
        text: "Posér til dit første dansktopcover",
        pairs: [[0,4],[1,2]],
        examples: [
          "Jeg børstede håret op til loftet og lakerede det fast. Så var der plads til titlen.",
          "Jeg satte et rødt kys på to skumfiduser og holdt dem ved kinderne. Pladen hed Blød på dig."
        ]
      },
      {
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
        text: "Byg et shelter til en mus",
        pairs: [[0,1],[2,3]],
        examples: [
          "Jeg bandt tre stykker brænde sammen til et A. Der blev endda plads til en lille hems.",
          "Jeg byggede vægge af kiks med lune skumfiduser som mørtel. Morgenmaden var inkluderet."
        ]
      },
      {
        text: "Bed om et kys ved lejrbålet",
        pairs: [[1,5],[3,4]],
        examples: [
          "Jeg lagde et hjerte af snor og stavede KYS med grillspyd. S’et kostede fire knæk.",
          "Jeg dyppede en skumfidus i chokolade og skrev »Møs?« på min håndflade."
        ]
      },
      {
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
        text: "Vind prisen for saunaens bedste røv",
        pairs: [[0,1],[3,5]],
        examples: [
          "Jeg tog kun uldsokker på og skrev mit startnummer med kakao på den ene balle.",
          "Jeg slog håndklædet ud som et scenetæppe og trådte baglæns gennem dampen fra min te."
        ]
      },
      {
        text: "Opfind en ny duft til saunagus",
        pairs: [[2,3],[4,5]],
        examples: [
          "Jeg lod appelsinskal trække i pebermyntete. Vi døbte den Tandpasta efter morgenjuice.",
          "Jeg viftede duften fra de lune snegle rundt med håndklædet. Næste hold bestilte smør til."
        ]
      },
      {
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
        text: "Forklæd dig som en rockstjerne",
        pairs: [[0,1],[2,5]],
        examples: [
          "Jeg tegnede en autograf på et plaster og satte det på kinden. Min første fan var mig selv.",
          "Jeg bandt tørklædet om panden og tegnede en lynstribe med læbestift. Så manglede jeg kun et band."
        ]
      },
      {
        text: "Giv dit engangsknald en souvenir",
        pairs: [[2,3],[1,4]],
        examples: [
          "Jeg satte et kys bag på et postkort fra Randers. Så var der en seværdighed på begge sider.",
          "Jeg skrev »Tak for i nat« på æsken og satte mit nummer under »Bedst før«."
        ]
      },
      {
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
        text: "Snup en lur på en tysk rasteplads",
        pairs: [[0,1],[2,5]],
        examples: [
          "Jeg lagde sædet ned og pakkede mig ind i fleece. Pude nummer to var til gearstangen.",
          "Tandbørsterne og kaffen stod klar til vækning. Jeg stillede alarmen til næste gang, nogen sagde »Hamborg«."
        ]
      },
      {
        text: "Servér brunch i bagagerummet",
        pairs: [[4,5],[1,3]],
        examples: [
          "Jeg dækkede op med dug og varm kaffe lige oven på reservehjulet.",
          "Jeg bredte tæppet ud og skar barerne i tynde skiver. Så var der 24 små retter."
        ]
      },
      {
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
        text: "Lav et spiseligt Dannebrog",
        pairs: [[0,5],[3,4]],
        examples: [
          "Jeg dækkede fritterne med ketchup og lod to striber kartoffel stå som kors.",
          "Jeg lagde et kors af hvide popcorn på bordet og farvede resten med rød sodavand."
        ]
      },
      {
        text: "Pisk stemningen op på tribunen",
        pairs: [[2,3],[0,1]],
        examples: [
          "Jeg lukkede popcorn inde mellem to krus og rystede løs. En rangle med indbygget pausemad.",
          "Jeg skrev KOM SÅ med ketchup på dugen. Det sidste bogstav dryppede lidt i overtiden."
        ]
      },
      {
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
        text: "Dub en pornofilm i dit køkken",
        pairs: [[0,1],[2,5]],
        examples: [
          "Jeg æltede grapefrugten med gummihandske. Lydmanden bad mig tage den lidt mere med ro.",
          "Jeg klemte en næsten tom remouladetube ned i ferskenlagen. Instruktøren bad om et lidt tørrere take."
        ]
      },
      {
        text: "Indspil et mord til en krimi",
        pairs: [[0,3],[2,4]],
        examples: [
          "Ét dask på grapefrugten med grydeskeen. Så var der en ledig stilling som godsejer.",
          "Jeg trådte på chipsene og væltede dåsen ned ad trappen. Sådan døde en mand på 120 kilo."
        ]
      },
      {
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
        text: "Skjul hullet efter en stripperstang",
        pairs: [[0,1],[2,3]],
        examples: [
          "Måtten dækkede hullet i gulvet. En langstilket rose hang ned fra hullet i loftet.",
          "Jeg tapede en boligside op over hullet. Lejligheden fik lige et ekstra køkken."
        ]
      },
      {
        text: "Sælg din sexkælder som wellnessrum",
        pairs: [[1,5],[0,4]],
        examples: [
          "Rosenblade på briksen og duftlys i håndjernene. Ejendomsmægleren skrev parmassage.",
          "Man fik et glas hvidvin og tørrede fødderne på vej ind. Det gav mig tid til at gemme gyngen."
        ]
      },
      {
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
        text: "Mal en sixpack til nøgenkalenderen",
        pairs: [[0,1],[4,5]],
        examples: [
          "Jeg duppede seks brune firkanter på maven. Svampen havde lige den størrelse, jeg altid har drømt om.",
          "Jeg tegnede med olie og dryssede barens krummer i stregerne. Endelig kunne man se, at jeg tog protein."
        ]
      },
      {
        text: "Snyd dig til et før- og efterbillede",
        pairs: [[2,3],[0,4]],
        examples: [
          "Før målte jeg over tunen under trøjen. Efter havde jeg spist den.",
          "Før var jeg bleg. Efter var jeg brun og blank. Min træner lagde straks prisen op."
        ]
      },
      {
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
        text: "Servér en pølse i negligé",
        pairs: [[1,5],[3,4]],
        examples: [
          "Jeg sprøjtede et blondemønster på pølsen. Den blev serveret med en lille klat selvtillid.",
          "Jeg lod en hvid asparges stikke op af en nederdel af karse. Naturtarmen havde fri."
        ]
      },
      {
        text: "Servér mandehørm på et fad",
        pairs: [[0,5],[2,4]],
        examples: [
          "Jeg satte to pølser i hvert brød og kaldte retten Fire fyre i en dobbeltseng.",
          "Jeg gav chilien brysthår af karse. Den hed Brian og kørte på knallert."
        ]
      },
      {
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
        text: "Hold statsbegravelse for en reje",
        pairs: [[0,1],[2,5]],
        examples: [
          "Kisten var af svensk træ. Der lå én krans fra hele fiskeafdelingen.",
          "Jeg rejste kiksen som gravsten og foldede servietten på halv stang."
        ]
      },
      {
        text: "Byg verdens mindste stripklub",
        pairs: [[0,4],[3,5]],
        examples: [
          "Jeg stak en tandstikker gennem æsken. Scenen kunne skubbes ind, når mor kom på besøg.",
          "En revet serviet blev til frynsegardin. Romkuglen hang i loftet som diskokugle."
        ]
      },
      {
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
        text: "Sælg dit første fodfoto",
        pairs: [[0,5],[1,3]],
        examples: [
          "Jeg lakerede kun storetåen og tog ét billede. De fire andre koster ekstra.",
          "Jeg bandt en sløjfe om anklen uden på strømpen. Køberen havde bestilt gaveindpakning."
        ]
      },
      {
        text: "Gør opvaskebaljen til et fodspa",
        pairs: [[2,4],[1,4]],
        examples: [
          "To skiver citron og en håndfuld salt. Mine tæer troede, de var på badehotel.",
          "Jeg fyldte en strømpe med havsalt og lod den trække som en kæmpe tepose."
        ]
      },
      {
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
        text: "Opfind en religion før frokost",
        pairs: [[0,2],[1,5]],
        examples: [
          "Jeg læste horoskopet højt og brød citronmånen i tolv stjernetegn.",
          "Jeg indførte altergang med koffein og knas. Menigheden sad ikke ned én eneste gang."
        ]
      },
      {
        text: "Uddriv en dæmon af din støvsuger",
        pairs: [[3,5],[0,4]],
        examples: [
          "Jeg bandt et kors af snørebånd og fodrede den med pebernødder, til den hostede min ørering op.",
          "Jeg rullede bladet til en megafon og blæste i sugerørene. Den var åbenbart bange for panfløjter."
        ]
      },
      {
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
        text: "Giv din kønsbehåring en sideskilning",
        pairs: [[0,4],[1,2]],
        examples: [
          "Jeg redte mod øst og gav det et pust. Det var første gang, der var udsigt til begge sider.",
          "Jeg tegnede en midterstribe og satte hår i to totter. Så flyttede jeg hele vejen lidt til venstre."
        ]
      },
      {
        text: "Tag hævn over en dårlig permanent",
        pairs: [[3,5],[0,1]],
        examples: [
          "Jeg pakkede vat ind i film og sendte frisøren en naturtro kopi af resultatet.",
          "Jeg sprayede håret gråt og tegnede vrede bryn. Så stillede jeg op som salonens nye profilbillede."
        ]
      },
      {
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
        text: "Hold DM i falske orgasmer",
        pairs: [[0,2],[1,4]],
        examples: [
          "Tre fløjt og højst 30 sekunder. En fra Silkeborg blev diskvalificeret for tyvstart.",
          "Jeg førte karakterbog og gav et sprøjt flødeskum for kunstnerisk indtryk."
        ]
      },
      {
        text: "Gør sovekammeret klar til VAR",
        pairs: [[4,5],[0,3]],
        examples: [
          "Jeg tapede midterlinjen op og noterede, hvem der stjal dynen i overtiden.",
          "Ét fløjt og en skål popcorn. Nu skulle vi se den omdiskuterede albue i langsom gengivelse."
        ]
      },
      {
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
        text: "Fjern to balletryk fra et vindue",
        pairs: [[0,1],[2,5]],
        examples: [
          "Jeg pudsede begge kinder væk. Nu ved jeg, hvorfor genboen plejer at vinke med begge hænder.",
          "Jeg dækkede ruden med plastik og begyndte at lede efter en stuelejlighed med matteret glas."
        ]
      },
      {
        text: "Udstil din røv som moderne kunst",
        pairs: [[4,5],[0,2]],
        examples: [
          "Jeg lavede et smøraftryk midt i boligsektionen og kaldte værket To værelser med udsigt.",
          "Jeg klippede en rund åbning i sækken og lod kluden falde ved ferniseringen."
        ]
      },
      {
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
        text: "Åbn en topløs kaffebar hjemme",
        pairs: [[0,3],[1,4]],
        examples: [
          "Jeg øvede mig i at skumme mælken på sikker afstand af begge brystvorter.",
          "Jeg dryssede kanel gennem et hjerte og tog piben i munden. Så havde kunderne noget at kigge op på."
        ]
      },
      {
        text: "Optag en erotisk vejrudsigt",
        pairs: [[0,5],[2,3]],
        examples: [
          "Jeg fyldte handskerne med mælk og lod to lavtryk mødes over Storebælt.",
          "Jeg lagde en ananasring som sol og hældte kaffen langsomt op. Det blev hedt syd for bæltestedet."
        ]
      },
      {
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
        text: "Fang en krabbe på molen",
        pairs: [[0,1],[2,5]],
        examples: [
          "Jeg bandt en klemme i snoren. Nu manglede jeg bare en klo i den anden ende.",
          "Jeg spændte bacon fast på min pind med en elastik. Der var bid før morgenmad."
        ]
      },
      {
        text: "Åbn en café for havnens krabber",
        pairs: [[2,4],[0,3]],
        examples: [
          "Jeg vendte spanden på hovedet og serverede små stykker bacon på tagterrassen.",
          "Jeg satte bidder af dellen i klemmer langs kajen. Så var der fri buffet."
        ]
      },
      {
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
        text: "Find din cykel på Nørreport",
        pairs: [[0,1],[2,3]],
        examples: [
          "Jeg bandt en sløjfe på sadelbetrækket. Kun én af de 800 damecykler havde hårpynt.",
          "Jeg lyste hen over stativet. Min cykel lyste tilbage med tre striber på kurven."
        ]
      },
      {
        text: "Pynt fars cykel til fødselsdag",
        pairs: [[0,4],[1,5]],
        examples: [
          "Jeg bandt et kort på styret. Der stod »60 år og stadig i tredje gear«.",
          "Jeg satte klemmer som takker rundt om betrækket. Så var sadlen kronet til dagen."
        ]
      },
      {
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
        text: "Send en hjemmelavet drage til vejrs",
        pairs: [[1,4],[2,5]],
        examples: [
          "Jeg bandt snor i begge hanke. Det var første gang, indkøbsposen tog mig med ud.",
          "Jeg foldede forsiden om et kryds af sugerør. Nu fløj gårsdagens nyheder over Fanø."
        ]
      },
      {
        text: "Se hvor vinden kommer fra",
        pairs: [[0,2],[1,5]],
        examples: [
          "Jeg klippede bunden af papirposen og holdt åbningen stiv med sugerør. En hel lille lufthavn.",
          "Jeg bandt en strimmel af vejrudsigten i en snor. Den var uenig med avisen."
        ]
      },
      {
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
        text: "Find rådyrets vej gennem skoven",
        pairs: [[0,1],[2,5]],
        examples: [
          "Jeg tegnede hvert klovspor ind på blokken. Efter et kvarter var jeg tilbage ved bilen.",
          "Jeg lagde en pose over det våde spor og talte tåspidser med lup. To spidser, nul snørebånd."
        ]
      },
      {
        text: "Tag et træ med hjem på papir",
        pairs: [[3,4],[0,2]],
        examples: [
          "Jeg lagde papiret på stammen og gned med kridt. Bøgen gav sin autograf.",
          "Jeg tegnede bladets årer gennem luppen. Hele skoven kunne være på blokken."
        ]
      },
      {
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
        text: "Åbn en loppebod på torvet",
        pairs: [[0,1],[2,3]],
        examples: [
          "Jeg satte priser på alt. Min stol kostede lidt ekstra, så jeg kunne blive siddende.",
          "Madkassen blev kasseapparat med et krus til hver mønt. Der var god plads til sedler."
        ]
      },
      {
        text: "Opfind en møntfod til markedet",
        pairs: [[0,4],[1,5]],
        examples: [
          "En gul prik kostede én makron. Der gik inflation i det efter kaffen.",
          "Jeg tegnede tikronesedler med torvets springvand på. Kursen var flydende."
        ]
      },
      {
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
        text: "Byg en kælk inden tøvejr",
        pairs: [[0,1],[2,3]],
        examples: [
          "Jeg fyldte sækken med gamle nyheder. Det gav blød landing på de hårde fakta.",
          "Jeg bandt en snor i kassen. Så var der både slæde og gratis hjemtransport op ad bakken."
        ]
      },
      {
        text: "Lav en målstreg på kælkebakken",
        pairs: [[3,4],[1,5]],
        examples: [
          "Jeg målte bredden med snoren og satte et flag i hver side. Snoren kom hjem i lommen.",
          "Jeg skar MÅL ud i avisen og dryssede sukker over den bare plet nederst på bakken."
        ]
      },
      {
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
        text: "Få din vandremakker i mål",
        pairs: [[0,1],[3,4]],
        examples: [
          "Jeg pakkede hans hæl ind og gav ham tørre sokker. Så fik vi begge fødder med hjem.",
          "Jeg skrev »Kun ét sving mere« på bananen. Den lignede faktisk ruten."
        ]
      },
      {
        text: "Tæl kilometerne på Hærvejen",
        pairs: [[1,2],[4,5]],
        examples: [
          "Jeg flyttede en rosin fra den ene rene sok til den anden for hver kilometer.",
          "Jeg satte en streg på indpakningen for hver kilometer. Ved ti åbnede jeg regnskabet."
        ]
      },
      {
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
        text: "Byg et slot i vandkanten",
        pairs: [[0,1],[2,3]],
        examples: [
          "Jeg vendte spanden og skar vinduer med skeen. Alle værelser fik havudsigt.",
          "Jeg støbte fire tårne i krusene. Da isen var spist, havde vi også en dobbeltport."
        ]
      },
      {
        text: "Åbn en færgerute i voldgraven",
        pairs: [[2,5],[3,4]],
        examples: [
          "Jeg skar et krus på langs og satte bamser på dækket. Alle havde købt returbillet.",
          "Jeg lagde sugerør mellem ispindene som pontoner. Isen var broafgiften."
        ]
      },
      {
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
        text: "Giv morgenmaden overskæg",
        pairs: [[0,1],[4,5]],
        examples: [
          "Jeg tegnede to røde krøller under den største luftboble i brødet. Godmorgen, oberst!",
          "Jeg lagde to buede bananskiver under blommen. Spejlægget lignede min gamle pedel."
        ]
      },
      {
        text: "Byg Rundetårn til søndagsbrunch",
        pairs: [[0,2],[3,4]],
        examples: [
          "Jeg stak brød og ost ud i cirkler og stablede dem. Osten blev den gule trappe.",
          "Jeg rejste en halv banan på højkant og satte blåbær i kø ved indgangen."
        ]
      },
      {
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
        text: "Red sokkerne fra at blive væk",
        pairs: [[2,3],[1,5]],
        examples: [
          "Jeg samlede parrene med elastikker og lagde dem i vaskeposen. Ingen tog på solotur.",
          "Jeg skrev et navn på hver klemme. På tørresnoren var der fast plads til begge tvillinger."
        ]
      },
      {
        text: "Start en eftersøgning i bryggerset",
        pairs: [[0,1],[4,5]],
        examples: [
          "Jeg hængte den enlige sok op ved maskinen med tre klemmer. Et nøje signalement.",
          "Jeg skrev »Har du set min makker?« på mærkerne og satte dem på alle vasketøjskurvene."
        ]
      },
      {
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
        text: "Hold filmpremiere i stuen",
        pairs: [[0,5],[1,2]],
        examples: [
          "Jeg delte popcornene i krus. Bagerste række kunne få gratis opfyldning ved komfuret.",
          "Jeg klipsede to baner bagepapir op som fortæppe. Det knitrede som i en rigtig biograf."
        ]
      },
      {
        text: "Lav skyggespil over sofaen",
        pairs: [[1,3],[2,5]],
        examples: [
          "Jeg lyste gennem bagepapiret og lod min hånd spille en kanin med sceneskræk.",
          "Et krus med to klemmeører blev til en kæmpe hare foran læselampen."
        ]
      },
      {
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
        text: "Vand stueplanten i ferien",
        pairs: [[0,1],[2,3]],
        examples: [
          "Jeg lagde en våd snor fra flasken ned i jorden. Planten fik sin egen lille vandledning.",
          "Jeg fyldte kartonen med vand. Naboen fik et sugerør som målepind. To centimeter om tirsdagen."
        ]
      },
      {
        text: "Giv vindueskarmen navneskilte",
        pairs: [[4,5],[1,2]],
        examples: [
          "Jeg skrev Birger og Birgit på ispindene og gav de to birkefigner hver sit skilt.",
          "Jeg klippede SØDMÆLK ud af kartonen og bandt det om min kaktus. Den er lidt af en blød type."
        ]
      },
      {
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
        text: "Bag et kuld snegle med øjne",
        pairs: [[0,2],[3,4]],
        examples: [
          "Jeg rullede dejen til huse og gav hver snegl to rosinøjne. Én kiggede begge veje.",
          "Jeg limede to mandler på hver kanelsnegl med glasur. De så ret overraskede ud."
        ]
      },
      {
        text: "Få køkkenet til at dufte af jul",
        pairs: [[0,1],[3,5]],
        examples: [
          "Jeg dryssede dejen med kanel og bagte den. Så kom familien ud af vinterhi.",
          "Jeg ristede mandler med revet citronskal. Selv emhætten lugtede af julemarked."
        ]
      },
      {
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
        text: "Få farmors stel helt frem",
        pairs: [[0,1],[2,5]],
        examples: [
          "Jeg tapede avispapir om alle hankene. Tekopperne ankom med hver sin turban.",
          "Jeg lagde filtre mellem underkopperne og papkrus over de fine æggebægre."
        ]
      },
      {
        text: "Mærk den vigtigste flyttekasse",
        pairs: [[1,3],[0,2]],
        examples: [
          "Jeg skrev »ÅBN FØRST« på tape hen over kassen med elkedlen. Min bror adlød straks.",
          "Jeg klippede ordet KAFFE ud af tilbudsavisen og lagde det i et filter øverst på kassen."
        ]
      },
      {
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
        text: "Forvandl sofaen til et rumskib",
        pairs: [[0,2],[4,5]],
        examples: [
          "Jeg foldede sølv om krusene og satte dem som dyser bag hynderne. Klar til afgang.",
          "Jeg lagde chokoladelinser på et ark køkkenrulle som knapper på instrumentbrættet. Vi spiste os hele vejen til Mars."
        ]
      },
      {
        text: "Vis månen over spisebordet",
        pairs: [[0,1],[3,5]],
        examples: [
          "Jeg krøllede en sølvkugle og belyste den fra siden. Det var en halvstor halvmåne.",
          "Jeg lavede en hvid skive af skumfiduser med mørke kratere af chokolade på et fad."
        ]
      },
      {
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
        text: "Få madpakken til at smile",
        pairs: [[0,1],[2,5]],
        examples: [
          "Jeg tegnede et grin på indpakningen. Det blev bredere for hver bid.",
          "To røde kinder og en buet agurkemund. Nu griner leverpostejen også."
        ]
      },
      {
        text: "Byg et højhus til frokost",
        pairs: [[3,4],[2,4]],
        examples: [
          "Jeg lagde skiftevis knækbrød og ost. Sjette sal var allerede udlejet til min mave.",
          "Jeg satte tomater i hjørnerne som søjler mellem osteskiverne. Der var altan til alle."
        ]
      },
      {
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
        text: "Skaf en tønde til fastelavn",
        pairs: [[0,1],[3,5]],
        examples: [
          "Jeg bandt dåsen op med sløjfer. Vi trak i båndene, til låget gav sig.",
          "Jeg lagde karameller mellem to tallerkener og foldede kanterne sammen. Ét klap var rigeligt."
        ]
      },
      {
        text: "Få katten på fastelavnsriset",
        pairs: [[1,2],[3,4]],
        examples: [
          "Jeg tegnede små sorte katte på lange hvide bånd. Alle ni liv kom op at hænge.",
          "Jeg klippede spidse ører på en tallerken og stak seks sorte knurhår gennem kinderne."
        ]
      },
      {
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
        text: "Red æresporten til sølvbrylluppet",
        pairs: [[0,1],[2,3]],
        examples: [
          "Jeg snoede sølv om snoren og hængte et kæmpe 25-tal over hoveddøren.",
          "Jeg duppede blå kanter på filtrene og foldede dem til blomster i hullerne mellem grenene."
        ]
      },
      {
        text: "Få sølvbrudeparret ud af huset",
        pairs: [[4,5],[1,3]],
        examples: [
          "Jeg flækkede de lune rundstykker og lod smørret smelte. Det virkede bedre end første vers.",
          "Jeg skrev »Morgenmad i gården« på en seddel og firede den ned foran soveværelsesvinduet."
        ]
      },
      {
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
        text: "Del tolv point ud i Grand Prix",
        pairs: [[2,4],[0,5]],
        examples: [
          "Jeg skrev 12 på bunden af et krus og holdt det op. Danmark kunne læse det fra sofaen.",
          "Hvert land fik sin farve serviet. Jeg lagde alle tolv linser hos Norge."
        ]
      },
      {
        text: "Byg en scene til vindersangen",
        pairs: [[1,2],[0,3]],
        examples: [
          "Jeg lagde sølvpapir over fire omvendte krus. Scenen kunne lige bære vores fjernbetjening.",
          "Jeg satte to pinde i sofapuderne og hængte servietter op som scenetæppe."
        ]
      },
      {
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
        text: "Pynt kagen til en lystfisker",
        pairs: [[3,5],[0,2]],
        examples: [
          "Jeg viklede en orm om hver lille flagstang. Nu var der bid i hele fødselsdagen.",
          "Jeg lagde månen som en gul båd i et hav af blå papirbølger på bordet."
        ]
      },
      {
        text: "Få hele selskabet til at tælle år",
        pairs: [[1,4],[0,5]],
        examples: [
          "Jeg satte lys i brunsvigeren og bad gæsterne tælle efter. Vi løb tør ved 39, som aftalt.",
          "Jeg hængte en lang papirstrimmel op med et flag for hvert år. Vi måtte ud i gangen."
        ]
      },
      {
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
        text: "Få nytårsklokken til at slå tolv",
        pairs: [[2,4],[3,5]],
        examples: [
          "Jeg lod tolv mandler falde én ad gangen i et krus tæt på mikrofonen. Dong, dong, dong.",
          "Jeg stillede uret til midnat og byggede et klokketårn af kransekage udenom."
        ]
      },
      {
        text: "Lav et festligt drys til midnat",
        pairs: [[0,1],[2,5]],
        examples: [
          "Jeg klippede julens sidste gavepapir i bittesmå stjerner. Støvsugeren får dem i morgen.",
          "Jeg smuldrede kransekage i krus og dryssede det over isen klokken tolv. Spiselig konfetti."
        ]
      },
      {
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
        text: "Åbn en saftebod til vejfesten",
        pairs: [[0,3],[1,2]],
        examples: [
          "Jeg tog fem kroner for hyldeblomst og seks, hvis citronskiven også skulle med hjem.",
          "Jeg mosede bær over is og kaldte det Hindbærvej. Vi bor på Brombærvej."
        ]
      },
      {
        text: "Giv sommerdrikken en parasol",
        pairs: [[4,5],[3,4]],
        examples: [
          "Jeg satte en omvendt form på sugerøret. Så fik saften skygge før gæsterne.",
          "Jeg skar en tynd citronskive og stak et sugerør gennem midten. Solgul markise!"
        ]
      },
      {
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
        text: "Hold sankthans uden et bål",
        pairs: [[0,3],[2,4]],
        examples: [
          "Jeg rejste et bål af saltstænger og stak røde papirflammer i toppen. Brændet knasede.",
          "Jeg fordelte lyskæden i krøllede poser. Man kunne varme sig på stemningen."
        ]
      },
      {
        text: "Tryl en solnedgang frem i regnvejr",
        pairs: [[0,5],[1,2]],
        examples: [
          "Jeg lod en gul ballon synke langsomt ned bag en rød serviet. Alle nåede et billede.",
          "Jeg satte lys bag flaskerne i vinduet. Så fik vi solnedgang på hele glasverandaen."
        ]
      },
      {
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
        text: "Tag afsked med kontorets tekonge",
        pairs: [[1,4],[0,3]],
        examples: [
          "Jeg bandt en krans af tebreve. Han bar kamille med stor værdighed.",
          "Jeg skrev »Tak for trækket« på 38 sedler og dækkede hans skærm i gult."
        ]
      },
      {
        text: "Saml kollegernes bedste råd",
        pairs: [[1,3],[0,5]],
        examples: [
          "Alle skrev et råd på et tebrev. Så kunne han lade det trække lidt.",
          "Vi gemte et råd under hver chokolade. Under marcipanen stod der »Tag to«."
        ]
      },
      {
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
        text: "Invitér din nabo på morgenmad",
        pairs: [[0,4],[1,5]],
        examples: [
          "Jeg lagde et kort mellem to tebirkes. »Jeg kan umuligt klare begge to alene.«",
          "Jeg skrev »Har du kaffe?« på posen og bankede på med seks lune argumenter."
        ]
      },
      {
        text: "Skriv jeres navne på morgenbrødet",
        pairs: [[1,3],[0,2]],
        examples: [
          "Jeg flækkede en bolle og skrev et navn på hver halvdel med jordbær. Perfekt par.",
          "Jeg tegnede vores forbogstaver i smør på birkesene. Mit smeltede først."
        ]
      },
      {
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
        text: "Følg dit crush hjem i regnen",
        pairs: [[0,4],[2,3]],
        examples: [
          "Jeg havde én paraply og to kopper. Hun tilbød at holde paraplyen. Perfekt fordeling.",
          "Jeg lånte ham regnfrakken og gik selv med avisen over hovedet. Vi valgte den korte vej."
        ]
      },
      {
        text: "Få regnvejret til at vare længere",
        pairs: [[3,5],[0,1]],
        examples: [
          "Vi løste krydsord under halvtaget. Jeg påstod, at nedbør var på syv bogstaver.",
          "Under paraplyen spiste vi én vingummi for hver bil med viskerne i gang. Det tog lidt tid."
        ]
      },
      {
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
        text: "Send et kærligt gækkebrev",
        pairs: [[3,4],[0,1]],
        examples: [
          "Jeg klippede et hjerte i filteret. Så var der en klar hentydning til kaffe.",
          "Jeg skrev »Mit navn det står med prikker« på kortet. Bo er et svært navn at skjule."
        ]
      },
      {
        text: "Giv din hemmelige ven et spor",
        pairs: [[0,5],[1,4]],
        examples: [
          "Jeg lagde en chokoladeknap på kortet for hvert bogstav i mit navn. En forsvandt undervejs.",
          "Jeg tegnede vores faste cafébord på filteret. Selv den skæve stol kom med."
        ]
      },
      {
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
        text: "Del den sidste is med dit crush",
        pairs: [[3,5],[0,1]],
        examples: [
          "Vi havde ét bæger og én ske. Jeg delte isen med låget, så hun fik skeen.",
          "Jeg tabte min egen is. Vi delte hendes vaffel over to servietter og grinede hele vejen hjem."
        ]
      },
      {
        text: "Tegn en hilsen til din sommerflirt",
        pairs: [[4,5],[1,2]],
        examples: [
          "Jeg skrev HEJ på vaniljeisen med chokoladesauce. Så måtte jeg skynde mig at sige resten.",
          "Jeg tegnede to små jordbærhjerter på en serviet. Ét til hver side af kioskvinduet."
        ]
      },
      {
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
        text: "Byd din gamle flamme op til dans",
        pairs: [[0,1],[3,5]],
        examples: [
          "Jeg tegnede to felter på blokken. Ja og nej. Hun tilføjede »kun hvis det er disco«.",
          "Jeg bandt en sløjfe om rosen og bukkede så dybt, at vi begge begyndte at grine."
        ]
      },
      {
        text: "Husk trinene til den første vals",
        pairs: [[0,3],[2,4]],
        examples: [
          "Jeg tegnede fødder på papiret og bandt båndet om den fod, der skulle begynde.",
          "Jeg lagde tre lommetørklæder på bordet og flyttede tyggegummipakken rundt i valsetakt."
        ]
      },
      {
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
        text: "Invitér til en gammel dansk film",
        pairs: [[2,5],[0,4]],
        examples: [
          "Jeg skrev »Skal vi se en film fra dengang biler havde øjenvipper?« på et kort fra Bakken.",
          "Jeg mødte op med biografmenu til to og foreslog den sort-hvide med vores yndlingspar."
        ]
      },
      {
        text: "Reservér to pladser i sofaen",
        pairs: [[3,4],[1,5]],
        examples: [
          "Vi valgte hver et mærke til vores flaske og stillede dem ved siden af hinanden på sofabordet.",
          "Jeg skrev række og plads på papiret om to fyldte chokolader og lagde dem på de bedste puder."
        ]
      },
      {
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
        text: "Vis din date Karlsvognen",
        pairs: [[0,2],[4,5]],
        examples: [
          "Jeg tegnede vognen i notesbogen og lod hende finde den gennem det tomme chipsrør.",
          "Jeg lagde syv stykker slik på tæppet. Den her Karlsvogn kunne også køre i regnvejr."
        ]
      },
      {
        text: "Find bænken til jeres stjernestund",
        pairs: [[1,3],[2,4]],
        examples: [
          "Jeg trak den røde pose over lygten. Nu kunne vi finde bænken uden at miste natteblikket.",
          "Jeg tegnede et kort i notesbogen. Ved krydset lå bænken med vores ternede tæppe."
        ]
      },
      {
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
        text: "Genskab jeres første møde",
        pairs: [[2,3],[0,4]],
        examples: [
          "Vi delte en snitte på samme bænk og tog et billede. Jeg fik igen glasur på næsen.",
          "Jeg ventede med tulipaner ved fontænen på kortet. Denne gang kom jeg til den rigtige fontæne."
        ]
      },
      {
        text: "Tæl årene siden første kys",
        pairs: [[0,1],[3,5]],
        examples: [
          "Jeg bandt en lille sløjfe om én stilk for hvert år. Der var lige én stilk i overskud.",
          "Vi tegnede en streg på kageposen for hvert år, vi kunne huske. To snitter senere passede tallet."
        ]
      },
      {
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
        text: "Åbn et museum for gamle madpakker",
        pairs: [[0,1],[3,4]],
        examples: [
          "Jeg satte snor om ostemaden. Man må kun røre ved den på kulturnatten.",
          "Jeg skrev »Vindruer fra vikingetiden« på posen. Der var én, der ville donere sin frokost."
        ]
      },
      {
        text: "Få en skoleklasse gennem museet",
        pairs: [[1,5],[2,3]],
        examples: [
          "Jeg var lokomotiv med fjernlys. Alle, der holdt i snoren, var museumstoget.",
          "Jeg tegnede to store ører på krusene og lyttede efter løb. Den virkede også på lærerne."
        ]
      },
      {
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
        text: "Skjul din bøde på biblioteket",
        pairs: [[0,4],[1,5]],
        examples: [
          "Jeg pakkede regningen ind som en roman og gav den titlen »Gælden« på en gul seddel.",
          "Jeg tegnede vores årsbudget på kartonen. Bøden stod under kultur, lige under sugerøret."
        ]
      },
      {
        text: "Byg en bogstøtte til krimihylden",
        pairs: [[0,3],[2,5]],
        examples: [
          "Jeg målte mellemrummet og foldede en harmonika af bogpapir. Så blev der plads til en morder mere.",
          "Juicen holdt de indbundne bøger. Skumbananerne blev klemt ind blandt de bløde sager."
        ]
      },
      {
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
        text: "Før regnskab for kolonihaven",
        pairs: [[3,4],[0,5]],
        examples: [
          "Jeg skrev alle udgifter med rødt på bonrullen. Den nåede gennem hækken til min bankrådgiver.",
          "Agurken var årets søjlediagram. Karsen var min opsparing efter køb af drivhus."
        ]
      },
      {
        text: "Åbn et kurbad for dine radiser",
        pairs: [[0,2],[1,5]],
        examples: [
          "Jeg rev agurken i mundrette ansigtsmasker og lagde en fin tåge hen over bedet.",
          "Jeg bød på en lille skrubbetur i knuste kerner og en solseng med nyklippet grønt betræk."
        ]
      },
      {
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
        text: "Hold bogklub uden at have læst",
        pairs: [[0,5],[1,4]],
        examples: [
          "Jeg satte farvede streger under ugens horoskop og kaldte det tolv korte personportrætter.",
          "Jeg delte slikket ud af posen. Vi brugte to timer på at diskutere, hvem der havde taget de sorte."
        ]
      },
      {
        text: "Genopfør romanens store kys",
        pairs: [[2,3],[0,1]],
        examples: [
          "Jeg tapede to slikkepinde sammen. Nu sad hovedpersonerne fast i hinanden indtil næste bind.",
          "Jeg klippede et læsebrev og to munde ud af bladet. Papirposen spillede begge roller."
        ]
      },
      {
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
        text: "Hold OL for strikkeklubben",
        pairs: [[1,3],[2,4]],
        examples: [
          "Vi slog ti masker op og løb stafet med garnrullen. Spisepinde er fine, indtil nogen bestiller nudler.",
          "Vi spillede curling med kapsler hen over spisebordet. Ostepopsene var koste med ostesmag."
        ]
      },
      {
        text: "Genskab de forsvundne skakbrikker",
        pairs: [[0,4],[1,5]],
        examples: [
          "Jeg stillede hver kapsel på et spillekort. Kongen var konge, og bonden var en toer med ambitioner.",
          "Jeg stillede knapperne på række. De to spisepinde var vores langtrækkende løbere."
        ]
      },
      {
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
        text: "Giv en stjerne din dates navn",
        pairs: [[2,3],[0,1]],
        examples: [
          "Jeg satte en pil på postkortets nattehimmel og skrev »Birthe, lige over Storebæltsbroen«.",
          "Jeg prikkede L-I-V i sækken med en tandstik og holdt den op mod gadelampen."
        ]
      },
      {
        text: "Lok din flirt ind under tæppet",
        pairs: [[4,5],[0,5]],
        examples: [
          "Jeg åbnede en lille bar med kakao og slik under tæppet. Der var én ledig plads.",
          "Jeg lagde sækken under tæppet mod duggen og tilbød fælles håndvarme om koppen."
        ]
      },
      {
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
        text: "Gør kaffeskummet lidt uartigt",
        pairs: [[0,1],[1,2]],
        examples: [
          "Jeg satte en lille kakaoprik midt på hver latte og skubbede kopperne helt tæt sammen.",
          "Jeg dryssede kakao på skummet og tegnede to runde baller med skaftet af skeen."
        ]
      },
      {
        text: "Aftal en ny date før sidste slurk",
        pairs: [[0,4],[3,4]],
        examples: [
          "Jeg skrev »Samme tid i morgen?« under bunden af min kop og tog en meget lang slurk.",
          "Jeg tegnede to felter på servietten. Hun satte kryds ved både morgenmad og aftensmad."
        ]
      },
      {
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
        text: "Genkend din date på en fyldt bar",
        pairs: [[0,1],[2,5]],
        examples: [
          "Vi havde aftalt en gul rose i en grøn flaske. Resten af baren gik heldigvis i fadøl.",
          "Han skulle læse sport bag mørke glas. Han var den eneste, der holdt stillingen på hovedet."
        ]
      },
      {
        text: "Forklar rosen til den forkerte",
        pairs: [[0,4],[1,3]],
        examples: [
          "Jeg satte mærket med »Til dig« på rosen og lod diskret navnet blive i lommen.",
          "Jeg bød begge tvillinger på popcorn og grøn sodavand og påstod, at rosen var præmien i en navnequiz."
        ]
      },
      {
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
        text: "Opfind hul 19 på minigolfdaten",
        pairs: [[1,2],[3,4]],
        examples: [
          "Jeg lagde et krus på siden og snoede en hjerteformet bane hen til det med lakrids.",
          "Vi spiste isene og trillede bolcher ned i de tomme vafler. Vinderen fik lov at invitere ud."
        ]
      },
      {
        text: "Giv taberen en romantisk præmie",
        pairs: [[0,5],[2,3]],
        examples: [
          "Jeg skrev »Et privat kursus i tæt kropsføring« på kortet og tegnede en meget lille golfkølle.",
          "Jeg bandt et kæmpe bolche i en lakridssnor og overrakte hende mit bankende sukkerhjerte."
        ]
      },
      {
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
        text: "Red en bukseflænge til bowling",
        pairs: [[2,4],[0,5]],
        examples: [
          "Jeg tapede en hel midterside ind i bukserne. Nu var der lædersæder i begge sider.",
          "Jeg hæftede en sort strømpe over sprækken. Det lignede næsten en baglomme."
        ]
      },
      {
        text: "Imponér din flirt med lejede sko",
        pairs: [[0,1],[2,3]],
        examples: [
          "Jeg pudsede skoene og viste mine to ens strømper frem. Hun havde mødt mig før.",
          "Jeg foldede en sløjfe af papir og tapede den på skoen, der altid glider frem til sidst."
        ]
      },
      {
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
        text: "Flirt på cykel ved det røde lys",
        pairs: [[0,1],[4,5]],
        examples: [
          "Jeg løftede den røde slikkepind og blinkede med forlygten. Han holdt også for grønt.",
          "Jeg viste hende blokken med »Kører du også her hver tirsdag, eller har jeg trænet forgæves?«"
        ]
      },
      {
        text: "Få en cykeldate ud af en punktering",
        pairs: [[2,3],[3,5]],
        examples: [
          "Jeg tilbød to energibarer for hjælp med lappen og en omvej langs søerne.",
          "Jeg skrev »Tak for lappen, kaffe?« på æsken, inden jeg gav den tilbage."
        ]
      },
      {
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
        text: "Fang dine trusser på bagagebåndet",
        pairs: [[0,5],[2,5]],
        examples: [
          "Jeg samlede blondesamlingen i posen og spændte den løbske kuffert sammen.",
          "Jeg satte en mærkat med »Håndvask« på posen og tog imod trusserne som en ansat på renseriet."
        ]
      },
      {
        text: "Fri ved bagageudleveringen",
        pairs: [[2,4],[0,1]],
        examples: [
          "Jeg skrev »Skal vi ha’ samme efternavn?« i navnefeltet og lod kufferten tage en runde.",
          "Jeg lagde remmen som en kæmpe ring om vores to kufferter og pyntede med røde hjerter."
        ]
      },
      {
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
        text: "Send et kys fra operabalkonen",
        pairs: [[3,5],[0,4]],
        examples: [
          "Jeg bandt en rød sløjfe om et lommetørklæde og sendte et luftkys ved hvert vink.",
          "Jeg lyste på billedet af det kyssende par i bladet og pegede på os to."
        ]
      },
      {
        text: "Få en duet med tenoren i pausen",
        pairs: [[1,2],[0,3]],
        examples: [
          "Jeg tilbød ham en pastil og gav os hver et krus at synge i, så vi kunne lyde dyre.",
          "Jeg satte et rødt bogmærke ved kærlighedsduetten og bad ham hjælpe med de høje toner."
        ]
      },
      {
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
        text: "Tø op til et kys i skiliften",
        pairs: [[0,2],[1,5]],
        examples: [
          "Jeg fik varmen i læberne med te og gav dem en omgang glidevoks i rejsestørrelse.",
          "Jeg bød på en skumfidus og delte min håndvarmer. Vi slap først hinanden på toppen."
        ]
      },
      {
        text: "Giv din skiflirt et hemmeligt tegn",
        pairs: [[1,4],[0,3]],
        examples: [
          "Jeg satte to skumfiduser på en chokoladestang. Det var vores aftalte nødsignal for mere hygge.",
          "Jeg havde lovet et kys på vanten, og med kirsebærfarvet pomade kunne hun se det på afstand."
        ]
      },
      {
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
        text: "Posér som museets frække statue",
        pairs: [[0,5],[3,4]],
        examples: [
          "Jeg draperede ponchoen om hoften og tog sokker på hænderne. Ren marmor fra håndleddene og ud.",
          "Jeg øvede statuens kyssemund i spejlet med en lakridskrølle midt i panden."
        ]
      },
      {
        text: "Tegn en diskret flirt til guiden",
        pairs: [[1,2],[1,3]],
        examples: [
          "Jeg tegnede os hånd i hånd på hvert sit kort. Hun måtte selv skubbe dem sammen.",
          "Jeg lagde lakridsen som et spørgsmålstegn oven på kortet med de to elskende."
        ]
      },
      {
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
        text: "Få lystfiskeren til at bide på",
        pairs: [[0,1],[3,4]],
        examples: [
          "Jeg trak majs på linen som en guldkæde og spurgte, om jeg var dagens fangst.",
          "Jeg tegnede et hjerte på hver delle og spurgte, om han var til fast fisk på fredage."
        ]
      },
      {
        text: "Servér en bid kærlighed på molen",
        pairs: [[2,5],[0,4]],
        examples: [
          "Jeg dækkede et stykke knækbrød med rejer to og to. Den enlige i hjørnet var mig.",
          "Jeg skrev »OS?« med majs i remouladen. Mågerne nåede kun at tage spørgsmålstegnet."
        ]
      },
      {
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
        text: "Bland en drink med et frækt navn",
        pairs: [[0,1],[3,4]],
        examples: [
          "Jeg lagde to røde bær på en bund af is og serverede »Kolde fødder, varme kinder«.",
          "Jeg gned glassets kant med lime, dyppede den i salt og døbte drinken »Slik mig på kanten«."
        ]
      },
      {
        text: "Vis bartenderen, at du er ledig",
        pairs: [[2,5],[0,4]],
        examples: [
          "Jeg satte to sugerør i min tonic og spurgte, om han fik fri, inden boblerne forsvandt.",
          "Jeg lagde et ensomt bær på en halv lime og spurgte, om han kendte min bedre halvdel."
        ]
      },
      {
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
        text: "Forfør på maskebal uden at tale",
        pairs: [[2,5],[3,4]],
        examples: [
          "Jeg bandt rosen om mit håndled med guldbånd og rakte hånden frem til en dans.",
          "Jeg tilbød en mønt for hendes tanker. Hun tog en pebermynte og rykkede tættere på."
        ]
      },
      {
        text: "Gør din maske mere mystisk",
        pairs: [[0,1],[0,4]],
        examples: [
          "Jeg holdt en sort serviet fast med elastikker og rev kun hul til det øje, jeg blinker med.",
          "Jeg foldede sort papir omkring to guldmønter, så jeg kunne stå der og se dyr ud."
        ]
      },
      {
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
        text: "Få din eks med på en kærlighedsduet",
        pairs: [[0,1],[2,3]],
        examples: [
          "Jeg pakkede børsten ind i sølvpapir og tilbød ham den fine mikrofon for en gangs skyld.",
          "Jeg satte ring om »måske finder I sammen igen« i horoskopet og skrev sangnummeret ved siden af."
        ]
      },
      {
        text: "Find din dybeste scorestemme",
        pairs: [[4,5],[0,4]],
        examples: [
          "Jeg hviskede »solbær og saltlakrids« så dybt over bordet, at hun troede, vi var til vinsmagning.",
          "Jeg holdt børsten som mikrofon og sang ned i den halvtomme saftflaske. Sikke en bund."
        ]
      },
      {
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
        text: "Indfør trafiklys til singlefesten",
        pairs: [[0,1],[2,5]],
        examples: [
          "Jeg delte røde og grønne strimler ud. Hvis man var i tvivl, kunne man altid tage dip.",
          "Vindruer betød »byd mig op«, og de gule bolsjer betød »jeg tygger lige færdig«."
        ]
      },
      {
        text: "Vis din type uden at sige noget",
        pairs: [[1,4],[3,5]],
        examples: [
          "Jeg lagde den lange agurk på den mindste tallerken og pegede op mod ham på to meter.",
          "Jeg byggede et par runde briller af druer og tandstikkere. Bibliotekaren nikkede."
        ]
      },
      {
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
        text: "Red en bh-strop under brudevalsen",
        pairs: [[0,2],[1,5]],
        examples: [
          "Jeg fæstnede et stykke bånd i kjolen med hårnåle og lod, som om én skulder altid havde haft sløjfe.",
          "Jeg snoede en nylonstrømpe til en ny strop og satte plaster over knuden, der kradsede."
        ]
      },
      {
        text: "Få en langsom dans med forloveren",
        pairs: [[3,4],[1,2]],
        examples: [
          "Jeg tilbød ham vand til de hurtige numre og tyggegummi til det nummer, hvor vi kom tæt på.",
          "Jeg bandt sløjfe om plasterpakken og spurgte, om han turde risikere tæerne til næste sjæler."
        ]
      },
      {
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
        text: "Mim jeres allerførste kys",
        pairs: [[0,1],[2,4]],
        examples: [
          "Jeg spillede skipper med lakridspiben og brugte paprøret som den kikkert, vi stødte næserne mod.",
          "Jeg lod to krus kysse hen over kringlen. Hele familien råbte »Bageren i Brønshøj!«"
        ]
      },
      {
        text: "Spil genert i en fræk stumfilm",
        pairs: [[1,3],[0,5]],
        examples: [
          "Jeg bed i piben og holdt bagepapir op foran mit ansigt. Man kunne lige ane rødmen.",
          "Jeg gemte mig bag et ark køkkenrulle med en pose raslende bønner som nervøse knæ."
        ]
      },
      {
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
        text: "Byg en kyssebod til vejfesten",
        pairs: [[0,5],[1,2]],
        examples: [
          "Jeg trak balloner på snor over lågen. Der var gratis luftkys, så længe lager haves.",
          "Jeg hængte avisen op i to klemmer og rev et lille hjerte ud i mundhøjde."
        ]
      },
      {
        text: "Aftal et kys, når lyset går",
        pairs: [[3,5],[1,4]],
        examples: [
          "Vi bandt ens knæklys om håndleddene med rødt bånd, så vi kunne finde hinanden, når lyset gik.",
          "Vi aftalte et fløjt og et kys bag lokalavisen. Det blev en stor aften for navnestoffet."
        ]
      },
      {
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
        text: "Vind festen som fræk havfrue",
        pairs: [[0,5],[1,3]],
        examples: [
          "Jeg foldede sølvskæl om benene og gav skuldrene strandglans med solcreme.",
          "Jeg farvede tungen havblå og satte en krone af saltstænger i håret. Havets fristelse, let saltet."
        ]
      },
      {
        text: "Hold hvedebrødsdage på altanen",
        pairs: [[2,5],[1,4]],
        examples: [
          "Jeg bød på ananasringe som vielsesringe og duften af charterferie direkte fra tuben.",
          "Jeg serverede en blå lagune med kokosbar og viste vej gennem altandøren til afgang 12."
        ]
      },
      {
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
        text: "Gem et frieri i et samlesæt",
        pairs: [[2,3],[1,4]],
        examples: [
          "Jeg skrev »Sættes på venstre hånd« på posen og lagde en vingummiring ved trin syv.",
          "Jeg tapede en gul seddel over sidste tegning med spørgsmålet »Skal vi samle resten af livet?«"
        ]
      },
      {
        text: "Forlæng en date med et klædeskab",
        pairs: [[0,5],[1,2]],
        examples: [
          "Jeg stillede colaerne frem og hældte snackskruer i skålen med beslag. Det tog lidt tid at sortere.",
          "Jeg mærkede lågerne med sedlerne »højre« og »endnu mere højre«. Han blev til morgenmad."
        ]
      },
      {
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
        text: "Skjul dine boxershorts på Teams",
        pairs: [[0,3],[2,5]],
        examples: [
          "Jeg samlede posen i taljen med klemmen og rejste mig i en nydelig sort nederdel.",
          "Jeg tapede et opslag om egetræsborde fast langs bordkanten. Nu havde jeg også et frontpanel."
        ]
      },
      {
        text: "Bed din kæreste om bukser i smug",
        pairs: [[1,4],[2,3]],
        examples: [
          "Jeg pegede fra sokkerne op mod navlen, da hun kom med kaffen. Hun kom tilbage med et bælte.",
          "Jeg satte en klemme ved billedet af et åbent klædeskab og skubbede bladet hen til ham."
        ]
      },
      {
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
        text: "Lad jeres tandbørster blive gift",
        pairs: [[1,2],[4,5]],
        examples: [
          "Jeg bandt børsterne sammen med tandtråd og erklærede dem for rette ægtefæller i medgang og mundskyl.",
          "Jeg byggede et alter af sæbe og rev en vatrondel så tynd, at den lignede et slør."
        ]
      },
      {
        text: "Læg et morgenkys på spejlet",
        pairs: [[0,3],[3,4]],
        examples: [
          "Jeg tegnede en hvid ramme med tandpasta og plantede mine røde læber i midten.",
          "Jeg trykte et lille kys på hver vatrondel og satte dem fugtige på glasset i hans øjenhøjde."
        ]
      },
      {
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
        text: "Byt din bh tilbage fra hunden",
        pairs: [[0,1],[4,5]],
        examples: [
          "Jeg bød én kiks for hver skål og en bold for at få stropperne med.",
          "Jeg raslede med en håndfuld tørfoder i posen. Så slap han min dyreste blonde og meldte sig ved kassen."
        ]
      },
      {
        text: "Få hunden ud af dobbeltsengen",
        pairs: [[0,3],[1,2]],
        examples: [
          "Jeg lagde en kiks på et blødt tæppe ved siden af sengen. Vi fik endelig plads til at ligge på tværs.",
          "Jeg tog bolden og poserullen frem. Så stod han selv klar til sidste luftetur."
        ]
      },
      {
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
        text: "Læs en opskrift som en hed roman",
        pairs: [[1,2],[3,4]],
        examples: [
          "Jeg læste kogetiden med dirrende stemme og gav de flåede tomater et øjeblik til at samle sig.",
          "»Riv mig,« hviskede parmesanen. Jeg lod en lang pause falde, inden pestoen kom på."
        ]
      },
      {
        text: "Skriv et kærestebrev i pasta",
        pairs: [[0,2],[2,5]],
        examples: [
          "Jeg knækkede spaghetti til bogstaver og satte et basilikumblad som prik over i’et i »dig«.",
          "Jeg skrev »Kom tættere på« på den tomme æske og lod spaghettien følge blyantstregerne."
        ]
      },
      {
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
        text: "Flirt med genboen fra altankassen",
        pairs: [[0,1],[2,5]],
        examples: [
          "Jeg fik tulipanerne i den tomme mostflaske til at bukke ud over rækværket, hver gang hun smilede.",
          "Jeg satte to kaffefiltre på pinde og vinkede med dem, til han forstod invitationen til kaffe."
        ]
      },
      {
        text: "Så et lille hint om forlovelse",
        pairs: [[3,4],[0,2]],
        examples: [
          "Jeg skrev »Vores bryllupsbuket, leveres til juni« på frøposen og lagde den ved hans nøgler.",
          "Jeg flettede tulipanerne om to spyd, så de dannede en brudebue mellem to potter karse."
        ]
      },
      {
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
        text: "Få et kys i hver reklamepause",
        pairs: [[0,2],[1,5]],
        examples: [
          "Jeg satte friske batterier i fjernbetjeningen og fandt kanalen med flest afbrydelser i bladet.",
          "Jeg lagde lommetørklæder klar til ostefingrene. Der var kun tyve sekunder, før filmen begyndte igen."
        ]
      },
      {
        text: "Udskyd godnat til næste afsnit",
        pairs: [[0,1],[2,4]],
        examples: [
          "Jeg lagde batterierne under posen med ostepops. Vi kunne umuligt slukke, før vi havde spist op.",
          "Jeg viste hende, at der kun var fire afsnit tilbage og lige præcis fire rækker chokolade."
        ]
      },
      {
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
        text: "Få et hoftevrik ud af din date",
        pairs: [[0,2],[1,4]],
        examples: [
          "Jeg satte glasset på mit hoved og bandt tørklædet om hofterne. Nu var der salsa i begge ender.",
          "Vi dansede kind mod kind med en lime mellem hofterne. De sprøde chips på gulvet holdt takten."
        ]
      },
      {
        text: "Fisk efter et kys i salsapausen",
        pairs: [[4,5],[1,3]],
        examples: [
          "Jeg tørrede salsaen af kinden og lod en duft af lime blive på læberne.",
          "Jeg satte håret op med begge nåle og rakte ham den sidste chip mellem læberne."
        ]
      },
      {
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
        text: "Sortér syv kys på en speeddate",
        pairs: [[0,3],[4,5]],
        examples: [
          "Et hjerte til hvert kys og en guldstjerne til den eneste, der ramte munden.",
          "Jeg førte logbog. Med pink fremhævede jeg dem, der var værd at misse sidste tog for."
        ]
      },
      {
        text: "Køb dig tid med den lækre kok",
        pairs: [[0,1],[2,4]],
        examples: [
          "Jeg stillede uret på syv minutter og bad ham temperere mine chokoladehjerter.",
          "Jeg viste ham min opskriftsbog og min roll-on. Jeg sveder altså, når en mand siger »smør«."
        ]
      },
      {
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
        text: "Bed postbuddet om en ekstra tur",
        pairs: [[0,4],[1,5]],
        examples: [
          "Jeg inviterede ham på kaffe ved at stave »Kom igen« med julemærker på kaffeposen.",
          "Jeg lagde kortet i en rød kuvert til ham. Der stod »Glemt at ringe på? Prøv igen efter fyraften«."
        ]
      },
      {
        text: "Send et kys uden at slikke på noget",
        pairs: [[1,3],[0,5]],
        examples: [
          "Jeg satte kirsebærkys på en selvklæbende kuvert. Det var min mest velduftende kuvert.",
          "Jeg brugte selvklæbende mærker til at stave MØS hen over H.C. Andersen."
        ]
      },
      {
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
        text: "Tag et pikant foto til din kæreste",
        pairs: [[0,4],[1,3]],
        examples: [
          "Spejlet viste kun min bare skulder. Kameraet tog også min mor med ude i indkørslen.",
          "Jeg skrev »Gæt hvad der gemmer sig« på ballonen og holdt den foran min hjemmestrikkede vest."
        ]
      },
      {
        text: "Skjul din eks på de nye feriefotos",
        pairs: [[2,3],[4,5]],
        examples: [
          "Jeg hæftede billederne sammen og tegnede ham om til en gennemgående sølvmåge.",
          "Jeg dækkede hans ansigt på billedet med lommespejlet og pyntede kanten med skumhjerter. Nu kan enhver blive min nye flirt."
        ]
      },
      {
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
        text: "Sælg parmassage i forteltet",
        pairs: [[0,2],[1,5]],
        examples: [
          "Jeg varmede olien i hænderne og rullede kludene sammen. To små pølser, og så var det spa.",
          "Jeg lokkede med varm kakao og ledetråden »Nydelse på syv bogstaver«. Min mand gættede massage."
        ]
      },
      {
        text: "Smugflirt over campinghækken",
        pairs: [[3,5],[0,4]],
        examples: [
          "Jeg hængte en halv krydsordsside på hækken med klemmer. »Jeg mangler en på tværs.«",
          "Jeg lagde olien og en åben sovepose ud i solen. Så råbte jeg, at jeg manglede hjælp til ryggen."
        ]
      },
      {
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
        text: "Ros et knald på ni sekunder",
        pairs: [[0,4],[1,2]],
        examples: [
          "Jeg satte skiven, da vi begyndte, og gav ham guld for at slutte i samme kvarter.",
          "Jeg skrev »Ny dansk rekord« på flasken og spurgte, om jeg måtte få en autograf."
        ]
      },
      {
        text: "Bed om en omkamp i sengen",
        pairs: [[1,3],[2,5]],
        examples: [
          "Jeg kom med væske til pausen og et lod, for man kan godt være heldig i andet forsøg.",
          "Jeg rev den første side af blokken og skrev »Bedst af tre« på den næste."
        ]
      },
      {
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
        text: "Lær at stønne på tysk",
        pairs: [[0,1],[0,5]],
        examples: [
          "Jeg læste bilsektionen højt med en tør kiks i munden, og pludselig sad mit »Ach, ja« lige i skabet.",
          "Jeg satte vejrtrækningspauser i en annonce for en brugt campingvogn og øvede mig på »volle Länge«."
        ]
      },
      {
        text: "Skriv et haiku om din pik",
        pairs: [[4,5],[1,3]],
        examples: [
          "Jeg skrev det på et postkort, og der var stadig rigeligt med plads til adressen.",
          "Jeg lagde én stavelse på hver kiks og løb tør for lakrids midt i ordet »beskeden«."
        ]
      },
      {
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
        text: "Red gebisset fra din dates BH",
        pairs: [[0,1],[1,2]],
        examples: [
          "Hun lyste ned i kløften, mens jeg tog imod med et krus og et tandløst smil.",
          "Hun vippede det ned i kruset, og jeg tilbød en serviet til den brystvorte, der havde fået et aftryk."
        ]
      },
      {
        text: "Find din toupé efter oralsex",
        pairs: [[0,3],[4,5]],
        examples: [
          "Jeg lyste under sengen og trak fangsten ud med kammen som en lille rive.",
          "Jeg tapede den blanke inderside af posen på en lineal og spejlede mig helt ind under sofaen."
        ]
      },
      {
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
        text: "Tegn en samlevejledning til sex",
        pairs: [[0,3],[2,4]],
        examples: [
          "Jeg tegnede to tændstikmænd på bladets billige sovesofa og skrev, at det kræver to voksne at samle den.",
          "Jeg lavede pile af tape og brugte kagen til at vise, hvad jeg mente med en halv omgang."
        ]
      },
      {
        text: "Giv en lapdance med knirkende knæ",
        pairs: [[1,5],[0,2]],
        examples: [
          "Jeg lagde svampen under det ene knæ og åbnede begge dåser på det afgørende knæk.",
          "Jeg tapede bladets glatte sider uden på mine bukser og klarede hele nummeret i ét langt glid."
        ]
      },
      {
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
        text: "Foreslå en trekant over frokosten",
        pairs: [[0,1],[3,4]],
        examples: [
          "Jeg delte sandwichen i tre og spurgte, hvem vi havde lyst til at give den sidste juice.",
          "Jeg tegnede to cirkler på dugen og spurgte, hvem vi skulle tegne ind som den tredje."
        ]
      },
      {
        text: "Lav husregler for jeres trekant",
        pairs: [[2,4],[1,3]],
        examples: [
          "Jeg skrev »Alle må sige stop« på posen og gav hver deltager en håndfuld løse skruer.",
          "Jeg dækkede op til tre og foldede dugen, så alle havde en lige stor del af dynen til generalprøven."
        ]
      },
      {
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
        text: "Send analproppen retur til din eks",
        pairs: [[0,4],[2,3]],
        examples: [
          "Jeg puttede den lukkede taske i kuverten og rettede »Kærlig hilsen« til »Bagudrettet tak«.",
          "Jeg bandt en sløjfe om æsken og skrev »Tak for lån af baglokalet«."
        ]
      },
      {
        text: "Giv din dildo en falsk identitet",
        pairs: [[1,2],[4,5]],
        examples: [
          "Jeg tegnede et pas på bagsiden af kortet, og nu hedder han Bent og kommer fra Lem.",
          "Jeg lagde ham i tasken med konfekten og præsenterede ham som handelsrejsende i lange stænger."
        ]
      },
      {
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
        text: "Leg købmand med et blowjob",
        pairs: [[0,1],[4,5]],
        examples: [
          "Jeg regnede på det og førte hele beløbet ind under mundtligt konsulentarbejde.",
          "Jeg skrev »to for éns pris« på rullen og gav byttepenge i mørk chokolade."
        ]
      },
      {
        text: "Åbn et bordel i Matador",
        pairs: [[2,3],[1,4]],
        examples: [
          "Jeg stillede fire damer og en konge i Rådhusstræde og lavede rødt lys med sodavandsflasken.",
          "Jeg tegnede et ekstra felt i hæftet, hvor et ophold koster to guldmønter og en god undskyldning."
        ]
      },
      {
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
        text: "Sælg jeres S/M-tur som telttur",
        pairs: [[0,4],[2,3]],
        examples: [
          "Jeg bandt råbåndsknob på bordet og spiste demonstrativt det ene af de to reb.",
          "Jeg pegede på teltpladsen og rullede underlaget ud over alle de ting, der ellers lå på gulvet."
        ]
      },
      {
        text: "Vælg et safeword til jeres sexleg",
        pairs: [[3,5],[0,1]],
        examples: [
          "Jeg satte ring om Nørre Snede på kortet, for det har ingen af os nogensinde råbt under sex.",
          "Vi øvede »lakrids« og »kildevand« og valgte det sidste, fordi vi begge læsper."
        ]
      },
      {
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
        text: "Lad din pik holde en takketale",
        pairs: [[0,1],[3,5]],
        examples: [
          "Jeg gav en sok to rosinøjne og lod den takke for al den støtte, den har fået gennem årene.",
          "Jeg gav brødet et mikrofonstativ af pap og lod det takke bageren for en flot rejsning."
        ]
      },
      {
        text: "Mim en slap pik til sexcharader",
        pairs: [[0,4],[2,3]],
        examples: [
          "Jeg tegnede et gult ansigt på sokken og opførte verdens korteste dukketeater om en slatten banan.",
          "Jeg dyppede en ostepop i kruset med vand og lod den synke sammen i takt med mit humør."
        ]
      },
      {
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
        text: "Vind nøgenløbet med hængepatter",
        pairs: [[0,1],[2,4]],
        examples: [
          "Jeg flyttede svedbåndet ned til brystet og spiste bananen, så jeg havde begge hænder fri til resten.",
          "Jeg gennemblødte sokkerne og brugte dem som en kold klud til hver af de to, der var mest forpustede."
        ]
      },
      {
        text: "Gør din bare røv til en baglygte",
        pairs: [[0,3],[3,5]],
        examples: [
          "Jeg satte cykellygten i svedbåndet og flyttede hele molevitten ned på den del, der stikker bagud.",
          "Jeg spændte lygten om livet og brugte sølvpapiret fra baren som ekstra refleks ved røvballerne."
        ]
      },
      {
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
        text: "Åbn et peepshow på kræmmermarkedet",
        pairs: [[2,5],[3,4]],
        examples: [
          "Jeg tapede sækken op som gardin og øvede min frække »tre kig for en tyver«.",
          "Jeg rullede bladet om paprøret og sendte de nysgerrige lige ind i midtersiden."
        ]
      },
      {
        text: "Sælg dine brugte trusser fra boden",
        pairs: [[1,2],[3,5]],
        examples: [
          "Jeg klippede små poser af sækken og lagde et bolche i hver som en diskret henstilling om frisk ånde.",
          "Jeg tapede dem fast over den rubrik i bladet, der hedder »Kan du gætte duften?«."
        ]
      },
      {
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
        text: "Få en pornostjernes navn på røven",
        pairs: [[0,1],[2,4]],
        examples: [
          "Jeg holdt mappen under den ene balle som støtte, så hun kunne få hele sit kunstnernavn med.",
          "Jeg tog mørke briller på og bad om en signeret mærkat, så den kunne flyttes efter behov."
        ]
      },
      {
        text: "Søg job som standin i en pornofilm",
        pairs: [[0,4],[3,5]],
        examples: [
          "Jeg samlede mine bedste billeder i mappen og satte en stjerne på de vinkler, der tåler dagslys.",
          "Jeg stillede op med energidrik og en pose mindre erfarne kolleger til frugtscenen."
        ]
      },
      {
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
        text: "Red din røv på et wc uden papir",
        pairs: [[1,3],[1,4]],
        examples: [
          "Jeg ofrede et hjørne af dugen og vaskede hænder, som om jeg skulle operere bagefter.",
          "Jeg rev papirdugen i firkanter og brugte rosinæsken som lommedispenser."
        ]
      },
      {
        text: "Fjern en lort, der nægter at skylle",
        pairs: [[3,5],[2,5]],
        examples: [
          "Jeg stillede børsten klar og lagde sæben frem til det længste håndvaskeritual i kroens historie.",
          "Jeg trak handskerne på og meddelte børsten, at vi to nok ikke kom hjem sammen."
        ]
      },
      {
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
        text: "Lav et frækt julekort med din pølse",
        pairs: [[2,5],[2,4]],
        examples: [
          "Jeg trak huen ned over spidsen af min hotdog og skrev »Glædelig jul fra lillefar«.",
          "Jeg klippede hvidt skæg af servietterne og satte det om pølsen til årets mest kødelige hilsen."
        ]
      },
      {
        text: "Byg et par patter til julemarkedet",
        pairs: [[1,3],[0,5]],
        examples: [
          "Jeg lavede to høje af risalamande og satte to sirupsdråber, hvor mandlerne normalt sidder.",
          "Jeg delte sukkeret i to poser og brugte huen som den slappeste røde BH på torvet."
        ]
      },
      {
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
        text: "Polstr skridtet til nøgencykelløbet",
        pairs: [[0,4],[2,4]],
        examples: [
          "Jeg stoppede vat i bukserne og trak dem over sadlen, for reglerne sagde jo nøgen.",
          "Jeg fyldte betrækket med vat og kaldte det en airbag til de ædlere dele."
        ]
      },
      {
        text: "Markér din bare røv som bred last",
        pairs: [[1,2],[1,5]],
        examples: [
          "Jeg satte refleksbåndet på betrækket, som dækkede lige præcis en fjerdedel af lasten.",
          "Jeg satte slikkepinden i refleksbåndet som en lille rød vimpel ved mit venstre yderpunkt."
        ]
      },
      {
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
        text: "Lav en nytårsraket med slap pik",
        pairs: [[0,3],[2,5]],
        examples: [
          "Jeg viklede serpentiner om kransekagen og lod den synke sammen allerede ved »tre«.",
          "Jeg holdt et knæklys op ved siden af fløjten, så alle kunne se den klappe sammen igen."
        ]
      },
      {
        text: "Skål for alle årets dårlige knald",
        pairs: [[1,4],[3,4]],
        examples: [
          "Jeg skrev månedsnavne på krusene og måtte hurtigt købe en hel pakke til juli alene.",
          "Jeg løftede kruset, knækkede kagen og takkede især den, der også kun holdt til første bid."
        ]
      },
      {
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
        text: "Bland en cocktail, der ligner sæd",
        pairs: [[1,2],[0,2]],
        examples: [
          "Jeg rørte kokos i mælken, indtil selv bartenderen spurgte, hvor længe den havde stået.",
          "Jeg blendede ananas med mælk og skrev »Dagens prøve« på kanden."
        ]
      },
      {
        text: "Servér to stive brystvorter på is",
        pairs: [[4,5],[1,4]],
        examples: [
          "Jeg satte et rødt bær på hver sin isterning og beklagede trækket fra terrassedøren.",
          "Jeg rullede bærrene i kokos og kaldte dem et par hårde vintre på vestkysten."
        ]
      },
      {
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
        text: "Klæd dig ud som en hængepung",
        pairs: [[0,5],[1,2]],
        examples: [
          "Jeg tapede to halvflade balloner fast på mine bukser og lod tyngdekraften om resten.",
          "Jeg lavede en lang pose af papir og gav den en meget sparsom behåring af lakrids."
        ]
      },
      {
        text: "Mød op som en kønssygdom",
        pairs: [[0,4],[1,3]],
        examples: [
          "Jeg satte røde balloner på hårbøjlen og præsenterede mig som et ubehageligt udbrud.",
          "Jeg lagde en pølse i en kæmpe papirforbinding og kaldte mig »Det svier stadig«."
        ]
      },
      {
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
        text: "Plant en falsk dildo i pakkelegen",
        pairs: [[1,2],[0,5]],
        examples: [
          "Jeg rullede papiret til et langt rør og lagde batterier i, så selv lyden virkede dyr.",
          "Jeg stoppede den ene vante med chips og lod kun langefingeren stikke op af pakken."
        ]
      },
      {
        text: "Lav en julekalender med sexgaver",
        pairs: [[3,4],[1,4]],
        examples: [
          "Jeg skrev små tilbud bag lågerne og gav den 24. fri, da jeg så programmet for den 23.",
          "Jeg klippede 24 små gavekort og kom til at love min kæreste to adventssøndage på knæ."
        ]
      },
      {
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
        text: "Dæk over sæd på den sorte sofa",
        pairs: [[1,4],[2,3]],
        examples: [
          "Jeg duppede pletten med en fugtig klud og skiftede diskret søgningen fra »stof« til »læder«.",
          "Jeg lagde en kiks i en sky af mel og beskyldte den lokale bager for at drysse helt urimeligt."
        ]
      },
      {
        text: "Forklar kønshår på sofapuden",
        pairs: [[0,5],[0,4]],
        examples: [
          "Jeg rullede hårene af og lagde bladet åbent på »Klip dit eget pandehår«.",
          "Jeg viste, hvor mange krøllede fibre fnugrullen kunne trække ud af en helt uskyldig brun klud."
        ]
      },
      {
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
        text: "Bag en tro kopi af din kusse",
        pairs: [[0,1],[2,4]],
        examples: [
          "Jeg farvede marcipanen lyserød og måtte ringe efter et spejl til de sidste detaljer.",
          "Jeg lagde de to croissanter tæt sammen og brugte et kvarter på at finde den lille chokoladeknap."
        ]
      },
      {
        text: "Red en pikformet kage uden rejsning",
        pairs: [[0,4],[3,5]],
        examples: [
          "Jeg stablede croissanter under kagen og lagde et støttende lag marcipan rundt om foden.",
          "Jeg dryssede mel på bordet, sprøjtede skum over det hele og døbte værket »Bagefter«."
        ]
      },
      {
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
        text: "Slør din røv under webcamsex",
        pairs: [[0,1],[3,4]],
        examples: [
          "Jeg satte bagepapiret foran kameraet med en klemme og fik et overraskende flatterende slør over hele månen.",
          "Jeg holdt et mørkt brilleglas op foran kameraet og skruede ned for mit lille røde bordel på skrivebordet."
        ]
      },
      {
        text: "Hold premiere på jeres hjemmeporno",
        pairs: [[2,3],[2,4]],
        examples: [
          "Jeg tændte det røde lys og delte popcornene i to skåle, én til hver af filmens eneste seere.",
          "Jeg serverede popcorn i mørke briller, for som instruktør skal man kunne skjule sine tårer."
        ]
      },
      {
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
        text: "Meld dig syg med onanihånd",
        pairs: [[0,3],[2,4]],
        examples: [
          "Jeg viklede bindet om håndleddet og underskrev erklæringen så grimt med venstre, at chefen troede på mig.",
          "Jeg lagde de frosne ærter på håndleddet og lod krydsordsbladet ligge åbent som alibi."
        ]
      },
      {
        text: "Indret en fast plads til onani",
        pairs: [[1,5],[1,4]],
        examples: [
          "Jeg stillede papir og creme ved lænestolen og kaldte hjørnet for min lille enmandsvirksomhed.",
          "Jeg lagde bladet oven på rullen og reserverede en halv time til »noget med fem bogstaver«."
        ]
      },
      {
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
        text: "Skjul en pikpumpe i køkkenskabet",
        pairs: [[0,1],[2,4]],
        examples: [
          "Jeg stillede den mellem ris og sugerør og sagde meget bestemt, at det var til hjemmelavet bubble tea.",
          "Jeg trak en pose over pumpen og stillede den ved siden af børsten som en usædvanligt dyr afløbsrenser."
        ]
      },
      {
        text: "Gør opvasken til en våd sexfantasi",
        pairs: [[2,3],[1,5]],
        examples: [
          "Jeg lod børsten falde, kastede kluden over skulderen og brugte tre minutter på at bukke mig.",
          "Jeg drak agurkelagen gennem et sugerør med så intens øjenkontakt, at han helt glemte at tørre af."
        ]
      },
      {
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
        text: "Strik en trøje til din klitoris",
        pairs: [[1,4],[0,1]],
        examples: [
          "Jeg brugte en pebernød som prøvedukke og måtte pille hele den første løkke af gavebånd op igen.",
          "Jeg rullede to bittesmå pinde af folie og slog én maske op, så halsen var på plads."
        ]
      },
      {
        text: "Lav en jule-BH til tre patter",
        pairs: [[2,5],[0,2]],
        examples: [
          "Jeg klippede svampene til tre skåle og satte et hjerte på den, der var mest til pynt.",
          "Jeg delte svampene i tre og pakkede dem ind i sølvpapir til julens mest ujævne kuglesæt."
        ]
      },
      {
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
        text: "Sælg en prut som luksusparfume",
        pairs: [[3,4],[2,5]],
        examples: [
          "Jeg skrev »Eau de Røv« på posen og satte prisen op, da jeg opdagede, at den holdt hele natten.",
          "Jeg skrev »Noter af mørkristede bønner« på kortet og vedlagde en ganske anden slags bønner til pynt."
        ]
      },
      {
        text: "Hold en romantisk date på lokummet",
        pairs: [[0,1],[2,4]],
        examples: [
          "Jeg strøg en tændstik til duftlyset og bød velkommen til husets eneste bord med indbygget skyl.",
          "Jeg foldede en rose af posen og skrev »Mød mig på lille hus nummer ét« på kortet."
        ]
      },
      {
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
        text: "Hold banko i en sexshop",
        pairs: [[2,4],[0,3]],
        examples: [
          "Vi skrev 69 i alle felterne. For en gangs skyld kom hele salen samtidig.",
          "Jeg trak kugler op af posen med stor alvor. Den krummeste banan var bankohornet."
        ]
      },
      {
        text: "Sæt pris på en brugt dildo",
        pairs: [[0,5],[1,2]],
        examples: [
          "Jeg åbnede ringbindet med brugtpriser og holdt en banan op på hver side. Vi lå mellem let buet og overmoden.",
          "Jeg skrev »Kun prøvekørt med overtræk« på pakken. Prisen steg med en tyver."
        ]
      },
      {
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
        text: "Stil nøgenmodel for keramikerne",
        pairs: [[0,4],[1,5]],
        examples: [
          "Jeg formede en miniature af mig selv på et ark bagepapir. Så kunne de se, hvor maven sad, når jeg holdt vejret.",
          "Jeg stillede mig med flødeskum og to røde bær. Holdet havde bedt om et stilleben med lidt liv i."
        ]
      },
      {
        text: "Udstil en afstøbning af din røv",
        pairs: [[0,2],[3,4]],
        examples: [
          "Jeg fordelte modellervoksen på to tallerkener og satte mig. Værket hed »Stel til to«.",
          "Jeg malede omridset med børsten på bagepapir. Museet skulle tjekke, om afstøbningen kunne komme ind ad døren."
        ]
      },
      {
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
        text: "Hold begravelse for din vibrator",
        pairs: [[0,1],[4,5]],
        examples: [
          "Jeg sænkede låget og tændte lyset. Han havde været min faste støtte i tre dårlige forhold.",
          "Jeg lagde nelliker og et kort fra underboen. »Endelig fred.«"
        ]
      },
      {
        text: "Skriv en nekrolog for en dildo",
        pairs: [[3,5],[0,2]],
        examples: [
          "Jeg satte batterierne fast på kortet. Der stod »Han efterlader sig to mindre, som ikke længere har energi«.",
          "Jeg skrev med sort tape på lyset, at han var gået bort i en håndevending."
        ]
      },
      {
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
        text: "Indtal erotik på klingende jysk",
        pairs: [[0,1],[3,4]],
        examples: [
          "Jeg gav lydmanden ørepropper og tog en tår vand. Det blev et meget langt og frækt »jow«.",
          "Jeg satte blæseren til vestenvind og knasede chips. Sådan lyder en liderlig mand på en grusvej i Thy."
        ]
      },
      {
        text: "Sæt lyd på et vådt trekantsdrama",
        pairs: [[1,5],[2,3]],
        examples: [
          "To sugerør boblede i flasken. Jeg stod for jalousien.",
          "Jeg lod tunen glide ned i chipsposen. Indlæseren sagde, vi var kommet et kapitel for langt."
        ]
      },
      {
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
        text: "Skål med din eks i swingerklubben",
        pairs: [[0,5],[3,4]],
        examples: [
          "Vi slog knude på båndet for hvert år sammen. Derefter tog vi ingefær for at få gnisten tilbage.",
          "Vi løftede hver sin ananasring med skeen. Den her gang måtte ringen gerne komme af igen."
        ]
      },
      {
        text: "Uddel årets pris for oralsex",
        pairs: [[1,3],[0,2]],
        examples: [
          "Jeg bankede på glasset med skeen og tog munden fuld af skum. Vinderen havde bedt om en kort tale.",
          "Jeg foldede servietten som en mund og lod et rødt bånd hænge ud. Juryen gav stående bifald."
        ]
      },
      {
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
        text: "Anmeld en rasteplads til sex",
        pairs: [[0,1],[4,5]],
        examples: [
          "Jeg sendte et postkort med to stjerner. God udsigt, men lastbilchaufførerne havde en endnu bedre.",
          "Jeg skrev »Testet af to voksne« på puden og gav nakkestøtten en sekser."
        ]
      },
      {
        text: "Spil dominatrix på en rasteplads",
        pairs: [[2,3],[0,4]],
        examples: [
          "Jeg satte håret lodret og tog netstrømperne på. Min mand parkerede snorlige i første forsøg.",
          "Jeg skrev »Sæt dig pænt« på et kort og gav min mand det. Han blev siddende hele vejen til Kassel."
        ]
      },
      {
        text: "Sælg et frækt foto af din bagsmæk",
        pairs: [[1,3],[2,5]],
        examples: [
          "Jeg trak strømperne over baglygterne og gav kofangeren stjerner. Der var bid fra en mekaniker i Vejle.",
          "Jeg gav pandehåret et pust hårspray og satte mig på puden i det åbne bagagerum. Sælges kun med bilen."
        ]
      }
    ]
  }
];

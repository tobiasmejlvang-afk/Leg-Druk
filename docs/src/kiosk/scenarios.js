// Scenernes indeks gemmes på enheden. Bevar rækkefølgen ved udvidelser.
// De to eksempler til hver mission følger vareparrenes rækkefølge.
// Alle 15 kombinationer er tilladt. Første seks scener stammer fra den oprindelige pakke.
export const SCENARIOS = [
  {
    theme: "flirt",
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
  }
];

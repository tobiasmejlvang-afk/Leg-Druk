// Par og forsvar følges ad. Indeksene henviser til varerne, aldrig til svarenes rækkefølge.
const mission = (id, text, pairA, exampleA, pairB, exampleB) => ({
  id, text, pairs: [pairA, pairB], examples: [exampleA, exampleB]
});

export const UNDER_CARDS = [
  {
    id: 'sugekoppen',
    items: ['buttplug med sugekop', 'lamineringsmaskine', 'labelprinter', 'kabelbindere', 'rødt cykellys', 'en rulle velcro'],
    missions: [
      mission('glemmekassens-sugekop', 'Få styr på klubbens glemmekasse efter den tredje besked i fælleschatten med teksten “Hvem fanden ejer den med sugekoppen?”',
        [0, 2], 'Jeg satte et nummer på en identisk model. Nu kan vi i det mindste spørge, hvem der ejer nummer to.',
        [2, 3], 'Jeg mærkede hver kurv og samlede de tilhørende ledninger. Vi mangler nu kun syv ejere og en adapter.'),
      mission('punto-til-far', 'Erstat gearknoppen og instruktionsbogen i en Fiat Punto, før din far låner bilen søndag.',
        [0, 1], 'Far bad om bedre greb og en manual, der kunne tåle kaffe. Han lod mig selv vælge materialerne.',
        [1, 5], 'Mekanikeren gav mig en ny knop og manualen på løse ark. Jeg laminerede dem og lavede et velcrobind.'),
      mission('swingerklubbens-doer', 'Lav et OPTAGET-skilt til swingerklubben. Bestyrelsen har udtrykkeligt forbudt flere skruehuller i døren.',
        [0, 4], 'Jeg gav sugekoppen en rød lygte. Formanden har selv godkendt, at rødt betyder fuldt hus.',
        [4, 5], 'Jeg satte lyset på med velcro. Når lokalet er ledigt, kan kassereren cykle hjem med det.')
    ],
    questions: {
      '0-1': 'Du har købt fem års garanti. Hvilken af de to regner du helt ærligt med at slide op først?',
      '0-2': 'Skal jeg starte printeren for dig, eller bliver navnet på den med sugekoppen mellem os?',
      '1-3': 'Hvor mange huller vil du have i plasten til de kabelbindere?',
      '4-5': 'Er det meningen, at baglygten skal kunne rives af i ét ryk?'
    }
  },
  {
    id: 'kontorartikler',
    items: ['håndjern med plys', 'glidecreme', 'en stempelpude med teksten GODKENDT', 'et ringbind', 'en flaske bobler', 'en buket roser'],
    missions: [
      mission('brudesuiten', 'Gør brudesuiten klar',
        [0, 1], 'De ønskede sig noget blødt om håndleddene og en gnidningsfri start på ægteskabet.',
        [4, 5], 'Jeg satte boblerne på køl og dryssede rosenblade helt ud til den rigtige elevator.'),
      mission('bilag-til-regnskab', 'Bogfør sexfesten som kontorartikler',
        [0, 3], 'Jeg afleverede bilagene i et ringbind og førte håndjernene ind som to ekstra ringe med støjisolering.',
        [1, 2], 'Jeg stemplede tuben og skrev »Til smidigere arbejdsgange«. Nu venter vi på revisionen.'),
      mission('fri-for-aegtefaelle', 'Fejr skilsmissen på rådhustrappen',
        [2, 4], 'Vi satte et grønt stempel på hver vores kopi og lod proppen skyde bodelingen i gang.',
        [0, 5], 'Jeg afleverede de åbne lænker og en buket med kortet »Tak for denne gang«. Det var helt gensidigt.')
    ],
    questions: {
      '0-1': 'Jeg nægter stadig at bogføre håndjern under “kontorartikler”. Hvad vil du så kalde tuben?',
      '0-3': 'Hvor mange ringe mangler der i det bind, siden du også køber to med plys?',
      '1-2': 'Skal jeg stemple tuben først, eller har du fundet blæk, der hænger fast i glidecreme?',
      '4-5': 'Skal roserne have et kort, eller lader du proppen føre ordet?'
    }
  },
  {
    id: 'reservespilleren',
    items: ['strap-on', 'labelprinter', 'en sovsekande', 'bordkort', 'et målebånd', 'en ring medister'],
    missions: [
      mission('ekstra-sengemakker', 'Giv jeres nye sengekammerat et navn',
        [0, 1], 'Vi døbte den Preben og satte en mærkat på selen, så min mand ved, hvem han deler skuffe med.',
        [1, 3], 'Vi printede navnene på vores tre favoritter og trak et bordkort. Velkommen til, Jørgen.'),
      mission('slagelse-mesterskab', 'Kår årets flotteste pik i Slagelse',
        [0, 4], 'Jeg havde en prøvemodel med til opmålingen. Publikum forlangte straks en åben klasse.',
        [4, 5], 'Slagteren stillede op med en hel ring. Vi måtte blive enige om, hvor vi begyndte at måle.'),
      mission('noegen-sovs', 'Dæk op til nudisternes sovseprøve',
        [2, 3], 'Der står navn på hver plads, for jeg kan ikke længere kende folk på tøjet, når jeg går rundt med sovsen.',
        [2, 5], 'Jeg skar medisteren i lige store stykker. Ingen skulle kunne skyde skylden for den slatne pølse på sovsen.')
    ],
    questions: {
      '0-1': 'Hvor mange navne skal der egentlig være plads til på den sele?',
      '0-4': 'Er det taljemålet, du vil kende, eller skal jeg gå ud og sætte kaffe over?',
      '2-5': 'Vil du have kanden pakket for sig, eller skal pølsen hænge på hanken?',
      '1-3': 'Hvor mange gæster kommer der, siden du har opgivet at skrive kortene i hånden?'
    }
  },
  {
    id: 'klubhuset',
    items: ['en pose råplugs', 'et kønummerdisplay', 'en selvlysende dildo', 'seks knager', 'en klapstol', 'en bordklokke'],
    missions: [
      mission('ventetid-til-gyngen', 'Få styr på køen til sexgyngen',
        [1, 4], 'Der er nu siddeplads til nummer 18. Nummer 19 må nøjes med at kunne se, hvor langt vi er nået.',
        [1, 5], 'Vi ringer én gang, når nummeret skifter. To gange betyder, at nogen har glemt, hvorfor de står i kø.'),
      mission('knager-efter-reglerne', 'Bestå swingerklubbens knageeftersyn',
        [0, 3], 'Jeg havde seks knager og seks godkendte råplugs med. Så kunne formanden selv tælle efter i poser og paragraffer.',
        [2, 3], 'Jeg hængte den selvlysende prøvemodel på hver knage. Selv mørkerummet kunne fremvise seks ledige pladser.'),
      mission('aaben-generalforsamling', 'Styr ordet på dildoklubbens årsmøde',
        [2, 5], 'Man har ordet, mens man har den grønne. Ved første ding skal man tilbage til emnet.',
        [4, 5], 'Jeg satte mig ved udgangen med klokken. Så kunne jeg afbryde lange indlæg og komme først til smørrebrødet.')
    ],
    questions: {
      '0-1': 'Skal der virkelig køsystem på, hver gang du borer et hul i væggen?',
      '0-3': 'Skal jeg tælle de små plastikdimser, eller har du tænkt dig at lade en af knagerne holde fri?',
      '1-4': 'Ét display og én stol. Hvor længe regner du med, at nummer to kan stå op?',
      '2-5': 'Når den både lyser og kan ses fra gaden, hvem skal så høre klokken?',
      '1-5': 'Vil du have et ding for hvert nummer eller kun for dem over 69?'
    }
  },
  {
    id: 'langtidsholdbar',
    items: ['en kaninvibrator', 'fem års reklamationsret', 'en liter sødmælk', 'et æggeur', 'en termokop', 'en bonrulle'],
    missions: [
      mission('kanin-gaar-i-staa', 'Klag over kaninen, der går død på fire minutter',
        [0, 1], 'Han solgte mig fem år med den kanin. Jeg har kun fået fire minutter og en lille varm snude.',
        [0, 3], 'Jeg satte uret til blødkogt. Kaninen lå helt stille, mens blommen stadig var rå.'),
      mission('skum-i-sengen', 'Åbn en café med rystende god sengekaffe',
        [2, 4], 'Jeg skummede mælken i koppen med låg. Min kone har allerede én gang fået en latte direkte i navlen.',
        [2, 3], 'Jeg giver mælken tre minutter og mig selv syv. Det er husets tilbud på en hurtig morgen.'),
      mission('bon-til-soelvbryllup', 'Giv din bolleven en kvittering på fem nye år',
        [1, 5], 'Jeg skrev fem år på bonen og lod resten af rullen være fri til klager over manglende ydelse.',
        [4, 5], 'Jeg lagde den lange aftale i koppen. Så kunne hun læse det med småt i toget uden at folde fem års sexliv ud.')
    ],
    questions: {
      '0-1': 'Vi er nødt til at tale om slid på de der ører. Hvor mange timer arbejder den om ugen?',
      '0-3': 'Er det kaninen, der skal ringe, når æggene er klar, eller er det omvendt?',
      '2-4': 'Det er en kvartliterskop. Hvem får de sidste tre kopper mælk?',
      '1-5': 'Vil du have alle fem års vilkår på bonen, hvis du selv betaler for rullen?'
    }
  },
  {
    id: 'sildefrokost',
    items: ['brystklemmer med kæde', 'et sildefad', 'fire marinerede sild', 'en tot dild', 'en gul regnhat', 'et par gummistøvler'],
    missions: [
      mission('havfrue-i-hvide-sande', 'Spil lysten havfrue til revyen i Hvide Sande',
        [0, 4], 'Jeg tog kun regnhat og klemmer på over kostumet. Så var det klart, hvilken slags fiskeri jeg var ude på.',
        [3, 5], 'Jeg fyldte støvlerne med dild og svansede ind til duften af nyopgravet havfrue.'),
      mission('frokost-med-bordskik', 'Få styr på de glatte sild til herrefrokosten',
        [0, 1], 'Jeg klipsede to bordkort fast i fadkanten. Nu ved selv de glatteste sild, hvor de skal sidde.',
        [2, 3], 'Jeg gav hver sild sit eget lille dildoverskæg, så vi kunne kende forskel på kvartettens medlemmer.'),
      mission('fisker-uden-kroeg', 'Vind havnens præmie for frækkeste fangst',
        [1, 5], 'Jeg stillede mig i støvlerne på det store fad og meddelte, at jeg var klar til at blive budt ud.',
        [2, 4], 'Jeg serverede fire sild i hatten og kaldte retten »Fiskerkonens våde drøm«. Det blev til en andenplads.')
    ],
    questions: {
      '0-1': 'Skal jeg pakke kæden i papir, så du slipper for ridser i porcelænet?',
      '0-4': 'Er det det eneste, du vil have på, hvis det bliver regnvejr?',
      '2-4': 'De ligger altså i lage. Er du sikker på, at hatten er tæt begge veje?',
      '3-5': 'Er det begge støvler, der skal dufte af dild, eller rækker det til én?'
    }
  },
  {
    id: 'ligusterhaekken',
    items: ['en kæde af analkugler', 'et målebånd', 'et lille dannebrogsflag', 'et blondetæppe', 'to tøjklemmer', 'en parasolfod'],
    missions: [
      mission('noegen-i-nyttehaven', 'Få lov til at luge nøgen i kolonihaven',
        [3, 4], 'Jeg hængte tæppet over havelågen. Fra stien kan formanden nu højst se, at jeg ejer blonder.',
        [1, 3], 'Jeg målte præcis, hvor meget tæppe der skulle til for at dække hækken. Min egen altså.'),
      mission('flag-til-fri-leg', 'Vis at låge 69 er åben for voksne legekammerater',
        [2, 5], 'Vi har aftalt, at når flaget står i den store fod, må de andre i klubben godt banke på.',
        [0, 2], 'Jeg pyntede det lille flag med kugler. Så kunne folk se, at det hverken var fødselsdag eller fodbold.'),
      mission('haek-med-fald', 'Bevis at naboens hæk er en røvfuld for høj',
        [0, 1], 'Jeg lagde kæden langs målebåndet og kunne nu angive overskridelsen i både centimeter og kugler.',
        [1, 4], 'Jeg satte en klemme ved grænsen og en ved toppen. Der var plads til en hel håndsbredde forargelse imellem.')
    ],
    questions: {
      '0-1': 'Vil du måle hele kæden eller kun det stykke, man bagefter kan se?',
      '0-2': 'Kan vi blive enige om, at de kugler ikke skal sendes til tops på halv stang?',
      '2-5': 'Er du sikker på, at det lille flag kan ses over kanten på den fod?',
      '3-4': 'Er de to klemmer nok, hvis der kommer et vindstød under blonderne?'
    }
  },
  {
    id: 'baskoret',
    items: ['en mundknebel med kugle', 'en dirigentstok', 'et nodehæfte', 'en termokande', 'en pose halspastiller', 'et lille spejl'],
    missions: [
      mission('tavs-bassolist', 'Giv mandskorets dårligste sanger en tavs solo',
        [0, 1], 'Jeg stillede op med en rød rekvisit i hånden og dirigerede resten. Ikke én klage over mit høje C.',
        [2, 5], 'Jeg øvede mig i spejlet med hæftet vendt på hovedet. Det er utroligt, hvad man kan synge uden lyd.'),
      mission('stemme-efter-sexlejr', 'Skaf din dybe stemme tilbage efter en sexweekend',
        [3, 4], 'Jeg tog te og pastiller med til prøven og overlod de høje toner til ham, der var gået tidligt i seng.',
        [1, 3], 'Jeg rørte honning i teen med dirigentstokken. Dirigenten blev så rasende, at jeg fik resten af aftenen fri.'),
      mission('korets-julegave', 'Find en gave til korlederen, der elsker mundlir',
        [0, 5], 'Han havde ønsket sig både rekvisitter til sit rollespil og mulighed for at se, om rødt klædte ham.',
        [2, 4], 'Jeg gemte en pastil ved hvert frækt vers i hæftet. De sidste fire sange måtte deles om én.')
    ],
    questions: {
      '0-1': 'Hvem skal give tegn med stokken, hvis den anden dims tager ordet?',
      '0-5': 'Vil du se kuglen i spejlet, før jeg slår den ind, eller har du bestemt dig for rød?',
      '1-3': 'Skal stokken ligge ved siden af termokanden, eller vil du have mig til at måle dybden?',
      '2-4': 'Er der virkelig så mange vers, at en enkelt pose ikke slår til?'
    }
  },
  {
    id: 'opblaest',
    items: ['en pikpumpe', 'et garantibevis', 'en badebold', 'et bilblad', 'en dæktryksmåler', 'et diplom i guldramme'],
    missions: [
      mission('falsk-vaekst', 'Reklamér over tre manglende centimeter',
        [0, 1], 'Der står sort på hvidt, at jeg skulle mærke forskel. Det eneste, der er vokset, er min kvitteringsmappe.',
        [1, 3], 'Jeg tog løftet og annoncen med. Tre centimeter mere benplads i en mikrobil betyder faktisk noget.'),
      mission('vildeste-luftkastel', 'Vis på aftenskolen hvordan din erektion fungerer',
        [0, 2], 'Pumpen var til udstillingsbordet. Bolden var en stor nok model til dem på bageste række.',
        [2, 4], 'Jeg tabte luften af bolden, så snart nogen nævnte måleren. Mere realistisk bliver den demonstration ikke.'),
      mission('pokal-for-luft', 'Pris træffets mest oppustede bilsælger',
        [3, 5], 'Jeg satte ugens mest optimistiske bilannonce i guldrammen og kaldte det årets eventyrpris.',
        [4, 5], 'Han fik både diplomet og måleren. Så kan han selv afgøre, hvornår der er luft nok i prisen.')
    ],
    questions: {
      '0-1': 'Hvad vil du egentlig have dækket, selve pumpen eller de forventninger, du møder op med?',
      '0-4': 'Er det virkelig nødvendigt med en anden måler, før du kan mærke forskel?',
      '2-4': 'Skal jeg skrive det ned, hvis du sætter ny rekord i badebold?',
      '3-5': 'Er det dig eller bilen, der har gjort sig fortjent til guldrammen?'
    }
  },
  {
    id: 'poelsevognen',
    items: ['en sort lædersele', 'en ringriderpølse', 'en flaske stærk sennep', 'en klapbakke', 'en pose ristede løg', 'en kassebon på tre meter'],
    missions: [
      mission('bar-mave-med-det-hele', 'Åbn Danmarks første topløse pølsevogn',
        [0, 3], 'Jeg hængte bakken i selen og lod resten af uniformen blive hjemme. Vi har privat arrangement i aften.',
        [1, 4], 'Jeg lagde pølsen på et bjerg af løg og kaldte den »Bar overkrop med hår på brystet«.'),
      mission('saerdeles-stiv-regning', 'Forklar stripklubbens pølseregning på 4.800 kroner',
        [1, 5], 'Der er en linje for hver pølse. Jeg havde kun råd til at tage den sidste med hjem som vidne.',
        [2, 5], 'Jeg fremviste regningen og den eneste flaske sennep, der overlevede nattens 84 bestillinger.'),
      mission('laeder-og-loeg', 'Få pølsemanden med til læderklubbens picnic',
        [0, 2], 'Han bad om at se påklædningen og smage, hvor stærkt vi ville have det, før han sagde ja.',
        [3, 4], 'Vi gav ham sin egen bakke med lige så mange ristede løg, som der var tilmeldte. Han spurgte straks efter en stol.')
    ],
    questions: {
      '0-1': 'Skal jeg tage skindet af pølsen, eller er det netop det, der skal passe til selen?',
      '0-3': 'Skal bakken kunne klappes op, mens du stadig har selen på?',
      '1-5': 'Hvor mange af de tre meter bon angår den ene pølse, du har i hånden?',
      '3-4': 'Vil du have låg på bakken, så du også har ristede løg, når du kommer frem?'
    }
  },
  {
    id: 'ringsted',
    items: ['en vibrerende penisring', 'en lille velouræske', 'en skydelære', 'en bakke flødeboller', 'en togbillet til Ringsted', 'et par hvide handsker'],
    missions: [
      mission('ring-til-bolleven', 'Fri til din bolleven uden at love for meget',
        [0, 1], 'Hun åbnede æsken, og ringen sagde »brrr« i stedet for »for evigt«. Præcis som vi havde aftalt.',
        [3, 4], 'Jeg tilbød en bolle og en tur til Ringsted. Det var så tæt på et frieri, jeg kunne komme i denne uge.'),
      mission('ringsted-ombytning', 'Byt den alt for lille ring hos guldsmeden i Ringsted',
        [2, 4], 'Jeg tog toget med det præcise mål, så vi kunne ordne det ved disken uden endnu en prøvetur.',
        [1, 5], 'Jeg afleverede æsken iført handsker. Denne gang måtte guldsmeden selv gætte, hvilken finger den sad på.'),
      mission('flotte-haender', 'Vind DM i nænsom håndtering af bløde varer',
        [2, 3], 'Jeg målte flødebollen før og efter løftet. Den tabte en halv millimeter og ingen værdighed.',
        [0, 5], 'Jeg lagde ringen i håndfladen som handicap. Så skulle jeg holde masken og handskerne helt i ro.')
    ],
    questions: {
      '0-1': 'Skal vi slå vibrationen fra, før jeg lukker æsken, eller er det sådan, den skal præsenteres?',
      '0-2': 'Vil du godt lige bekræfte, om det er indvendige eller udvendige mål, der er gået galt?',
      '1-5': 'Er det æsken eller det indeni, du helst vil undgå at sætte fingeraftryk på?',
      '3-4': 'Er der også billet til flødebollerne, hvis de fylder et helt sæde?'
    }
  },
  {
    id: 'frisoer-paa-hjul',
    items: ['en rød fjerkost', 'en lille skægtrimmer', 'en dåse hårspray', 'et trekantet spejl', 'et visitkortstativ', 'en rulle prisskilte'],
    missions: [
      mission('salon-under-baeltestedet', 'Åbn en intimfrisør med udsigt til Storebælt',
        [1, 3], 'Jeg har kun én slags klipning, og kunderne kan selv se faconen i spejlet, før de siger ja.',
        [4, 5], 'I stativet står »Velkommen til Trekantsområdet«. Broafgift og intimklip har hver sin takst.'),
      mission('frisuren-efter-legen', 'Ret op på frisuren efter en tur i sexgyngen',
        [2, 3], 'Jeg lagde spejlet på bordet og sprayede håret, indtil alt igen pegede samme vej som tyngdekraften.',
        [0, 2], 'Mit pandehår lignede kosten. Jeg gav dem begge en omgang hårspray og lod, som om det var meningen.'),
      mission('frisorkonkurrence', 'Find en model til DM i frække overskæg',
        [0, 4], 'Jeg udstillede den røde drømmemodel i stativet og skrev »Overlæbe søges« på kortene.',
        [1, 5], 'Jeg skrev »Gratis studsejob« på trimmerens prisskilt og spurgte først dem med styr på overlæben.')
    ],
    questions: {
      '0-1': 'Vil du have mig til at feje hårene op bagefter, eller er det derfor, du køber kosten?',
      '0-2': 'Du ved godt, at hvis du sprayer på fjerene, bliver det ret svært at støve af bagefter?',
      '1-3': 'Er der en særlig grund til, at både maskinen og spejlet skal kunne lave trekanter?',
      '1-5': 'Bliver det en fast pris, eller takserer du efter antallet af hår?',
      '4-5': 'Hvor mange forskellige priser har du tænkt dig at udstille, før kunden tør tage et kort?'
    }
  },
  {
    id: 'ankermanden',
    items: ['et ark gnubbetatoveringer', 'en vaskeklud', 'en blå sømandskasket', 'en pose vingummibogstaver', 'et postkort fra Nakskov', 'en vandfast tusch'],
    missions: [
      mission('ankeret-paa-ballen', 'Giv din røv et anker til matrosfesten',
        [0, 1], 'Jeg brugte den våde klud på arkets største anker. Nu ligger den venstre balle fast i havn.',
        [2, 5], 'Jeg tegnede ankeret fra kasketten af på mine hvide bukser, lige hvor skuden er bredest.'),
      mission('slet-skipper', 'Fjern navnet på kaptajnen før din næste havn',
        [0, 5], 'Jeg lagde et nyt skib hen over navnet og tegnede bølger over de to sidste bogstaver.',
        [1, 3], 'Jeg vaskede lakridsskriften af maven. Næste gang staver jeg navnet med de vingummier, der ikke smitter af.'),
      mission('soemand-skal-hjem', 'Skriv til din havneflirt uden at huske navnet',
        [3, 4], 'På kortet stod »Kære …« og i kuverten lå hele alfabetet til fri afbenyttelse.',
        [2, 4], 'Jeg satte et billede af mig i kasketten på kortet og skrev »Til dig med resten af uniformen«.')
    ],
    questions: {
      '0-1': 'Er den klud til at få motiverne på eller til en fortrydelse på vej hjem?',
      '2-5': 'Har du tænkt dig at skrive dit rigtige navn i kasketten denne gang?',
      '3-4': 'Vil du have lidt ekstra porto, eller regner du med at spise de lange ord?',
      '0-5': 'Er det virkelig nødvendigt at gøre noget midlertidigt vandfast?'
    }
  },
  {
    id: 'sommerhusets-tynde-vaegge',
    items: ['en decibelmåler', 'et massageapparat', 'en stor skumgummiplade', 'en pose popcorn', 'et bånd med målstreg', 'en pakke ørepropper'],
    missions: [
      mission('lydloes-orgasme', 'Kår sommerhusets mest lydløse orgasme',
        [0, 4], 'Vi målte fra hver vores værelse. Den første under 30 fik lov at klippe snoren over uden at juble.',
        [3, 5], 'Juryen fik propper i ørerne og knas i munden. Vi endte med hele fire vindere.'),
      mission('massage-med-naboklage', 'Bevis at nattens brummen kom fra en øm læg',
        [0, 1], 'Jeg målte maskinens højeste trin og matchede det med naboens yderst præcise klage.',
        [1, 2], 'Jeg gav en fuldt påklædt demonstration på skumpladen, og pludselig havde alle i huset ondt i benet.'),
      mission('sengevaeddeloeb', 'Gør dobbeltsengen klar til et indendørs løb',
        [2, 4], 'Jeg polstrede gavlen og trak målstregen ved fodenden. Vi afvikler løbet i kravl.',
        [2, 3], 'Jeg lavede en blød tribune til de to voksne gæster, der havde bedt om tilskuerbilletter med popcorn.')
    ],
    questions: {
      '0-1': 'Vil du have en særskilt bon på apparatet, hvis det viser sig at larme mere end dig?',
      '0-4': 'Er man i mål, når man har passeret båndet, eller først når man har råbt højt nok?',
      '1-2': 'Er det pladen eller den person, der skal ligge på den, du prøver at få til at holde op med at ryste?',
      '3-5': 'Kan du overhovedet høre andet end dig selv tygge med de to ting i henholdsvis munden og ørerne?'
    }
  },
  {
    id: 'direktionsgangen',
    items: ['et sæt læderbukser uden bagdel', 'en kontorstol', 'en broderet pude', 'en bordvifte', 'et skilt med DIREKTØR', 'en pakke selvklæbende pile'],
    missions: [
      mission('luft-paa-ledelsen', 'Skaf gennemtræk i ledelsen uden at åbne vinduet',
        [0, 3], 'På vores frivillige kostumedag tog jeg bukserne på og rettede viften mod den afdeling, der manglede mest luft.',
        [3, 4], 'Jeg satte skiltet foran viften. Endelig kom der lidt frisk luft fra direktørens plads.'),
      mission('direktoer-i-laeder', 'Spil en direktør, der bogstaveligt talt viser røv',
        [0, 4], 'I vores voksenrevy skal man kunne læse titlen forfra og aflæse chefens holdning bagfra.',
        [0, 5], 'Pilene på bukserne hjalp de bageste rækker med at finde revyens ubesatte stilling.'),
      mission('tronen-til-bagpartiet', 'Indvi kontorets første stol til sarte baller',
        [1, 2], 'Jeg lagde puden i stolen med broderiet opad. Man skal kunne læse »Velkommen tilbage«, før man sætter sig.',
        [2, 5], 'Jeg satte pile mod det bløde sæde. Ellers ville kollegerne igen tro, at puden var en gave til lænden.')
    ],
    questions: {
      '0-1': 'Er det en stol med aftageligt betræk, du skal bruge, når nu bukserne mangler deres?',
      '0-3': 'Har du prøvet at nøjes med viften, inden du sparer hele bagstykket væk?',
      '1-2': 'Hvilken vej skal broderiet vende, hvis stolen drejer rundt?',
      '3-4': 'Skal navneskiltet skrues fast, eller regner du med en af de chefer, der hurtigt blæser videre?'
    }
  },
  {
    id: 'faergefarten',
    items: ['en oppustelig elsker', 'et klippekort', 'en enkeltbillet til Ærø', 'et par sejlersko', 'en cykelpumpe', 'et net økologiske løg'],
    missions: [
      mission('fast-forbindelse-til-aeroe', 'Få en fast bolleven på den anden side af vandet',
        [0, 2], 'Jeg tog min nye ven under armen. Han fylder ikke meget i sammenfoldet tilstand, så vi prøver med én billet.',
        [1, 3], 'Jeg er allerede på tredje klip og andet par sko. Han bor lige præcis langt nok væk til, at jeg savner ham.'),
      mission('oppustet-paa-daek', 'Forklar den piftende lyd fra din kahyt',
        [0, 4], 'Jeg viste matrosen min punkterede rejsefælle og den cykelpumpe, jeg forgæves havde tilbudt ham som førstehjælp.',
        [3, 4], 'Jeg demonstrerede, hvordan det pifter, når man træder på pumpen med en våd gummisål. Det tog syv forsøg.'),
      mission('graad-ved-afsked', 'Fæld en troværdig tåre ved den ottende afsked',
        [1, 5], 'Jeg talte de tomme felter på kortet og pillede et løg for hver gang, jeg havde sagt »vi ses aldrig igen«.',
        [2, 5], 'Jeg pakkede madpakke med rå løg og lagde enkeltbilletten øverst. Så kom tårerne allerede ved landgangen.')
    ],
    questions: {
      '0-1': 'Skal jeg klippe én gang for dig og en halv for ham, indtil han er pustet helt op?',
      '0-2': 'Står der noget i billetreglerne om, hvornår en passager går fra håndbagage til voksen?',
      '0-4': 'Har du tjekket, at han har en cykelventil, eller skal jeg beholde kvitteringen?',
      '1-5': 'Skal jeg klippe et hul for hvert løg, eller tager vi hele nettet på ét klip?',
      '2-3': 'Kun en enkeltbillet. Regner du med, at skoene klarer resten af turen?'
    }
  },
  {
    id: 'diskret-forsendelse',
    items: ['et sæt lyserøde silikoneballer', 'en rulle bobleplast', 'et gavekort til massage', 'en pakke portomærker', 'en køkkenvægt', 'et klistermærke med FORSIGTIG GLAS'],
    missions: [
      mission('send-en-roev', 'Svar med røven på eksens bryllupsinvitation',
        [0, 3], 'Vi er gode venner nu. Hun bad om min ærlige mening, så hun får begge halvdele med posten.',
        [2, 3], 'Jeg sendte et gavekort til to ømme balder med teksten »Tak for at have båret hele vores forhold«.'),
      mission('fragt-eller-haandbagage', 'Få en kunstig bagdel under pakkeshoppens vægtgrænse',
        [0, 4], 'Jeg vejede én balle ad gangen. Den højre får sit eget pakkenummer.',
        [1, 4], 'Jeg lagde indpakningen på vægten og prikkede bobler, indtil ekspedienten begyndte at få ondt af mig.'),
      mission('sart-elsker', 'Pak en gave til din usædvanligt sarte elsker',
        [1, 5], 'Jeg pakkede hans følelser ind i tre lag bobleplast og advarede om skrøbeligt indhold.',
        [2, 5], 'Jeg satte glasmærket på gavekortet, så massøren ved, at selv en venlig albue bliver for voldsom.')
    ],
    questions: {
      '0-1': 'Er det mig, der skal pakke ballerne ind, eller er det halvdelen af fornøjelsen?',
      '0-4': 'Vil du veje hele røven, eller prøver du at finde ud af, hvilken side du sidder bedst på?',
      '1-5': 'Er det virkelig glas derinde, eller vil du bare undgå, at vi gætter på formen?',
      '2-3': 'Er kortet til én behandling, eller er det massøren, du har tænkt dig at sende?'
    }
  },
  {
    id: 'hofleverandoeren',
    items: ['en forgyldt dildo', 'en rød fløjlspude', 'en sølvsovsekande', 'et par hvide bomuldshandsker', 'et fødselsdagsflag', 'en æske kransekage'],
    missions: [
      mission('dronningen-af-sexklubben', 'Kron den nye dronning af sexklubben i Vejle',
        [0, 1], 'Jeg bar det gyldne scepter ind på fløjl. Hele salen rejste sig, og det var sådan set det eneste krav.',
        [2, 4], 'Jeg satte flaget i sovsekanden og præsenterede foreningens eneste stykke arvesølv med plads til en lille krone.'),
      mission('retur-fra-guldbryllup', 'Byt den alt for personlige gave fra guldbrylluppet',
        [0, 3], 'Jeg viste ekspedienten både guldet og de hvide handsker. Den er kun håndteret af gavebordets personale.',
        [1, 5], 'Jeg afleverede den broderede pude og et stykke kransekage til hende, der også syntes, at »Tak for sidst, Kurt« var lidt meget.'),
      mission('foerste-soendag-i-sengen', 'Servér fødselsdagsmorgenmad på den bare røv',
        [2, 3], 'Jeg hældte kaffen af sovsekanden iført hvide handsker. Det var alt, hvad der var tilbage af tjeneruniformen.',
        [4, 5], 'Efter aftale fik han en lille kage med flag på hver balle. Han bad mig straks om at tage billeder, før han grinede.')
    ],
    questions: {
      '0-1': 'Følger puden med ind i soveværelset, eller er den kun til den højtidelige overrækkelse?',
      '0-3': 'Er det guldet, du er bange for at sætte mærker på, eller har du bare meget fine manerer?',
      '1-5': 'Har du en plan for glasuren i fløjlet, eller skal jeg lægge en serviet imellem?',
      '2-4': 'Skal flaget stå i kanden, når den er fuld, eller er der tid til at spise sovsen først?'
    }
  }
];

export const EXTRAS = [
  'et nummerapparat fra slagteren',
  'et vaterpas',
  'et stempel med teksten HASTER',
  'en halv meter medister',
  'en sovsekande med guldkant',
  'et skilt med teksten PRIVAT VEJ',
  'en filthjemmesko i størrelse 47',
  'en bakke halve æg med rejer',
  'en pokal fra et aflyst motionsløb',
  'en pakke sorte kabelbindere',
  'et foldet kort over Langeland',
  'en indkøbskurv på hjul',
  'en pose råplugs',
  'et miniatureflag på messingfod',
  'en rulle kunstgræs til altanen',
  'en klapstol fra Roskilde Festival',
  'et kønummerdisplay med tre cifre',
  'en blommesten i en ringæske',
  'et dørskilt med teksten BANK PÅ',
  'en kvart piskefløde',
  'en seddel med dagens fisk',
  'en oplukker fra Aalborg Havnebad',
  'et par hvide træsko fra en slagter',
  'en stempelpude med teksten GODKENDT',
  'en fjernbetjening til en elevationsseng',
  'en pakke selvklæbende overskæg',
  'en hel liter brun sovs',
  'et medlemskort til den lokale roklub',
  'en mulepose med teksten VILD MED VIBORG',
  'et gavekort til rens af én dyne',
  'en rød lygte til en rollator',
  'en lommeparlør på sønderjysk',
  'et krus med snor til kolonihaven',
  'en forseglet kuvert til dirigenten',
  'et sæt ubrugte bankoplader',
  'en gul regnfrakke til en havestol',
  'en bordkortholder formet som en røv',
  'en enkelt, meget lang grilltang',
  'to fribilletter til traktortræk',
  'et forstørrelsesglas med indbygget lys',
  'en sølvbakke med plads til tre snapse',
  'en gryde med navneskilt',
  'et gæstebadge til kommunekontoret',
  'en pind med en plastikhånd for enden',
  'en krukke syltede asier fra Samsø',
  'en vaskeanvisning til læderbukser',
  'en brevvægt med en rød pil ved 69 gram',
  'en klokke fra en nedlagt færge'
];

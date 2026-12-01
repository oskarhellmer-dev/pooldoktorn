// Batch 10 – säsong (vårstart/vinterstängning), spabad-felkoder, gulspat-vatten,
// redox/ORP, alkalinitet i spabad, bromsalt och utomhuspool.
//
// Research: Brave-API:t är slut på krediter (HTTP 402), så underlaget denna
// körning kommer från DuckDuckGo-SERP via r.jina.ai (research_ddg.py) +
// Google-autocomplete + direktläsning av konkurrenternas sidor (Folkpool,
// Poolstore, Poolkungen, Spa & Poolbutiken, Spasupport, AQUA STORE, loviaspa,
// Dosing Pump Shop, swim-fun). Inga påhittade siffror – nivåer och värden är
// hämtade från källorna (t.ex. TA 80–120 mg/l, brom 2–3 mg/l, redox 600–800 mV,
// pH 7,2–7,6). Samma schema som övriga moduler.
export const EXTRA_BATCH10 = [
  {
    slug: 'varstarta-pool',
    tag: 'Guide',
    h1: 'Vårstarta poolen – steg för steg till badklar pool',
    meta_title: 'Vårstarta poolen – guide steg för steg',
    meta_desc:
      'Så vårstartar du poolen efter vintern: återmontera, fylla vatten, starta pumpen, backspola, justera pH och chockklorera. Fem tydliga steg och en checklista.',
    lead:
      'Att <strong>vårstarta poolen</strong> är att göra vinterstängningen i omvänd ordning: montera tillbaka det som plockades bort, fylla upp vattnet, starta cirkulationen och få ordning på vattenvärdena innan första doppet. Gör du momenten i rätt ordning slipper du sugluft i ledningarna och grumligt vatten i veckor. Här är hela proceduren i fem steg, med de nivåer som faktiskt gäller.',
    img: 'varstarta-pool',
    image_prompt:
      'A garden swimming pool being opened for spring, water level visible in the skimmer opening, a hand turning the multiport valve handle on a sand filter, clear blue water, Swedish garden, realistic photo, no people',
    sections: [
      ['Varför ordningen spelar roll',
        '<p>De flesta problem vid poolstarten kommer av att man gör momenten i fel ordning – fyller klor innan vattnet cirkulerar, eller startar <a href="/guider/cirkulationspump-pool/">cirkulationspumpen</a> med tom sugledning. Pumpen tål inte att gå torr: axeltätningen skadas och börjar läcka.</p>'
        + '<p>Regeln är enkel: <strong>vatten först, pump sedan, kemi sist.</strong> Vattnet ska cirkulera och filtret vara rent innan du justerar pH och klorerar, annars jobbar kemin mot smuts som filtret ändå ska ta bort.</p>'],
      ['Steg 1 – Återmontera och förbered',
        '<p>Börja med att sätta tillbaka allt som demonterades inför vintern:</p>'
        + '<ul>'
        + '<li>Stäng tömningsventiler och montera avtappningspluggar på <a href="/kopguider/sandfilterpump/">sandfilter</a>, pump och eventuell klorinator.</li>'
        + '<li>Sätt tillbaka <a href="/kopguider/pooldammsugare/">bottenrengöringens</a> slangkopplingar och övriga detaljer som togs in.</li>'
        + '<li>Kontrollera att pumpens sil korg, filterlock och O-ringar sitter tätt och är hela.</li>'
        + '</ul>'
        + '<p>Ta gärna en snabb titt på <a href="/guider/backspolning-pool/">centralventilens</a> handtag innan du drar igång – det ska sitta i läget FILTER efter starten, inte i BACKSPOLNING.</p>'],
      ['Steg 2 – Fyll vatten och starta pumpen',
        '<p>Fyll upp poolen tills vattennivån ligger i <strong>centrum eller två tredjedelar upp i bräddavloppets öppning</strong>. Är nivån för låg suger skimmern luft och pumpen tappar flöde.</p>'
        + '<p>Fyll sedan vatten i silkorgen på pumpen innan du startar. <strong>Starta aldrig pumpen torr.</strong> Öppna ventilerna till sug-, retur- och avloppsuttag och slå på pumpen. Det tar oftast <strong>1–3 minuter</strong> innan den suger ur luften och vattnet passerar siktglaset.</p>'],
      ['Steg 3 – Backspola och spola rent filtret',
        '<p>Efter vintern är <a href="/kopguider/sandfilterpump/">sandfiltret</a> fullt av gammalt slam. Backspola innan du kör igång på allvar:</p>'
        + '<ul>'
        + '<li>Stäng av pumpen och ställ centralventilens handtag på <strong>BACKSPOLNING (BACKWASH)</strong>.</li>'
        + '<li>Starta pumpen och spola <strong>1–2 minuter</strong>, eller tills vattnet i siktglaset är klart.</li>'
        + '<li>Stäng av, vrid till <strong>RENSPOLNING (RINSE)</strong> och kör <strong>15–30 sekunder</strong>.</li>'
        + '<li>Stäng av och vrid handtaget till <strong>FILTER</strong> – filtrets normala driftläge.</li>'
        + '</ul>'
        + '<p>Ändra aldrig centralventilens läge medan pumpen går. Se <a href="/guider/backspolning-pool/">backspolning av pool</a> för detaljerna.</p>'],
      ['Steg 4 – Justera pH och chockklorera',
        '<p>Nu är vattnet rent nog att behandla. Mät först, dosera sedan:</p>'
        + '<ul>'
        + '<li>Justera <strong>pH till 7,2–7,6</strong>. Kloret tappar effekt utanför det spannet.</li>'
        + '<li><a href="/guider/chockklorering/">Chockklorera</a> via bräddavloppet till ett fritt klorvärde på <strong>cirka 2 mg/l (ppm)</strong>.</li>'
        + '<li>Behöver du upprepa doseringen, vänta <strong>3 timmar</strong> mellan gångerna så att kloret hinner lösa sig.</li>'
        + '</ul>'
        + '<p>Mät med ett vattentest innan du badar så att både pH och klor ligger rätt. Se även <a href="/guider/klorvarde-pool/">klorvärde i pool</a>.</p>'],
      ['Steg 5 – Rengör botten och väggar',
        '<p>Har vattnet stått stilla över vintern har damm och slam lagt sig på botten. Efter ungefär <strong>24 timmar</strong> med cirkulation och chockklor brusstar du väggar och botten och bottensuger poolen.</p>'
        + '<p>Blir vattnet fortfarande grumligt eller grönt? Se <a href="/guider/gront-poolvatten/">grönt poolvatten</a> och <a href="/guider/grumligt-poolvatten/">grumligt poolvatten</a> för nästa steg.</p>'],
      ['Checklista och vanliga misstag',
        '<p>Snabb checklista för vårstarten:</p>'
        + '<ul>'
        + '<li>Allt återmonterat och tätt innan vattnet fylls på.</li>'
        + '<li>Vattennivå rätt i bräddavloppet, silfylld pump innan start.</li>'
        + '<li>Backspolat och renspolat filtret.</li>'
        + '<li>pH 7,2–7,6 och fritt klor kring 2 mg/l innan första doppet.</li>'
        + '</ul>'
        + '<p>Vanligaste misstaget är att stressa kemin. Låt cirkulationen jobba ett dygn och mät igen – vattenvärdena sätter sig när filtret fått göra sitt. Nästa höst upprepar du allt i omvänd ordning, se <a href="/guider/vinterstangning-pool/">vinterstängning av pool</a>.</p>'],
    ],
    faq: [
      ['I vilken ordning vårstartar man poolen?',
        'Återmontera detaljer – fyll vatten – starta pumpen – backspola och spola rent filtret – justera pH och chockklorera – rengör botten. Vatten först, pump sedan, kemi sist.'],
      ['Kan man starta poolpumpen torr?',
        'Nej. Fyll vatten i silkorgen innan du slår på pumpen, annars skadas axeltätningen och börjar läcka. Låt pumpen suga ur luften i 1–3 minuter innan den går normalt.'],
      ['Vilket pH och klorvärde ska poolen ha vid vårstart?',
        'pH 7,2–7,6 och ett fritt klorvärde på cirka 2 mg/l efter chockklorering. Vänta 3 timmar mellan upprepade klordoser och mät innan du badar.'],
      ['Hur högt ska vattnet stå efter vintern?',
        'Vattennivån ska ligga i centrum eller två tredjedelar upp i bräddavloppets öppning, så att skimmern inte suger luft.'],
      ['Måste man backspola filtret vid vårstart?',
        'Ja. Efter vintern ligger gammalt slam i filtret. Backspola 1–2 minuter tills siktglaset är klart, renspola 15–30 sekunder och ställ sedan tillbaka på FILTER.'],
    ],
    related: ['vinterstangning-pool', 'backspolning-pool', 'chockklorering', 'sandfilterpump'],
  },

  {
    slug: 'vinterstangning-pool',
    tag: 'Guide',
    h1: 'Vinterstänga poolen – så gör du det steg för steg',
    meta_title: 'Vinterstänga poolen – guide steg för steg',
    meta_desc:
      'Så vinterstänger du poolen rätt: rengör, justera vattenvärden, sänk nivån, töm ledningar, filter och pump och täck. Steg för steg inför frosten.',
    lead:
      'Att <strong>vinterstänga poolen</strong> handlar om att skydda konstruktionen, utrustningen och vattnet genom frosten. Gör du det för sent hinner vattnet frysa i rör och pump och spräcka delar – gör du det i rätt ordning står poolen sig hela vintern och är lätt att starta på våren. Här är hela proceduren, moment för moment.',
    img: 'vinterstangning-pool',
    image_prompt:
      'A garden swimming pool being winterised in late autumn, a drained sand filter with the lid off, pool pipes with winter plugs, a folded winter cover, Swedish garden with bare trees, realistic photo, no people',
    sections: [
      ['När det är dags att vinterstänga',
        '<p>Stäng poolen innan nattfrosten blir ihållande – i norra Sverige ofta redan i september, i söder en bit in i oktober beroende på väder. Är vattentemperaturen på väg ner mot enstaka grader är det dags.</p>'
        + '<p>Stäng <strong>inte</strong> med smutsigt eller obalanserat vatten: skräp bryts ned under vintern och ger alger och grumligt vatten till våren. Rengör och justera värdena <em>innan</em> du börjar tömma.</p>'],
      ['Steg 1 – Rengör poolen noggrant',
        '<p>Håva ytan, borsta väggar och vattenlinje och bottensug poolen. Justera sedan vattenvärdena och tillsätt <a href="/guider/algmedel-pool/">algmedel</a> eller ett vinterkonserveringsmedel enligt anvisningen, medan cirkulationen fortfarande är på så att medlet fördelas.</p>'
        + '<p>Backspola <a href="/kopguider/sandfilterpump/">filtret</a> en sista gång och kontrollera att pH ligger i normalområdet 7,2–7,6 innan du stänger av.</p>'],
      ['Steg 2 – Sänk vattennivån',
        '<p>Sänk vattnet till <strong>under inlopp och skimmer</strong> – vanligtvis 10–20 cm nedanför bräddavloppets öppning. Då står inte vatten kvar i ledningarna där det kan frysa och trycka sönder kopplingar.</p>'
        + '<p>Följ pooltillverkarens anvisning: en del pooler ska ha kvar en viss nivå för att stötta konstruktionen, andra ska tömmas mer. Vid tvekan, kontrollera manualen.</p>'],
      ['Steg 3 – Säkra bräddavlopp och plugga inlopp',
        '<p>Montera <strong>vinterplugg</strong> i inlopp och munstycken och lägg en <strong>Gizzmo</strong> eller motsvarande expansionsskydd i skimmern. Gizzmon tar upp trycket om lite vatten ändå blir stående och skyddar skimmerkroppen från att spräckas.</p>'
        + '<p>Lämna aldrig skimmern oskyddad. En sprucken skimmer är ett dyrt och onödigt ingrepp nästa säsong.</p>'],
      ['Steg 4 – Töm ledningar, filter och pump',
        '<p>Nu töms allt som står i kontakt med vatten:</p>'
        + '<ul>'
        + '<li><strong>Ledningar:</strong> öppna alla avtappningsventiler och låt vattnet rinna ut. Blås vid behov ur rören.</li>'
        + '<li><strong><a href="/kopguider/sandfilterpump/">Sandfiltret</a>:</strong> öppna locket och töm filtret helt, så att vattnet inte fryser i tanken.</li>'
        + '<li><strong><a href="/guider/cirkulationspump-pool/">Cirkulationspumpen</a>:</strong> lossa avtappningspluggen och töm pumpen. Står den utomhus bör du demontera motorn och förvara den frostfritt inomhus.</li>'
        + '</ul>'
        + '<p>Glöm inte <a href="/kopguider/poolvarmare/">värmepump</a> och solfångare – de har egna tömningspunkter för vattnet.</p>'],
      ['Steg 5 – Täck och skydda poolen',
        '<p>Lägg på ett <a href="/poolbygge/poolskydd/">vintertäcke eller poolskydd</a> som sitter fast ordentligt. Ett tätt skydd håller löv och vatten ute, minskar algväxt och gör vårstädningen mycket enklare.</p>'
        + '<p>Säkra kanten mot vinden och se till att skyddet avleder regn- och smältvatten så att det inte samlas ovanpå och pressar ned ytan. Ett löst lock ger dessutom dålig säkerhet – se <a href="/guider/poolstaket-och-poollarm/">poolstaket och larm</a>.</p>'],
      ['Checklista inför vintern',
        '<ul>'
        + '<li>Poolen rengjord och vattenvärdena justerade.</li>'
        + '<li>Vattennivån sänkt under inlopp och skimmer.</li>'
        + '<li>Bäddavlopp säkrat med plugg och Gizzmo.</li>'
        + '<li>Ledningar, filter och pump tömda.</li>'
        + '<li>Vintertäcke på plats och säkrat.</li>'
        + '</ul>'
        + '<p>Har du en <a href="/kopguider/pooltak/">pooltak</a> eller <a href="/spabad/spabad-vinter/">vinterstängning av spabad</a> ser rutinerna olika ut – de har egna guider.</p>'],
    ],
    faq: [
      ['När bör man vinterstänga poolen?',
        'Innan nattfrosten blir ihållande – ofta i september i norra Sverige och en bit in i oktober i söder. Stäng på nedkylt men ännu frostfritt vatten.'],
      ['Måste man tömma poolen vid vinterstängning?',
        'Nej, sällan helt. Du sänker vattennivån under inlopp och skimmer och tömmer ledningar, filter och pump. Följ tillverkarens anvisning för hur mycket vatten som ska stå kvar.'],
      ['Varför ska pumpen tömmas eller tas in på vintern?',
        'Vatten som fryser i pumpen kan spräcka hus och axeltätning. Lossa avtappningspluggen och töm pumpen; står den utomhus bör motorn demonteras och förvaras frostfritt.'],
      ['Vad är en Gizzmo?',
        'Ett expansionsskydd som läggs i skimmern vid vinterstängning. Om lite vatten blir stående tar Gizzmon upp trycket när det fryser och skyddar skimmerkroppen från att spricka.'],
      ['Behöver man vinterkonservering i poolen?',
        'Ja, algmedel eller ett vinterkonserveringsmedel hjälper vattnet att stå sig. Tillsätt det medan cirkulationen är på så att det fördelas jämnt, och mät pH innan du stänger av.'],
    ],
    related: ['varstarta-pool', 'backspolning-pool', 'sandfilterpump', 'poolskydd'],
  },

  {
    slug: 'spabad-felkoder',
    tag: 'Guide',
    h1: 'Felkoder i spabad – vad koden betyder och hur du löser den',
    meta_title: 'Felkoder i spabad – Balboa och Gecko',
    meta_desc:
      'FLO, OH, dr och Sn – här är de vanligaste felkoderna i spabad för Balboa och Gecko, vad de betyder och hur du åtgärdar dem steg för steg.',
    lead:
      'När spabadets display plötsligt visar bokstäver i stället för temperatur är det lätt att bli orolig. Men en <strong>felkod</strong> är bara styrsystemets sätt att tala om att något behöver kontrolleras – oftast flöde, vattennivå eller en sensor. Här är de vanligaste koderna för <strong>Balboa</strong> och <strong>Gecko</strong>, vad de betyder och hur du åtgärdar dem.',
    img: 'spabad-felkoder',
    image_prompt:
      'A close up of a spa hot tub control panel display showing an error code, an open spa cabinet with a filter and circulation pump visible, clean water in the tub, Swedish garden, realistic photo, no people',
    sections: [
      ['Felkoder är säkerhetsfunktioner, inte fel',
        '<p>De flesta koder visas när styrsystemet upptäcker ett förhållande som kan skada badet – för lågt flöde, för varmt vatten eller ingen vattenkontakt i värmaren. Då går badet i skyddsläge och slår av värmen.</p>'
        + '<p>Koderna liknar varandra mellan märken men är inte identiska. Läs alltid av <em>exakt</em> den kod din display visar, och vilket styrsystem badet har. Flödesproblem är den överlägset vanligaste orsaken, följt av vattennivå, smutsigt <a href="/spabad/spabad-felsokning/">filter och cirkulation</a>.</p>'],
      ['Balboas vanligaste felkoder',
        '<table><thead><tr><th>Kod</th><th>Betyder</th><th>Kontrollera</th></tr></thead><tbody>'
        + '<tr><td>FLO / FL1</td><td>Flödesvakten känner inte av flöde</td><td>Filter, ventiler och vattennivå</td></tr>'
        + '<tr><td>FL2</td><td>Flödesvakten står stängd när den borde vara öppen</td><td>Fastnad flödesvakt eller fel i kretsen</td></tr>'
        + '<tr><td>OH / HOT</td><td>Vattnet är för varmt</td><td>Sänk temperaturen och låt badet svalna</td></tr>'
        + '<tr><td>dr / drY</td><td>Systemet känner av för lite vatten</td><td>Vattennivå, flöde och luft i systemet</td></tr>'
        + '<tr><td>Sn / SA / Sb</td><td>Fel på en temperatursensor</td><td>Sensor eller anslutning</td></tr>'
        + '<tr><td>HFL</td><td>Skillnad mellan sensorernas värden</td><td>Flöde och sensorernas skick</td></tr>'
        + '<tr><td>ICE</td><td>Frysrisk upptäckt</td><td>Normalt skydd – kontrollera vid ihållande kod</td></tr>'
        + '</tbody></table>'
        + '<p>Koderna följer ett mönster: koder på <strong>FL</strong> rör flödet, <strong>OH/HOT</strong> handlar om för hög temperatur, <strong>Sn/SA/Sb</strong> pekar mot temperatursensorerna och <strong>dr</strong> betyder att systemet inte känner av tillräckligt med vatten.</p>'],
      ['Geckos vanligaste felkoder',
        '<p>Gecko-system använder delvis andra bokstäver men betyder ungefär samma sak:</p>'
        + '<ul>'
        + '<li><strong>FLO / FLOW</strong> – för lågt flöde genom värmaren. Kontrollera filter och cirkulation.</li>'
        + '<li><strong>HL / HFL</strong> – problem i värmekretsen, ofta värmeelement eller sensorer.</li>'
        + '<li><strong>AOH</strong> – överhettning. Kontrollera flöde, cirkulation och sensorer.</li>'
        + '</ul>'
        + '<p>Även Gecko-koder går oftast tillbaka när grundorsaken åtgärdas – börja med filter och vattennivå innan du misstänker elektronik.</p>'],
      ['Steg för steg när koden visas',
        '<p>Börja alltid med det enkla. Ordningen löser de flesta koder:</p>'
        + '<ol>'
        + '<li><strong>Rengör eller byt filtret.</strong> Ett igensatt filter stryper flödet och ger FLO på löpande band.</li>'
        + '<li><strong>Kontrollera vattennivån.</strong> Den ska ligga över alla munstycken.</li>'
        + '<li><strong>Lufta cirkulationspumpen</strong> om den fått luft.</li>'
        + '<li><strong>Slå av och på strömmen</strong> och se om koden återkommer.</li>'
        + '<li><strong>Kontrollera sensorer och anslutningar</strong> om koden står kvar.</li>'
        + '</ol>'
        + '<p>Många koder försvinner när orsaken är åtgärdad eller när badet får starta om. Se även <a href="/spabad/spabad-felsokning/">felsökning av spabad</a> för värme-, pump- och läckageproblem.</p>'],
      ['När koden inte försvinner',
        '<p>Står koden kvar trots rent filter, rätt vattennivå och luftad pump kan felet sitta i en <strong>sensor</strong> eller i <strong>kretskortet</strong>. Då är det dags att gå vidare:</p>'
        + '<ul>'
        + '<li>Byt en trasig sensor mot rätt reservdel för ditt system.</li>'
        + '<li>Kontrollera anslutningarna på kretskortet efter fukt eller korrosion.</li>'
        + '<li>Notera koden och styrsystemets modell innan du kontaktar service.</li>'
        + '</ul>'
        + '<p>Låt en behörig tekniker hantera misstänkta elfel. Börjar du byta kretskort utan att veta vilken kod som återkommer kan du lägga pengar på fel del.</p>'],
    ],
    faq: [
      ['Vad betyder felkod FLO i spabad?',
        'FLO betyder att flödesvakten inte känner av tillräckligt flöde för att tillåta uppvärmning. Rengör eller byt filtret, kontrollera vattennivån och lufta pumpen.'],
      ['Vad betyder OH eller HOT?',
        'Vattnet är för varmt och badet har slagit av värmen av säkerhetsskäl. Sänk temperaturen, öppna locket och låt badet svalna innan du använder det igen.'],
      ['Är felkoder farliga?',
        'Nej, de är säkerhetsfunktioner som skyddar badet. Men de ska inte ignoreras – en kod pekar på ett problem som behöver åtgärdas för att undvika följdskador.'],
      ['Vad betyder dr eller drY?',
        'Att systemet känner av för lite vatten och därför blockerat värmaren. Kontrollera vattennivån och lufta systemet – koden försvinner oftast då.'],
      ['Varför återkommer felkoden efter jag rensat filtret?',
        'Då kan det sitta i flödesvakt, sensor eller kretskort. Kontrollera anslutningar efter fukt och notera exakt kod och modell inför kontakt med service.'],
    ],
    related: ['spabad-felsokning', 'spabad-lacker', 'cirkulationspump-spabad', 'spabad-komplett-guide'],
  },

  {
    slug: 'gult-vatten-spabad',
    tag: 'Spa',
    h1: 'Gult vatten i spabad – orsaker och så löser du det',
    meta_title: 'Gult vatten i spabad – orsaker och lösning',
    meta_desc:
      'Gult eller gulbrunt vatten i spabadet beror oftast på metalljoner, organiskt material eller lågt pH. Så hittar du orsaken och får klart vatten igen.',
    lead:
      'Ett <strong>gult spabad</strong> är sällan ett tecken på att badet är trasigt – det är nästan alltid en kemisk reaktion. Vanligast är att klor oxiderar järn eller mangan som finns i vattnet, och då slår färgen igenom gulbrunt. Här går vi igenom de verkliga orsakerna och hur du skiljer dem åt och åtgärdar dem.',
    img: 'gult-vatten-spabad',
    image_prompt:
      'A spa hot tub with slightly yellow tinted discoloured water, a water test strip held above the surface, clean wooden deck and garden in the background, realistic photo, no people',
    sections: [
      ['Varför vattnet blir gult',
        '<p>Gul färg uppstår nästan alltid när <a href="/spabad/klor-spabad/">kloret</a> reagerar med något som redan finns i vattnet. Det finns fyra vanliga orsaker:</p>'
        + '<ul>'
        + '<li><strong>Metalljoner</strong> – järn eller mangan i kran- eller brunnsvatten oxideras av kloret och fälls ut som gulbruna partiklar.</li>'
        + '<li><strong>Organiskt material</strong> – humusämnen, algrester och andra naturliga föroreningar reagerar med klor och ger gulbruna föreningar.</li>'
        + '<li><strong>Onormalt pH</strong> – lågt pH löser upp metaller ur rör och gör reaktionen värre.</li>'
        + '<li><strong>Rester i rören</strong> – rost och biofilm i ledningar och munstycken lossnar och färgar det nya vattnet.</li>'
        + '</ul>'
        + '<p>Vilken orsak som gäller avgör hur du åtgärdar problemet – därför är det värt att ta reda på det istället för att hälla i mer klor.</p>'],
      ['1. Metalljoner – den vanligaste orsaken',
        '<p>Kommer du från egen brunn, eller bor i hus med gamla metallrör, är det sannolikt järn eller mangan. Jonerna är färglösa i själva vattnet men oxideras när du tillsätter klor och bildar gulbruna utfällningar – ibland lägger de sig dessutom som svårrengjorda fläckar på karet.</p>'
        + '<p>Kännetecken: vattnet gulnar <strong>snabbt</strong>, ofta direkt efter en klordos, och är klart snarare än grumligt. Åtgärd: tillsätt ett <strong>metallbindande medel</strong> (kelator) <em>innan</em> kloret, så hålls metallerna kvar i lösning i stället för att fällas ut. Ett förfilter på inkommande vatten hjälper på sikt.</p>'],
      ['2. Organiskt material och lågt pH',
        '<p>Om vattenkällan innehåller humusämnen eller algrester kan dessa ge en svagt gul nyans och en unken lukt när de reagerar med klor. Reaktionen är kraftigare vid de höga temperaturer som råder i ett spabad (kring 37 grader), vilket är varför gul färg är vanligare där än i en pool.</p>'
        + '<p>Lågt pH gör dessutom att metaller från rörsystemet lättare löses upp och ger mer reaktanter. Håll därför <a href="/spabad/spabad-vattenbalans/">pH i spannet 7,2–7,6</a> och kontrollera det alltid innan du ropar på metallproblem.</p>'],
      ['3. Rester i rören',
        '<p>Har badet stått länge, eller är rören aldrig rengjorda, kan rost, biofilm och gamla tillväxtrester ligga kvar i ledningar och munstycken. När du fyller på nytt vatten och klorerar frigörs dessa beläggningar och färgar vattnet – då är det inte vattnet, utan utrustningen, som är orsaken.</p>'
        + '<p>Tecken: färgen uppstår trots nytt, rent vatten, och kan komma tillbaka några dagar efter varje vattenbyte. Lösning: rengör rörsystemet med ett spabad-rörrent medan vattnet cirkulerar, och upprepa vid vattenbytet. Se <a href="/spabad/vattenbyte-spabad/">vattenbyte i spabad</a>.</p>'],
      ['Så åtgärdar du gult vatten i praktiken',
        '<ol>'
        + '<li><strong>Mät först</strong> – pH, klor och om möjligt metallinnehåll. Ett test som visar järn eller mangan pekar direkt mot metallorsaken.</li>'
        + '<li><strong>Justera pH</strong> till 7,2–7,6.</li>'
        + '<li><strong>Metallbindare</strong> vid misstänkt metall – tillsätt före chock, enligt doseringen på förpackningen.</li>'
        + '<li><strong>Chocka</strong> sparsamt och stegvis i stället för en stor engångsdos, så minskar utfällningen.</li>'
        + '<li><strong>Filtrera</strong> ordentligt och rengör filtret efter behandlingen.</li>'
        + '<li><strong>Hjälper inget</strong> – gör rent rören och byt vatten enligt rutinen 3–4 gånger per år.</li>'
        + '</ol>'
        + '<p>Med rätt ordning brukar vattnet klarna inom ett dygn. Se <a href="/spabad/spabad-kemikalier/">spabadets kemikalier</a> för vilka medel som gör vad.</p>'],
      ['Så förebygger du att det händer igen',
        '<ul>'
        + '<li>Håll pH stabilt – lågt pH frigör metaller från rör och inredning.</li>'
        + '<li>Använd metallbindare i områden med järn- eller manganhaltigt vatten.</li>'
        + '<li>Tillsätt klor långsamt och jämnt i stället för stora stötar.</li>'
        + '<li>Rengör rörsystemet vid varje vattenbyte och filtret varje vecka.</li>'
        + '</ul>'
        + '<p>Blir vattnet i stället grönt eller grumligt är orsaken en annan – se <a href="/spabad/gront-vatten-spabad/">grönt vatten i spabad</a> och <a href="/guider/grumligt-vatten-spabad/">grumligt vatten i spabad</a>.</p>'],
    ],
    faq: [
      ['Varför blir vattnet i spabadet gult?',
        'Vanligast är att klor oxiderar metalljoner (järn eller mangan) i vattnet och fäller ut dem som gulbruna partiklar. Andra orsaker är organiskt material, lågt pH eller rester i rören.'],
      ['Är gult vatten i spabadet farligt?',
        'Gul färg är ett varningstecken på obalans och ska åtgärdas, men färgen i sig är sällan farlig. Bada inte förrän pH, klor och eventuell metallorsak är åtgärdad.'],
      ['Vad gör man åt gult vatten från järn?',
        'Håll pH 7,2–7,6, tillsätt ett metallbindande medel före kloret och chocka stegvis i stället för en stor dos. Ett förfilter på inkommande vatten förebygger återfall.'],
      ['Kan gamla rör göra spabadets vatten gult?',
        'Ja. Rost, biofilm och rester inuti rör och munstycken frigörs vid nytt vatten och klor. Rengör rörsystemet med rörrent i samband med vattenbyte.'],
      ['Försvinner gult vatten av sig självt?',
        'Sällan helt. Utan åtgärd kommer färgen oftast tillbaka vid nästa klordos. Hitta och åtgärda grundorsaken – metall, organiskt material, pH eller rörrester.'],
    ],
    related: ['gront-vatten-spabad', 'grumligt-vatten-spabad', 'spabad-vattenbalans', 'spabad-kemikalier'],
  },

  {
    slug: 'redox-varde-pool',
    tag: 'Guide',
    h1: 'Redoxvärde i pool – så mäter och tolkar du ORP',
    meta_title: 'Redoxvärde i pool – mäta och tolka ORP',
    meta_desc:
      'Redoxvärdet (ORP) visar vattnets förmåga att bryta ner föroreningar, mätt i mV. Så funkar mätningen, vilket värde som är rätt och hur du höjer eller sänker det.',
    lead:
      '<strong>Redoxvärdet</strong> – också kallat ORP efter engelskans Oxidation Reduction Potential – är ett mått på hur bra vattnet kan bryta ner föroreningar på egen hand. I stället för att bara mäta hur mycket klor som finns mäter redox hur <em>aktivt</em> kloret är. Det är därför automatiska doseringssystem styr efter just redox. Här är vad siffran betyder och hur du använder den.',
    img: 'redox-varde-pool',
    image_prompt:
      'A pool automation control unit with an ORP sensor probe mounted in a pipe next to a swimming pool, clear blue water, digital display on the control box, garden setting, realistic photo, no people',
    sections: [
      ['Vad redox och ORP egentligen betyder',
        '<p>ORP står för Oxidation Reduction Potential och redox är samma sak – en sammanslagning av oxidation och reduction. Värdet mäts i <strong>millivolt (mV)</strong> och anger vattnets oxiderande förmåga: ju högre värde, desto renare vatten och desto mindre risk för bakterier och virus.</p>'
        + '<p>Skaalan går från ungefär −2000 mV till +2000 mV. Rent vatten med tillräckligt aktivt klor ligger högt; vatten med mycket föroreningar ligger lågt, eftersom föroreningarna förbrukar det oxiderande medlet.</p>'],
      ['Vilket redoxvärde är rätt?',
        '<p>För pool- och spavatten används vanligen ett redoxvärde på <strong>mellan 600 och 800 mV</strong> som riktmärke för att förhindra bakterietillväxt. Det gäller dock vid ett pH mellan 7 och 7,6 – utanför det spannet säger redoxvärdet inte samma sak.</p>'
        + '<p>Vid sterilisering av vatten talas det ibland om värden över 800 mV. För en vanlig villapool är riktmärket 600–800 mV gott nog, förutsatt att pH ligger rätt och klornivån är normal.</p>'],
      ['Redox mot att mäta fritt klor',
        '<p>Det här är den viktigaste nyansen. Att mäta <strong>fritt klor</strong> visar hur mycket klor som <em>finns</em> i vattnet. Redox visar hur <em>effektivt</em> det är. Vid samma klornivå kan redoxvärdet skilja sig åt beroende på pH, temperatur och mängden föroreningar.</p>'
        + '<p>Därför är redox ett <strong>indirekt mått</strong>: det påverkas av vattnets renhet och av pH, och ska inte användas ensamt för att bedöma ett badvatten. Mät både redox och pH (och gärna fritt klor) för hela bilden. Se <a href="/guider/klorvarde-pool/">klorvärde i pool</a>.</p>'],
      ['Så funkar mätningen med en ORP-sond',
        '<p>Redox mäts med en <a href="/guider/vattentester-pool/">ORP- eller redoxsond</a>. Sonden innehåller en kärna av ädelmetall där vattnets aktiva elektroner fäster, och mäter mot en stabil referenselektrod – ofta med silver/silverklorid.</p>'
        + '<ul>'
        + '<li><strong>Temperatur</strong> påverkar redoxvärdet – notera vattentemperaturen vid mätningen.</li>'
        + '<li><strong>pH</strong> påverkar likaså – kontrollera alltid pH samtidigt.</li>'
        + '<li><strong>Kalibrering</strong> krävs med jämna mellanrum, annars driver värdet.</li>'
        + '</ul>'
        + '<p>I ett <a href="/guider/smart-pool-automation/">automatiskt doseringssystem</a> ansluts sonden till en styrenhet som doserar klor tills redoxvärdet ligger i målområdet.</p>'],
      ['Höja och sänka redoxvärdet',
        '<p><strong>Är värdet för lågt:</strong> vattnet innehåller mycket föroreningar och kan vara en grogrund för bakterier. Tillsätt klor tills önskat värde uppnås – men ta hänsyn till pH och temperatur, eftersom de påverkar klorets effekt.</p>'
        + '<p><strong>Är värdet för högt:</strong> vattnet är rent och reningseffektiviteten hög. Vill du sänka det sänker du klorhalten – låt kloret göra sitt och bindas till föroreningar, eller låt solljus bryta ned överskottet.</p>'],
      ['Underhåll av sonden',
        '<ul>'
        + '<li>Rengör sonden regelbundet från beläggningar och smuts.</li>'
        + '<li>Kalibrera mot en referensvätska enligt tillverkarens intervall.</li>'
        + '<li>Förvara sonden fuktig mellan säsongerna så att elektroden inte torkar.</li>'
        + '<li>Byt sond när den inte längre kan kalibreras stabilt.</li>'
        + '</ul>'
        + '<p>En felkalibrerad sond ger fel dosering – kontrollera därför alltid ett par mätningar mot ett manuellt vattentest. Läs mer om <a href="/guider/poolkemikalier/">poolkemikalier och vattenvård</a>.</p>'],
    ],
    faq: [
      ['Vad är redoxvärde i en pool?',
        'Redox (ORP) är ett mått i millivolt på vattnets oxiderande förmåga, alltså hur bra det bryter ner föroreningar. Högre värde betyder renare vatten och lägre risk för bakterier.'],
      ['Vilket redoxvärde ska en pool ha?',
        'Ett vanligt riktmärke är 600–800 mV vid pH 7–7,6. Utanför det pH-spannet säger värdet inte samma sak, så mät alltid pH samtidigt.'],
      ['Vad är skillnaden mellan redox och fritt klor?',
        'Fritt klor visar hur mycket klor som finns i vattnet. Redox visar hur effektivt kloret är. Vid samma klornivå kan redoxvärdet variera med pH, temperatur och mängden föroreningar.'],
      ['Varför sjunker redoxvärdet?',
        'Lågt redoxvärde betyder att vattnet har mycket föroreningar som förbrukar det oxiderande medlet. Tillsätt klor tills värdet stiger igen, och kontrollera pH och temperatur.'],
      ['Kan redoxvärdet vara för högt?',
        'Ja. Ett högt värde betyder rent vatten men också hög klorhalt. Vill du sänka det sänker du klornivån och låter kloret bindas till föroreningar eller brytas ned av solljus.'],
    ],
    related: ['klorvarde-pool', 'smart-pool-automation', 'vattentester-pool', 'cyanursyra-pool'],
  },

  {
    slug: 'alkalinitet-spabad',
    tag: 'Guide',
    h1: 'Alkalinitet i spabad – så höjer och sänker du TA-värdet',
    meta_title: 'Alkalinitet i spabad – höj och sänk TA',
    meta_desc:
      'Alkaliniteten (TA) håller pH stabilt i spabadet. Så mäter du värdet, vilket TA som är rätt och hur du höjer eller sänker det utan att tappa pH-kontrollen.',
    lead:
      'Alkaliniteten – ofta kallad <strong>TA</strong> – är vattnets buffertförmåga, alltså hur väl det motstår plötsliga pH-förändringar. Är den för låg studsar pH runt av minsta kemitillsats; är den för hög blir pH svårt att sänka. Här får du veta vilket TA spabadet ska ha och hur du justerar det utan att tappa kontrollen över pH.',
    img: 'alkalinitet-spabad',
    image_prompt:
      'A spa water test kit with a test strip showing alkalinity result, a bottle of alkalinity up and pH minus on a wooden deck beside a hot tub with clear water, realistic photo, no people',
    sections: [
      ['Vad alkalinitet (TA) är – och varför den spelar roll',
        '<p>Total alkalinitet beskriver vattnets förmåga att buffra pH. Utan tillräcklig buffert kan pH rasa eller skjuta i höjden vid minsta tillsats av kemi, och då tappar <a href="/spabad/klor-spabad/">kloret</a> sin effekt.</p>'
        + '<p>Viktigt: <strong>alkalinitet och pH är olika värden.</strong> Ett korrekt pH betyder inte automatiskt att TA är rätt. Du behöver mäta båda – även med TA inom rätt intervall kan pH behöva justeras. Se <a href="/spabad/spabad-vattenbalans/">vattenbalans i spabad</a>.</p>'],
      ['Rätt TA-värde i spabad',
        '<p>För spabad rekommenderas ofta ett TA-värde på <strong>80–120 mg/l (ppm)</strong>, uttryckt som kalciumkarbonat. Olika bad och skötselprogram kan ange egna riktvärden, så kontrollera ditt bads anvisning.</p>'
        + '<ul>'
        + '<li><strong>Under intervallet:</strong> pH blir känsligt för kemikalietillsatser.</li>'
        + '<li><strong>Inom intervallet:</strong> bufferten håller pH stabilt enligt skötselprogrammet.</li>'
        + '<li><strong>Över intervallet:</strong> pH blir svårt att sänka.</li>'
        + '</ul>'
        + '<p>Använd testutrustning som uttryckligen mäter total alkalinitet – vanliga pH-tabletter gör det inte. Teststickor funkar om de mäter TA och förvaras rätt.</p>'],
      ['Så höjer du alkaliniteten',
        '<p>Ligger TA under rekommenderat intervall används normalt en alkalihöjare baserad på <strong>natriumbikarbonat</strong>. Mängden beror på vattenvolymen, utgångsvärdet och hur mycket TA ska stiga.</p>'
        + '<ol>'
        + '<li>Mät TA och pH innan du börjar.</li>'
        + '<li>Räkna ut dosen utifrån badets vattenvolym och produktens anvisning.</li>'
        + '<li>Tillsätt medlet med cirkulationen igång.</li>'
        + '<li>Låt vattnet cirkulera och mät igen efter cirka 30 minuter.</li>'
        + '</ol>'
        + '<p>Även en alkalihöjare kan påverka pH – kontrollera därför pH efter att TA har justerats.</p>'],
      ['Så sänker du alkaliniteten',
        '<p>För hög alkalinitet sänks med ett lämpligt <strong>pH-minus</strong>. Det sänker dock <em>både</em> alkalinitet och pH, vilket begränsar hur mycket du kan tillsätta åt gången.</p>'
        + '<ol>'
        + '<li>Mät både TA och pH innan du börjar.</li>'
        + '<li>Dosera stegvis utifrån vattenvolym och produktens anvisning.</li>'
        + '<li>Låt cirkulera och kontrollera båda värdena mellan justeringarna.</li>'
        + '<li>Fortsätt <strong>inte</strong> tillsätta pH-minus om pH når den nedre gränsen – även om TA fortfarande är högt.</li>'
        + '</ol>'
        + '<p>Är pH redan lågt samtidigt som TA är högt får fortsatt justering bedömas utifrån båda värdena. Tillsätt inte mer pH-minus enbart för att få ner TA.</p>'],
      ['Alkalinitet och pH hänger ihop',
        '<p>Vid grundbalansering justeras normalt <strong>alkaliniteten före den slutliga pH-justeringen</strong>. Tänk på bufferten som grunden och pH som finputsen ovanpå.</p>'
        + '<p>Svänger pH trots att alkaliniteten ligger rätt kan orsaken vara något annat – mätmetoden, en smutsig <a href="/spabad/spabad-kemikalier/">sond eller utrustning</a>, eller att vattnet behöver bytas. Se <a href="/spabad/vattenbyte-spabad/">vattenbyte i spabad</a>. Jämför gärna med poolens värden i <a href="/guider/alkalinitet-pool/">alkalinitet i pool</a>.</p>'],
      ['Vanliga misstag',
        '<ul>'
        + '<li>Att justera ett värde utan att kontrollera hur de andra påverkas.</li>'
        + '<li>Att förväxla TA med pH – de måste mätas separat.</li>'
        + '<li>Att tillsätta mer kemi innan föregående dos fördelats och värdena kontrollerats.</li>'
        + '<li>Att tro att klart vatten automatiskt betyder rätt vattenbalans.</li>'
        + '</ul>'
        + '<p>Mät, dosera lite i taget och mät om efter cirka 30 minuter. Långsamt och kontrollerat slår snabbt och hårt varje gång.</p>'],
    ],
    faq: [
      ['Vad ska alkaliniteten ligga på i ett spabad?',
        'Ett vanligt riktvärde är 80–120 mg/l (ppm) uttryckt som kalciumkarbonat. Kontrollera om ditt spabad eller skötselprogram använder ett annat riktvärde.'],
      ['Ska jag justera alkalinitet eller pH först?',
        'Vid grundbalansering justeras normalt alkaliniteten före den slutliga pH-justeringen. Mät båda värdena medan du arbetar, särskilt när du sänker TA med pH-minus.'],
      ['Vad höjer alkaliniteten i spabad?',
        'En alkalihöjare baserad på natriumbikarbonat höjer TA. Den kan även påverka pH, så kontrollera båda värdena efter behandlingen.'],
      ['Hur sänker man hög alkalinitet i spabad?',
        'Med ett lämpligt pH-minus, doserat stegvis. Eftersom det sänker både pH och TA samtidigt får du inte tillsätta mer om pH når den nedre gränsen.'],
      ['Hur länge ska jag vänta innan jag mäter igen?',
        'Låt vattnet cirkulera och mät om efter cirka 30 minuter. Kontrollera både TA och pH innan du avgör om ytterligare justering behövs – andra produkter kan ha andra tider.'],
    ],
    related: ['spabad-vattenbalans', 'ph-spabad', 'spabad-kemikalier', 'alkalinitet-pool'],
  },

  {
    slug: 'bromsalt-spabad',
    tag: 'Köpguide',
    h1: 'Bromsalt i spabad – saltrening med brom i stället för klor',
    meta_title: 'Bromsalt spabad – saltrening med brom',
    meta_desc:
      'Bromsalt (natriumbromid) ger automatisk saltrening med brom i spabad med brominator. Så doserar och sköter du det, rätt bromvärde och skillnaden mot klor.',
    lead:
      '<strong>Bromsalt i spabadet</strong> låter dig sköta desinfektionen utan att dosera klor eller brom för hand. Saltet löses i vattnet och en <strong>brominator</strong> omvandlar det till aktivt brom via elektrolys. Vattnet känns mjukt och luktar mindre, likt saltvattensrening – men mekanismen är en annan. Här är vad bromsalt är, hur du doserar och vad du behöver sköta.',
    img: 'bromsalt-spabad',
    image_prompt:
      'A spa hot tub with clear water, a small brominator salt electrolysis cell connected to the plumbing, a bucket of bromine salt and test strips beside the tub on a wooden deck, realistic photo, no people',
    sections: [
      ['Vad bromsalt är – och inte är',
        '<p><strong>Bromsalt</strong> är natriumbromid, ett desinfektionssalt för spabad som har en egen bromgenerator (brominator). Saltet löses i vattnet och omvandlas via elektrolys till aktivt brom, som dödar bakterier och alger. Förbrukat brom blir salt igen, så du fyller bara på då och då.</p>'
        + '<p>Förväxla det inte med <a href="/guider/poolsalt/">poolsalt</a>: poolsalt är <em>natriumklorid</em> och används i <a href="/kopguider/saltklorinator/">saltklorinatorer</a> som gör klor. Bromsalt är <em>natriumbromid</em> och används i bad med brominator. De två systemen är inte utbytbara.</p>'],
      ['Så funkar en brominator',
        '<p>En brominator – till exempel Gecko in.clear i vissa spabad – sitter inkopplad i cirkulationen. Vattnet passerar en cell där ström driver elektrolysen som omvandlar bromsaltet till aktivt brom. Du ställer in reningsnivån på en display i stället för att mäta upp pulver varje gång.</p>'
        + '<p>Resultatet är en jämnare halt och mindre dagligt pill. Beroende på bad kan saltrening vara standard eller ett tillval som kan läggas till i efterhand – kontrollera med din återförsäljare vad som gäller för just din modell.</p>'],
      ['Dosering och rätt bromvärde',
        '<p>Så kommer du igång:</p>'
        + '<ol>'
        + '<li>Starta cirkulationen och låt vattnet gå i minst <strong>15 minuter</strong> innan brominatorn startas.</li>'
        + '<li>Lös upp bromsaltet i en hink med rent vatten.</li>'
        + '<li>Häll lösningen jämnt över badvattnet.</li>'
        + '<li>Starta brominatorn och ställ in reningsnivån på displayen.</li>'
        + '</ol>'
        + '<p>Dosera enligt förpackningen utifrån hur många liter ditt spabad rymmer. Det ideala <strong>bromvärdet är 2–3 mg/l</strong> – mät med teststickor efter uppstarten och justera vid behov.</p>'],
      ['Skötsel vecka för vecka',
        '<ul>'
        + '<li>Mät <strong>brom och pH</strong> regelbundet med teststickor och håll pH mellan 7,2 och 7,6.</li>'
        + '<li><strong>Chocka en gång i veckan</strong> för att hålla bromet aktivt och vattnet klart.</li>'
        + '<li>Byt vatten <strong>3–4 gånger per år</strong> och rengör rören med rörrent i samband med bytet.</li>'
        + '<li>Rengör filtret <strong>varje vecka</strong> och byt det ungefär var sjätte månad.</li>'
        + '</ul>'
        + '<p>Läs mer i <a href="/spabad/spabad-kemikalier/">spabadets kemikalier</a> och <a href="/spabad/vattenbyte-spabad/">vattenbyte i spabad</a>.</p>'],
      ['Bromsalt mot klor och saltvatten',
        '<ul>'
        + '<li><strong>Klor</strong> – billigast att komma igång, men i ett litet varmt spabad svårare att hålla jämn nivå. Se <a href="/spabad/klor-spabad/">klor i spabad</a>.</li>'
        + '<li><strong>Brom</strong> – milt, luktar mindre och fungerar bättre vid höga temperaturer. Se <a href="/spabad/brom-spabad/">brom i spabad</a>.</li>'
        + '<li><strong>Bromsalt</strong> – brominator producerar bromet automatiskt av saltet. Mindre dagligt doserande, men du behöver sköta bromvärde, pH och cell.</li>'
        + '<li><strong><a href="/spabad/saltvatten-spabad/">Saltvatten (saltklorinator)</a></strong> – producerar i stället klor av natriumklorid.</li>'
        + '</ul>'
        + '<p>Att salta ersätter alltså inte desinfektionen – det byter produktionssätt och gör underhållet mer automatiserat.</p>'],
      ['Passar bromsalt ditt spabad?',
        '<p>Välj bromsalt om du vill minska det dagliga kemipillandet och bada ofta. Är badet nytt för dig eller vill du komma igång billigt kan du börja med vanlig klor eller brom och lägga till saltrening senare.</p>'
        + '<p>Kontrollera alltid att ditt spabad och dess utrustning tål saltrening innan du bygger om – salt kan vara korrosivt mot vissa delar. Läs också <a href="/spabad/saltvatten-spabad/">saltvatten i spabad</a> och <a href="/spabad/spabad-komplett-guide/">den kompletta spabadguiden</a>.</p>'],
    ],
    faq: [
      ['Vad är bromsalt i spabad?',
        'Bromsalt är natriumbromid, ett salt för spabad med brominator. Via elektrolys omvandlas saltet till aktivt brom som desinficerar vattnet. Det är inte samma sak som poolsalt (natriumklorid).'],
      ['Vilket bromvärde ska spabadet ha?',
        'Det ideala bromvärdet är 2–3 mg/l. Mät med teststickor efter uppstarten och justera vid behov. Håll samtidigt pH mellan 7,2 och 7,6.'],
      ['Hur mycket bromsalt ska jag dosera?',
        'Dosera enligt förpackningens anvisning utifrån hur många liter badet rymmer. Lös upp saltet i en hink vatten, häll det jämnt över vattnet och kör cirkulationen minst 15 minuter innan brominatorn startas.'],
      ['Hur ofta behöver jag sköta ett bromsaltspabad?',
        'Mät brom och pH regelbundet, chocka en gång i veckan, rengör filtret varje vecka och byt vatten 3–4 gånger per år med rörrengöring i samband med bytet.'],
      ['Kan jag lägga till saltrening i efterhand?',
        'Ofta är saltrening ett tillval. Kontrollera med din återförsäljare att just ditt spabad och dess utrustning tål saltrening innan du installerar en brominator.'],
    ],
    related: ['brom-spabad', 'saltvatten-spabad', 'spabad-kemikalier', 'spabad-komplett-guide'],
  },

  {
    slug: 'utomhuspool',
    tag: 'Köpguide',
    h1: 'Utomhuspool – guide till pool i trädgården',
    meta_title: 'Utomhuspool – guide till pool i trädgården',
    meta_desc:
      'Fristående eller nedgrävd utomhuspool? Guide till typer, storlek, djup, placering, bygglov och uppvärmning – och vad en pool i trädgården kostar i grova drag.',
    lead:
      'En <strong>utomhuspool</strong> förvandlar trädgården till ett eget friluftsrum – men innan du hoppar i med båda benen finns en rad praktiska val: fristående eller nedgrävd pool, vilken storlek och vilket djup, var i trädgården den ska stå och hur den ska värmas. Här går vi igenom allt du behöver ta ställning till innan du köper.',
    img: 'utomhuspool',
    image_prompt:
      'A rectangular outdoor swimming pool in a lush green Swedish garden, clear blue water, wooden decking along one side, sun loungers, warm summer daylight, realistic photo, no people',
    sections: [
      ['Fristående eller nedgrävd',
        '<p>Utomhuspooler delas i två huvudgrupper:</p>'
        + '<ul>'
        + '<li><strong>Fristående pooler</strong> ställs direkt på ett jämnt underlag utan ingrepp i trädgården. Enkel installation, ofta utan proffshjälp, flexibel och billig. Passar dig som vill komma igång snabbt.</li>'
        + '<li><strong>Nedgrävda pooler</strong> är permanenta och kräver gräv- och markarbete. Kan kombineras med plattor, <a href="/guider/pool-i-tradack/">trädäck</a> och växter för en integrerad look. Passar dig som vill ha en varaktig lösning.</li>'
        + '</ul>'
        + '<p>Runt om finns varianter som <a href="/guider/terasspool-och-ovanmarkspool/">terasspool och ovanmarkspool</a>, <a href="/kopguider/rund-pool/">rund pool</a>, <a href="/guider/liten-pool/">liten pool</a>, <a href="/guider/betongpool/">betongpool</a>, <a href="/guider/glasfiberpool/">glasfiberpool</a> och <a href="/kopguider/kompositpool/">kompositpool</a>.</p>'],
      ['Storlek och djup',
        '<p>Mät området noga och räkna med extra utrymme för åtkomst, teknik och eventuell terrass runt poolen – en tumregel är minst <strong>50 cm</strong> fritt till byggnader, staket och växter.</p>'
        + '<ul>'
        + '<li><strong>Barn:</strong> ett grunt djup på 0,9–1,2 m ger större säkerhet under lek.</li>'
        + '<li><strong>Vuxna och tonåringar:</strong> 1,2–1,5 m passar för bad och enklare simning.</li>'
        + '<li><strong>Dykning:</strong> kräver ett minsta djup på 2 m.</li>'
        + '</ul>'
        + '<p>Större pooler kräver mer för uppvärmning, vattenpåfyllning och underhåll – välj storlek efter hur du faktiskt kommer att använda poolen.</p>'],
      ['Placering i trädgården',
        '<p>Placeringen påverkar både temperatur och skötsel:</p>'
        + '<ul>'
        + '<li><strong>Sol och skugga:</strong> en solvänd plats värmer vattnet och förlänger säsongen. Undvik konstant skugga nära höga byggnader och träd.</li>'
        + '<li><strong>Vind:</strong> lä bakom hus, staket eller växter minskar nedkylning – men blockera inte solen.</li>'
        + '<li><strong>Avstånd:</strong> håll minst 50 cm till byggnader, staket och växter. Träd ger löv och pollen som kräver mer rengöring.</li>'
        + '<li><strong>Mark:</strong> undvik att bygga över avlopp, kablar och dränering. Lera och hög grundvattennivå kan kräva dränering och extra grundläggning.</li>'
        + '</ul>'],
      ['Bygglov och regler',
        '<p>En utomhuspool kräver i huvudregel <strong>inte bygglov</strong> så länge den totala ytan inte överstiger <strong>100 kvadratmeter</strong>. Större pooler omfattas av byggnadsreglerna och kräver kommunens godkännande.</p>'
        + '<p>Dessutom gäller:</p>'
        + '<ul>'
        + '<li><strong>Avstånd till tomtgräns:</strong> i tätbebyggt område oftast minst 2,5 m, i fritidshusområden vanligen 5 m. Går det inte att uppfylla krävs normalt dispens.</li>'
        + '<li><strong>Detaljplaner</strong> kan begränsa eller förbjuda pooler på tomten.</li>'
        + '<li><strong>Föreningsstadgar</strong> i samfälligheter och bostadsrättsföreningar kan ha egna regler.</li>'
        + '</ul>'
        + '<p>Kontrollera alltid med kommunen innan du gräver – reglerna skiljer sig mellan detaljplaner. Se även <a href="/poolbygge/bygganmalan-och-bygglov/">bygganmälan och bygglov</a>.</p>'],
      ['Uppvärmning och badsäsong',
        '<p>I svenskt klimat behövs oftast uppvärmning för en behaglig temperatur och längre säsong. De flesta upplever <strong>26–28 grader</strong> som idealiskt.</p>'
        + '<ul>'
        + '<li><strong><a href="/kopguider/poolvarmare/">Värmepump</a>:</strong> vanligast och mest energieffektiv, särskilt med inverterteknik. Fungerar även vid låga utetemperaturer.</li>'
        + '<li><strong><a href="/kopguider/solfangare-pool/">Solvärme</a>:</strong> billigt komplement som fungerar bäst under sommarmånaderna, främst för mindre pooler.</li>'
        + '</ul>'
        + '<p>För en vanlig familjepool med värmepump ligger den månatliga elkostnaden typiskt mellan <strong>500 och 1 500 kronor</strong> beroende på volym, väder och uppvärmningssätt. Ett <a href="/poolbygge/poolskydd/">termotäcke</a> på natten minskar värmeförlusten avsevärt. Räkna på helheten i <a href="/guider/driftkostnad-pool/">driftkostnad för pool</a>.</p>'],
      ['Vad kostar en utomhuspool?',
        '<p>Priset inklusive montering varierar stort: från <strong>några tusen kronor</strong> för en liten fristående pool till <strong>flera hundratusen kronor</strong> för en stor nedgrävd pool med kringliggande utemiljö.</p>'
        + '<p>Räkna inte bara på själva poolen. Markarbete, anslutningar, uppvärmning, vattenbehandling och underhåll tillkommer. Ta med allt i jämförelsen – och lägg gärna till <a href="/poolbygge/pool-okar-vardet-pa-villan/">hur en pool påverkar villans värde</a>.</p>'],
    ],
    aff: {
      title: 'Pooler och tillbehör',
      text: 'Jämför pooler, värmepumpar och tillbehör efter storlek och behov – inte bara priset på badet.',
      cta: 'Se pooler och tillbehör',
      url: 'https://www.poolstore.se',
    },
    faq: [
      ['Kräver en utomhuspool bygglov?',
        'I huvudregel inte, så länge ytan inte överstiger 100 kvadratmeter. Större pooler kräver kommunens godkännande, och detaljplaner eller föreningsstadgar kan ha egna regler.'],
      ['Hur långt från tomtgränsen måste en pool stå?',
        'I tätbebyggt område oftast minst 2,5 meter från tomtgräns, och i fritidshusområden vanligen 5 meter. Går inte det krävs normalt dispens hos kommunen.'],
      ['Vilket djup ska en utomhuspool ha?',
        'För små barn passar 0,9–1,2 m. Vuxna och tonåringar har nytta av 1,2–1,5 m, och ska poolen användas för dykning krävs minst 2 m.'],
      ['Vad kostar en utomhuspool?',
        'Från några tusen kronor för en liten fristående pool till flera hundratusen för en stor nedgrävd pool med utemiljö. Markarbete, teknik och uppvärmning tillkommer.'],
      ['Behöver man värma upp en utomhuspool i Sverige?',
        'Oftast ja, för en behaglig temperatur och längre säsong. En värmepump är vanligast; solvärme fungerar som billigt komplement. Idealisk temperatur är 26–28 grader.'],
    ],
    related: ['terasspool-och-ovanmarkspool', 'betongpool', 'pool-i-tradack', 'driftkostnad-pool'],
  },
];

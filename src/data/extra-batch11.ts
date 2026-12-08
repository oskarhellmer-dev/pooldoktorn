// Batch 11 – poolmaterial och prisvärda pooltyper (rostfri pool, billig pool,
// uppblåsbar pool, plastpool), poolrengöring som hubb, träpool, teststickor för
// spabad och markskydd.
//
// Research: Brave-API:t slut på krediter (HTTP 402) → research_ddg.py
// (DuckDuckGo-SERP via r.jina.ai + Google-autocomplete + direktläsning av
// konkurrenternas sidor). Underlag: Steelpool, Norrlandspoolen, Poolkonsulterna,
// Diamant INOXline, Folkpool, Riopool, Enkla Poolen, Biltema poolvård, Cleanipedia,
// Vivre/Outl1/Biltema markskydd, spabadsbutiken/spacentergbg testutrustning.
// Inga påhittade siffror – konkreta data är hämtade från källorna (t.ex. rostfritt
// AISI 316L/1.4404, vägg 2,5 mm, svetsade väggar upp till 910 cm, pH 7,2–7,6,
// fritt klor 1–3 mg/l pool, brom 2–3 mg/l spabad).
export const EXTRA_BATCH11 = [
  {
    slug: 'rostfri-pool',
    tag: 'Köpguide',
    h1: 'Rostfri pool – pool i rostfritt stål',
    meta_title: 'Rostfri pool – pool i rostfritt stål',
    meta_desc:
      'En rostfri pool i stål tål stötar, är hygienisk och behöver ingen liner. Så är stålpoolen uppbyggd, för- och nackdelar, skötsel och vad som avgör priset.',
    lead:
      'En <strong>rostfri pool</strong> byggs av rostfritt stål i stället för betong, glasfiber eller liner. Stålet är tåligt, hygieniskt och slätt, vilket gör poolen lätt att hålla ren och ger ett spegelblankt, exklusivt intryck. Här går vi igenom hur en stålpool är uppbyggd, vad som talar för och emot, hur den sköts och vad som avgör priset.',
    img: 'rostfri-pool',
    image_prompt:
      'A modern stainless steel swimming pool with a mirror-smooth water surface in a Swedish garden, brushed steel pool walls, minimal wooden decking, soft daylight, realistic photo, no people',
    sections: [
      ['Vad en rostfri pool är',
        '<p>En rostfri pool har en stomme och insida av <strong>rostfritt stål</strong> – vanligen kvaliteten AISI 316L (beteckning 1.4404), ytbehandlad till ett borstat utförande. I stället för liner eller kakel är själva stålet vattentätande yta, och paneler och detaljer svetsas samman.</p>'
        + '<p>Rostfria pooler och badtunnor har tillverkats i många år och är därför ingen nyhet, men de har länge setts som ett premiumval. Materialet används även i offentliga bad och spa-anläggningar, just för att det är tåligt och lätt att hålla hygieniskt rent. Se även <a href="/guider/saltvattenpool/">saltvattenpool</a> om du funderar på klorinator.</p>'],
      ['Så är stålpoolen uppbyggd',
        '<p>Stommen levereras färdigtillverkad och monteras på plats. I en typisk konstruktion (som Diamant INOXline) består väggarna av rostfria paneler som <strong>helt svetsas samman</strong> – på vissa modeller utan synlig svetsfog upp till 910 cm längd. Väggtjockleken ligger ofta kring 2,5 mm och botten kring 2 mm.</p>'
        + '<p>Även inlopp, utsug och andra komponenter svetsas direkt i stålet i stället för att skruvas, vilket minskar antalet tätningar och därmed risken för framtida läckage. Det finns två vanliga varianter:</p>'
        + '<ul>'
        + '<li><strong>Skimmerpool:</strong> inlopp på ena sidan riktade mot ett bräddavlopp, som styr vattnet och smutsen mot reningen. Klassisk och enkel teknik utan rännsystem.</li>'
        + '<li><strong>Overflow-pool:</strong> vattennivån ligger i linje med poolkanten och rinner över i en kanal runt om. Ger en spegelblank yta där flytande smuts försvinner snabbt.</li>'
        + '</ul>'],
      ['Fördelar med en rostfri pool',
        '<ul>'
        + '<li><strong>Tåligt material:</strong> rostfritt stål tar stötar utan att skadas och har lång livslängd.</li>'
        + '<li><strong>Hygieniskt:</strong> färre mikroorganismer fäster på det släta stålet, och ytorna är lätta att hålla rena.</li>'
        + '<li><strong>Ingen liner:</strong> ingen duk som bleknar, veckar sig eller behöver bytas med jämna mellanrum.</li>'
        + '<li><strong>Snabb installation:</strong> stommen kommer färdig och monteras på kortare tid än en murad pool, vilket håller nere arbetskostnaden.</li>'
        + '<li><strong>Design:</strong> borstat stål och spegelblank overflow-yta ger ett modernt, tidlöst utseende, och trappor och komponenter kan anpassas.</li>'
        + '</ul>'],
      ['Nackdelar och vad som påverkar priset',
        '<p>Rostfritt stål är ett <strong>dyrare materialval</strong> än liner och plast, och poolen kräver ett korrekt förberett underlag och en fackman för monteringen. Det gör att priset ligger högre än för en enklare ovanmarkspool.</p>'
        + '<p>Vad som styr slutkostnaden: poolens mått och form, skimmer eller overflow, val av trappa, markarbete och entreprenad, samt tillval som belysning och automatiskt <a href="/kopguider/poolvarmare/">värme- och reningssystem</a>. Eftersom varje projekt är unikt ger leverantörerna offert i stället för fast pris. Borstat stål kan dessutom visa repor, men matt yta döljer mer än polerad.</p>'],
      ['Skötsel av en rostfri pool',
        '<p>Stålet sköter sig självt – det är vattnet du vårdar. Håll <strong>pH mellan 7,2 och 7,6</strong> och ett fritt klorvärde kring <strong>1–3 mg/l</strong>, och mät med jämna mellanrum. En balanserad kemi skyddar både människor och material.</p>'
        + '<p>Rengör väggar och botten med mjuk borste och en <a href="/kopguider/pooldammsugare/">pooldammsugare</a>, precis som i vilken pool som helst. Rostfritt tål även <a href="/guider/saltvattenpool/">saltvattensrening</a> bra, till skillnad från en del andra ytor. Läs mer om <a href="/guider/poolkemikalier/">poolkemikalier</a> och <a href="/guider/vattentester-pool/">vattentester</a>.</p>'],
      ['Passar en rostfri pool dig?',
        '<p>Välj en rostfri pool om du vill ha lågt underhåll, lång livslängd och ett exklusivt utseende och inte vill byta liner med jämna mellanrum. Den passar både nya projekt och där arkitekturen styr formen.</p>'
        + '<p>Jämför med <a href="/guider/glasfiberpool/">glasfiberpool</a> (snabb, färdig form), <a href="/guider/stalvagsspool/">stålväggspool</a> (billigare stomme med <a href="/poolbygge/liner-till-poolen/">liner</a>) och <a href="/guider/betongpool/">betongpool</a> (fria former, tungt bygge). Räkna alltid på drift och uppvärmning också – se <a href="/guider/driftkostnad-pool/">driftkostnad för pool</a>.</p>'],
    ],
    faq: [
      ['Vad är en rostfri pool?',
        'En pool vars stomme och invändiga yta består av rostfritt stål, ofta AISI 316L, med svetsade paneler i stället för liner eller kakel. Stålet är vattentätande yta och ett tåligt, hygieniskt materialval.'],
      ['Hur länge håller en rostfri pool?',
        'Rostfritt stål är ett mycket tåligt material och poolen har lång livslängd. Exakt livslängd beror på kvalitet, vattenkemi, underlag och skötsel – håll pH och klor i balans så skyddar du både stålet och ytan.'],
      ['Behöver en rostfri pool en liner?',
        'Nej. Till skillnad från en stålväggspool har den rostfria poolen själva stålet som tätskikt och yta, och behöver ingen liner som bleknar eller byts ut med jämna mellanrum.'],
      ['Tål en rostfri pool saltvatten?',
        'Ja, rostfritt stål tål saltvattensrening bra. Håll ändå kemi och pH i balans, eftersom korrosiva värden på sikt kan påverka metall i hela anläggningen, inklusive pump och värmare.'],
      ['Vad kostar en rostfri pool?',
        'Rostfria pooler hör till de dyrare materialvalen, och priset beror på mått, skimmer eller overflow, trappa, markarbete och tillval. Eftersom projekten är unika lämnar leverantörerna offert – begär alltid pris utifrån dina egna förutsättningar.'],
    ],
    related: ['glasfiberpool', 'betongpool', 'stalvagsspool', 'saltvattenpool'],
  },

  {
    slug: 'billig-pool',
    tag: 'Köpguide',
    h1: 'Billig pool – så får du mest pool för pengarna',
    meta_title: 'Billig pool – guide till prisvärd pool',
    meta_desc:
      'Billig pool utan att det blir dyrt i längden: de prisvärdaste pooltyperna, hur du sänker kostnaden och var billigt slår fel. En rak guide inför köpet.',
    lead:
      'Att köpa en <strong>billig pool</strong> handlar mindre om att hitta det lägsta priset och mer om att välja rätt typ och räkna på helheten. En ovanmarkspool eller uppblåsbar pool kan du få igång för en bråkdel av en nedgrävd pool – men drift, isolering och livslängd avgör vad den egentligen kostar. Här är vad som sänker priset och var billigt blir dyrt.',
    img: 'billig-pool',
    image_prompt:
      'An affordable above ground swimming pool with a steel frame in a simple Swedish garden, clear blue water, gravel and lawn around, warm summer light, realistic photo, no people',
    sections: [
      ['Vad som avgör priset på en pool',
        '<p>Poolpriset består av flera delar: inköp av pool och utrustning, markarbete och installation, samt drift över tid. En nedgrävd pool kräver grävning, <a href="/poolbygge/bygganmalan-och-bygglov/">bygglov</a> och ofta entreprenör, medan en fristående pool ställs upp utan ingrepp.</p>'
        + '<p>Därför är det nästan alltid <em>installationen och markarbetet</em>, inte poolen själv, som trissar priserna. Lägg till uppvärmning och rening, och du har de tre stora kostnadsposterna.</p>'],
      ['De mest prisvärda pooltyperna',
        '<ul>'
        + '<li><strong><a href="/kopguider/uppblasbar-pool/">Uppblåsbar pool</a></strong> – lägst inköpspris, snabb att fylla och tömma, men kort livslängd och ingen uppvärmning.</li>'
        + '<li><strong><a href="/guider/plastpool/">Plastpool</a></strong> – hårdplast som tål mer än en uppblåsbar pool och klarar några säsonger.</li>'
        + '<li><strong>Stålramspool</strong> – ramkonstruktion med liner, ett mellanting i pris och tålighet.</li>'
        + '<li><strong><a href="/guider/terasspool-och-ovanmarkspool/">Ovanmarkspool och terasspool</a></strong> – mindre än nedgrävd, kräver inget bygge och kan ofta flyttas.</li>'
        + '<li><strong><a href="/guider/liten-pool/">Liten pool</a></strong> – en mindre volym ger lägre inköp, mindre vatten och oftast lägre drift.</li>'
        + '</ul>'],
      ['Så sänker du kostnaden rätt',
        '<ul>'
        + '<li><strong>Gör markarbetet själv</strong> där det är möjligt – planering, grus och bädd är en stor del av kostnaden.</li>'
        + '<li><strong>Köp i rätt säsong:</strong> pooler och tillbehör rear ofta ut sent på säsongen och senhösten.</li>'
        + '<li><strong>Välj en enklare konstruktion</strong> i stället för exklusiva material, om budgeten är styrande.</li>'
        + '<li><strong>Tänk på begagnat</strong> – en komplett rampool med reningsverk kan köpas långt under nypris, men kontrollera liner och pump.</li>'
        + '</ul>'],
      ['Där billigt blir dyrt',
        '<p>Det som gör en billig pool dyr i längden är <strong>driften</strong>. En oisolerad ovanmarkspool tappar värme snabbt, vilket kräver mer uppvärmning för samma temperatur. Ett <a href="/poolbygge/poolskydd/">skydd</a> minskar både värme- och kemikalieförbrukning märkbart och är bland det mest prisvärda du kan köpa.</p>'
        + '<p>Andra dolda kostnader: korta livslängder som tvingar fram ett nytt köp efter några säsonger, svag <a href="/guider/poolpump/">pump</a> som inte klarar volymen, och liner som behöver bytas. Räknar du kronor per använd säsong kan en dyrare pool vara den billigaste.</p>'],
      ['Räkna på totalkostnaden',
        '<p>Ställ upp tre rader: inköp, drift och underhåll. Drift beror på vattenvolym, uppvärmning, säsongslängd och täckning – se <a href="/guider/driftkostnad-pool/">driftkostnad för pool</a> och jämför med vad en <a href="/kopguider/poolvarmare/">poolvärmare</a> eller <a href="/kopguider/varmepump-pool/">värmepump</a> tillför.</p>'
        + '<p>En pool som används hela säsongen och hålls täckt kommer ofta billigare ut än en stor, oisolerad pool som bara används några helger.</p>'],
      ['Checklista för ett prisvärt poolköp',
        '<ul>'
        + '<li>Välj pool efter hur ni badar, inte efter det lägsta priset.</li>'
        + '<li>Jämför drift och rening, inte bara inköp.</li>'
        + '<li>Räkna in ett bra skydd – det betalar sig på uppvärmningen.</li>'
        + '<li>Kontrollera att pump och filter passar poolens volym.</li>'
        + '<li>Bestäm hur länge poolen ska hålla och räkna per säsong.</li>'
        + '</ul>'],
    ],
    faq: [
      ['Vad är den billigaste typen av pool?',
        'En uppblåsbar pool har lägst inköpspris, följd av plast- och rampooler. Näst billigast i drift blir de små poolerna, eftersom mindre vattenvolym kräver mindre uppvärmning och kemi.'],
      ['Hur bygger man en billig pool?',
        'Välj en fristående pooltyp, gör markarbetet själv, köp i rätt säsong och räkna på drift och underhåll från början. Undvik onödigt stora volymer och komplettera med ett skydd som minskar värmeförlusten.'],
      ['Blir en billig pool dyr i längden?',
        'Det kan den bli. Kort livslängd, oisolerade väggar och svag rening driver upp driften. Räkna kronor per säsong och jämför med att köpa en mer hållbar pool som håller i många år.'],
      ['Hur mycket kostar det att värma en billig pool?',
        'Det beror på volym, isolering, täckning och säsong. Uppvärmningen är den största löpande posten, och ett skydd sänker förbrukningen märkbart. Se driftkostnadsguiden för att räkna på ditt fall.'],
      ['Är begagnad pool ett bra köp?',
        'Ofta, om liner, pump och filter är hela. Kontrollera att all utrustning ingår och prova gärna innan köp. En komplett begagnad rampool kan bli betydligt billigare än en ny.'],
    ],
    related: ['liten-pool', 'terasspool-och-ovanmarkspool', 'uppblasbar-pool', 'plastpool', 'driftkostnad-pool'],
  },

  {
    slug: 'uppblasbar-pool',
    tag: 'Köpguide',
    h1: 'Uppblåsbar pool – köpguide',
    meta_title: 'Uppblåsbar pool – köpguide och råd',
    meta_desc:
      'Uppblåsbar pool är det enklaste sättet att få en egen pool. Så skiljer sig uppblåsbar från rampool, hur du väljer storlek, ställer upp och sköter vattnet.',
    lead:
      'En <strong>uppblåsbar pool</strong> är det enklaste och billigaste sättet att få bada hemma. Den viks ut, blåses upp, fylls och är klar samma dag – men håller inte lika länge som en ram- eller stompool. Här går vi igenom skillnaden mot en rampool, hur du väljer storlek, ställer upp den rätt och sköter vattnet så att det håller hela säsongen.',
    img: 'uppblasbar-pool',
    image_prompt:
      'An inflatable round swimming pool filled with clear water in a sunny Swedish garden, a small cartridge filter pump beside it, green lawn, realistic photo, no people',
    sections: [
      ['Uppblåsbar pool eller rampool?',
        '<p>Det finns två huvudtyper av enkla fristående pooler:</p>'
        + '<ul>'
        + '<li><strong>Uppblåsbar pool</strong> – väggarna hålls uppe av luft. Lätt placerad, viks ihop, men styvheten kommer från luften och den tål mindre.</li>'
        + '<li><strong>Ramspool</strong> – en metallram <em>(steel frame)</em> bär upp en liner. Stabilare, lägre förvaring och tål mer, men tar längre tid att montera och kan inte blåsas upp.</li>'
        + '</ul>'
        + '<p>Uppblåsbar passar dig som vill ha något enkelt för kortsiktigt bruk eller mindre barn. Är poolen tänkt att stå flera säsonger är en rampool ett mer hållbart val – se även <a href="/guider/plastpool/">plastpool</a> och <a href="/guider/terasspool-och-ovanmarkspool/">ovanmarkspool</a>.</p>'],
      ['Storlek, form och djup',
        '<p>Uppblåsbara pooler finns runda och rektangulära. En rund pool i storlek kring 2–4 meters diameter ryms i de flesta trädgårdar, medan rektangulära modeller ger mer simlängd på samma yta. Djupet ligger oftast kring 60–80 cm, vilket räcker för barnlek och svalka men inte för simning.</p>'
        + '<p>Räkna på volymen: en rund pool på 305 cm diameter och 76 cm djup tar ungefär 4 500 liter, medan en mindre modell på 183 cm rymmer runt 1 000 liter. Ju mindre volym, desto mindre vatten och kemi – och desto snabbare att värma upp.</p>'],
      ['Underlag och uppställning',
        '<p>Placera poolen på en <strong>jämn, fast yta</strong> – gräsmatta, grusbädd eller trädäck. Är underlaget ojämnt lutar poolen, och då belastas ena sidan extra.</p>'
        + '<ol>'
        + '<li>Jämna till ytan och ta bort stenar och rötter.</li>'
        + '<li>Lägg ett <a href="/guider/markskydd-pool/">markskydd</a> under poolen – det skyddar botten mot vassa stenar och håller ogräs borta.</li>'
        + '<li>Fyll poolen en bit med vatten, räta upp kanterna och fyll sedan färdigt.</li>'
        + '<li>Rör inte poolen medan den fylls – den sätter sig bäst när den får stå still.</li>'
        + '</ol>'],
      ['Filter och vattenvård',
        '<p>Uppblåsbara pooler levereras oftast med en liten <strong>kassettfilterpump</strong>. Byt eller rengör filterkassetten ofta – ett igensatt filter gör att vattnet grumlar snabbt. Håll <a href="/guider/ph-och-klor/">pH och klor</a> i balans och tillsätt klor efter bad.</p>'
        + '<p>Eftersom volymen är liten slår föroreningar igenom snabbt. Vill du läsa på om själva rengöringen finns <a href="/guider/poolrengoring/">poolrengöring</a>; för grumligt vatten, se <a href="/guider/grumligt-poolvatten/">grumligt poolvatten</a>.</p>'],
      ['Barn eller vuxna',
        '<p>För barn räcker en mindre, grund pool, och då passar även de klassiska <a href="/guider/barnpool/">barnpoolerna</a>. Vuxna som vill sitta i vatten hellre än simma kan välja en något större modell med högre kant. Vill du ha varm vattenmassa året om är ett <a href="/kopguider/spabad-uppblasbart/">uppblåsbart spabad</a> ett annat alternativ.</p>'],
      ['Vinter och förvaring',
        '<p>En uppblåsbar pool är inte byggd för att stå med vatten över vintern – den töms, rengörs och torkas, viks ihop och förvaras frostfritt och torrt inomhus. Glöm inte att torka ur den ordentligt, annars bildas mögel i vecken.</p>'
        + '<p>Ska poolen stå kvar säsong efter säsong är ett <a href="/poolbygge/poolskydd/">poolskydd</a> värt att lägga på även kortare perioder, så hålls skräp borta och vattnet varmare.</p>'],
      ['Säkerhet',
        '<p>Lämna aldrig små barn utan uppsikt vid en pool – även en grund uppblåsbar pool utgör en drunkningsrisk. Töm poolen när den inte används, eller lägg på ett spänt skydd, och förvara <a href="/guider/poolkemikalier/">kemikalierna</a> oåtkomligt för barn.</p>'],
    ],
    faq: [
      ['Hur länge håller en uppblåsbar pool?',
        'Kortare än en ram- eller stompool. Med varsam hantering och vinterförvaring inomhus klarar den oftast ett par säsonger, men luftkammare och fogar kan bli trötta.'],
      ['Vad är skillnaden mellan uppblåsbar pool och rampool?',
        'En uppblåsbar pool hålls uppe av luft, medan en rampool har en metallram som bär en liner. Ram poolen är stabilare och mer långlivad men tar längre tid att montera.'],
      ['Hur lång tid tar det att fylla en uppblåsbar pool?',
        'En mindre pool på runt 1 000 liter fylls på under en timme med normal trädgårdsslang, medan en större på 4 000–5 000 liter kan ta flera timmar. Volymen avgör både fyllningstid och kemibehov.'],
      ['Måste man ha filter till en uppblåsbar pool?',
        'Oftast ingår en liten kassettfilterpump, och den behövs. Utan rening blir vattnet snabbt grumligt. Rengör eller byt filterkassetten med jämna mellanrum och håll klor och pH i balans.'],
      ['Kan en uppblåsbar pool stå ute på vintern?',
        'Nej, den töms och förvaras frostfritt inomhus. Står den kvar med vatten kan isen skada materialet. Torka den ordentligt innan förvaring så att mögel inte bildas i vecken.'],
    ],
    related: ['barnpool', 'markskydd-pool', 'plastpool', 'terasspool-och-ovanmarkspool', 'poolrengoring'],
  },

  {
    slug: 'plastpool',
    tag: 'Guide',
    h1: 'Plastpool – hårdplastpool till trädgården',
    meta_title: 'Plastpool – guide till hårdplastpool',
    meta_desc:
      'Plastpool i hårdplast är tåligare än en uppblåsbar pool och kräver ingen liner. Så fungerar den, vad den passar till och hur den skiljer sig mot andra pooltyper.',
    lead:
      'En <strong>plastpool</strong> har en stomme och insida av hårdplast – oftast polypropen eller polyeten – i stället för luft, liner eller betong. Det gör den tåligare än en uppblåsbar pool och enklare att hålla ren än en linerpool. Här går vi igenom vad en hårdplastpool är, vad den passar till och vad du bör känna till.',
    img: 'plastpool',
    image_prompt:
      'A rigid hard plastic garden pool filled with clear water on a patio, sturdy plastic walls, a skimmer visible, Swedish backyard with a hedge, daylight, realistic photo, no people',
    sections: [
      ['Vad en plastpool är',
        '<p>En plastpool byggs av <strong>hårdplast</strong> som bildar en fast form, till skillnad från en uppblåsbar pool där väggarna fylls med luft och en linerpool där en duk håller tätt. Det finns två vanliga nivåer:</p>'
        + '<ul>'
        + '<li><strong>Mindre hårdplastpooler</strong> – runda eller rektangulära modeller för barn och enklare bruk, ofta med ett litet kassettfilter.</li>'
        + '<li><strong>Större hårdplast- och kompositpooler</strong> – gjutna eller formgjutna pooler som kan grävas ned eller ställas fristående.</li>'
        + '</ul>'
        + '<p>Gemensamt är att plasten är styv, slät och lätt att spola av, och att du slipper krångliga linerbyten. Jämför gärna med <a href="/kopguider/uppblasbar-pool/">uppblåsbar pool</a> och <a href="/kopguider/kompositpool/">kompositpool</a>.</p>'],
      ['Plastpool för barn och hund',
        '<p>De mindre hårdplastpoolerna passar barnfamiljer: kanten är mjuk nog att tåla lek men fast nog att hålla formen, och poolen tål att man kliver i och ur. Glöm inte säkerheten – en grund pool är ändå en drunkningsrisk för de minsta, så håll uppsikt, se <a href="/guider/barnpool/">barnpool</a>.</p>'
        + '<p>Hårdplast tål också busiga hundar bättre än en tunn luftkammare, och en smutsig tass går att spola och torka av. Undvik dock skarpa föremål som repar ytan.</p>'],
      ['Större hårdplastpooler och komposit',
        '<p>Vill du upp ett steg finns helgjutna pooler av glasfiberarmerad plast (komposit). De levereras färdiga och lyfts på plats, vilket ger kort byggtid, slät yta och en form som består. Läs mer om <a href="/kopguider/kompositpool/">kompositpool</a> och <a href="/guider/glasfiberpool/">glasfiberpool</a> om du jämför material.</p>'
        + '<p>En gjuten plastpool kan bli ett mellanting mellan den enkla hobbymodellen och det fullstora projektet, och gör sig bra både ovan mark och nedgrävd med kant i nivå med marken.</p>'],
      ['Tålighet, UV och vinter',
        '<p>Kvalitetsplast tål UV-ljus och temperaturväxlingar, men solljus bryter ned billigare plaster över tid om poolen står framme året runt. Täck över poolen när den inte används och undvik att låta vatten stå kvar över vintern.</p>'
        + '<p>Vinterförvara mindre modeller tömt och frostfritt, eller följ tillverkarens anvisning om poolen är tänkt att stå kvar. Ett <a href="/poolbygge/poolskydd/">poolskydd</a> skyddar både mot smuts och mot solblekning.</p>'],
      ['Skötsel och vattenvård',
        '<p>Även en plastpool behöver <a href="/guider/ph-och-klor/">kemi i balans</a>. Håll pH mellan 7,2 och 7,6, klorera efter bad och rengör poolen med jämna mellanrum – se <a href="/guider/poolrengoring/">poolrengöring</a>.</p>'
        + '<p>En liten <a href="/kopguider/pooldammsugare/">dammsugare</a> eller borste räcker för botten och kanter. Små volymer smutsar ned sig snabbt, så byt eller rengör <a href="/guider/poolfilter-guide/">filtret</a> ofta.</p>'],
      ['Plastpool mot andra pooltyper',
        '<ul>'
        + '<li><strong>Uppblåsbar pool</strong> – billigast, kortast livslängd, kräver ingen fast form.</li>'
        + '<li><strong>Plastpool</strong> – fast form, tåligare, slipper liner, enkel att sköta.</li>'
        + '<li><strong><a href="/guider/stalvagsspool/">Stålväggspool</a></strong> – stålstomme med liner, ett mellanting i pris och hållbarhet.</li>'
        + '<li><strong><a href="/guider/glasfiberpool/">Glasfiberpool</a></strong> – helgjuten, slät, längre livslängd, högre pris.</li>'
        + '</ul>'],
    ],
    faq: [
      ['Vad är en plastpool?',
        'En pool med fast form av hårdplast, oftast polypropen eller polyeten, i stället för luft, liner eller betong. Plasten är styv och slät, vilket gör poolen tålig och lätt att hålla ren.'],
      ['Är en plastpool bättre än en uppblåsbar pool?',
        'Den håller formen, är tåligare och kräver ingen luftfyllning, så den passar bättre för flera säsongers bruk. En uppblåsbar pool är billigare och enklare att ställa undan men kortare livslängd.'],
      ['Kan man ha en plastpool till hund?',
        'Hårdplast tål klöver och lek bättre än tunna luftkammare, och ytan går att spola av. Undvik skarpa föremål som repar plasten, och håll vattnet rent med klor och filter.'],
      ['Hur sköter man vattnet i en plastpool?',
        'Håll pH mellan 7,2 och 7,6, klorera efter bad och rengör pool och filter regelbundet. Eftersom volymen ofta är liten slår föroreningar igenom snabbt, så mät vattnet ofta.'],
      ['Tål en plastpool vinter?',
        'Mindre modeller mår bäst av att tömmas och förvaras frostfritt. Står poolen kvar ska du följa tillverkarens anvisning och skydda den mot is och UV, gärna med ett poolskydd.'],
    ],
    related: ['uppblasbar-pool', 'barnpool', 'kompositpool', 'terasspool-och-ovanmarkspool'],
  },

  {
    slug: 'poolrengoring',
    tag: 'Guide',
    h1: 'Poolrengöring – rutin och utrustning för en ren pool',
    meta_title: 'Poolrengöring – rutin steg för steg',
    meta_desc:
      'Poolrengöring i rätt ordning: rutin dagligen, veckovis och månadsvis, rätt utrustning, väggar och vattenlinje, botten, filter och kemin som håller vattnet klart.',
    lead:
      '<strong>Poolrengöring</strong> är inte ett enstaka storstäd utan en rutin. Med några få moment – håva ytan, borsta väggarna, suga botten och hålla filtret rent – hålls vattnet klart och badvänligt hela säsongen. Här är schemat, utrustningen och ordningen som faktiskt fungerar, plus vad du gör när vattnet ändå blir grumligt.',
    img: 'poolrengoring',
    image_prompt:
      'Pool cleaning equipment on the edge of a swimming pool, a leaf skimmer net, a wall brush and a vacuum hose, clear blue water, sunny Swedish garden, realistic photo, no people',
    sections: [
      ['Rengöringsrutinen',
        '<p>Ett fast schema är nyckeln. Så kan en vecka se ut:</p>'
        + '<ul>'
        + '<li><strong>Dagligen:</strong> håva bort löv och skräp från ytan och töm pumpens filterkorg.</li>'
        + '<li><strong>Två gånger i veckan:</strong> borsta väggar och botten för att ta bort smuts, och rensa pumpfiltret.</li>'
        + '<li><strong>En gång i veckan:</strong> gå över vattenlinjen med en borste för att ta bort kalk, och kontrollera pH (7,2–7,6).</li>'
        + '<li><strong>En gång i månaden:</strong> rengör eller backspola filtret ordentligt.</li>'
        + '</ul>'
        + '<p>Förebyggande är en del av rengöringen: täck poolen med ett <a href="/poolbygge/poolskydd/">skydd</a> efter bad så hamnar mindre smuts i vattnet från början.</p>'],
      ['Rätt utrustning',
        '<p>Du kommer långt med enkla redskap – men rätt redskap sparar tid:</p>'
        + '<ul>'
        + '<li><strong>Håv</strong> för ytskräp och löv.</li>'
        + '<li><strong>Väggborste</strong> med mjuk borst som inte repar <a href="/poolbygge/liner-till-poolen/">linern</a>.</li>'
        + '<li><strong><a href="/kopguider/pooldammsugare/">Pooldammsugare</a></strong> för botten – antingen kopplad till reningen eller en <a href="/kopguider/batteridriven-pooldammsugare/">batteridriven</a> variant.</li>'
        + '<li><strong>Poolrobot</strong> om du vill automatisera – se <a href="/kopguider/basta-poolroboten/">bästa poolroboten</a> och <a href="/kopguider/basta-poolrengoraren/">bästa poolrengöraren</a>.</li>'
        + '</ul>'],
      ['Väggar och vattenlinje',
        '<p>Vid vattenlinjen fastnar kalk, solkräm och hudrester som en rand. Gå över den en gång i veckan med en mjuk borste eller svamp – använd inte en styv borste eller högt tryck, då kan liner och <a href="/poolbygge/liner-till-poolen/">fogar</a> skadas.</p>'
        + '<p>Borsta väggarna i svepande rörelser ner mot botten så att smutsen lossnar och kan sugas upp av filtret i stället för att lägga sig igen.</p>'],
      ['Botten och bottensugning',
        '<p>Botten samlar sand, löv och slam. Sug den med en pooldammsugare – kopplad till <a href="/guider/poolfilter-guide/">filtret</a> via bräddavloppet eller som fristående enhet. En <a href="/kopguider/basta-poolroboten/">robot</a> gör jobbet automatiskt och kommer åt där borsten inte når.</p>'
        + '<p>Vid kraftig smuts på botten kan du först <a href="/guider/flockningsmedel-pool/">flocka</a> vattnet så att partiklarna klumpar ihop och sjunker, och sedan suga upp dem.</p>'],
      ['Filter och cirkulation',
        '<p>Rent vatten förutsätter rent filter. Ett igensatt filter sänker flödet, och då blir vattnet grumligt trots klor. <a href="/guider/backspolning-pool/">Backspola</a> sandfiltret när tryckmätaren stiger, och rengör filterkassetter eller <a href="/guider/filterbollar-pool/">filterbollar</a> enligt anvisning.</p>'
        + '<p>Kontrollera också att <a href="/guider/cirkulationspump-pool/">cirkulationspumpen</a> går som den ska och att silkorgen är fri – utan cirkulation når kemin inte runt i poolen.</p>'],
      ['Kemi utöver rengöring',
        '<p>Rengöring och kemi hänger ihop. När filtret gjort sitt jobb justerar du vattnet:</p>'
        + '<ul>'
        + '<li><strong>Desinficera</strong> med klor och håll fritt klor kring 1–3 mg/l.</li>'
        + '<li><strong>Klarna</strong> vattnet med klarningsmedel vid lätt grumlighet.</li>'
        + '<li><strong>Flocka</strong> vid grumligt vatten så partiklarna kan filtreras bort.</li>'
        + '<li><strong>Chockklorera</strong> vid grönt vatten eller efter många badare.</li>'
        + '</ul>'
        + '<p>Läs mer i <a href="/guider/poolkemikalier/">poolkemikalier</a>, <a href="/guider/chockklorering/">chockklorering</a>, <a href="/guider/grumligt-poolvatten/">grumligt poolvatten</a> och <a href="/guider/gront-poolvatten/">grönt poolvatten</a>.</p>'],
      ['Extra rengöring efter vintern',
        '<p>Öppnar du poolen på våren behöver den ofta en grundligare omgång: håva, borsta, backspola filtret, justera pH och chockklorera innan första doppet. Hela proceduren finns i <a href="/guider/varstarta-pool/">vårstarta pool</a>.</p>'],
    ],
    faq: [
      ['Hur ofta ska man rengöra poolen?',
        'Håva ytan och töm filterkorgen dagligen, borsta väggar och botten två gånger i veckan, gå över vattenlinjen och kontrollera pH en gång i veckan, och rengör eller backspola filtret en gång i månaden.'],
      ['Vilken utrustning behöver man för poolrengöring?',
        'En håv, en borste med mjuk borst, en pooldammsugare eller robot och tillgång till reningens filter. För vattnet behövs dessutom klor, pH-justering och vid behov klarnings- och flockningsmedel.'],
      ['Varför blir poolen grumlig trots rengöring?',
        'Oftast ett igensatt filter eller för lågt flöde, så att smutsen inte filtreras bort. Rengör eller backspola filtret, kontrollera pumpen och flocka eller klarna vattnet vid behov.'],
      ['Hur rengör man poolens vattenlinje?',
        'Gå över vattenlinjen en gång i veckan med en mjuk borste eller svamp och ta bort kalk och solkrämsrester. Använd inte styv borste eller högt tryck som kan skada liner och fogar.'],
      ['Behöver man kemi även om man rengör poolen?',
        'Ja. Mekanisk rengöring tar bort skräp, men desinfektion och pH-balans krävs för att vattnet ska vara säkert och klart. Håll fritt klor kring 1–3 mg/l och pH mellan 7,2 och 7,6.'],
    ],
    related: ['pooldammsugare', 'basta-poolrengoraren', 'backspolning-pool', 'poolfilter-guide', 'varstarta-pool'],
  },

  {
    slug: 'trapool',
    tag: 'Guide',
    h1: 'Träpool – pool med trästomme i trädgården',
    meta_title: 'Träpool – guide till pool med trästomme',
    meta_desc:
      'Träpool med stomme i tryckimpregnerad furu och liner är ett prisvärt alternativ för självbyggaren. Så är den uppbyggd, rund eller rektangulär, underhåll och pris.',
    lead:
      'En <strong>träpool</strong> har en stomme av trä – oftast tryckimpregnerad furu – med en liner på insidan som håller tätt. Den är populär bland självbyggare eftersom den går att montera i delar, kan stå både ovan mark och nedgrävd och kostar mindre än gjutna alternativ. Här går vi igenom uppbyggnad, former, underhåll och vad du bör tänka på.',
    img: 'trapool',
    image_prompt:
      'A wooden wall swimming pool with a light liner in a Swedish garden, pressure treated timber pool structure, clear blue water, wooden decking edge, daylight, realistic photo, no people',
    sections: [
      ['Vad en träpool är',
        '<p>Stommen består av <strong>tryckimpregnerad furu</strong> som monteras i sektioner till väggar, och på insidan kläs den med en <a href="/poolbygge/liner-till-poolen/">liner</a> som gör poolen tät. Botten förbereds med bädd och duk. Konstruktionen påminner om en <a href="/guider/stalvagsspool/">stålväggspool</a>, men med trä i stället för stål som stomme.</p>'
        + '<p>Eftersom delarna är hanterbara går en träpool att bygga på plats utan tunga lyft, och den kräver varken gjutning eller svetsning.</p>'],
      ['Rund eller rektangulär',
        '<p>Träpooler finns i två huvudformer:</p>'
        + '<ul>'
        + '<li><strong>Rund</strong> – enklast att bygga, ofta med enklare liner och lägre pris. Passar mindre trädgårdar och barnfamiljer.</li>'
        + '<li><strong>Rektangulär</strong> – ger simlängd och passar bättre för vuxna som vill simma. Kräver lite mer arbete vid monteringen.</li>'
        + '</ul>'
        + '<p>Välj form efter yta och hur poolen ska användas: rund för bad och lek, rektangulär när du vill kunna simma några tag.</p>'],
      ['Ovan mark eller nedgrävd',
        '<p>En träpool kan stå fristående ovan mark, vilket gör den snabb att komma igång med, eller grävas ned med kant i nivå med marken för ett mer integrerat utseende. Nedgrävd kräver markarbete, dränering och bädd – se <a href="/poolbygge/energismarta-losningar/">energismarta lösningar</a> för isolering.</p>'
        + '<p>Fristående ger lägre kostnad och möjlighet att flytta poolen senare, medan nedgrävd ger en snyggare helhet med <a href="/guider/pool-i-tradack/">trädäck</a> runt om.</p>'],
      ['Bygga själv',
        '<p>Träpoolen är den klassiska självbyggepoolen: sektionerna levereras färdiga och skruvas samman enligt anvisning, och du kan göra en stor del av markarbetet själv. Det sänker arbetskostnaden rejält jämfört med entreprenad.</p>'
        + '<p>Räkna ändå med att underlaget måste vara i våg och stabilt – lutar stommen blir linern spänd och kan skadas. Följ monteringsanvisningen noggrant steg för steg.</p>'],
      ['Underhåll av trä och liner',
        '<p>Träet är tryckimpregnerat för att tåla fukt, men kontrollera stommen årligen efter sprickor och röta och bättra på skydd där det behövs. Linern är den mest utsatta delen – håll pH och klor i balans så att den inte bleks eller blir skör.</p>'
        + '<p>Rengör poolen enligt <a href="/guider/poolrengoring/">poolrengöring</a> och använd mjuk borste. Läs mer om <a href="/guider/poolkemikalier/">poolkemikalier</a> för att skydda både vatten och liner.</p>'],
      ['Träpool mot thermopool och glasfiber',
        '<p>Jämfört med en <a href="/kopguider/thermoblock-pool/">thermopool</a> är träpoolen billigare och lättare att bygga själv, men thermoblocket har bättre isolering. Jämfört med en <a href="/guider/glasfiberpool/">glasfiberpool</a> vinner träpoolen på pris och flexibilitet, medan glasfibern har längre livslängd och slätare yta.</p>'
        + '<p>Vill du ha maximal hållbarhet väljer du stål eller komposit; vill du bygga själv och hålla nere kostnaden är träpoolen svårslagen.</p>'],
      ['Pris och bygglov',
        '<p>Träpoolen hör till de prisvärdare permanenta alternativen, eftersom stommen är enkel och du kan göra stora delar av arbetet själv. Slutkostnaden styrs av storlek, form, liner, utrustning och hur mycket markarbete som krävs.</p>'
        + '<p>Nedgrävd eller permanent pool kan kräva <a href="/poolbygge/bygganmalan-och-bygglov/">bygglov eller anmälan</a> beroende på kommun och utförande – stäm av med din kommun innan du gräver.</p>'],
    ],
    faq: [
      ['Vad är en träpool?',
        'En pool med stomme av trä, oftast tryckimpregnerad furu, och en liner på insidan som håller tätt. Den kan stå fristående ovan mark eller grävas ned och är populär bland självbyggare.'],
      ['Kan man bygga en träpool själv?',
        'Ja, det är en av de vanligaste självbyggepoolerna. Sektionerna levereras färdiga och skruvas samman enligt anvisning, och du kan göra mycket av markarbetet själv. Underlaget måste vara i våg och stabilt.'],
      ['Hur länge håller en träpool?',
        'Det beror på impregnering, konstruktion, underhåll och linerns skick. Med årlig översyn av stommen och rätt vattenkemi håller en träpool många år, men träet bör kontrolleras mot röta.'],
      ['Behöver en träpool bygglov?',
        'En fristående pool gör det ofta inte, men en nedgrävd eller permanent pool kan kräva bygglov eller anmälan beroende på kommun och utförande. Stäm alltid av med din kommun innan du börjar gräva.'],
      ['Vad kostar en träpool?',
        'Träpoolen hör till de prisvärdare permanenta alternativen. Priset styrs av storlek, form, liner, utrustning och mängden markarbete – och självbygge sänker arbetskostnaden betydligt.'],
    ],
    related: ['stalvagsspool', 'thermoblock-pool', 'liner-till-poolen', 'terasspool-och-ovanmarkspool', 'bygganmalan-och-bygglov'],
  },

  {
    slug: 'teststickor-spabad',
    tag: 'Guide',
    h1: 'Teststickor för spabad – så mäter du vattnet',
    meta_title: 'Teststickor spabad – mät pH, klor och brom',
    meta_desc:
      'Teststickor för spabad mäter pH, fritt klor eller brom, alkalinitet och hårdhet. Så använder och tolkar du dem och vilka värden som gäller.',
    lead:
      '<strong>Teststickor</strong> är det snabbaste sättet att hålla koll på vattnet i ett spabad. Doppa stickan, vänta några sekunder och jämför färgerna mot skalan – på under en minut vet du om pH, klor eller brom ligger rätt. Men stickorna har gränser, och för exakta värden behövs ibland andra metoder. Här är hur du använder dem och vad siffrorna betyder.',
    img: 'teststickor-spabad',
    image_prompt:
      'A hand holding a spa water test strip above the water surface of a hot tub, color scale chart on the package beside it, clear water and wooden deck, realistic photo, no people',
    sections: [
      ['Vad teststickor mäter',
        '<p>En spabadsticka har flera reaktionsfält som färgas olika beroende på vattnets innehåll. Vanliga parametrar:</p>'
        + '<ul>'
        + '<li><strong>pH</strong> – hur surt eller basiskt vattnet är. Rätt intervall 7,2–7,6.</li>'
        + '<li><strong>Fritt klor</strong> – det aktiva desinfektionsmedlet.</li>'
        + '<li><strong>Brom</strong> – om badet använder <a href="/spabad/brom-spabad/">brom</a> i stället för klor, riktvärde 2–3 mg/l.</li>'
        + '<li><strong>Alkalinitet (TA)</strong> – vattnets buffert mot pH-svängningar, ofta 80–120 mg/l.</li>'
        + '<li><strong>Hårdhet</strong> – kalciuminnehåll, som påverkar kalk och skum.</li>'
        + '</ul>'
        + '<p>Vilka fält som finns beror på stickans typ.</p>'],
      ['4-i-1, 5-i-1 eller 7-i-1',
        '<p>Siffran anger hur många fält och därmed parametrar stickan testar. En <strong>4-i-1</strong> täcker oftast pH, fritt klor, brom och alkalinitet – fullt tillräckligt för vanlig skötsel. En <strong>5-i-1</strong> lägger till någon parameter, och en <strong>7-i-1</strong> kan även visa cyanursyra, hårdhet och mer.</p>'
        + '<p>För ett spabad med klor eller brom är en 4-i-1 eller 5-i-1 oftast lagom. Mäter du sällan cyanursyra kan du spara på att välja den enklare stickan, se <a href="/spabad/spabad-vattenbalans/">vattenbalans i spabad</a>.</p>'],
      ['Så använder du en teststicka',
        '<ol>'
        + '<li>Ta en färsk sticka ur förpackningen och förslut den direkt – fukt förstör resten.</li>'
        + '<li>Doppa stickan i vattnet i några sekunder och ta upp den.</li>'
        + '<li>Skaka av överskottsvatten utan att torka av fälten.</li>'
        + '<li>Vänta enligt anvisningen (ofta 15–60 sekunder) och jämför färgerna mot skalan.</li>'
        + '<li>Läs av i bra ljus – dagsljus ger säkrast bedömning.</li>'
        + '</ol>'
        + '<p>Mät innan du badar och vid behov efter, särskilt i ett spabad där varmt vatten och små volymer gör att värdena rör sig snabbt.</p>'],
      ['Så tolkar du färgerna',
        '<p>Stickans färg jämförs mot skalans intervall:</p>'
        + '<ul>'
        + '<li><strong>pH 7,2–7,6</strong> – rätt. Under eller över tappar kloret effekt.</li>'
        + '<li><strong>Fritt klor</strong> – håll kring 1–3 mg/l. För lågt ger bakterietillväxt, för högt irriterar.</li>'
        + '<li><strong>Brom 2–3 mg/l</strong> – rätt intervall när badet använder brom.</li>'
        + '<li><strong>Alkalinitet 80–120 mg/l</strong> – bufferten som håller pH stabilt.</li>'
        + '</ul>'
        + '<p>Ligger ett värde utanför intervallet justerar du det stegvis och mäter om efter cirka en halvtimme. Läs <a href="/spabad/ph-spabad/">pH i spabad</a> och <a href="/spabad/klor-spabad/">klor i spabad</a>.</p>'],
      ['Teststickans begränsningar',
        '<p>Stickor är snabba men inte precisa. Färgavvikelser, svagt ljus och gamla stickor gör avläsningen osäker, och små skillnader – som 7,4 mot 7,8 – kan vara svåra att skilja. De visar heller inte exakta koncentrationer, bara ungefär var värdet ligger.</p>'
        + '<p>För rutinkoll räcker de gott. Men när du justerar kemi kritiskt, vid upprepade problem eller om badet används mycket bör du bekräfta med en säkrare metod.</p>'],
      ['Alternativ: dropptest och digitala mätare',
        '<ul>'
        + '<li><strong>Dropptest (tabletter/reagens)</strong> – noggrannare för pH och klor, standard i seriös vattentestning.</li>'
        + '<li><strong>Digitala mätare</strong> – pH- och <a href="/guider/vattentester-pool/">redox-mätare</a> ger exakta värden och kan användas löpande.</li>'
        + '<li><strong>Verkstadens test</strong> – en del butiker testar vatten gratis och kan mäta fler parametrar.</li>'
        + '</ul>'
        + '<p>Kombinera gärna: sticka för snabbkoll och en noggrannare metod när ett värde behöver justeras.</p>'],
    ],
    faq: [
      ['Vad mäter en teststicka för spabad?',
        'Vanligen pH, fritt klor eller brom, alkalinitet och hårdhet. Vilka fält som ingår beror på stickans typ – en 4-i-1 täcker de viktigaste parametrarna för löpande skötsel.'],
      ['Hur ska en spabadsticka läsas av?',
        'Doppa stickan i några sekunder, skaka bort överskottsvatten utan att torka fälten, vänta enligt anvisningen och jämför färgerna mot skalan i bra dagsljus.'],
      ['Vilka värden ska spabadet ha?',
        'pH 7,2–7,6, fritt klor kring 1–3 mg/l (eller brom 2–3 mg/l) och alkalinitet 80–120 mg/l. Ligger ett värde utanför justerar du stegvis och mäter om.'],
      ['Är teststickor för spabad noggranna?',
        'De är snabba men inte exakta. Färgavläsning, ljus och stickans ålder påverkar. Använd dem för rutinkoll och bekräfta med dropptest eller digital mätare när du justerar kemi.'],
      ['Hur ofta ska man testa spabadets vatten?',
        'Minst några gånger i veckan, och alltid innan bad och efter intensiv användning. I ett litet, varmt spabad rör sig värdena snabbt, så mät hellre för ofta än för sällan.'],
    ],
    related: ['ph-spabad', 'spabad-vattenbalans', 'brom-spabad', 'klor-spabad'],
  },

  {
    slug: 'markskydd-pool',
    tag: 'Guide',
    h1: 'Markskydd till pool – skydda liner och botten',
    meta_title: 'Markskydd pool – markduk och bottenskydd',
    meta_desc:
      'Markskydd under pool och spabad skyddar liner mot stenar och rötter, jämnar underlaget och håller ogräs borta. Så väljer och lägger du markduk och bottenduk.',
    lead:
      'Ett <strong>markskydd</strong> läggs under en ovanmarkspool eller ett spabad och gör tre saker: det skyddar poolens botten och liner mot vassa stenar och rötter, jämnar ut ojämnheter och håller ogräs borta. Det är en billig detalj som kan rädda dig från en punktering och ett snett bad. Här är hur du väljer och lägger markskyddet.',
    img: 'markskydd-pool',
    image_prompt:
      'A roll of ground protection fabric and a ground sheet being laid out on level ground before an above ground swimming pool is installed, garden setting, daylight, realistic photo, no people',
    sections: [
      ['Varför markskydd behövs',
        '<p>Botten på en ovanmarkspool vilar direkt mot marken. Utan skydd pressas stenar, grus och rötter upp mot <a href="/poolbygge/liner-till-poolen/">linern</a> när vattnet fylls på och trycker nedåt. Det kan ge märken, slitage och i värsta fall hål.</p>'
        + '<p>Ett markskydd lägger en fast barriär mellan underlaget och poolen. Det fördelar också trycket så att botten känns mjukare att gå på och badet står stadigare.</p>'],
      ['Markduk, bottenduk eller markskydd?',
        '<p>Begreppen används om varandra, men avser olika typer av underlägg:</p>'
        + '<ul>'
        + '<li><strong>Markduk (fiberduk)</strong> – en vävd, vattengenomsläpplig duk som hindrar ogräs och stabiliserar. Läggs oftast närmast marken.</li>'
        + '<li><strong>Bottenduk / markskydd</strong> – en tätare, mjukare matta som jämnar och skyddar mot punktering. Läggs överst, närmast poolen.</li>'
        + '<li><strong>Färdiga markskyddsset</strong> – färdigklippta mattor i standardstorlekar som matchar vanliga pooldiametrar.</li>'
        + '</ul>'
        + '<p>Många kombinerar en markduk underst för ogräs och en bottenduk överst för mjukhet och punkteringsskydd.</p>'],
      ['Rätt storlek och form',
        '<p>Markskyddet ska vara <strong>minst lika stort som poolens bottenyta</strong> och gärna några decimeter utanför kanten, så att ingen del av botten ligger direkt mot marken. Mät poolens diameter eller längd och bredd och välj ett skydd i rätt storlek – färdiga set finns i vanliga mått från små spabad upp till större rund pooler.</p>'
        + '<p>Är du osäker tar du ett skydd som är snäppet större och klipper till överskottet.</p>'],
      ['Så lägger du markskyddet',
        '<ol>'
        + '<li>Rensa ytan från stenar, rötter och grenar och jämna ut marken.</li>'
        + '<li>Lägg en markduk som underlagsbarriär mot ogräs.</li>'
        + '<li>Lägg bottenduken/markskyddet ovanpå och sträck ut alla veck.</li>'
        + '<li>Lägg gärna underlagsmaterial (som sand eller cellplast) i vissa fall, enligt poolens anvisning.</li>'
        + '<li>Ställ poolen plant ovanpå och fyll långsamt så att skyddet inte glider.</li>'
        + '</ol>'
        + '<p>Ett plant underlag är avgörande – lutar det rinner vattnet snett och belastar ena sidan extra, se <a href="/guider/terasspool-och-ovanmarkspool/">ovanmarkspool och terasspool</a>.</p>'],
      ['Markskydd till spabad',
        '<p>Även ett <a href="/kopguider/spabad-uppblasbart/">spabad</a> mår bra av ett markskydd. Där handlar det lika mycket om att skydda det uppblåsta eller gjutna karet mot underlaget som att ge ett jämnt fundament – ett spabad står tungt när det är fyllt.</p>'
        + '<p>Välj ett skydd i rätt storlek för badets bottenyta, och kontrollera att det tål fukten underifrån.</p>'],
      ['Vanliga misstag',
        '<ul>'
        + '<li>Att hoppa över markskyddet för att spara några kronor – och få en skadad botten i stället.</li>'
        + '<li>Att lägga skyddet på ojämn mark; underlaget måste jämnas först.</li>'
        + '<li>Att välja för litet skydd så att kanten ligger direkt mot marken.</li>'
        + '<li>Att strunta i ogräsbarriären och få uppväxt genom duken.</li>'
        + '</ul>'
        + '<p>Ett ordentligt markskydd kostar lite, tar en stund att lägga och sparar både besvär och pengar under poolens livstid.</p>'],
    ],
    faq: [
      ['Varför behöver man markskydd under en pool?',
        'Det skyddar poolens botten och liner mot vassa stenar och rötter, jämnar ut ojämnt underlag och hindrar ogräs. Utan skydd kan vattentrycket pressa upp skarpa föremål mot linern.'],
      ['Vad är skillnaden mellan markduk och bottenduk?',
        'Markduk är en vävd duk som främst hindrar ogräs och stabiliserar. Bottenduk eller markskydd är en tätare matta som jämnar och skyddar mot punktering, och läggs överst närmast poolen.'],
      ['Hur stort markskydd ska man ha?',
        'Minst lika stort som poolens bottenyta, gärna några decimeter utanför kanten. Färdiga set finns i standardstorlekar för vanliga pooldiametrar – välj rätt mått för din pool.'],
      ['Kan man lägga markskydd på gräsmatta?',
        'Ja, men jämna först ut underlaget och ta bort stenar och rötter. Lägg markduk mot ogräs underst och bottenduk överst. Vissa konstruktioner rekommenderar sand eller cellplast som extra bädd.'],
      ['Behöver ett spabad markskydd?',
        'Ja, ett fyllt spabad står tungt och mår bra av ett jämnt fundament som skyddar karet mot underlaget. Välj ett skydd i rätt storlek för badets bottenyta.'],
    ],
    related: ['terasspool-och-ovanmarkspool', 'uppblasbar-pool', 'spabad-uppblasbart', 'pool-i-tradack'],
  },
];

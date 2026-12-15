// Batch 12 – köpguider inför säsongen 2026: spabadskampanj, rostfritt spabad,
// stålramspool, poolsten/kantsten, poolborste, badleksaker, linerlagning och
// överdrag till spabad.
//
// Research: Brave-API:t slut på krediter (HTTP 402) → research_ddg.py
// (DuckDuckGo-SERP via r.jina.ai + Google-autocomplete + direktläsning av
// konkurrenternas sidor). Underlag: Swebad/Bygghemma/Folkpool/Viskan/Österlens
// Poolcenter (spabadskampanjer), Elsy Spa/Diseno/Crystalbad/Svenska Badtunnor/
// Pice/Aquavia (rostfria spabad), Bygghemma/Jula/Bauhaus/PriceRunner/Poolworld
// (stålramspool), Stenbolaget/Hornbach/Pooltime/Poolkungen/Steriks (poolsten),
// Bauhaus/Pahlén/Trademax/Bygghemma (poolborste), Biltema/Clas Ohlson/
// Simbutiken/Poolklubben (badleksaker), Folkpool/Riopool/Miami Pool/Swim & Fun/
// spacity/poolforum (linerlagning), Österlens/Spabadsbutiken/Spabutikken/Kuben/
// Badoutlet/Bauhaus (spabadöverdrag). Inga påhittade siffror – konkreta data är
// hämtade från källorna (t.ex. AISI 316L, vattenvolymer för 305 cm-pooler,
// standardmått 200x200/230x230 på spabadslock, pH 7,2–7,6, fritt klor 1–3 mg/l).
export const EXTRA_BATCH12 = [
  {
    slug: 'spabad-kampanj',
    tag: 'Köpguide',
    h1: 'Spabadskampanj – så hittar du ett riktigt bra erbjudande',
    meta_title: 'Spabadskampanj – så gör du ett bra köp',
    meta_desc:
      'Spabadskampanj och rea dyker upp året runt. Så bedömer du om erbjudandet är äkta, vad som ska ingå och vilka kostnader priset ofta inte täcker.',
    lead:
      'En <strong>spabadskampanj</strong> kan sänka priset med flera tusenlappar – men bara om erbjudandet är äkta och du räknar med helheten. Många kampanjpriser gäller utvalda modeller, och det som inte står i annonsen är ofta lock, trappa, leverans och drift. Här går vi igenom hur du bedömer en spabadskampanj, vad som bör ingå och var de dolda kostnaderna sitter.',
    img: 'spabad-kampanj',
    image_prompt:
      'A modern outdoor hot tub spa on a wooden deck in a Swedish garden at dusk, steam rising from warm water, campaign setting with a subtle sale sign, soft light, realistic photo, no people',
    sections: [
      ['Vad som menas med spabadskampanj', 
        '<p>En spabadskampanj är ett tillfälligt erbjudande – en rea, ett paketpris eller en "kampanjmodell" som säljs till lägre pris under en period. Vanligast är att återförsäljare som Swebad, Bygghemma, Folkpool och Viskan rear ut utvalda modeller inför en ny säsong, eller att ett märke lanserar ett paket med lock, trappa och filterpump till ett samlat pris.</p>'
        + '<p>Det viktiga är att skilja på <strong>tre olika saker</strong>: en riktig prissänkning på en befintlig modell, ett paket där tillbehör bakas in i priset, och en "kampanjmodell" som tagits fram särskilt för erbjudandet. Bara den första är alltid en ren besparing – de andra kan vara bra köp, men du måste jämföra innehållet, inte bara prislappen.</p>'],
      ['När på året spabad rear som mest',
        '<p>Spabadssäsongen i Sverige toppar kring höst och vinter, och det är då efterfrågan och priserna är som högst. De tydligaste reapriserna kommer i stället när handeln vill rensa lager:</p>'
        + '<ul>'
        + '<li><strong>Sen vinter och tidig vår</strong> – inför att modeller byts ut, och precis innan folk börjar planera utomhusbad.</li>'
        + '<li><strong>Sommar</strong> – spabad säljer sämst i högsommar, så då kan du hitta erbjudanden på kvarvarande lager.</li>'
        + '<li><strong>Black Friday och mellandagsrea</strong> – korta kampanjer, men ofta på ett begränsat antal modeller.</li>'
        + '</ul>'
        + '<p>Köper du utanför högsäsong kan du få ett bättre pris på en modell du ändå vill ha, men räkna med längre leveranstid. Planerar du för bad året om är våren en bra tid att slå till – se även <a href="/spabad/spabad-vinter/">spabad på vintern</a>.</p>'],
      ['Vad som bör ingå i ett kampanjpaket',
        '<p>Ett lock med isolering är den enskilt viktigaste tillbehöret för driftkostnaden, och det bör ingå eller erbjudas till rabatt. Kontrollera att paketet innehåller:</p>'
        + '<ul>'
        + '<li><strong>Isolerat lock</strong> – håller värmen kvar och sänker elräkningen, se <a href="/kopguider/overdrag-spabad/">överdrag till spabad</a>.</li>'
        + '<li><strong>Trappa eller stege</strong> – ofta tillval, men nödvändigt för säker i- och urstigning.</li>'
        + '<li><strong>Filter och vattenvård</strong> – ett startpaket med filter och kemi sparar dig tid första veckorna.</li>'
        + '<li><strong>Leverans och installation</strong> – det tunga lyftet är en egen kostnad, se nedan.</li>'
        + '</ul>'
        + '<p>Jämför två kampanjer genom att ställa upp exakt samma sak på båda raderna. Ett lägre pris utan lock är sällan billigare i längden.</p>'],
      ['Kostnaderna priset ofta inte täcker',
        '<p>Själva badet är bara en del av totalkostnaden. Räkna med:</p>'
        + '<ul>'
        + '<li><strong>Elanslutning</strong> – ett spabad drar mycket ström och behöver ofta egen säkring och jordfelsbrytare, se <a href="/spabad/elanslutning-spabad/">elanslutning av spabad</a>.</li>'
        + '<li><strong>Underlag och markarbete</strong> – badet är tungt fyllt och måste stå på ett plant, bärande fundament, se <a href="/spabad/installera-spabad-markarbete/">markarbete för spabad</a>.</li>'
        + '<li><strong>Drift</strong> – uppvärmning dygnet runt är den största löpande posten, se <a href="/spabad/spabad-energiforbrukning/">energiförbrukning för spabad</a>.</li>'
        + '<li><strong>Leverans</strong> – ett fyllt spabad väger över ett ton; lyfthjälp och kran kostar extra.</li>'
        + '</ul>'
        + '<p>Ett kampanjpris på 40 000 kr kan bli 60 000 kr innan badet står på plats och är igång.</p>'],
      ['Så bedömer du om erbjudandet är äkta',
        '<p>En äkta kampanj går att kontrollera. Gör så här:</p>'
        + '<ol>'
        + '<li><strong>Jämför ordinarie pris</strong> hos flera återförsäljare för samma modell – ett "halverat pris" som aldrig varit fullpris är ingen rabatt.</li>'
        + '<li><strong>Kolla vad som ingår</strong> – ett paketpris är bara en besparing om du behöver det som bakas in.</li>'
        + '<li><strong>Läs villkoren</strong> – leveranstid, retur, garanti och om priset gäller begränsat antal.</li>'
        + '<li><strong>Jämför drift</strong> – isolering, lock och pump spelar större roll för totalkostnaden än några tusen i rabatt.</li>'
        + '</ol>'
        + '<p>Be om en skriftlig offert med allt specificerat. Då ser du svart på vitt vad kampanjen faktiskt innehåller.</p>'],
      ['Kampanj på begagnat och outlet',
        '<p>Förutom nypriskampanjer finns outlet- och begagnatmarknaden. Ett demo- eller fjolårsbad kan säljas betydligt under nypris, men kontrollera pump, värmare, lock och att karet är fritt från läckage. Läs mer i <a href="/kopguider/kopa-begagnat-spabad/">köpa begagnat spabad</a>.</p>'
        + '<p>Väg alltid in garantin: ett nytt bad med kampanjpris kan vara tryggare än ett begagnat utan garanti, även om prislappen är densamma.</p>'],
    ],
    faq: [
      ['När är det bäst att köpa spabad på kampanj?',
        'De tydligaste reapriserna kommer när handeln rensar lager – sen vinter, tidig vår, högsommar och kring Black Friday. Utanför högsäsongen får du ofta bättre pris men längre leveranstid.'],
      ['Är ett kampanjpris på spabad alltid en riktig rabatt?',
        'Inte alltid. Ett paketpris kan vara bra om du behöver tillbehören, men jämför ordinarie pris hos flera handlare och kontrollera vad som ingår innan du bedömer rabatten.'],
      ['Vad ska ingå i ett spabadspaket?',
        'Ett isolerat lock, trappa eller stege, startpaket med filter och vattenvård samt tydlig information om leverans och installation. Locket är viktigast för driftkostnaden.'],
      ['Vilka kostnader tillkommer utöver kampanjpriset?',
        'Elanslutning, underlag och markarbete, leverans och lyft samt den löpande driftkostnaden för uppvärmning. Ett kampanjpris kan därför bli betydligt högre i slutändan.'],
      ['Hur kontrollerar jag att erbjudandet är äkta?',
        'Jämför ordinarie pris för samma modell hos flera återförsäljare, läs vad som ingår, granska leverans- och garanti villkor och be om en skriftlig offert med allt specificerat.'],
    ],
    related: ['spabad-kopguide', 'basta-spabad', 'kopa-begagnat-spabad', 'spabad-uppblasbart'],
  },

  {
    slug: 'rostfritt-spabad',
    tag: 'Köpguide',
    h1: 'Rostfritt spabad – spabad i rostfritt stål',
    meta_title: 'Rostfritt spabad – guide till spabad i stål',
    meta_desc:
      'Ett rostfritt spabad i stål är tåligt, hygieniskt och snabbuppvärmt. Så är det uppbyggt, varför det inte rostar, vad det kostar och för vem det passar.',
    lead:
      'Ett <strong>rostfritt spabad</strong> har ett kar av rostfritt stål i stället för akrylplast. Stålet är tåligt, hygieniskt och leder värme bra, vilket ger snabb uppvärmning och en yta som är lätt att hålla ren. Det är ett premiumval inom spabad, ofta med svenskt hantverk och måttbeställning. Här går vi igenom materialet, fördelarna, vad som avgör priset och för vem ett rostfritt spabad passar.',
    img: 'rostfritt-spabad',
    image_prompt:
      'A luxurious outdoor spa with a brushed stainless steel shell on a wooden deck in a Nordic garden, warm water and steam, sleek modern design, soft daylight, realistic photo, no people',
    sections: [
      ['Vad ett rostfritt spabad är',
        '<p>Karet tillverkas av <strong>rostfritt stål</strong>, oftast kvaliteten AISI 316L, som är motståndskraftig mot korrosion. I stället för en gjuten akrylform är stålet själva ytan, ofta borstat eller polerat, och detaljer som inlopp och munstycken kan svetsas direkt i materialet.</p>'
        + '<p>Rostfria spabad och badtunnor har tillverkats i Sverige i många år, ofta som hantverk i små serier eller på mått. Det gör varje bad mer unikt än ett serieproducerat akrylspa, men också dyrare. Jämför gärna med <a href="/kopguider/rostfri-pool/">rostfri pool</a>, som bygger på samma materialtanke.</p>'],
      ['Varför det inte rostar – och vad som gäller',
        '<p>Rostfritt stål rostar inte på samma sätt som vanligt järn. Materialet bildar ett tunt, självläkande skikt av kromoxid på ytan som skyddar mot angrepp, och AISI 316L innehåller dessutom molybden som ger extra skydd mot klorider.</p>'
        + '<p>Det betyder inte att stålet är oförstörbart. <strong>Kloridhaltigt vatten, salt och långvarig fukt</strong> kan på sikt angripa ytan om skyddet skadas, och därför ska badet hållas rent och kemin vara i balans. Med normal skötsel håller ett rostfritt spabad mycket länge – se <a href="/spabad/skotsel-av-spabad/">skötsel av spabad</a>.</p>'],
      ['Fördelar med rostfritt stål',
        '<ul>'
        + '<li><strong>Snabb uppvärmning:</strong> stål leder värme bra, och vattnet värms jämnt och snabbt.</li>'
        + '<li><strong>Hygieniskt:</strong> den släta ytan ger färre fästen för bakterier och är lätt att spola av.</li>'
        + '<li><strong>Tåligt:</strong> stålet tar stötar utan att spricka, till skillnad från akryl.</li>'
        + '<li><strong>Design och formfrihet:</strong> går att måttbeställa och formas efter platsen.</li>'
        + '<li><strong>Lång livslängd:</strong> med rätt skötsel ett bad för många år.</li>'
        + '</ul>'
        + '<p>Många rostfria bad kan dessutom värmas med ved i en extern kamin, vilket gör dem populära bland dem som vill kombinera bad med vedeldning – se <a href="/spabad/vedeldad-badtunna/">vedeldad badtunna</a>.</p>'],
      ['Nackdelar och vad som påverkar priset',
        '<p>Rostfritt stål är ett <strong>dyrare material</strong> än akryl, och hantverk med måttbeställning driver priset ytterligare. Ytan kan visa vattenfläckar och repor, och kräver rengöring med rätt medel så att skyddsskiktet inte skadas.</p>'
        + '<p>Priset styrs av storlek och form, tjocklek och kvalitet på stålet, isolering, uppvärmningslösning (el eller ved), massa och tillval som belysning och trappa. Eftersom varje bad ofta byggs på beställning lämnas offert i stället för fast pris. Läs om drift i <a href="/spabad/spabad-energiforbrukning/">energiförbrukning för spabad</a>.</p>'],
      ['Skötsel av ett rostfritt spabad',
        '<p>Stålet sköter sig till stor del själv – det är vattnet du vårdar. Håll <strong>pH mellan 7,2 och 7,6</strong>, fritt klor kring <strong>1–3 mg/l</strong> och mät med jämna mellanrum. En balanserad kemi skyddar både människor och stålytan.</p>'
        + '<p>Rengör karet med mjuk svamp eller trasa och ett milt medel – undvik starka syror eller kloridrika produkter som kan angripa stålet. Läs mer om <a href="/spabad/spabad-kemikalier/">spabadkemikalier</a> och <a href="/spabad/spabad-vattenbalans/">vattenbalans i spabad</a>.</p>'],
      ['För vem passar ett rostfritt spabad?',
        '<p>Välj ett rostfritt spabad om du vill ha lång livslängd, ett exklusivt utseende och en yta som är enkel att hålla hygieniskt ren, och om du kan tänka dig att beställa på mått. Det passar också den som vill kunna vedelda.</p>'
        + '<p>Vill du i stället ha ett färdigt bad till lägre pris, jämför med <a href="/kopguider/basta-spabad/">vanliga spabad</a> och ett <a href="/kopguider/spabad-uppblasbart/">uppblåsbart spabad</a>. Fundera också på plats och fundament – se <a href="/spabad/installera-spabad-markarbete/">markarbete för spabad</a>.</p>'],
    ],
    faq: [
      ['Rostar ett rostfritt spabad?',
        'Rostfritt stål av kvaliteten AISI 316L bildar ett självläkande skyddsskikt och rostar inte som vanligt järn. Kloridrikt vatten och salt kan ändå angripa ytan om skyddet skadas, så håll kemin i balans och rengör med milt medel.'],
      ['Hur länge håller ett rostfritt spabad?',
        'Rostfritt stål är ett mycket tåligt material och badet har lång livslängd. Exakt livslängd beror på stålkvalitet, isolering, vattenkemi och skötsel – håll pH och klor i balans så skyddar du ytan.'],
      ['Blir ett rostfritt spabad varmt snabbt?',
        'Ja, stål leder värme bra, så vattnet värms jämnt och relativt snabbt. Hur snabbt beror på volym, värmekälla och isolering – ett bra lock minskar värmeförlusten.'],
      ['Kan man värma ett rostfritt spabad med ved?',
        'Ja, många rostfria bad och badtunnor kan värmas med en extern vedeldad kamin. Det ger en annan badupplevelse än el, men kräver mer manuell hantering.'],
      ['Vad kostar ett rostfritt spabad?',
        'Rostfria spabad hör till premiumsegmentet och ligger högre i pris än akrylbad, särskilt vid måttbeställning. Priset styrs av storlek, stålkvalitet, isolering, värmekälla och tillval – begär alltid offert.'],
    ],
    related: ['spabad-kopguide', 'spabad-komplett-guide', 'basta-spabad', 'rostfri-pool'],
  },

  {
    slug: 'stalram-pool',
    tag: 'Köpguide',
    h1: 'Stålramspool – pool med stålram för trädgården',
    meta_title: 'Stålramspool – guide till pool med stålram',
    meta_desc:
      'En stålramspool är en fristående pool med metallram och liner, enkel att ställa upp och prisvärd. Så väljer du storlek, form och tillbehör och sköter vattnet.',
    lead:
      'En <strong>stålramspool</strong> har en ram av stål som bär upp en liner, till skillnad från en uppblåsbar pool där luften håller väggarna uppe. Den är stabilare, tål flera säsonger och finns i allt från små rundade modeller till stora rektangulära pooler på över 30 000 liter. Här går vi igenom hur en stålramspool är uppbyggd, vilken storlek och form du ska välja och vad du bör tänka på.',
    img: 'stalram-pool',
    image_prompt:
      'An above ground swimming pool with a sturdy steel frame and blue liner in a Swedish garden, clear water, a filter pump beside it, gravel and lawn, warm summer light, realistic photo, no people',
    sections: [
      ['Vad en stålramspool är',
        '<p>Stommen består av <strong>stålrör eller stålprofiler</strong> som monteras till en ram, och en <a href="/poolbygge/liner-till-poolen/">liner</a> kläs på insidan och gör poolen tät. Konstruktionen känns igen från märken som Bestway Steel Pro och liknande.</p>'
        + '<p>Till skillnad från en <a href="/guider/stalvagsspool/">stålväggspool</a>, där stålplåtar bildar väggarna, är stålramen här en synlig ram runt en mjukare poolvägg. Det gör den lättare att flytta och ställa upp men mindre permanent än en nedgrävd pool. Jämför gärna med en <a href="/kopguider/uppblasbar-pool/">uppblåsbar pool</a>, som är enklare men kortlivad.</p>'],
      ['Storlek, form och volym',
        '<p>Stålramspooler finns i flera former och storlekar:</p>'
        + '<ul>'
        + '<li><strong>Rund</strong> – enklast att ställa upp, ofta mindre modeller för barn och svalka.</li>'
        + '<li><strong>Oval och rektangulär</strong> – ger mer simlängd på samma yta och passar vuxna som vill simma några tag.</li>'
        + '</ul>'
        + '<p>Volymen varierar kraftigt: en mindre rund pool på 305 cm diameter och 76 cm djup tar ungefär 4 500 liter, medan en stor rektangulär modell kan rymma över 30 000 liter. Ju större volym, desto kraftigare <a href="/kopguider/sandfilterpump/">filterpump</a> och mer kemi krävs. Räkna på volymen innan du väljer modell.</p>'],
      ['Ovan mark, nedgrävd eller inbyggd',
        '<p>Den vanligaste placeringen är fristående <strong>ovan mark</strong>, vilket ger snabb start utan grävning och möjlighet att flytta poolen senare. Den kan också grävas ned med kant i nivå med marken, eller byggas in i ett <a href="/guider/pool-i-tradack/">trädäck</a>, men då ökar kravet på markarbete och dränering.</p>'
        + '<p>Nedgrävd eller inbyggd pool kan kräva <a href="/poolbygge/bygganmalan-och-bygglov/">bygglov eller anmälan</a> beroende på kommun. En fristående stålramspool är den enklaste vägen till en egen pool – läs mer om <a href="/guider/terasspool-och-ovanmarkspool/">ovanmarkspool och terasspool</a>.</p>'],
      ['Utrustning som behövs',
        '<p>En stålramspool levereras oftast med en enkel filterpump, men tillbehören gör stor skillnad:</p>'
        + '<ul>'
        + '<li><strong>Filterpump eller sandfilter</strong> – anpassad till poolens volym, se <a href="/kopguider/sandfilterpump/">sandfilterpump</a>.</li>'
        + '<li><strong>Markskydd</strong> – skyddar linern mot stenar och rötter, se <a href="/guider/markskydd-pool/">markskydd</a>.</li>'
        + '<li><strong>Poolskydd eller täcke</strong> – håller värme och smuts borta, se <a href="/poolbygge/poolskydd/">poolskydd</a>.</li>'
        + '<li><strong>Rengöring</strong> – håv, borste och dammsugare, se <a href="/kopguider/poolborste/">poolborste</a> och <a href="/kopguider/pooldammsugare/">pooldammsugare</a>.</li>'
        + '</ul>'],
      ['Uppställning och underlag',
        '<p>En stålramspool står tungt när den är fylld och måste stå på ett <strong>plant, bärande underlag</strong>. En grusbädd, stenplattor eller en förstärkt gräsmatta fungerar, medan mjuk eller lutande mark gör att ramen vrider sig och linern spänns.</p>'
        + '<ol>'
        + '<li>Jämna ut ytan och ta bort stenar och rötter.</li>'
        + '<li>Lägg ett markskydd under poolen.</li>'
        + '<li>Montera ramen enligt anvisning och kontrollera att den är i våg.</li>'
        + '<li>Fyll långsamt och räta upp medan poolen fylls.</li>'
        + '</ol>'],
      ['Vattenvård och säsong',
        '<p>Även en stålramspool kräver <a href="/guider/ph-och-klor/">kemi i balans</a>: håll pH mellan 7,2 och 7,6 och fritt klor kring 1–3 mg/l, och rengör filtret ofta. Eftersom modellerna ofta är oisolerade tappar de värme snabbt, så ett <a href="/poolbygge/poolskydd/">täcke</a> är bland det mest prisvärda du kan köpa.</p>'
        + '<p>Vid säsongens slut töms och rengörs poolen och förvaras frostfritt, eller vintertäcks enligt anvisning. Se <a href="/guider/vinterstangning-pool/">vinterstängning av pool</a> för rutinen.</p>'],
    ],
    faq: [
      ['Vad är skillnaden mellan stålramspool och stålväggspool?',
        'En stålramspool har en synlig stålram som bär upp en mjukare poolvägg, medan en stålväggspool har stålplåtar som själva väggarna med liner på insidan. Stålväggspoolen är mer permanent och kan grävas ned.'],
      ['Kan man gräva ner en stålramspool?',
        'Det går att gräva ned den med kant i nivå med marken, men då krävs markarbete och dränering. Den vanligaste placeringen är ändå fristående ovan mark, eftersom den är enkel att ställa upp och flytta.'],
      ['Hur mycket vatten rymmer en stålramspool?',
        'Det varierar kraftigt med storlek. En mindre rund pool på 305 cm rymmer cirka 4 500 liter, medan en stor rektangulär modell kan ta över 30 000 liter. Större volym kräver kraftigare pump och mer kemi.'],
      ['Vilken pump behöver en stålramspool?',
        'Oftast följer en enkel filterpump med, men ett sandfilter är effektivare för större volymer. Välj pump efter poolens vattenvolym så att allt vatten cirkulerar och filtreras regelbundet.'],
      ['Hur sköter man vattnet i en stålramspool?',
        'Håll pH mellan 7,2 och 7,6 och fritt klor kring 1–3 mg/l, rengör filtret ofta och lägg på ett täcke för att minska värme- och kemiförbrukning. Töm och förvara poolen frostfritt över vintern.'],
    ],
    related: ['terasspool-och-ovanmarkspool', 'stalvagsspool', 'uppblasbar-pool', 'sandfilterpump'],
  },

  {
    slug: 'poolsten-kantsten',
    tag: 'Köpguide',
    h1: 'Poolsten och kantsten – guide för poolkanten',
    meta_title: 'Poolsten och kantsten – guide till poolkant',
    meta_desc:
      'Poolsten och kantsten ger en halksäker, snygg inramning av poolen. Så väljer du material, form och lutning och undviker vanliga misstag vid monteringen.',
    lead:
      '<strong>Poolsten</strong> och <strong>kantsten</strong> är beläggningen runt poolen – kanten du går, sitter och stiger i och ur på. Rätt val ger en halksäker, snygg och tålig inramning, medan fel lutning eller foga kan ge halka, vattenansamlingar och frostskador. Här går vi igenom skillnaden mellan poolsten och poolsarg, materialval, lutning, fogar och vad du bör tänka på innan du lägger kanten.',
    img: 'poolsten-kantsten',
    image_prompt:
      'A swimming pool edge with light grey granite coping stones in a Swedish garden, brushed non slip surface, clear blue water, neat joints, daylight, realistic photo, no people',
    sections: [
      ['Poolsten, kantsten eller poolsarg – vad är vad',
        '<p>Begreppen används om varandra, men avser olika delar av poolkanten:</p>'
        + '<ul>'
        + '<li><strong>Kantsten (poolkantsten)</strong> – stenarna närmast poolen, längs kanten.</li>'
        + '<li><strong>Poolsarg</strong> – den bredare sargen runt poolen som du kan gå och sitta på.</li>'
        + '<li><strong>Poolsten</strong> – ett samlingsnamn för stenbeläggningen runt poolen, ofta granit eller granitkeramik.</li>'
        + '</ul>'
        + '<p>Funktionen är densamma: att skydda poolens kant, leda bort vatten och ge en säker yta att röra sig på. Jämför med <a href="/kopguider/poolsarg/">poolsarg</a> och <a href="/guider/pool-i-tradack/">trädäck</a> som alternativ kring poolen.</p>'],
      ['Material – granit, keramik och betong',
        '<p>Materialet avgör utseende, pris, tålighet och halksäkerhet:</p>'
        + '<ul>'
        + '<li><strong>Granit</strong> – tålig natursten som tål frost och UV bra, vanlig i Sverige. Kan vara blästrad för bättre grepp.</li>'
        + '<li><strong>Granitkeramik</strong> – keramiskt material som liknar granit, jämnare yta och ofta lägre pris.</li>'
        + '<li><strong>Betongsten</strong> – prisvärd och formbar, men kan behöva underhåll mot frost och fukt över tid.</li>'
        + '</ul>'
        + '<p>Välj en yta som är <strong>halksäker även blöt</strong> – en blästrad eller strukturerad yta ger bättre grepp än en polerad, särskilt runt en pool där vatten stänker upp.</p>'],
      ['Lutning – mot eller från poolen',
        '<p>Kantstenen ska ha en svag <strong>lutning bort från poolen</strong>, så att vatten, stänk och smuts rinner av och inte samlas längs kanten. Fel lutning gör att vatten blir stående, vilket ökar risken för halka, algpåväxt i fogar och frostskador.</p>'
        + '<p>En vanlig riktlinje är någon eller ett par millimeters fall per meter. Lägg stenen på ett stabilt, dränerande underlag så att fallet håller över tid – sättning i underlaget är den vanligaste orsaken till att en poolkant blir sned.</p>'],
      ['Fogar och underlag',
        '<p>Fogarna är lika viktiga som stenen. De ska vara täta nog att hålla stenen på plats men tillåta viss rörelse vid temperaturväxlingar. Använd fogmassa som tål fukt och frost.</p>'
        + '<ul>'
        + '<li><strong>Underlag:</strong> packad grusbädd eller betong, beroende på val av sten och konstruktion.</li>'
        + '<li><strong>Fog:</strong> flexibel fog som klarar frost och rörelse.</li>'
        + '<li><strong>Kantavslut:</strong> se till att kanten möter poolens <a href="/poolbygge/liner-till-poolen/">liner</a> eller <a href="/guider/poolsarg/">sarg</a> tätt.</li>'
        + '</ul>'],
      ['Form, mått och anpassning',
        '<p>Poolsten finns i standardmått men kan också beställas i olika längder och bredder. Runda pooler använder ofta kortare, anpassade stenar längs den böjda kanten, medan rektangulära pooler klarar längre stenar.</p>'
        + '<p>Mät poolens kant innan du beställer och räkna med spill vid kapning i hörn och kurvor. Ett genomtänkt kantavslut gör hela poolmiljön färdig – se även <a href="/guider/pool-i-tradack/">pool i trädäck</a> om du kombinerar sten och trä.</p>'],
      ['Vanliga misstag',
        '<ul>'
        + '<li>Att välja en polerad sten som blir hal när den är blöt.</li>'
        + '<li>Att lägga kanten med fall mot poolen så att vatten samlas.</li>'
        + '<li>Att slarva med underlaget, vilket ger sättningar och sprickor.</li>'
        + '<li>Att använda styv fog som spricker vid frost.</li>'
        + '</ul>'
        + '<p>Rätt lagd poolsten håller i många år och kräver bara en enkel rengöring – håll den fri från kalk och algpåväxt med jämna mellanrum, se <a href="/guider/poolrengoring/">poolrengöring</a>.</p>'],
    ],
    faq: [
      ['Vad är skillnaden mellan poolsten och poolsarg?',
        'Kantsten är stenarna närmast poolkanten, medan poolsarg är den bredare ytan runt poolen som du kan gå och sitta på. Poolsten är ett samlingsnamn för beläggningen och är ofta granit eller granitkeramik.'],
      ['Ska poolstenen luta mot eller från poolen?',
        'Den ska luta svagt bort från poolen, så att vatten och smuts rinner av. Stående vatten längs kanten ökar risken för halka, algpåväxt i fogar och frostskador.'],
      ['Vilket material är bäst till poolkant?',
        'Granit och granitkeramik är vanliga och tåliga i svenskt klimat. Välj en blästrad eller strukturerad yta som är halksäker även blöt. Betongsten är prisvärd men kräver mer underhåll.'],
      ['Hur mycket ska poolstenen luta?',
        'Någon eller ett par millimeters fall per meter bort från poolen är en vanlig riktlinje. Underlaget måste vara stabilt och dränerande så att fallet håller och inte sätter sig över tid.'],
      ['Hur lägger man poolsten?',
        'Lägg stenen på en packad, dränerande bädd med svagt fall bort från poolen och använd flexibel fog som tål frost. Se till att kanten möter linern eller sargen tätt och räkna med spill vid kapning i hörn och kurvor.'],
    ],
    related: ['poolsarg', 'pool-i-tradack', 'poolliner', 'terasspool-och-ovanmarkspool'],
  },

  {
    slug: 'poolborste',
    tag: 'Köpguide',
    h1: 'Poolborste – rätt borste för din poolyta',
    meta_title: 'Poolborste – så väljer du rätt borste',
    meta_desc:
      'Poolborste finns för väggar, botten och hörn, med mjuk eller hård borst. Så väljer du rätt borste för liner, betong eller kakel och undviker skador.',
    lead:
      'En <strong>poolborste</strong> är ett av de billigaste men viktigaste redskapen för att hålla poolen ren. Med rätt borst tar du bort alger, kalk och smuts från väggar och botten innan det hinner bita sig fast. Men borsten måste matcha poolens yta – en för hård borste repar linern, en för mjuk når inte. Här går vi igenom typer, borstmaterial, skaft och hur du använder borsten rätt.',
    img: 'poolborste',
    image_prompt:
      'A pool wall brush with a long telescopic pole resting on the edge of a swimming pool, blue bristles, clear water, sunny Swedish garden, realistic photo, no people',
    sections: [
      ['Varför en poolborste behövs',
        '<p>Kemikalier och filter håller vattnet rent, men smuts, alger och kalk fäster på väggar och botten och måste borstas loss. Utan borstning lägger sig ett tunt lager som filtret inte får bort, och som blir grogrund för alger.</p>'
        + '<p>Borsten är därför en fast del av <a href="/guider/poolrengoring/">poolrengöringen</a>. Borsta väggar och botten i svepande rörelser ner mot botten, så att smutsen virvlar upp och kan sugas upp av <a href="/kopguider/pooldammsugare/">dammsugaren</a> eller fastna i <a href="/guider/poolfilter-guide/">filtret</a>.</p>'],
      ['Borsttyper – vägg, botten och hörn',
        '<p>Det finns borstar för olika ytor och vinklar:</p>'
        + '<ul>'
        + '<li><strong>Väggborste</strong> – bred borste för att gå över väggar och vattenlinje.</li>'
        + '<li><strong>Bottenborste</strong> – kraftigare borste för botten där smutsen ligger.</li>'
        + '<li><strong>Hörnborste</strong> – smal borste som kommer åt i hörn och vid trappor.</li>'
        + '<li><strong>Kombinationsborste</strong> – en borste för både vägg och botten.</li>'
        + '</ul>'
        + '<p>En bred borste på runt 45 cm täcker mycket på en gång, medan en smalare borste är lättare att styra i trånga utrymmen. Många klarar sig med en allroundborste plus en hörnborste.</p>'],
      ['Mjuk eller hård borst – matcha poolyta',
        '<p>Borstens hårdhet är avgörande för att inte skada poolen:</p>'
        + '<ul>'
        + '<li><strong>Mjuk borst</strong> – för <a href="/poolbygge/liner-till-poolen/">liner</a> och målade ytor som repar lätt.</li>'
        + '<li><strong>Medelhård borst</strong> – för glasfiber och de flesta ytor.</li>'
        + '<li><strong>Hård borst</strong> – för betong och kakel, där mjuk borst inte får bort beläggningar.</li>'
        + '</ul>'
        + '<p>Använd aldrig en hård borste på en liner – den repar ytan och kan skada fogar. Är du osäker väljer du en mjuk eller medelhård borst, som är skonsammare.</p>'],
      ['Skaft och teleskop',
        '<p>De flesta borstar skruvas på ett teleskopskaft som gör att du når hela poolen utan att gå i vattnet. Teleskopskaft finns i olika längder, och ett längre skaft hjälper vid stora pooler eller höga kanter.</p>'
        + '<p>Kontrollera att borstens gänga passar ditt skaft – standardmått gör att de flesta borstar och skaft går att kombinera. Ett böjbart skaft underlättar vid den böjda vattenlinjen.</p>'],
      ['Underhåll och förvaring',
        '<p>Skölj borsten i rent vatten efter användning så att kemi och smuts inte ligger kvar i borststråna, och förvara den torrt och frostfritt. Kontrollera stråna med jämna mellanrum – en sliten borste med hårda, intorkade strån kan skada ytan.</p>'
        + '<p>Förvara borsten tillsammans med övriga redskap, som håv och <a href="/kopguider/pooldammsugare/">dammsugare</a>, så att rutinen blir enkel. Läs mer i <a href="/guider/poolrengoring/">poolrengöring</a>.</p>'],
      ['Borste eller robot?',
        '<p>En manuell borste kostar lite och ger full kontroll, men kräver att du gör jobbet själv. En <a href="/kopguider/basta-poolroboten/">poolrobot</a> sköter botten och ofta väggarna automatiskt och kommer åt där borsten inte når.</p>'
        + '<p>De flesta kombinerar: borste för vattenlinjen, hörn och snabb insats, robot eller dammsugare för botten. Se <a href="/kopguider/basta-poolrengoraren/">bästa poolrengöraren</a> för helhetsbilden.</p>'],
    ],
    faq: [
      ['Vilken poolborste ska man välja?',
        'Välj borst efter poolens yta: mjuk borst för liner, medelhård för glasfiber och hård borst för betong och kakel. En bred borste på runt 45 cm täcker mycket, komplettera med en hörnborste.'],
      ['Kan en poolborste skada poolen?',
        'Ja, en för hård borste kan repa liner och målade ytor samt skada fogar. Använd mjuk eller medelhård borst på känsliga ytor och spara den hårda borsten till betong och kakel.'],
      ['Behöver poolborsten ett skaft?',
        'De flesta borstar skruvas på ett teleskopskaft så att du når hela poolen utan att gå i vattnet. Kontrollera att gängan passar och välj ett längre skaft vid stora pooler.'],
      ['Hur ofta ska man borsta poolen?',
        'Borsta väggar och botten ett par gånger i veckan, och gå över vattenlinjen en gång i veckan för att ta bort kalk och solkrämsrester. Vid algproblem borstar du oftare.'],
      ['Behöver man både borste och poolrobot?',
        'De kompletterar varandra. Borsten når hörn, trappor och vattenlinjen och ger kontroll, medan en robot eller dammsugare sköter botten automatiskt. Många använder båda.'],
    ],
    related: ['poolrengoring', 'pooldammsugare', 'basta-poolrengoraren', 'backspolning-pool'],
  },

  {
    slug: 'badleksaker-pool',
    tag: 'Köpguide',
    h1: 'Badleksaker till pool – rolig och säker lek i vattnet',
    meta_title: 'Badleksaker till pool – guide och säkerhet',
    meta_desc:
      'Badleksaker till pool: dykringar, flytmadrasser, kastspel och uppblåsbart. Så väljer du leksaker för rätt ålder, tänker på säkerheten och förvarar dem rätt.',
    lead:
      '<strong>Badleksaker</strong> gör poolen till en plats för lek och vattenvana, men fel leksaker eller bristande säkerhet kan bli farligt. Rätt val handlar om ålder, flytkraft och att aldrig lämna barn utan uppsikt i eller vid vattnet. Här går vi igenom vilka typer av poolleksaker som finns, vad du ska tänka på vid köp och hur du förvarar dem så att de håller.',
    img: 'badleksaker-pool',
    image_prompt:
      'Colorful pool toys floating in a clear swimming pool, inflatable ring and dive rings, splashing water, sunny Swedish garden, realistic photo, no people',
    sections: [
      ['Typer av badleksaker',
        '<p>Sortimentet är brett och kan delas in i några grupper:</p>'
        + '<ul>'
        + '<li><strong>Dykleksaker</strong> – dykringar, dykpinnar och dykdjur som barnen hämtar under vattnet och som bygger vattenvana.</li>'
        + '<li><strong>Flytleksaker</strong> – badringar, flytmadrasser och uppblåsbara djur att flyta på.</li>'
        + '<li><strong>Spel och aktiviteter</strong> – kastspel, poolvolleyboll och bollar för lek i vattnet.</li>'
        + '<li><strong>Vattenleksaker</strong> – sprutor, hinkar och leksaker för strand och grundvatten.</li>'
        + '</ul>'
        + '<p>För de minsta passar enkla, greppvänliga leksaker och en <a href="/guider/barnpool/">barnpool</a>; för större barn dykleksaker och spel som håller dem aktiva i vattnet.</p>'],
      ['Välj efter ålder',
        '<p>Åldern styr både vilken lek som passar och vilken säkerhet som krävs. Små barn ska ha leksaker utan lösa smådelar och alltid leka i vatten under uppsikt av en vuxen. Större barn kan använda dykringar och spel som uppmuntrar rörelse.</p>'
        + '<p>Kontrollera åldersmärkning och CE-märkning på leksakerna. Leksaker som inte är avsedda som flythjälpmedel ska aldrig användas som livräddningsutrustning – de ger falsk trygghet.</p>'],
      ['Säkerhet i och vid poolen',
        '<p>Även en grund pool är en drunkningsrisk för små barn. Tänk på:</p>'
        + '<ul>'
        + '<li><strong>Uppsikt:</strong> lämna aldrig barn ensamma i eller vid vattnet, inte ens en kort stund.</li>'
        + '<li><strong>Flytförmåga:</strong> uppblåsbara leksaker kan punkteras och är inte flythjälpmedel – använd godkända flytvästar vid behov.</li>'
        + '<li><strong>Stäng av:</strong> töm eller täck poolen när den inte används, se <a href="/poolbygge/poolskydd/">poolskydd</a>.</li>'
        + '<li><strong>Skydda:</strong> ett <a href="/guider/poolstaket-och-poollarm/">poolstaket eller larm</a> minskar risken när poolen står oövervakad.</li>'
        + '</ul>'
        + '<p>Förvara dessutom <a href="/guider/poolkemikalier/">kemikalierna</a> inlåsta och oåtkomliga för barn.</p>'],
      ['Kvalitet och hållbarhet',
        '<p>Billiga badleksaker av tunn plast punkteras snabbt och bleknar i UV-ljus. Välj leksaker i tjockare, UV-tåligt material om de ska användas säsong efter säsong, och undvik skarpa kanter som kan skada poolens <a href="/poolbygge/liner-till-poolen/">liner</a>.</p>'
        + '<p>Kontrollera också att leksakerna inte har delar som lossnar och kan hamna i filtret eller i vattnet. En enkel kvalitetskontroll vid köp sparar både pengar och besvär.</p>'],
      ['Förvaring',
        '<p>Badleksaker mår bäst av att torka ordentligt och förvaras torrt och skyddat mot solljus. Fuktiga leksaker som ligger kvar i en tät låda kan mögla, och UV bryter ned plasten över tid.</p>'
        + '<p>En låda eller korg med hål för ventilation nära poolen gör det enkelt att plocka fram och städa undan. Töm uppblåsbara leksaker på luft och förvara dem frostfritt över vintern, precis som en <a href="/kopguider/uppblasbar-pool/">uppblåsbar pool</a>.</p>'],
      ['Kombinera med rätt utrustning',
        '<p>Badleksaker är en del av poolglädjen, men kombineras bäst med bra grundutrustning: ett <a href="/guider/markskydd-pool/">markskydd</a>, ett <a href="/poolbygge/poolskydd/">skydd</a> och rengöring som håller vattnet klart. Rent vatten gör leken både roligare och säkrare.</p>'
        + '<p>För vuxna som vill flyta eller koppla av finns flytmadrasser och poolstolar som tål mer – se <a href="/kopguider/pooltillbehor/">pooltillbehör</a>.</p>'],
    ],
    faq: [
      ['Vilka badleksaker passar för barn i pool?',
        'Dykleksaker som dykringar och dykpinnar, flytleksaker och enkla spel passar barn och bygger vattenvana. Välj leksaker efter ålder, kontrollera CE-märkning och ha alltid en vuxen i närheten.'],
      ['Är uppblåsbara badleksaker säkra?',
        'De är leksaker, inte flythjälpmedel, och kan punkteras. Använd dem för lek men lita inte på dem för säkerhet – vid behov används godkända flytvästar och barnen övervakas alltid.'],
      ['Hur förvarar man badleksaker bäst?',
        'Låt dem torka ordentligt och förvara dem torrt, svalt och skyddat mot solljus, gärna i en ventilerad låda. Töm uppblåsbara leksaker på luft och förvara dem frostfritt över vintern.'],
      ['Vad ska man tänka på vid köp av poolleksaker?',
        'Välj rätt storlek och typ för åldern, kontrollera ålders- och CE-märkning, undvik skarpa kanter som kan skada linern och välj tåligt, UV-beständigt material om leksakerna ska hålla flera säsonger.'],
      ['Kan badleksaker skada poolen?',
        'Skarpa kanter och hårda leksaker kan repa linern, och lösa delar kan hamna i filtret. Välj mjuka leksaker utan vassa kanter och kontrollera att inga smådelar lossnar.'],
    ],
    related: ['barnpool', 'uppblasbar-pool', 'liten-pool', 'poolstaket-och-poollarm'],
  },

  {
    slug: 'laga-pool-liner',
    tag: 'Guide',
    h1: 'Laga pool liner – så reparerar du hål och läckage',
    meta_title: 'Laga pool liner – reparera hål och läckage',
    meta_desc:
      'Laga pool liner med reparationssats: hitta hålet, välj rätt metod över eller under vatten och täta med lapp och lim. Så gör du och när du bör kalla på hjälp.',
    lead:
      'Ett litet hål i <strong>poolens liner</strong> behöver inte betyda att duken måste bytas. Med en reparationssats kan du täta själv – både över och under vatten – och förlänga linerns liv med flera säsonger. Det viktiga är att hitta hålet, välja rätt metod och låta lagningen härda ordentligt. Här går vi igenom hur du lagar en liner steg för steg.',
    img: 'laga-pool-liner',
    image_prompt:
      'Close up of hands applying a round patch over a small hole in a blue pool liner, repair kit and glue beside the pool edge, clear water, daylight, realistic photo, no people',
    sections: [
      ['Hitta hålet först',
        '<p>Innan du lagar måste du veta var läckan sitter. Leta där vattennivån sjunker långsammast men märkbart, och kontrollera vanliga ställen:</p>'
        + '<ul>'
        + '<li>Vid trappor, inlopp och utsug där linern rörs mest.</li>'
        + '<li>Längs vattenlinjen och i hörn.</li>'
        + '<li>Där skarpa föremål eller leksaker kan ha nött mot duken.</li>'
        + '</ul>'
        + '<p>Ett sätt är att stänga av cirkulationen och se var vattennivån stannar – nivån stannar ofta strax under hålet. Mindre hål kan också synas som en tunn stråle eller bubbla när pumpen är igång.</p>'],
      ['Reparationssats – vad den innehåller',
        '<p>En linerreparationssats består vanligen av <strong>lappar av PVC-duk och ett speciallim</strong> som fungerar under vatten. Satserna finns för både över- och undervattensbruk.</p>'
        + '<ul>'
        + '<li><strong>Lappar</strong> – i samma eller snarlikt material som linern, ofta runda eller fyrkantiga.</li>'
        + '<li><strong>Lim</strong> – PVC-lim som härdar även under vatten.</li>'
        + '<li><strong>Verktyg</strong> – ibland med pensel eller applikator för jämn limyta.</li>'
        + '</ul>'
        + '<p>Välj en sats som passar din <a href="/guider/poolliner/">linertyp</a> – PVC-liner och armerad duk kräver rätt typ av lapp och lim för att fästa.</p>'],
      ['Så lagar du över vatten',
        '<p>Den enklaste lagningen görs på en torr yta ovan vatten:</p>'
        + '<ol>'
        + '<li>Sänk vattennivån så att skadan kommer ovan ytan, eller arbeta vid vattenlinjen.</li>'
        + '<li>Rengör och torka området runt hålet ordentligt.</li>'
        + '<li>Stryk lim på lappen (och ibland på duken) enligt anvisningen.</li>'
        + '<li>Tryck lappen på plats och slät ut luftbubblor.</li>'
        + '<li>Låt härda enligt rekommenderad tid innan poolen används igen.</li>'
        + '</ol>'],
      ['Laga under vatten',
        '<p>Går det inte att sänka vattnet kan du laga direkt under ytan med lim som härdar i vatten. Metoden är snabbare men kräver att du får lappen att sitta utan att vattnet kommer emellan.</p>'
        + '<p>Stäng av cirkulationen så att vattnet står stilla, torka ytan runt hålet så gott det går, applicera limmet på lappen och tryck den bestämt mot hålet några sekunder. Håll kvar tills lappen fäster. Låt härda ordentligt – kontrollera efter en stund att den sitter.</p>'],
      ['Efter lagningen',
        '<p>När lagningen härdat startar du cirkulationen igen och håller koll på vattennivån några dagar för att se att läckan är tät. Håll <a href="/guider/ph-och-klor/">pH och klor</a> i balans – fel kemi kan göra limmet och lappen sprödare över tid.</p>'
        + '<p>En lagad liner håller ofta länge om lappen sitter ordentligt. Rengör poolen försiktigt runt lagningen och undvik hårda borstar just där, se <a href="/guider/poolrengoring/">poolrengöring</a>.</p>'],
      ['När du bör kalla på hjälp',
        '<p>Vissa skador klarar du inte själv. Kontakta en fackman om:</p>'
        + '<ul>'
        + '<li>Skadan är stor eller sitter i en svetsfog eller vid inlopp och trappa.</li>'
        + '<li>Linern är gammal och skör – då kan ett byte vara bättre än upprepade lagningar.</li>'
        + '<li>Läckan inte går att hitta trots ihärdigt letande.</li>'
        + '</ul>'
        + '<p>Behöver linern bytas helt läser du mer i <a href="/guider/poolliner/">poolliner</a> och <a href="/poolbygge/liner-till-poolen/">liner till poolen</a>.</p>'],
    ],
    faq: [
      ['Kan man laga en pool liner under vatten?',
        'Ja, med ett reparationslim som härdar i vatten. Stäng av cirkulationen, torka ytan runt hålet så gott det går, applicera limmet på lappen och tryck den mot hålet tills den fäster. Låt härda ordentligt.'],
      ['Vad behöver man för att laga en liner?',
        'En reparationssats med lappar av PVC-duk och lim som fungerar över eller under vatten. Välj en sats som matchar din linertyp, eftersom PVC-liner och armerad duk kräver rätt lapp och lim.'],
      ['Hur hittar man ett hål i poolens liner?',
        'Stäng av cirkulationen och se var vattennivån stannar – den stannar ofta strax under hålet. Kontrollera trappor, inlopp, utsug, vattenlinjen och hörn, där linern rörs mest och skarpa föremål kan ha nött.'],
      ['Hur länge håller en lagad liner?',
        'En korrekt gjord lagning kan hålla i flera säsonger. Håll pH och klor i balans och undvik hårda borstar runt lagningen så att lapp och lim inte blir spröda.'],
      ['När ska man byta liner i stället för att laga?',
        'Om skadan är stor, sitter i en svetsfog eller om linern är gammal och skör kan ett byte vara mer lönsamt än upprepade lagningar. Kontakta en fackman för bedömning.'],
    ],
    related: ['poolliner', 'liner-till-poolen', 'poolrengoring', 'poolkemikalier'],
  },

  {
    slug: 'overdrag-spabad',
    tag: 'Köpguide',
    h1: 'Överdrag till spabad – skydda och isolera badet',
    meta_title: 'Överdrag spabad – guide till rätt skydd',
    meta_desc:
      'Överdrag till spabad håller värme, smuts och löv borta och sänker driftkostnaden. Så väljer du rätt typ, mått och material och förlänger livslängden.',
    lead:
      'Ett <strong>överdrag till spabadet</strong> är mer än ett lock – det isolerar vattnet, håller smuts och löv borta och sänker elräkningen märkbart. Ett slitet överdrag tappar isolerförmåga och blir tungt att lyfta, medan ett rätt valt skydd håller värmen och badet fräscht i många år. Här går vi igenom typer, mått, material och hur du tar hand om överdraget.',
    img: 'overdrag-spabad',
    image_prompt:
      'An insulated spa cover with a fitted thermal jacket on a hot tub in a Swedish garden, steam around the edges, wooden deck, daylight, realistic photo, no people',
    sections: [
      ['Varför ett överdrag behövs',
        '<p>Varmt vatten i ett spabad avger värme och dunstar, särskilt i kallt klimat. Ett överdrag minskar värmeförlusten och därmed hur mycket värmaren behöver jobba. Det håller också borta löv, regn och smuts så att vattnet håller sig renare och kemiförbrukningen sjunker.</p>'
        + '<p>Därför är överdraget en av de mest kostnadseffektiva delarna av ett spabad. Läs mer om driften i <a href="/spabad/spabad-energiforbrukning/">energiförbrukning för spabad</a>.</p>'],
      ['Typer – lock, skyddsöverdrag och täckjacka',
        '<p>Det finns flera nivåer av skydd:</p>'
        + '<ul>'
        + '<li><strong>Isolerat lock</strong> – det tjocka locket med isolerande kärna som följer med eller köps till badet. Håller värmen bäst.</li>'
        + '<li><strong>Skyddsöverdrag (täckjacka)</strong> – ett yttre skydd som läggs över locket för att skydda det mot UV, smuts och väta.</li>'
        + '<li><strong>Vinteröverdrag</strong> – kraftigare skydd för vinterförvaring eller extra isolering i kyla.</li>'
        + '</ul>'
        + '<p>Många kombinerar ett isolerat lock med en täckjacka ovanpå. Jämför också med <a href="/spabad/locklyft-spabad/">locklyft</a>, som gör det enklare att lyfta av locket.</p>'],
      ['Mått – mät badet noga',
        '<p>Överdrag finns i standardmått men måste passa badets form. Vanliga fyrkantiga storlekar är bland annat <strong>200x200 cm, 220x220 cm och 230x230 cm</strong>, och det finns även runda överdrag för runda bad. Ett överdrag som är för litet lämnar kanter öppna där värme läcker ut.</p>'
        + '<p>Mät badets yttermått inklusive eventuell kant, och kontrollera om badet är fyrkantigt, rektangulärt eller runt. Måttbeställda överdrag ger bäst passform, särskilt på bad med trappa eller ovanlig form.</p>'],
      ['Material och isolering',
        '<p>Kvaliteten sitter i materialet och isoleringen:</p>'
        + '<ul>'
        + '<li><strong>Yttre duk</strong> – tålig, UV- och vattenavvisande vinyl eller liknande.</li>'
        + '<li><strong>Isolerkärna</strong> – tjocklek och densitet avgör hur väl locket håller värmen; tjockare kärna isolerar bättre.</li>'
        + '<li><strong>Foder och kant</strong> – tätt foder och en kant som sluter an mot badet minskar läckage.</li>'
        + '</ul>'
        + '<p>Ett bra lock är lätt nog att lyfta men tungt nog att ligga kvar i blåst. Undvik billiga lock med tunn kärna – de tappar isolerförmåga snabbt och kan bli tunga av vatteninträngning.</p>'],
      ['Skötsel och livslängd',
        '<p>Ett överdrag åldras av sol, kyla och kemi. Så förlänger du livslängden:</p>'
        + '<ul>'
        + '<li>Rengör ytan regelbundet med milt medel och skölj av.</li>'
        + '<li>Använd en täckjacka som tar slitage så att det isolerade locket håller längre.</li>'
        + '<li>Låt inte vatten ligga kvar i veck och skarvar.</li>'
        + '<li>Hantera locket varsamt så att kärnan inte knäcks.</li>'
        + '</ul>'
        + '<p>Ett överdrag som blivit tungt, sprucket eller inte längre sluter tätt har gjort sitt – då är ett nytt lock en besparing på elräkningen. Se även <a href="/spabad/spabad-vinter/">spabad på vintern</a>.</p>'],
      ['Rätt överdrag för ditt bad',
        '<p>Välj ett överdrag som matchar badets form och storlek, har en tjock isolerkärna och en tät kant. Vill du ha ett enkelt skydd till ett <a href="/kopguider/spabad-uppblasbart/">uppblåsbart spabad</a> finns lättare modeller, medan ett fast bad tjänar på ett rejält isolerat lock.</p>'
        + '<p>Kombinera med rätt vattenvård och ett bra underlag – ett överdrag skyddar vattnet, men kemin håller det rent. Se <a href="/spabad/spabad-vattenbalans/">vattenbalans i spabad</a>.</p>'],
    ],
    faq: [
      ['Vad är skillnaden mellan lock och skyddsöverdrag till spabad?',
        'Locket är det isolerade skyddet som håller värmen, medan ett skyddsöverdrag (täckjacka) är ett yttre skydd som läggs över locket för att skydda det mot UV, smuts och väta. Många använder båda.'],
      ['Vilken storlek på överdrag behöver jag?',
        'Mät badets yttermått inklusive kant och välj ett överdrag som passar formen. Vanliga storlekar är 200x200, 220x220 och 230x230 cm, men måttbeställt ger bäst passform på bad med trappa eller ovanlig form.'],
      ['Hur mycket sänker ett överdrag elkostnaden?',
        'Ett tätt, isolerat lock minskar värmeförlusten och därmed hur mycket värmaren behöver arbeta, vilket sänker förbrukningen märkbart. Ett slitet lock som inte sluter tätt isolerar sämre och bör bytas.'],
      ['Hur länge håller ett spabadöverdrag?',
        'Livslängden beror på material, sol, kyla och skötsel. Med rengöring och en skyddande täckjacka håller det längre, men ett lock som blivit tungt eller sprucket bör bytas.'],
      ['Behöver ett uppblåsbart spabad ett överdrag?',
        'Ja, ett överdrag håller värmen och skyddar vattnet även på ett uppblåsbart spabad, och minskar elförbrukningen. Välj en lättare modell som passar badets storlek och form.'],
    ],
    related: ['spabad-vinter', 'spabad-uppblasbart', 'locklyft-spabad', 'spabad-kopguide'],
  },
];

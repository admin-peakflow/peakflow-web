---
title: "Vytěžování faktur: jak funguje a kdy se vyplatí"
description: "Vytěžování faktur ruší opisování, ne kontrolu. Co umí, kde se plete, co zůstane účetní a jak si spočítat, od kolika faktur měsíčně se vyplatí."
date: 2026-12-14
author: Tomáš Andrlík
category: Automatizace
service: vytezovani-faktur
draft: true
---

Vytěžování faktur funguje tak, že se z přijatého dokladu automaticky přečtou údaje (dodavatel, IČO, číslo faktury, částky po sazbách DPH, splatnost), porovnají se s objednávkou nebo smlouvou a faktura se připraví k zaúčtování. Účetní přestane opisovat a začne kontrolovat. Vyplatí se tam, kde chodí stovky faktur měsíčně a je s čím je porovnávat. Při pár desítkách faktur měsíčně vám obvykle stačí funkce, kterou už má váš účetní program.

:::kostka
- Vytěžování ruší opisování údajů z PDF. Víc času ale vrátí to, co se děje kolem: párování s objednávkou, hlídání duplicit a schvalování.
- Plete se hlavně u skenů, vícestránkových vyúčtování a nestandardních faktur. Nejisté údaje proto kontroluje člověk a výjimky schvaluje on.
- Elektronická faktura ve formátu ISDOC se čte bez odhadu. PDF a sken se čtou s rizikem chyby.
- Odpovědnost za účetnictví a odpočet DPH zůstává vaší firmě, ať faktury zpracuje kdokoli nebo cokoli.
- Jestli se to vyplatí, spočítáte z počtu faktur a minut na jednu. Vzorec je níže.
:::

## Co se s fakturou děje dnes a kde se ztrácí čas

Faktura od dodavatele přijde na info@, druhá obchodníkovi, třetí jako odkaz ke stažení. Někdo je přepošle do účtárny, někdo zapomene. Účetní pak u každé otevře PDF a opíše dodavatele, IČO, číslo dokladu, variabilní symbol, účet, data a částky po sazbách DPH.

Tím to nekončí. Kdo to objednal? Sedí cena s tím, co se domluvilo? Nepřišla stejná faktura už minulý týden jako upomínka? Na tohle se ptá e-mailem nebo chodbou a čeká. Vytištěná faktura leží na stole vedoucího, který je zrovna týden na montáži.

Samotné přepisování faktur do účetnictví trvá pár minut na doklad. Čas se ztrácí hlavně v dohledávání a čekání. To je důležité pro očekávání: když zautomatizujete jen čtení PDF, ušetříte méně, než si myslíte.

## Co vytěžování umí: přečíst, spárovat, připravit k zaúčtování

Automatické zpracování přijatých faktur má tři části. Každá vrací jiný kus práce.

**Přečíst.** Z faktury se vytáhnou údaje, které dnes účetní opisuje: dodavatel, IČO a DIČ, číslo dokladu, variabilní symbol, bankovní účet, datum vystavení, plnění a splatnosti, základ a DPH po sazbách. U faktur, kde to má smysl, i jednotlivé položky. Vytěžování dokladů s pomocí AI si dnes poradí i s fakturou v angličtině nebo s nestandardním rozložením, kde starší čtení podle šablon selhávalo.

**Spárovat.** Faktura se porovná s objednávkou, dodacím listem nebo smlouvou. Sedí množství, cena za kus, sazba DPH? U nájmu nebo servisu sedí částka a období? Párování faktur s objednávkami je podle nás ta část, která vrací nejvíc času, protože ruší dohledávání a obíhání kolegů.

**Připravit k zaúčtování.** Faktura se objeví v účetním systému s vyplněnými údaji, přiloženým PDF a návrhem střediska nebo předkontace. Účetní ji projde a zaúčtuje.

:::tip Jak to vypadá ve firmě
Typická scéna z back-office: faktura za materiál přijde o 8 % dráž, než je v objednávce. Ručně si toho účetní všimne, jen když objednávku dohledá. S párováním dostane vedoucí nákupu zprávu „cena za kus je vyšší než v objednávce, smlouva navýšení neumožňuje“ a rozhodne, jestli fakturu schválí, nebo ji vrátí dodavateli. Účetní řeší až schválenou fakturu.
:::

K tomu se přidávají kontroly, které ručně dělá málokdo důsledně: jestli faktura nepřišla dvakrát, jestli dodavatel nezměnil bankovní účet a jestli se blíží splatnost faktury, která ještě čeká na schválení. Takhle postavené vytěžování popisujeme na stránce [vytěžování faktur s párováním na objednávky](/vytezovani-faktur/).

## Kde se plete a proč výjimky schvaluje člověk

Vytěžování se plete. Otázka je jen kde a jak často, a to záleží na vašich dokladech.

Nejčastější místa chyb:

- Sken nebo fotka z mobilu. Rozmazaná čísla, oříznutý okraj, razítko přes částku.
- Vícestránkové vyúčtování energií nebo telefonů, kde je fakturovaná částka na třetí straně mezi zálohami a přeplatky.
- Záloha, dobropis, opravný doklad. Vypadají jako faktura, ale účtují se jinak.
- Podobná čísla. Variabilní symbol proti číslu objednávky, datum vystavení proti datu plnění.
- Faktura, ke které objednávka není. Tu vytěžování správně přečte, ale nemá ji s čím porovnat.

Proto se nic nezapisuje naslepo. Co nesedí, dostane odpovědný člověk i s vysvětlením, v čem je rozdíl, a rozhodne: schválit, opravit, nebo vrátit dodavateli.

:::pozor
Odpovědnost nepřebírá program. Údaje na daňovém dokladu stanoví [§ 29 zákona o DPH](https://www.zakonyprolidi.cz/cs/2004-235#p29) a za správný odpočet odpovídá plátce. Zákon o DPH v [§ 109](https://www.zakonyprolidi.cz/cs/2004-235#p109) navíc spojuje ručení za nezaplacenou daň dodavatele mimo jiné s tím, že je dodavatel zveřejněný jako nespolehlivý plátce, nebo že platíte na jiný účet, než má správce daně zveřejněný. Kontrola dodavatele a jeho účtu proto patří do vytěžování, ale rozhodnutí o platbě dělá člověk. Jak to nastavit u vás, proberte s účetní nebo daňovým poradcem.
:::

## Elektronická faktura proti PDF a skenu: co to mění

Faktura poslaná e-mailem a elektronická faktura jsou pro vytěžování dvě různé věci.

PDF poslané e-mailem je z pohledu zákona elektronický doklad. Podle [§ 26 zákona o DPH](https://www.zakonyprolidi.cz/cs/2004-235#p26) má doklad elektronickou podobu, když je vystaven i přijat elektronicky, a s jeho použitím musí souhlasit ten, pro koho se plnění uskutečňuje. Pro stroj je ale PDF pořád obrázek textu, který se musí přečíst a vyložit. Tam vznikají chyby.

Strukturovaná faktura, například ve formátu [ISDOC](https://isdoc.cz/), který jeho stránky označují jako národní standard pro elektronickou fakturaci, nese údaje jako data. Nic se neodhaduje, dodavatel, částky i položky jsou tam, kde mají být. Existuje i varianta PDF s vloženým ISDOC, kterou umí načíst například [ABRA Flexi](https://intercom.help/podpora-flexi/cs/articles/4566150-import-e-faktury-ve-formatu-isdoc).

Prakticky to znamená: požádejte velké dodavatele, ať vám kromě PDF posílají i ISDOC. Každá taková faktura je jedna méně, u které se může něco přečíst špatně. Párování s objednávkou a schválení vám ale ISDOC neudělá.

K archivaci: daňové doklady se podle [§ 35 zákona o DPH](https://www.zakonyprolidi.cz/cs/2004-235#p35) uchovávají 10 let od konce zdaňovacího období, ve kterém se plnění uskutečnilo, účetní doklady podle [§ 31 zákona o účetnictví](https://www.zakonyprolidi.cz/cs/1991-563#p31) 5 let od konce účetního období. Když se lhůty liší, řiďte se tou delší. Po celou dobu musí být podle [§ 34 zákona o DPH](https://www.zakonyprolidi.cz/cs/2004-235#p34) zajištěna věrohodnost původu, neporušenost obsahu a čitelnost. Vytěžená data proto originál nenahrazují. Původní PDF nebo ISDOC zůstává uložené u dokladu.

## Od kolika faktur se to vyplatí

Univerzální hranici vám nikdo poctivě neřekne. Spočítat si ji ale umíte sami, za odpoledne.

:::vypocet Kolik hodin měsíčně vám dnes zabírají přijaté faktury
**Předpoklady (dosaďte svoje čísla):**
- Počet přijatých faktur za měsíc: F. V příkladu 400. Vezměte průměr za poslední 3 měsíce z knihy přijatých faktur.
- Minut na fakturu: M. V příkladu 6. Změřte stopkami na 20 fakturách celou cestu: dohledání v poště, opsání, dohledání objednávky, schválení.
- Podíl práce, který odpadne: P. V příkladu 70 %. Je to odhad, kontrola a výjimky zůstávají člověku. Skutečný podíl ukáže až souběh na vašich fakturách.
- Náklad na hodinu práce účetní: H. V příkladu 500 Kč (hrubá mzda a odvody zaměstnavatele děleno odpracovanými hodinami).

**Výpočet:**
- Hodin měsíčně dnes: F × M ÷ 60 = 400 × 6 ÷ 60 = 40 hodin.
- Hodin, které odpadnou: 40 × 0,7 = 28 hodin měsíčně.
- V penězích: 28 × 500 = 14 000 Kč měsíčně, 168 000 Kč ročně.

Čísla jsou ilustrační. Ve vzorci nejsou faktura zaplacená dvakrát, propadlé skonto a uzávěrka, která stojí na jednom člověku. Spočítejte je zvlášť.
:::

Výsledek porovnejte s tím, kolik stojí zavedení a provoz. Jak o nákladech na automatizaci přemýšlet a jaký strop investice si z výpočtu odvodit, rozebírá článek [kolik stojí automatizace](/blog/kolik-stoji-automatizace/).

Náš názor: při pár desítkách faktur měsíčně se vytěžování na míru nevrátí. Zapnete funkci, kterou má váš účetní program, nebo zůstanete u ručního zápisu. Od stovek faktur, s objednávkami mimo účetní program a se schvalováním přes víc lidí, už se bavíme o desítkách hodin měsíčně. Když si čísly nejste jistí, [projdeme je s vámi za 30 minut](/kontakt/) a řekneme i to, jestli vám nestačí funkce, kterou už máte.

## Hotová služba, funkce účetního systému, nebo řešení na míru

Než si necháte cokoli stavět, zjistěte, co umí program, který už máte. Stav jsme ověřovali v dokumentaci výrobců k 14. 12. 2026.

| Varianta | Co umí | Kdy stačí | Kde nestačí |
|---|---|---|---|
| Funkce účetního systému | Money S3 má modul [Inbox](https://money.cz/produkt/inbox/), který čte ISDOC, doklady s QR kódem i PDF a obrázky (990 Kč bez DPH za agendu a rok, skeny a fotky čte volitelná AI funkce za 5 Kč za doklad, k 14. 12. 2026). ABRA Flexi [importuje ISDOC](https://intercom.help/podpora-flexi/cs/articles/4566150-import-e-faktury-ve-formatu-isdoc) do přijatých faktur, automatický import od licence Premium. POHODA umí [načíst e-fakturu ISDOC](https://portal.pohoda.cz/dane-ucetnictvi-mzdy/ucetnictvi/isdoc-jak-usetrit-hodiny-diky-automatizaci/) (soubor .isdoc, .isdocx i PDF s přílohou ISDOC) do přijatých faktur, i hromadně. | jeden účetní systém, faktury chodí na jedno místo, objednávky vedete ve stejném systému | objednávky a smlouvy jsou jinde, schvaluje se přes víc lidí |
| Hotová služba na vytěžování | přečte doklad a připraví ho k importu do účetního programu | hlavně potřebujete přestat opisovat | párování s vaší evidencí objednávek, vlastní pravidla schvalování |
| Řešení na míru | čtení, párování s objednávkou v ERP nebo tabulce, kontrola smluv a dodavatele, schvalování, příprava k zaúčtování | stovky faktur, objednávky mimo účetní systém, víc schvalovatelů | pár desítek faktur měsíčně, tam se nevrátí |

Jedna poznámka k prvnímu řádku. Jak upozorňuje nápověda ABRA Flexi u [ručního načítání z PDF](https://intercom.help/podpora-flexi/cs/articles/6006697-nacteni-prijatych-dokladu-z-pdf-do-abra-flexi-wui), program nekontroluje, jestli jste hodnoty přiřadili ke správným polím. Kontrola zůstává na vás v každé variantě.

Pokud vybíráte i účetní program, začněte tím a vytěžování řešte až potom. Rozdíly rozebíráme ve srovnání [POHODA, Money, nebo ABRA](/blog/pohoda-money-abra-srovnani/). Co jde v POHODĚ zautomatizovat kromě faktur, popisuje článek [automatizace v POHODĚ](/blog/pohoda-automatizace/).

## Co s tím udělat jako první

Tohle zvládnete sami za jeden až dva týdny, bez dodavatele.

:::kroky
1. Spočítejte přijaté faktury za poslední 3 měsíce a udělejte průměr.
2. Na 20 fakturách změřte stopkami celou cestu od příchodu po zaúčtování, včetně dohledání objednávky a schválení.
3. Sepište, kam vám faktury chodí (schránky, lidé, portály dodavatelů) a kolik z nich je sken nebo fotka.
4. Zjistěte, kde se vedou objednávky a smlouvy. Když nikde, začněte jejich evidencí, bez ní není s čím párovat.
5. Zeptejte se deseti největších dodavatelů, jestli umí posílat ISDOC.
6. Podívejte se, co umí váš účetní program, a projděte to s účetní.
:::

Kde dál hledat úsporu kromě faktur, rozebírá článek [co automatizovat ve firmě jako první](/blog/co-automatizovat-ve-firme/). Když vám z výpočtu vyjdou desítky hodin měsíčně, podívejte se, jak vypadá [vytěžování faktur na míru](/vytezovani-faktur/) i se souběhem na vašich dokladech.

## Časté otázky

### Jak funguje vytěžování faktur?

Z přijaté faktury se automaticky přečtou údaje jako dodavatel, IČO, číslo dokladu, variabilní symbol, částky po sazbách DPH a splatnost. Faktura se pak porovná s objednávkou nebo smlouvou a připraví k zaúčtování v účetním systému. Co nesedí nebo je nejisté, kontroluje a schvaluje člověk.

### Jak přesné je vytěžování dokladů pomocí AI?

Záleží na dokladech. Elektronická faktura ve formátu ISDOC se čte bez odhadu, čisté PDF obvykle dobře, sken z mobilu nebo vícestránkové vyúčtování hůř. Přesnost se nedá slíbit dopředu, změří se na vašich fakturách při souběhu s ručním zpracováním.

### Nahradí vytěžování účetní?

Ne. Zmizí přepisování faktur do účetnictví a dohledávání objednávek. Zůstane kontrola, výjimky, rozhodnutí o sporných fakturách a samotné zaúčtování. Odpovědnost za účetnictví i za odpočet DPH nese dál vaše firma.

### Musím archivovat originál faktury, když mám data vytěžená?

Ano. Daňové doklady se podle zákona o DPH uchovávají 10 let, účetní doklady podle zákona o účetnictví 5 let. Platí ta delší lhůta a po celou dobu musí být doklad čitelný a neporušený. Vytěžená data originál nenahrazují, PDF nebo ISDOC zůstává uložené u dokladu.

### Od kolika faktur měsíčně se vytěžování vyplatí?

Pevná hranice neexistuje. Vynásobte počet faktur minutami na jednu a odhadem, kolik práce odpadne, a výsledek porovnejte s náklady. Při pár desítkách faktur měsíčně obvykle stačí funkce účetního programu nebo ruční zápis, řešení na míru dává smysl od stovek dokladů.

Zaujalo vás, kolik práce s přijatými fakturami by šlo ušetřit u vás? [Domluvte si telefonát](/kontakt/) a zjistěte, jak můžeme i vám pomoci šetřit čas a klidně spát.

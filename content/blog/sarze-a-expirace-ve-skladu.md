---
title: "Evidence šarží a expirací ve skladu: jak vydávat podle FEFO"
description: "Evidence šarží a expirací ve skladu: zápis při příjmu, výdej podle FEFO, co umí POHODA, Money S3 a ABRA a kolik vás stojí zboží propadlé v regálu."
date: 2026-12-15
author: Tomáš Andrlík
category: Provoz a výroba
service: sklad
draft: true
---

Evidence šarží stojí na jedné věci: šarže a datum expirace se zapíšou už při příjmu, jinak je později nic nedohledá. Když je zápis na příjmu, může sklad vydávat podle FEFO, tedy nejdřív to, co nejdřív propadne, a každý týden ukázat, co v regálu brzy expiruje. POHODA, Money S3 i ABRA šarže a expirace umí. Ve většině firem ale vázne zápis a pravidelný pohled do přehledu, ne program.

:::kostka
- Šarže potřebujete tam, kde zboží expiruje, kde to chce odběratel, nebo kde reklamace míří na konkrétní dávku. Jinde je to práce navíc.
- Bez zápisu šarže a expirace při příjmu nefunguje výdej podle expirace, hlídání expirací ani dohledání.
- FEFO (first expired, first out) vydává podle data expirace, FIFO podle data příjmu. U zboží s trvanlivostí jsou to často dvě různé krabice.
- POHODA, Money S3, ABRA Gen i ABRA Flexi šarže a expirace evidují, liší se ale výdejem a tím, co jde doplnit zpětně.
- Propadlé zboží je ztráta, kterou si spočítáte sami: kolik se ročně odepíše a kolik práce stojí ho najít.
:::

## Kdy šarže potřebujete a kdy je to práce navíc

Šarže je dávka zboží se společnými údaji: stejný dodavatel, stejná výroba, stejné datum expirace. Sériové číslo patří jednomu kusu. Šarže celé skupině.

Evidence šarží dává smysl, když platí aspoň jedno z tohohle:

- Zboží má datum spotřeby nebo minimální trvanlivosti. Potraviny, kosmetika, chemie, lepidla, barvy, krmiva.
- Odběratel nebo jeho audit chce u každé dodávky číslo šarže.
- Reklamace se týkají konkrétní dávky („z téhle dodávky granulátu jsou všechny díly křivé“).
- Musíte umět rychle zjistit, komu která dávka odešla.

Když prodáváte šrouby, kabely nebo obaly bez data spotřeby a nikdo se vás na šarže neptá, evidence šarží vám přidá práci na každém příjmu i výdeji a nic nevrátí. Pak ji nezapínejte. Upřímně, sklad, kde se šarže zapisují napůl, je horší než sklad bez šarží: v systému to vypadá dohledatelně, ve skutečnosti to dohledatelné není.

## Zápis při příjmu: bez něj nic dalšího nefunguje

Zboží přijde na rampu a někdo k příjemce zapíše číslo šarže dodavatele a datum expirace. Kdo to neudělá, za tři měsíce neví, která krabice v regálu je která.

V praxi se to láme na třech místech:

- Dodací list šarži uvádí, do systému se nepřepíše. Skladník papír podepíše, kancelář přepíše jen kód a množství.
- Jedna dodávka, dvě šarže. Paleta má dvě různá data expirace, v systému je jeden řádek. Správně jsou to dva řádky příjemky.
- Zápis až potom. Šarže se doplní při prvním výdeji nebo při reklamaci, tedy odhadem.

Proto zápis patří přímo k regálu, ne do kanceláře. Nejlépe skenem štítku nebo kódu z dodacího listu, aby skladník nepřepisoval čísla ručně. Jak takový příjem vypadá s telefonem místo papíru, popisujeme na stránce [Skladový systém nad vaším účetnictvím](/sklad/).

:::pozor
Než evidenci šarží zapnete, zjistěte, co váš program udělá se zásobou, která už na skladě leží. V POHODĚ podle [příručky](https://www.stormware.cz/prirucka-pohoda-online/Sklady/Evidencni_cisla/) evidenční čísla zpětně k dřívějším pohybům doplnit nejdou a výrobce doporučuje zapínat je u zásob s nulovým stavem. V ABRA Flexi podle [nápovědy](https://podpora.flexibee.eu/cs/articles/5747231-sarze-a-expirace-gui) nejde evidenci zapnout u položky, která se už používá, výjimku řeší podpora. Začátek evidence si proto naplánujte k datu, ne „od zítřka u všeho“.
:::

## FIFO vs FEFO: co z toho váš sklad potřebuje

FIFO (first in, first out) vydává nejdřív to, co přišlo nejdřív. FEFO (first expired, first out) vydává nejdřív to, co nejdřív expiruje. Většinou to vyjde nastejno. Jenže ne vždycky. Dodavatel vám klidně pošle novou dodávku s kratší expirací, než má ta z minulého měsíce. Podle FIFO pak v regálu zůstane zboží, které propadne dřív.

| | FIFO | FEFO |
|---|---|---|
| Podle čeho se vydává | datum příjmu | datum expirace |
| Co potřebujete evidovat | stačí příjemky | šarži a expiraci u každého příjmu |
| Pro jaké zboží | bez trvanlivosti, nebo s dlouhou a stejnou trvanlivostí | potraviny, kosmetika, chemie, cokoli s datem spotřeby |
| Typická chyba | nová dodávka s kratší expirací zůstane vzadu | expirace se nezapíše a FEFO nemá podle čeho třídit |
| Co hlídat | aby skladník bral zboží zepředu | aby se expirace zapsala už na příjmu |

Náš názor: kdo má zboží s datem spotřeby, má vydávat podle FEFO. FIFO je u něj jen přibližná náhrada, která funguje do první dodávky s kratší expirací.

Systém FEFO ale nezajistí sám. Nabídne správnou šarži a skladník musí najít správnou krabici. Pomůže, když regál a krabice mají štítek a skladník při výdeji naskenuje, co skutečně bere. Výdej jiné šarže, než systém nabídl, se pak ukáže hned, ne až při inventuře.

## Hlídání expirací: přehled toho, co brzy propadne

Zboží propadá potichu. Nikdo ho nevydá, protože v regálu je novější, a za čtyři měsíce ho najde inventura. Hlídání expirace zboží proto není jen o výdeji. Potřebujete pravidelný přehled.

Funguje tohle:

- Každé pondělí přehled šarží, kterým zbývá méně než X dní. X si určíte podle zboží: u chlazených potravin dny, u chemie měsíce.
- **Přehled má vlastníka.** Konkrétní člověk, ne „sklad“. Rozhodne, co se zlevní, vrátí dodavateli, nabídne odběrateli, nebo odepíše.
- Přehled jde i k obchodu. Zboží, které propadne za šest týdnů, se ještě dá prodat. Za šest dní už většinou ne.
- Odpisy se zapisují s důvodem. Jen tak po půl roce zjistíte, jestli odepisujete kvůli nákupu velkých balení, nebo kvůli tomu, že se zboží ztrácí vzadu v regálu.

POHODA má od verze Leden 2025 [tiskovou sestavu expirací](https://www.stormware.cz/pohoda/verze13900/) v agendě Evidenční čísla s počtem dní do expirace u každé šarže a s možností seřadit ji podle expirace. Na pondělní přehled expirací to stačí. Sestava se ale sama nikomu nepošle. Tohle k programu, který už máte, doplňujeme: přehled šarží, které brzy propadnou, chodí každý týden konkrétnímu člověku, který je má řešit. Jak to vypadá, je na stránce [Sklad](/sklad/).

:::pozor Přehled nestačí číst
V systému je šarže s expirací za tři týdny, v regálu ji nikdo nenašel, protože leží za novější paletou. Někdo musí jít k regálu, šarži najít a rozhodnout. Proto má každá položka v přehledu jméno a termín.
:::

## Šarže a expirace v POHODĚ, Money S3 a ABRA: co programy umí

Šarže v POHODĚ, Money S3 i ABRA nejsou žádná novinka. Liší se v detailech, které rozhodují o tom, jestli FEFO poběží samo. Stav podle dokumentace výrobců ověřený 15. 12. 2026. Co máte ve své verzi a licenci, ověřte u dodavatele programu.

| Program | Šarže a expirace | Výdej podle expirace | Zpětné doplnění |
|---|---|---|---|
| POHODA | evidenci šarží a expirací zapnete v [nastavení](https://www.stormware.cz/prirucka-pohoda-online/sklady/podrobne_nastaveni/), expirace vyplněná na příjemce nebo přijaté faktuře se přenese do agendy Evidenční čísla | v agendě Kasa se šarže v dialogu výběru [řadí od nejbližšího data expirace](https://www.stormware.cz/pohoda/verze11000/) | k dřívějším pohybům evidenční čísla [doplnit nejdou](https://www.stormware.cz/prirucka-pohoda-online/Sklady/Evidencni_cisla/) |
| Money S3 | podle výrobce eviduje při nákupu [označení dodávky (šarži) a datum expirace](https://money.cz/vlastnosti/skladove-hospodarstvi-a-objednavky-s3/) | podle výrobce jde [nastavit](https://money.cz/vlastnosti/skladove-hospodarstvi-a-objednavky-s3/), aby se k výdeji automaticky posílalo zboží s nejbližším datem expirace | výrobce na stránce neuvádí |
| ABRA Gen | šarže i sériová čísla, datum expirace se u nové šarže [předvyplní podle délky expirace ze skladové karty](https://help.abra.eu/cs/26.0/G4/Content/PartS_Sklady/sarze_ZD.htm), mobilní skladník sleduje šarže a expirace | funkce Generovat při výdeji [vybere jen šarže s expirací od zadaného data](https://help.abra.eu/cs/26.0/G3/Content/Part21_Obecna_pravidla/zadani_sarzi_secisel_na_doklady_generovani.htm), takže když zadáte dnešek, prošlé nenabídne | šarže jde [doplnit později, i na uzavřené skladové doklady](https://help.abra.eu/cs/24.0/G3/Content/PartS_Sklady/Prevod_vyd_ZS.htm) |
| ABRA Flexi | od varianty Business, šarže i expirace jsou u sledované položky [povinné na každé příjemce i výdejce](https://podpora.flexibee.eu/en/articles/5885387-batches-and-expiration-wui) | příznak Výdej dle expirace existuje, podle nápovědy ale zatím nefunguje všude, jak má | u položky, která se už používá, evidenci zapnout nejde, výjimku řeší podpora |

Dvě věci z tabulky stojí za zdůraznění. U ABRA Flexi výrobce sám píše, že výdej podle expirace zatím nefunguje všude. U POHODY je řazení podle expirace popsané pro agendu Kasa. Pokud na FEFO stavíte, vyzkoušejte si ho na výdejce ve své verzi dřív, než se na něj spolehnete.

Pokud teprve vybíráte účetní program, širší srovnání najdete v článku [POHODA, Money, nebo ABRA](/blog/pohoda-money-abra-srovnani/).

## Kolik stojí propadlé zboží

Propadlé zboží se ve firmách většinou nepočítá. Odepíše se při inventuře a zapomene. Spočítejte si to na svých číslech.

:::vypocet Kolik vás ročně stojí zboží, které propadne ve skladu
**Předpoklady (dosaďte svoje čísla):**
- Ročně odepíšete po expiraci zboží v nákupní ceně O Kč. Najdete to v odpisech nebo v inventurních rozdílech. V příkladu 120 000 Kč.
- Hledání a řešení propadlého zboží (najít, rozhodnout, zlikvidovat, zaúčtovat) zabere H hodin měsíčně. V příkladu 6 hodin.
- Hodina práce stojí firmu C Kč včetně odvodů. V příkladu 400 Kč.
- Část odpisů jde zachránit včasným prodejem nebo vrácením, pokud o nich víte s předstihem. Podíl Z si odhadněte sami. V příkladu 30 %.

**Výpočet:**
- Práce ročně: H × 12 × C = 6 × 12 × 400 = 28 800 Kč.
- Celková ztráta: O + práce = 120 000 + 28 800 = 148 800 Kč.
- Co jde zachránit z odpisů: O × Z = 120 000 × 0,3 = 36 000 Kč ročně.

Čísla v příkladu jsou ilustrační, ne měření ani průměr trhu. Podíl Z je odhad a nejlíp ho zjistíte tak, že tři měsíce povedete pondělní přehled expirací a zapíšete si, co se podařilo prodat nebo vrátit.
:::

Když vám vyjdou desítky tisíc ročně, stačí pondělní přehled expirací a jeden člověk, který ho hlídá. Žádný nový systém k tomu nepotřebujete. Když vyjdou stovky tisíc, nebo když vám odběratel vrátil dodávku kvůli krátké expiraci, vyplatí se řešit zápis na příjmu a výdej pořádně. Reklamace a čas při auditu do výpočtu nepatří, počítají se hůř, ale bolí taky.

## Co s tím udělat jako první

Tyhle kroky zvládnete sami, bez dodavatele:

:::kroky
1. Vytáhněte si odpisy po expiraci za poslední rok. Kolik to bylo peněz a u kterých položek.
2. Sepište položky, kde šarže a expirace opravdu potřebujete. Často je to zlomek sortimentu.
3. Podívejte se na tři poslední příjmy těchto položek. Je u nich zapsaná šarže a expirace? Sedí s dodacím listem?
4. Zjistěte, jestli váš účetní program má evidenci šarží zapnutou a co udělá se zásobou, která už leží na skladě.
5. Určete jednoho člověka, který bude každé pondělí procházet přehled toho, co brzy expiruje, a rozhodovat, co s tím.
:::

Když se ukáže, že program šarže umí, ale zápis na příjmu dělá ruka v kanceláři z papíru, začněte tím. Sken u regálu a pondělní přehled expirací doplníme k programu, který už máte. Co dalšího ve skladu jde převést na systém, rozebíráme v článku [Automatizace skladu](/blog/automatizace-skladu/) a jak se dá spočítat sklad bez papírových soupisů, v článku [Inventura skladu bez papíru](/blog/inventura-skladu-bez-papiru/).

## Časté otázky

### Co znamená FEFO?

FEFO je zkratka z anglického first expired, first out. Ze skladu se vydává nejdřív zboží s nejbližším datem expirace, bez ohledu na to, kdy přišlo. Aby FEFO fungovalo, musí být u každé šarže zapsané datum expirace už při příjmu.

### Jaký je rozdíl mezi FIFO a FEFO?

FIFO vydává podle data příjmu, FEFO podle data expirace. U zboží bez trvanlivosti stačí FIFO. U zboží s datem spotřeby může FIFO nechat v regálu novější dodávku s kratší expirací, která pak propadne.

### Jak nastavit šarže v POHODĚ?

V Globálním nastavení v sekci Sklady zapnete Evidenci šarží a případně Evidenci expirací. Pak u konkrétních zásob zatrhnete Šarže. K dřívějším pohybům šarže doplnit nejdou, proto výrobce doporučuje zapínat je u zásob s nulovým stavem.

### Jde evidenci šarží doplnit zpětně?

Záleží na programu. POHODA zpětné doplnění k dřívějším pohybům nedovolí, ABRA Flexi nepovolí zapnout evidenci u používané položky bez zásahu podpory. ABRA Gen umí šarže doplnit později i na uzavřené skladové doklady. U zboží, které už na skladě leží, se často vyplatí počkat, až se spotřebuje, a nové dodávky zapisovat od začátku správně.

### Jak dohledat, komu odešla konkrétní šarže?

Musí být zapsaná na příjmu, ve výrobě i na výdeji. Pak ji dohledáte o krok zpět k dodavateli i vpřed k odběrateli. Dohledání šarže včetně cvičného stažení výrobku řeší [kontrola kvality](/kontrola-kvality/).

Zaujalo vás, jak mít šarže a expirace ve vašem skladu pod kontrolou? [Domluvte si telefonát](/kontakt/) a zjistěte, jak můžeme i vám pomoci šetřit čas a klidně spát.

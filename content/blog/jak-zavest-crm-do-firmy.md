---
title: "Jak zavést CRM do firmy, aby ho obchodníci opravdu používali"
description: "Jak zavést CRM, aby neskončilo jako drahý adresář: co si ujasnit před výběrem, jak převést data, co vyžadovat první měsíc a jak poznat, že drží."
date: 2026-12-14
author: Tomáš Andrlík
category: CRM a Raynet
service: raynet
draft: true
---

CRM zavedete tak, že nejdřív popíšete, jak u vás obchod opravdu běží, a teprve potom nastavujete systém. Do něj převedete jen data, která někdo použije, obchodníky zaškolíte na jejich vlastních klientech a první měsíc vedení samo pracuje jen z CRM. Samotné nastavení systému je otázka dnů až týdnů. Změna návyků trvá měsíce a rozhoduje o všem.

:::kostka
- Zavedení CRM nejčastěji ztroskotá na tom, že obchodníkům přidá práci a nic jim nevrátí. Systém za to obvykle nemůže.
- Před výběrem systému si ujasněte fáze obchodu, kdo za co odpovídá a jaká čísla chcete v pondělí vidět. Pole vyplynou až z toho.
- Převádějte méně, ale čistě. Duplicitní firmy a vymyšlené údaje z Excelu se v CRM jen znásobí.
- Pravidlo pro první měsíc: co není v CRM, to se na poradě neřeší. Bez toho se lidé vrátí k Excelu.
- Po třech měsících se dívejte na čerstvost dat, ne na počet přihlášení.
:::

## Proč zavedení CRM nejčastěji ztroskotá

Scénář je skoro pokaždé stejný. Firma koupí licence, dodavatel nebo šikovný kolega nastaví systém, proběhne dvouhodinové školení. Za dva měsíce chodí obchodníci do CRM pro telefonní číslo, nabídky leží v Excelu a vedení si report skládá jako dřív.

Na otázku, proč obchodníci nepoužívají CRM, existuje jednoduchá odpověď: zápis do něj je pro ně práce navíc a nic z ní nemají. Vedení chce přehled, obchodník chce prodávat. Když CRM slouží jen tomu prvnímu, obchodník ho bude obcházet.

Typické příčiny, které vidíme:

- Systém zůstal nastavený podle ukázky. Fáze neodpovídají tomu, jak prodáváte, a tak si je každý vykládá po svém.
- Povinných polí je moc. U poradenské firmy s více než deseti obchodníky na Raynetu jsme viděli pole, kam lidé psali „1111“ místo telefonu, jen aby šel záznam uložit.
- Vedení CRM samo nepoužívá. Na poradě se pořád ptá „jak to vypadá s tím a tím“, místo aby otevřelo přehled.
- Data z Excelu se převedla tak, jak byla. Stejná firma třikrát a obchodník po týdnu přestane věřit, že najde, co hledá.

Nic z toho není problém softwaru. Proto má zavedení CRM do firmy smysl brát jako změnu návyků, ke které patří i nějaký software. Jak takové zavedení vedeme u Raynetu, popisujeme na stránce [implementace Raynet CRM](/raynet/).

## Co si ujasnit, než vyberete systém

Začněte papírem, ne demoverzí. Tři věci si sepište dřív, než otevřete první ceník.

**Obchodní proces.** Jak vypadá obchod od poptávky po podpis? Kudy chodí poptávky (web, e-mail, telefon, veletrh), kdo je přebírá a jak dlouho to trvá. Kdy je z kontaktu obchodní případ, kdy odchází nabídka a kdy je obchod prohraný. Z toho vzniknou fáze. Čtyři až šest fází, kterým rozumí každý obchodník stejně, je lepší než deset, kterým nerozumí nikdo.

**Kdo za co odpovídá.** Komu patří klient, když s ním jednají dva lidé? Kdo zakládá firmy a kdo je smí slučovat? Kdo vidí čí obchody? Tahle pravidla stojí víc sporů než jakákoli funkce.

**Co chcete vidět v reportu.** Napište si pondělní přehled, který chcete dostávat: kolik je rozjednaných obchodů v jaké fázi, co je po termínu, odkud přišly poptávky. Každé číslo v něm potřebuje pole, které někdo vyplní. A každé pole, které se do žádného přehledu nedostane, je kandidát na smazání.

Teprve s tímhle seznamem má smysl vybírat. Hotový systém jako Raynet pokryje běžný B2B obchod s nabídkami a obchodními případy. CRM na míru dává smysl tam, kde se váš proces do hotového systému nevejde, třeba když hlavní práce začíná až po podpisu. Rozbor obou cest najdete v článku [Raynet, nebo CRM na míru](/blog/raynet-nebo-crm-na-miru/) a co Raynet umí a kde drhne, v článku [Raynet CRM zkušenosti](/blog/raynet-crm-zkusenosti/).

A CRM pro malé firmy? U dvou obchodníků s pár desítkami stálých klientů často stačí základní tarif nebo dobře vedená tabulka. Co který tarif Raynetu obsahuje, rozebíráme v článku [Raynet ceník a tarify](/blog/raynet-cenik-tarify/).

:::tip Z praxe
Pro ECOTERM s.r.o. jsme zaváděli Raynet: obchodní proces a fáze, vlastní pole, převod dat a zaškolení. Na to pak navázala první automatizace. Od října 2026 se e-maily z obchodní schránky zapisují do Raynetu samy, takže historii komunikace najde u klienta každý, i když je obchodník na dovolené.
:::

## Převod dat: co vzít, co nechat a kdo data vyčistí

Převod dat je místo, kde se rozhoduje o důvěře. Když obchodník v prvním týdnu najde stejnou firmu třikrát a u žádné neví, která je správná, vrátí se ke své tabulce. A těžko mu to vyčítat.

Rozhodněte předem, co do CRM patří:

| Data | Převést? | Poznámka |
|---|---|---|
| Aktivní klienti a jejich kontaktní osoby | ano | s IČO, ať jde hlídat duplicity |
| Rozjednané obchody | ano | s fází, hodnotou a dalším krokem |
| Uzavřené obchody za poslední rok nebo dva | podle potřeby | hodí se pro opakovaný prodej a report |
| Staré poznámky typu „volat“, „ok“ | spíš ne | zabírají záznamy a nikdo je nečte |
| Kontakty, se kterými roky nikdo nemluvil | zvlášť | jako samostatný seznam k oslovení |
| Celá historie e-mailů z osobních schránek | ne naráz | rozhodněte, které schránky a od kdy |

Raynet podle svého [datového rejstříku](https://raynet.cz/datovy-rejstrik/) převádí data hromadně přes importní šablony ve formátu XLSX a jeden import je omezený na 10 000 řádků (stav k 14. 12. 2026).

Kdo data vyčistí? Rozhodněte to jmenovitě. „Obchodníci, až budou mít chvíli“ nefunguje, protože tu chvíli mít nebudou. Úklid patří jednomu člověku nebo dodavateli, s termínem. Obchodníci data jen zkontrolují u svých klientů.

:::pozor
- **Nepřevádějte nepořádek.** Duplicity slučte a IČO ověřte v rejstříku před importem. Po importu je to několikanásobná práce.
- **Víc záznamů neznamená lepší CRM.** Tarify mívají strop počtu záznamů, u Raynetu podle [srovnání tarifů](https://raynet.cz/cena/) od 50 000 do 500 000 podle tarifu (stav k 14. 12. 2026). Klient, se kterým jsme pracovali, se svému limitu blížil a velkou část tvořily drobné poznámky.
- **Starý systém hned nevypínejte.** Nechte ho pár týdnů jen ke čtení, dokud si nejste jistí, že nic nechybí.
:::

## Zaškolení a první měsíc: co musí vedení vyžadovat

Školení na ukázkových datech se zapomene do týdne. Obchodníky učte na jejich vlastních klientech: najít firmu, založit obchodní případ, zapsat schůzku, posunout fázi. Krátká ukázka na vlastních datech udělá víc než dlouhá prezentace.

Odpovědnost za zavedení ale nese vedení, ne školitel. V prvním měsíci má vedení hlídat hlavně tohle:

- Porada běží z CRM. Vedoucí obchodu otevře přehled obchodů a ptá se nad ním. Co v něm není, to se neřeší. Tohle pravidlo samo rozhodne, jestli lidé do CRM zapisovat začnou.
- Jeden člověk, který odpovídá na otázky. Interní správce, ke kterému obchodník přijde s „kam tohle zapíšu“. Bez něj si každý vymyslí vlastní postup.
- Úpravy podle praxe. Po dvou týdnech se zeptejte, co lidi zdržuje. Pole, které nikdo nevyplňuje, zrušte. Fázi, ve které obchody visí, přejmenujte nebo rozdělte.
- Práva od začátku. Určete, kdo co vidí a kdo smí mazat a slučovat. Raynet uvádí správu uživatelských rolí a od tarifu Professional bezpečnostní úrovně, v tarifu Ultimate i strom viditelnosti ([srovnání tarifů](https://raynet.cz/cena/), stav k 14. 12. 2026).

Raynet k tarifu Professional uvádí pomoc s naloděním a k Ultimate podporu při implementaci a osobního konzultanta ([srovnání tarifů](https://raynet.cz/cena/)). Na nastavení systému to často stačí. Pravidla, kdo komu co hlásí a co se řeší na poradě, ale za vás nenastaví nikdo.

## Co za obchodníky může dělat automatizace a AI

Nejjistější způsob, jak obchodníky do CRM dostat, je ubrat jim přepisování. Když se e-mail s klientem zapíše sám a poptávka z webu se v CRM objeví bez přeposílání, má obchodník důvod do systému chodit.

Co se dá převzít:

- e-maily z obchodní schránky u správného klienta a obchodního případu,
- poptávky z webu a z e-mailu rovnou v CRM, s kontrolou, jestli firmu už nemá kolega,
- údaje o firmě z veřejných rejstříků místo ručního opisování,
- zápis po schůzce z pár nadiktovaných vět, který obchodník jen potvrdí,
- follow-up po nabídce, ve kterém je rovnou, co a za kolik jste nabízeli,
- čísla do pondělního reportu.

Zápis po schůzce a přípravu follow-upu umí převzít [AI asistent](/ai-asistenti/), který do CRM zapisuje až po potvrzení obchodníkem.

Podle obchodníka zmíněné poradenské firmy se poptávka z webového formuláře k obchodníkovi dostávala za dny, protože šla nejdřív e-mailem vedení. Takové místo bývá dobrým prvním krokem. Další příklady rozebíráme v článku [Automatizace v Raynet CRM](/blog/raynet-crm-automatizace/).

Dvě hranice platí vždy. Automatizace nad špatnými daty chybuje taky, takže nejdřív úklid a nastavení, až potom stavba. A klientovi nemá nic odejít samo: asistent připraví návrh, obchodník ho potvrdí.

:::tip Z praxe
Poradenská firma s 11 obchodníky na Raynetu si před jakoukoli automatizací dala jasná pravidla: žádné nahrávání telefonátů, žádné automatické odesílání klientům a žádné ruční čištění dat obchodníky. Doporučili jsme začít opravou Raynetu a napojením formulářů a teprve nad tím stavět asistenta obchodníka.
:::

## Jak poznat po třech měsících, že CRM drží

Počet přihlášení vám neřekne skoro nic. Obchodník se přihlásí, najde telefon a odejde. Dívejte se na to, jestli data v CRM odpovídají realitě.

| Signál | Jak ho zjistíte | Co znamená, když neplatí |
|---|---|---|
| Rozjednané obchody mají další krok s termínem | filtr obchodů bez naplánované aktivity | obchody se hlídají jen v hlavě |
| Zápisy ze schůzek dávají smysl i kolegovi | přečtěte deset posledních | zápisy se píšou jen z povinnosti |
| Nové firmy nevznikají dvakrát | vyhledejte pět největších klientů | chybí pravidla nebo kontrola duplicit |
| Porada běží nad přehledem z CRM | sami víte | vedení dává najevo, že CRM je volitelné |
| Report se neskládá ručně v Excelu | zeptejte se, kdo ho dělá | chybí pole, nebo se mu nevěří |
| Poptávky se dostanou k obchodníkovi týž den | porovnejte čas poptávky a založení | cesta poptávky vede mimo CRM |

Když platí většina, CRM drží a další práce je ladění. Když neplatí skoro nic, nevyměňujte hned systém. Vraťte se k fázím, polím a k tomu, co vyžaduje vedení. Podle naší zkušenosti bývá problém spíš tam než v softwaru.

## Co s tím udělat jako první

Tohle zvládnete sami, bez dodavatele, během jednoho až dvou týdnů:

:::kroky
1. Nakreslete obchod od poptávky po podpis a zkuste ho vměstnat do čtyř až šesti fází.
2. Napište si pondělní report, který chcete dostávat. U každého čísla poznamenejte, kdo by ho musel vyplnit.
3. Spočítejte, kolikrát máte v současných tabulkách stejnou firmu, a rozhodněte, kdo data uklidí a do kdy.
4. Sepište pravidla: komu patří klient, kdo vidí čí obchody, co se nikdy neposílá automaticky.
5. Zeptejte se dvou obchodníků, co by je v CRM zdržovalo nejvíc. Tím začněte.
:::

S těmi pěti body na papíře má smysl se ozvat. S výběrem tarifu, licencemi i zavedením Raynetu pomůžeme: nastavení podle procesu, převod dat a zaškolení jsme dělali pro ECOTERM s.r.o. Řekneme vám, co z toho potřebujete vy a co zvládnete sami s podporou Raynetu. Co přesně děláme, najdete na stránce [implementace Raynetu](/raynet/).

Když máte CRM už teď a nefunguje, projděte stejné kroky nad tím, co máte. Často stačí přenastavit. Z čeho se skládá cena licencí, zavedení a provozu, rozebíráme v článku [Kolik stojí CRM](/blog/kolik-stoji-crm/) a co děláme u CRM na míru, je na stránce [CRM na míru](/crm/).

## Časté otázky

### Jak dlouho trvá zavedení CRM do firmy?

Samotné nastavení a převod dat bývá otázka dnů až týdnů, podle stavu dat a počtu napojených systémů. Návyky se mění měsíce. Proto zavedení hodnoťte až po třech měsících provozu.

### Proč obchodníci nepoužívají CRM?

Protože jim zápis přidává práci a nic jim nevrací. Typicky kvůli fázím, které neodpovídají jejich obchodu, příliš mnoha povinným polím, nepořádku v datech a vedení, které se dál ptá mimo CRM. Pomůže méně polí, porada vedená z CRM a automatický zápis toho, co dnes přepisují ručně.

### Má CRM smysl pro malou firmu?

Když si klienty předává víc obchodníků, obvykle ano. Historie klienta pak patří firmě. U dvou obchodníků s pár desítkami stálých klientů často stačí dobře vedená tabulka nebo nejlevnější tarif hotového CRM.

### Jak převést data z Excelu do CRM?

Nejdřív data ukliďte: sloučte duplicitní firmy, doplňte IČO a vyřaďte kontakty, se kterými roky nikdo nemluvil. Pak je nahrajte přes importní šablonu, kterou CRM nabízí. Raynet importuje přes šablony XLSX a jeden import má limit 10 000 řádků ([raynet.cz](https://raynet.cz/datovy-rejstrik/), stav k 14. 12. 2026).

### Kdo má být ve firmě zodpovědný za CRM?

Jeden jmenovaný člověk, typicky vedoucí obchodu nebo jeho asistentka. Odpovídá na otázky, hlídá pravidla a sbírá, co v systému zdržuje. Bez něj si každý obchodník vytvoří vlastní postup a data se rozejdou.

Zaujalo vás, jak zavést CRM tak, aby ho váš obchod používal? [Domluvte si telefonát](/kontakt/) a zjistěte, jak můžeme i vám pomoci šetřit čas a klidně spát.

---
title: "Automatizace zákaznické podpory: e-maily a reklamace"
description: "Kde je moje objednávka, jak vrátit zboží, co s reklamací. Co z toho vyřídí automatizace zákaznické podpory sama, co AI připraví a co patří lidem."
date: 2026-12-14
author: Tomáš Andrlík
category: Automatizace
service: pro-e-shopy
draft: true
---

Automatizace zákaznické podpory dává smysl u dotazů, které se opakují a mají jednu správnou odpověď v datech: kde je objednávka, jak vrátit zboží, v jakém stavu je reklamace. Ty se dají vyřídit samy, nebo je AI připraví a člověk jen schválí. Stížnosti, výjimky a všechno, kde se rozhoduje o penězích zákazníka, patří dál lidem.

:::kostka
- Než cokoli nastavíte, spočítejte si za jeden týden, kolik e-mailů ve schránce podpory je pořád na totéž. Bývá to víc, než čekáte.
- Dotazy roztřiďte do tří košů: vyřídí se samo, AI připraví a člověk schválí, řeší člověk.
- Odpověď na „kde je moje objednávka“ je jen tak dobrá jako napojení na e-shop, sklad a dopravce. Bez nich AI odpovídá z hlavy, a to je horší než žádná odpověď.
- Reklamace mají zákonnou lhůtu 30 dnů. Automatizace ji má hlídat, ne o reklamaci rozhodovat.
- Když zákazníkovi odpovídá AI sama, musí vědět, že komunikuje s AI.
:::

## Kolik dotazů se opakuje: spočítejte si to za jeden týden

Ve schránce podpory e-shopu se ráno sejde směs všeho. „Kde je moje zásilka?“ „Můžu změnit adresu?“ „Jak vrátím boty, jsou malé?“ „Matrace přišla poškozená.“ A mezi tím faktura od dodavatele a nabídka na reklamu.

Kdo na to odpovídá, má pocit, že píše pořád to samé. Obvykle má pravdu. Jenže kolik to přesně je, neví nikdo, protože to nikdo nepočítal. Proto začněte čárkovacím seznamem na jeden týden. Nástroj přijde na řadu potom.

:::vypocet Kolik hodin týdně stojí opakované dotazy
**Předpoklady (dosaďte svoje čísla, tyhle jsou jen příklad):**
- Do schránky podpory přijde D dotazů týdně. V příkladu 150.
- Podíl dotazů, které se opakují (stav objednávky, vrácení, změna adresy, doprava), je P. V příkladu 50 %.
- Jedna odpověď včetně dohledání objednávky v e-shopu a u dopravce trvá M minut. V příkladu 5.

**Výpočet:**
- Opakované dotazy: 150 × 0,5 = 75 týdně.
- Čas: 75 × 5 = 375 minut, tedy zhruba 6 hodin týdně.
- Za 52 týdnů: přes 320 hodin ročně na odpovědi, které se skoro neliší. To je osm pracovních týdnů jednoho člověka.

Čísla v příkladu nejsou měření ani průměr trhu. Vaše zjistíte jen tak, že si týden zapisujete každý dotaz a čas.
:::

Výsledek berte jako horní hranici toho, co jde vrátit. Ne každý opakovaný dotaz zmizí, část jen zrychlí.

## Tři koše: vyřídí se samo, AI připraví a člověk schválí, řeší člověk

Ze seznamu z prvního týdne pak roztřiďte dotazy podle jedné otázky: kolik člověka ta odpověď potřebuje?

| Koš | Typické dotazy | Co se děje | Kdo odpovídá |
|---|---|---|---|
| Vyřídí se samo | potvrzení přijetí, stav objednávky a zásilky, potvrzení přijetí reklamace, odkaz na formulář pro vrácení | odpověď vznikne z dat bez úprav | systém, člověk vidí přehled |
| AI připraví, člověk schválí | změna adresy, dotaz na dostupnost, jak vrátit zboží, doplnění dokladů k reklamaci | AI dotaz zařadí, dohledá objednávku a napíše návrh podle vašich podmínek | člověk návrh upraví nebo odešle |
| Řeší člověk | stížnost, poškozené zboží, vyřízení reklamace, kompenzace, právní výhrůžky, VIP zákazník | AI jen zařadí a přiloží historii zákazníka | člověk od začátku do konce |

Prostřední koš je ten, kde se ušetří nejvíc a riskuje nejmíň. Člověk nemusí dohledávat objednávku v e-shopu, číslo zásilky u dopravce a pasáž v obchodních podmínkách. Má je v návrhu. A přitom nic neodejde, co nikdo neviděl.

My bychom skoro vždycky začali tady. Do prvního koše bychom dali až dotazy, u kterých jste si měsíc v prostředním koši ověřili, že návrhy nikdo neopravuje. Jak podobně třídit práci v celé firmě, popisuje článek [co automatizovat ve firmě](/blog/co-automatizovat-ve-firme/). Co pro podporu e-shopu nabízíme, je na stránce [automatizace pro e-shopy](/pro-e-shopy/).

## Dotazy na stav objednávky: odpověď z dat, ne z hlavy

„Kde je moje objednávka“ je dotaz, který se v e-shopu posílajícím zboží opakuje pořád dokola. A taky ten, kde se nejsnáz udělá chyba. Odpověď totiž není v jednom systému.

Aby byla správně, musí vědět tohle:

- jestli je objednávka zaplacená a přijatá (e-shop),
- jestli je zboží skladem, nebo se na něj čeká (sklad),
- jestli už odešla a pod jakým číslem zásilky (sklad, dopravce),
- kde zásilka právě je a kdy má dorazit (dopravce),
- jestli ke stejné objednávce už neběží jiný dotaz nebo reklamace (schránka podpory).

Když AI tyhle údaje nemá, napíše obecnou zdvořilou odpověď. Nebo, horší varianta, napíše „zásilka je na cestě“ u objednávky, která ještě leží ve skladu. Zákazník napíše znovu, tentokrát naštvaně, a podpora má dvě práce místo jedné.

Proto je napojení na data důležitější než to, jak hezky odpověď zní. A je to část, kterou si e-shop sám obvykle nepostaví. Šablony a štítky zvládnete svépomocí, propojení e-shopu, skladu a dopravce je práce pro někoho, kdo to dělá. Kde se objednávky z e-shopu přepisují ručně, začněte tam. Kudy teče objednávka mezi Shoptetem, skladem a účetnictvím, rozebírá článek [jak propojit Shoptet s účetnictvím](/blog/shoptet-propojeni-s-ucetnictvim/).

:::tip Jak to má vypadat v pondělí ráno
Modelová situace. Zákazník napíše v neděli večer: „Objednával jsem ve středu, pořád nic.“ V pondělí ráno má podpora ve schránce dotaz už zařazený, u něj objednávku, informaci, že zboží odešlo v pátek, aktuální stav zásilky od dopravce a návrh odpovědi s odkazem na sledování. Člověk to přečte, klikne a jde na další. Když zásilka stojí tři dny na jednom místě, návrh to řekne a dotaz jde do koše „řeší člověk“.
:::

## Reklamace a vratky: evidence, lhůty a kdo je hlídá

U reklamací a vratek nejde jen o pohodlí. Běží zákonné lhůty a jejich zmeškání má pro e-shop důsledky.

- **Reklamace:** prodávající musí spotřebiteli při uplatnění reklamace vydat písemné potvrzení a reklamaci včetně odstranění vady vyřídit nejpozději do 30 dnů ode dne uplatnění, pokud se se spotřebitelem nedohodne na delší lhůtě. Tak to stanoví [§ 19 zákona č. 634/1992 Sb., o ochraně spotřebitele](https://www.zakonyprolidi.cz/cs/1992-634) (znění platné k 14. 12. 2026). Když lhůta marně uplyne, může zákazník podle [České obchodní inspekce](https://coi.gov.cz/faq/6_reklamace-zbozi-od-6-1-2023/) odstoupit od smlouvy nebo žádat přiměřenou slevu.
- **Vratky v zákonné lhůtě:** od smlouvy uzavřené přes internet může spotřebitel odstoupit do 14 dnů od převzetí zboží a prodávající mu musí vrátit peníze nejpozději do 14 dnů od odstoupení. S vrácením může počkat, dokud nedostane zboží nebo doklad o jeho odeslání. ČOI to [shrnuje](https://coi.gov.cz/faq/6-odstoupeni-od-smlouvy-do-14-dnu-u-zbozi/) s odkazem na § 1829, § 1831 a § 1832 občanského zákoníku.

Evidence reklamací v e-shopu přitom často vypadá jako složka v poště a tabulka, kterou vede jeden člověk. Když onemocní, nikdo neví, které reklamaci zítra končí lhůta.

Tady automatizace pomáhá nejvíc tam, kde se nic nerozhoduje. Z e-mailu se založí záznam reklamace s objednávkou a fotkami, zákazník dostane potvrzení o přijetí s datem, obsahem reklamace a požadovaným způsobem vyřízení a v evidenci běží odpočet dní. Pár dní před koncem lhůty dostane odpovědný člověk upozornění. Vedení vidí, kolik reklamací je otevřených a kolik se blíží konci.

:::pozor
- **O reklamaci rozhoduje člověk.** Uznat, zamítnout, vyměnit, vrátit peníze. AI může připravit podklady a návrh textu, ale rozhodnutí a jeho odeslání patří člověku.
- **Potvrzení musí odpovídat skutečnosti.** Automatické potvrzení o přijetí reklamace má obsahovat datum, co zákazník reklamuje a jaké vyřízení požaduje. Obecné „děkujeme za e-mail“ ho nenahradí.
- **Lhůta neběží podle toho, kdy si e-mailu někdo všimne.** Počítá se od uplatnění. Reklamace, která tři dny visí ve spamu, má o tři dny méně.
:::

## Sdílená schránka, nebo helpdesk? Kdy co stačí

Na tohle se ptá většina e-shopů dřív, než si spočítá dotazy. Přitom odpověď z nich vychází.

**Sdílená schránka stačí,** když podporu dělají jeden až dva lidé, dotazů je pár desítek denně a reklamace se dají spočítat na prstech. Pomůže pár pravidel: štítky podle typu dotazu, šablony odpovědí na nejčastější otázky a dohoda, kdo co bere. Šablony mimochodem udělají víc, než si lidé myslí. Automatické odpovědi na e-maily nemusí hned znamenat AI.

**Helpdesk pro e-shop se vyplatí,** když se lidé v podpoře střídají a potřebují vidět, kdo na co odpověděl, když chodí dotazy z víc kanálů nebo když chcete měřit, jak dlouho zákazníci čekají. Helpdesk dává každému dotazu stav a vlastníka. O vašich objednávkách ale ví jen tehdy, když je na e-shop, sklad a dopravce napojený. Některé helpdesky mají hotové napojení na e-shopové platformy, ověřte, jestli je má i ta vaše.

To je podstatné. Ani nejlepší helpdesk nepomůže, když u každého dotazu musí člověk ručně otevřít e-shop a stránku dopravce. Napojení na objednávky, sklad a dopravu dělá z helpdesku nástroj, který šetří čas. Bez něj je to jen hezčí schránka.

## Co AI v podpoře dělat nemá

AI v zákaznické podpoře dobře třídí, dohledává a píše návrhy. Pár věcí ale dělat nemá, i kdyby to technicky šlo.

- **Slibovat, co nestojí v podmínkách.** Slevu, dodání do pátku, výjimku z lhůty. Zákazník si odpověď uloží a bude ji brát jako slib firmy.
- **Rozhodovat o penězích.** Vrácení peněz, kompenzace, uznání reklamace.
- **Odpovídat naštvanému zákazníkovi sama.** Jedna špatně trefená věta a zákazník je pryč.
- **Odpovídat, když nemá data.** Když AI objednávku nenajde, předá dotaz člověku.
- **Tvářit se jako člověk.** Systém AI, který se zákazníkem komunikuje přímo, musí být podle čl. 50 [nařízení EU 2024/1689 (AI Act)](https://eur-lex.europa.eu/eli/reg/2024/1689/oj?locale=cs) nastavený tak, aby zákazník věděl, že komunikuje s AI, pokud to není zřejmé. Povinnost platí od 2. 8. 2026.

:::tip Z praxe
Ve vlastní firmě denně používáme firemního asistenta, který zná naše dokumenty a postupy. Nové znalosti si navrhuje sám, ale do paměti je pustí až člověk. Stejné pravidlo doporučujeme pro podporu: když někdo opraví návrh odpovědi, oprava se do podkladů dostane až po schválení. Jinak se jedna špatná oprava začne opakovat ve všech dalších odpovědích.

Pro e-shop s matracemi jsme zase postavili produktového poradce. Z 34 matrací a 21 řad polštářů doporučí zákazníkovi kombinaci.
:::

Chat na webu je jiná kapitola: zákazník čeká odpověď hned a člověk mezi tím nestojí. Co tam AI zvládne a kde škodí, rozebírá článek [AI chatbot na web](/blog/ai-chatbot-na-web/). Asistenty pro podporu i pro tým popisujeme na stránce [AI asistenti](/ai-asistenti/).

## Jak poznat, že to funguje

Po prvním měsíci se nedívejte na to, kolik dotazů „vyřešila AI“. To číslo se dá nafouknout. Sledujte tohle:

- kolik návrhů odešlo beze změny a kolik lidé přepisovali,
- kolik zákazníků po odpovědi napsalo znovu ke stejné objednávce,
- jak dlouho čeká zákazník na první odpověď,
- kolik reklamací se vyřídilo až v posledních pěti dnech lhůty,
- kolik hodin týdně podpora stráví ve schránce, změřeno stejně jako v prvním týdnu.

Když se lidé u nějakého typu dotazu pořád opravují, nepatří do prostředního koše. Vraťte ho lidem a podívejte se, co chybí v podkladech nebo v datech. Kolik stojí AI asistent, který odpovídá zákazníkům, a z čeho se cena skládá, rozebírá článek [kolik stojí AI chatbot](/blog/kolik-stoji-ai-chatbot/).

## Co s tím udělat jako první

Tohle zvládnete sami za jeden až dva týdny:

:::kroky
1. Týden zapisujte každý dotaz ve schránce podpory: o co šlo, kolik minut trvala odpověď a kolik systémů jste museli otevřít.
2. Seřaďte dotazy podle četnosti a každý typ zařaďte do jednoho ze tří košů.
3. U pěti nejčastějších typů sepište vzorovou odpověď a to, odkud bere data (e-shop, sklad, dopravce, obchodní podmínky).
4. Projděte, jak dnes evidujete reklamace a kdo hlídá 30denní lhůtu. Když je odpověď „jeden člověk v hlavě“, začněte tím.
5. Sepište, co podpora nesmí slíbit bez souhlasu vedení: slevy, termíny, výjimky.
:::

S takovým seznamem je hned vidět, kde se vyplatí automatizace a kde stačí šablony ve sdílené schránce. Další nápady, co jde v e-shopu a back-office převést na systém, najdete v našem [katalogu automatizací](/katalog/). A když budete chtít seznam projít s námi, ozvěte se přes stránku [automatizace e-shopu](/pro-e-shopy/).

## Časté otázky

### Jak automatizovat zákaznickou podporu e-shopu?

Začněte tím, že si týden počítáte dotazy a roztřídíte je podle toho, kolik člověka potřebují. Opakované dotazy na stav objednávky a vrácení zboží můžou vyřizovat šablony a AI napojená na objednávky. Stížnosti a rozhodnutí o reklamacích zůstávají lidem.

### Může AI odpovídat na e-maily zákazníků sama?

Může, ale doporučujeme to jen u dotazů, kde odpověď vychází čistě z dat, třeba potvrzení přijetí nebo stav zásilky. Ostatní odpovědi má AI připravit a člověk je schválit. Když zákazník komunikuje přímo s AI, musí to vědět.

### Jak rychle musí e-shop vyřídit reklamaci?

Reklamaci včetně odstranění vady musí prodávající vyřídit a spotřebitele informovat nejpozději do 30 dnů ode dne uplatnění, pokud se nedohodnou na delší lhůtě. Při uplatnění reklamace musí vydat písemné potvrzení. Upravuje to § 19 zákona o ochraně spotřebitele.

### Potřebuje malý e-shop helpdesk?

Většinou ne. Když podporu dělají jeden až dva lidé a dotazů je pár desítek denně, stačí sdílená schránka se štítky a šablonami. Helpdesk se vyplatí, když se lidé v podpoře střídají, dotazy chodí z víc kanálů nebo chcete měřit dobu odpovědi.

### Jak odpovídat na dotazy „kde je moje objednávka“ automaticky?

Odpověď musí vycházet ze stavu objednávky v e-shopu, ze skladu a ze sledování zásilky u dopravce. Když tyto údaje propojené nejsou, automatická odpověď bude obecná nebo chybná. Proto se nejdřív napojují data a teprve potom se nastavují odpovědi.

Zaujalo vás, které dotazy vašich zákazníků by se mohly vyřizovat samy? [Domluvte si telefonát](/kontakt/) a zjistěte, jak můžeme i vám pomoci šetřit čas a klidně spát.

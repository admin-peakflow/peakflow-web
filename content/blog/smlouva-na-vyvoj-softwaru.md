---
title: "Smlouva o dílo na software: co v ní má být, než podepíšete"
description: "Smlouva o dílo na software očima objednatele: osm věcí, které v ní musí být. Akceptace, změny a cena, záruka, práva ke kódu, data a ukončení."
date: 2026-12-14
author: Tomáš Andrlík
category: ERP a propojení systémů
service: erp
draft: true
---

Smlouva o dílo na software (často se jmenuje smlouva na vývoj softwaru nebo smlouva o vývoji aplikace) má objednateli dát odpověď na osm otázek: co přesně se dodává, po jakých etapách, podle čeho se pozná, že je to hotové, kolik to stojí a co se stane se změnami, kdo opravuje chyby, komu patří kód a data a co dostanete do ruky, když spolupráce skončí. Kde smlouva mlčí, rozhoduje zákon, a ten byl psaný spíš pro opravu střechy než pro informační systém. Tenhle článek není vzor ani právní rada. Je to mapa, podle které smlouvu přečtete dřív, než ji dáte právníkovi.

:::kostka
- Vzor smlouvy o dílo z internetu neřeší, co je u softwaru nejdůležitější: akceptaci, změny zadání, licenci ke kódu a vrácení dat.
- Vadou díla je podle zákona to, co neodpovídá smlouvě. Když smlouva popisuje výsledek vágně, vágní je i vaše právo na opravu.
- U každé etapy chtějte seznam situací, které musí projít, a lhůtu, do kdy je vyzkoušíte.
- Cena: rozhodněte, kdo nese riziko, a sepište, jak se objednává a naceňuje změna.
- Platí to i pro smlouvy s námi. Před podpisem dejte smlouvu přečíst advokátovi.
:::

## Proč vzor z internetu na software nestačí

Smlouvu o dílo upravuje občanský zákoník od [§ 2586](https://www.zakonyprolidi.cz/cs/2012-89#p2586): zhotovitel provede dílo na svůj náklad a nebezpečí, objednatel ho převezme a zaplatí cenu. To sedí na software stejně jako na novou fasádu. Rozdíl je v tom, co zákon za vás nedořeší.

Fasáda se dá změřit metrem. U softwaru se na začátku málokdy ví všechno, zadání se během vývoje upřesňuje a „hotové“ si každá strana představí jinak. K tomu přibývají věci, které stavební vzor vůbec nezná: autorské právo ke kódu, data vaší firmy, přístupy k serverům a provoz po předání.

Obecný vzor tak typicky obsahuje předmět „dodávka informačního systému dle nabídky“, termín a cenu. O licenci, akceptaci a ukončení nic. Spor pak vzniká právě v místech, kde vzor mlčí.

Pokud teprve vybíráte, s kým systém stavět, začněte článkem [Jak vybrat dodavatele softwaru](/blog/jak-vybrat-dodavatele-softwaru/). Tady už jde o smlouvu samotnou. A pokud ji máte na stole od nás, čtěte ji stejně přísně.

## Předmět díla, etapy a termíny

### Co přesně se dodává

Podle [§ 2615](https://www.zakonyprolidi.cz/cs/2012-89#p2615) má dílo vadu, „neodpovídá-li smlouvě“. Co ve smlouvě nestojí, to po předání těžko budete reklamovat. Proto je příloha se zadáním nejdůležitější částí celé smlouvy.

Předmět díla nemá být jedna věta s odkazem na nabídku. Dobrá příloha se zadáním popisuje:

- **Co má systém ve firmě umět,** popsané situacemi: „technik zavře zakázku v mobilu a kancelář do druhého dne vystaví fakturu“.
- **S čím se propojí** (účetnictví, e-shop, [CRM](/crm/)) a kdo za druhou stranu propojení odpovídá.
- **Co do díla nepatří.** Třeba převod historických dat, školení nebo provoz. Jinak se o tom budete přít jako o vícepráci.
- **Pro koho to je.** Kolik uživatelů, kancelář, nebo i lidé v terénu na telefonu.

### Etapy a termíny

Jeden termín za rok je pro objednatele nejhorší varianta. Chtějte dílo rozdělené na etapy, z nichž každá má vlastní výsledek, který jde vyzkoušet na skutečné práci. Zákon s tím počítá: když se dílo předává po částech, vzniká i právo na zaplacení po částech ([§ 2610](https://www.zakonyprolidi.cz/cs/2012-89#p2610)).

U termínů hlídejte, co musíte dodat vy (podklady, přístupy, lidi na testování) a o kolik se termín posune, když to nedodáte včas. A podívejte se, co smlouva říká o zpoždění dodavatele. Bez smluvní pokuty budete u zpoždění vymáhat náhradu škody a tu musíte prokázat. Smluvní pokutu můžete chtít bez ohledu na to, jestli vám škoda vznikla ([§ 2048](https://www.zakonyprolidi.cz/cs/2012-89#p2048)).

:::tip Z praxe
Systém pro montážní firmu stavíme po etapách. První etapa převezme to, co firma dosud dělala v jiném programu, další přidávají, co tam dnes nemá. Co má v každé etapě fungovat, sepisujeme s firmou předem, a podle toho se etapa předává.
:::

## Akceptace: kdy je dílo předané

Podle zákona je dílo provedené, „je-li dokončeno a předáno“ ([§ 2604](https://www.zakonyprolidi.cz/cs/2012-89#p2604)). Dokončené je, když se předvede „jeho způsobilost sloužit svému účelu“ ([§ 2605](https://www.zakonyprolidi.cz/cs/2012-89#p2605)), a objednatel ho převezme s výhradami nebo bez nich. Jak se ta způsobilost u softwaru předvádí, už zákon neříká. To musí říct smlouva.

Do akceptace patří:

- **Seznam akceptačních scénářů** pro každou etapu. Ne „systém funguje“, ale „zakázka projde od poptávky po fakturu bez přepisování“.
- **Na jakých datech se testuje.** Vymyšlená data nestačí, chcete zkoušku na vašich.
- **Lhůta na vyzkoušení** a co se stane, když ji nestihnete. Pozor na ustanovení, že dílo je převzaté, pokud v krátké lhůtě (třeba do pěti dnů) nevznesete výhrady.
- **Co je drobná vada,** se kterou převezmete, a co je vada, kvůli které nepřevezmete.

My to máme nastavené tak, že hotovo znamená důkaz. Co má fungovat, sepíšeme s klientem předem, každé řešení má automatickou kontrolu a dokud neprojde, nepředáváme.

## Cena: pevná, hodinová, etapová a co se změnami

Zákon nechce po stranách, aby cenu znaly do koruny. Stačí, když je ujednaný způsob jejího určení nebo je aspoň odhadnutá ([§ 2586 odst. 2](https://www.zakonyprolidi.cz/cs/2012-89#p2586)). Právě odhad je u softwaru častý a pro objednatele nejméně čitelný.

| Model | Co říká smlouva | Kdo nese riziko | Na co si dát pozor |
|---|---|---|---|
| Pevná cena | Jedna částka za dílo podle zadání | Dodavatel, dokud se nemění zadání | Co je změna zadání a jak se naceňuje |
| Hodinová sazba | Platíte odpracované hodiny | Vy | Strop, průběžný výkaz, kdo schvaluje překročení |
| Cena po etapách | Každá etapa má cenu a výsledek | Sdílené, po kusech | Smíte po etapě skončit i s tím, co je hotové? |
| Cena podle rozpočtu | Rozpočet je součástí smlouvy | Dodavatel, pokud rozpočet nemá výhradu. S výhradou vy. | Stojí u rozpočtu, že je nezávazný nebo neúplný? Pak smí cena růst. |

U pevné ceny platí [§ 2620](https://www.zakonyprolidi.cz/cs/2012-89#p2620): ani jedna strana nemůže chtít jinou cenu jen proto, že dílo dalo víc nebo méně práce. Výjimkou je zcela mimořádná a nepředvídatelná změna okolností, která dokončení díla podstatně ztíží. Pak může soud rozhodnout o zvýšení ceny nebo o zrušení smlouvy, pokud na sebe některá ze stran to riziko nepřevzala. Když je rozpočet daný s výhradou, že je nezávazný nebo neúplný, smí dodavatel za zákonných podmínek chtít zvýšení. Pokud chce o víc než 10 %, můžete od smlouvy bez zbytečného odkladu odstoupit ([§ 2622](https://www.zakonyprolidi.cz/cs/2012-89#p2622)). Zaplatíte ale tu část, která už je hotová.

### Změnové řízení: jak se objednává změna

U softwaru se zadání mění vždycky. Firma během vývoje zjistí, co vlastně potřebuje, a to je v pořádku. Problém je, když smlouva neříká, jak se změna objedná. Pak vznikají vícepráce, o kterých se dozvíte až z faktury.

Změnové řízení ve smlouvě má říct, kdo může změnu za objednatele schválit, že dodavatel před začátkem práce písemně uvede dopad na cenu a termín, a že bez vašeho schválení se nic navíc nefakturuje. Stačí na to pár odstavců.

Konkrétní částky tu nenajdete. Na čem stojí cena systému na míru, rozebíráme v článku [Kolik stojí ERP na míru](/blog/kolik-stoji-erp-na-miru/).

## Po předání: záruka, práva ke kódu a ukončení

### Záruka na software, vady a podpora

Zákonná práva z vadného plnění máte i bez záruky. Mají ale dvě lhůty. Zjevné vady musíte vytknout při převzetí. Kdo převezme dílo bez výhrad, tomu soud právo ze zjevné vady nepřizná, pokud dodavatel namítne opožděnost ([§ 2605 odst. 2](https://www.zakonyprolidi.cz/cs/2012-89#p2605)). Skryté vady oznamte bez zbytečného odkladu poté, co na ně přijdete, nejpozději do dvou let od předání díla ([§ 2618](https://www.zakonyprolidi.cz/cs/2012-89#p2618)). Když dodavatel dá záruku za jakost, záruční doba běží od předání díla ([§ 2619](https://www.zakonyprolidi.cz/cs/2012-89#p2619)).

Záruka na software ale neřeší všechno. Chyba je oprava zdarma. Změna zákona, nová verze účetního programu nebo nový požadavek je placená práce. Proto chtějte vedle záruky i podporu: jak se chyba hlásí, do kdy dodavatel zareaguje a do kdy ji opraví. A kolik stojí provoz a úpravy po skončení záruky.

### Práva ke kódu a k datům

Počítačový program je chráněný jako dílo literární ([§ 65 autorského zákona](https://www.zakonyprolidi.cz/cs/2000-121#p65)). Když si program objednáte přímo u člověka, který ho napíše, zákon vás staví do role zaměstnavatele a majetková práva vykonáváte vy, pokud si nesjednáte něco jiného ([§ 58 odst. 7](https://www.zakonyprolidi.cz/cs/2000-121#p58)). Jenže systém si většinou objednáváte u firmy. Kód píší její zaměstnanci a subdodavatelé, část tvoří hotové knihovny, a k práci svých zaměstnanců vykonává práva dodavatel jako jejich zaměstnavatel ([§ 58 odst. 1](https://www.zakonyprolidi.cz/cs/2000-121#p58)). Na zákon se proto nespoléhejte a mějte licenci ve smlouvě výslovně.

Když rozsah licence nesjednáte, má se podle [§ 2376 odst. 2 občanského zákoníku](https://www.zakonyprolidi.cz/cs/2012-89#p2376) za to, že platí jen v rozsahu nutném k dosažení účelu smlouvy. To je málo, když chcete systém jednou dát upravit někomu jinému. Výhradní licence navíc vyžaduje písemnou formu ([§ 2358](https://www.zakonyprolidi.cz/cs/2012-89#p2358)).

Pokud dodavatel zpracovává osobní údaje vašich zákazníků nebo zaměstnanců, patří ke smlouvě i zpracovatelská smlouva podle [čl. 28 GDPR](https://eur-lex.europa.eu/legal-content/CS/TXT/?uri=CELEX:32016R0679).

### Ukončení spolupráce: co dostanete do ruky

Tuhle část čte při podpisu málokdo. Přitom se podle ní řídí, jestli po rozchodu s dodavatelem budete mít funkční systém, nebo jen fakturu. Smlouva má říct, co dostanete a do kdy:

- **Zdrojový kód** v aktuální verzi, ideálně s průběžným přístupem, ne až „při ukončení“.
- **Data** v čitelné podobě, se kterou jde dál pracovat. PDF sestavy nestačí.
- **Přístupy** k serverům, doménám a účtům. Nejlépe když jsou od začátku na vaši firmu.
- **Dokumentaci** a součinnost při převzetí jiným dodavatelem, i kdyby byla placená.
- **Co se stane s rozpracovanou etapou** a jak se zaplatí.

U nás kód, data i přístupy zůstávají u klienta. Jak to vypadá v praxi, popisujeme na stránce [ERP a systémy na míru](/erp/).

## Co dát zkontrolovat právníkovi

Smlouvu si přečtěte sami, podle téhle mapy si poznamenejte, co v ní chybí, a teprve pak ji pošlete advokátovi. Jeho čas pak jde na to podstatné.

:::pozor
- **Odkaz na nabídku místo zadání.** Nabídka bývá obecná a vady se posuzují podle smlouvy.
- **Fikce převzetí.** Dílo se považuje za převzaté, když v krátké lhůtě nic nenamítnete.
- **Licence „k užívání“ bez dalšího.** Bez práva upravovat kód a dát ho upravit jinému.
- **Omezení odpovědnosti** na zlomek ceny, často schované v obchodních podmínkách.
- **Data a přístupy u dodavatele** bez povinnosti je při ukončení předat.
- **Automatické prodloužení podpory** s dlouhou výpovědní lhůtou. Na co si dát pozor, popisujeme v článku o [automatickém prodloužení smluv](/blog/automaticke-prodlouzeni-smlouvy-lhuty/).
:::

Totéž platí pro smlouvu s námi. Když vám bude cokoli z ní nejasné, chceme, abyste se zeptali dřív, než podepíšete. Jak etapy, předání a práva ke kódu nastavujeme my, vám projdeme [po telefonu](/kontakt/) ještě před nabídkou.

## Co s tím udělat jako první

:::kroky
1. Vezměte smlouvu nebo nabídku, kterou máte na stole, a u každé z osmi oblastí v článku si poznamenejte, kde ji ve smlouvě najdete.
2. Sepište pro první etapu tři až pět situací, které musí fungovat, než ji převezmete.
3. Rozhodněte, kdo u vás smí schvalovat změny zadání a do jaké částky.
4. Zjistěte, na čí jméno budou servery, domény a účty, a chtějte to mít ve smlouvě.
5. Smlouvu s poznámkami pošlete advokátovi. Hlavně části o licenci, akceptaci, odpovědnosti a ukončení.
:::

## Časté otázky

### Co má obsahovat smlouva o dílo na software?

Popis výsledku a etap, akceptační scénáře a lhůty, cenu a způsob platby, změnové řízení, záruku a podporu, licenci ke kódu, vrácení dat a přístupů, zpracovatelskou smlouvu u osobních údajů a postup při ukončení. Znění nechte zkontrolovat advokátovi.

### Je smlouva na vývoj softwaru smlouva o dílo?

Většinou ano. Když dodavatel slibuje hotový výsledek (systém, aplikaci, propojení), jde o smlouvu o dílo podle § 2586 občanského zákoníku, i když se jmenuje smlouva na vývoj softwaru nebo smlouva o vývoji aplikace. Když slibuje jen práci svých lidí placenou od hodiny, jde spíš o poskytování služeb a pravidla o předání a vadách díla se na ni nemusí vztahovat. Co z toho máte na stole, vám řekne advokát.

### Je lepší pevná cena, nebo hodinová sazba za vývoj?

Pevná cena přenáší riziko na dodavatele, ale jen dokud se nemění zadání. Hodinová sazba nechává riziko na vás. Pro první systém je pro objednatele obvykle nejbezpečnější cena po etapách s jasným výsledkem každé z nich a s možností po etapě skončit.

### Jak dlouhá je záruka na software?

Zákon pevnou záruční dobu u díla nestanoví. Pokud ji dodavatel dá, běží od předání díla (§ 2619 občanského zákoníku). Nezávisle na záruce platí, že zjevné vady vytýkáte při převzetí a skryté bez zbytečného odkladu po zjištění, nejpozději do dvou let od předání díla (§ 2605 a § 2618).

### Komu patří software vytvořený na zakázku?

Záleží na smlouvě. Podle zákona vykonává majetková práva objednatel tehdy, když program objednal přímo u autora (§ 58 odst. 7 autorského zákona). U firmy píší kód její zaměstnanci a subdodavatelé a práva k práci zaměstnanců vykonává dodavatel. Rozhoduje proto, co stojí ve smlouvě: rozsah licence, právo kód upravovat a dát upravit jinému a jeho předání.

Zaujalo vás, jak nastavujeme etapy, předání a práva ke kódu u systémů na míru? [Domluvte si telefonát](/kontakt/) a zjistěte, jak můžeme i vám pomoci šetřit čas a klidně spát.

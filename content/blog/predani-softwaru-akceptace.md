---
title: "Akceptace softwaru: co otestovat, než podepíšete protokol"
description: "Jak převzít software na míru: kdo testuje a podle čeho, co do akceptačního protokolu, jak dlouhý má být zkušební provoz a co hlídat v servisní smlouvě."
date: 2026-12-14
author: Tomáš Andrlík
category: ERP a propojení systémů
service: erp
draft: true
---

Akceptace softwaru je převzetí systému objednatelem: otestujete, že dělá, co má, a podepíšete akceptační protokol. Dobře dopadne, když máte předem sepsané, podle čeho se testuje, když testují lidé, kteří se systémem budou pracovat, a když výsledky porovnáte s tím, co ve firmě funguje dnes. Po podpisu protokolu přichází zkušební provoz a servisní smlouva, které rozhodnou, jestli se chyby opraví rychle, nebo se o ně budete přetahovat.

:::kostka
- Předání má několik kroků: testy, kontrola dat, souběh, protokol a zkušební provoz. Podpisem protokolu nekončí.
- Akceptační kritéria sepište před vývojem jako konkrétní situace z vaší práce.
- Testují budoucí uživatelé na vašich skutečných datech. Úspěšné předvedení na vzorových datech nic nedokazuje.
- V protokolu má být, co prošlo, co neprošlo, seznam vad s termíny oprav a kdo za koho podepsal.
- Před předáním mějte sjednané reakční doby na opravy a ověřte, že přístupy k systému máte vy, ne jen dodavatel.
:::

## Předání je proces, ne podpis

Občanský zákoník říká jednoduše, že dílo je provedeno, „je-li dokončeno a předáno“ ([§ 2604](https://www.zakonyprolidi.cz/cs/2012-89#p2604)). Dokončené je, když se předvede, že je způsobilé sloužit svému účelu. Objednatel ho pak převezme s výhradami, nebo bez nich ([§ 2605](https://www.zakonyprolidi.cz/cs/2012-89#p2605)). Jak se ta způsobilost u informačního systému předvádí, zákon neříká. To musíte mít domluvené s dodavatelem.

V praxi má předání systému na míru zhruba tyhle fáze: akceptační testy, převod dat a jejich kontrola, souběh se starým řešením, podpis akceptačního protokolu, zkušební provoz a nakonec běžný provoz s podporou. Kdo některou fázi přeskočí, obvykle ji absolvuje později a dráž. Třeba v den, kdy se poprvé nevystaví faktury za celý měsíc.

Jak předání vypadá u systémů, které stavíme my, popisujeme na stránce [ERP na míru](/erp/) v kroku Předání s důkazem. Zákon je tu jen výchozí stav a smlouva ho může upravit. Konkrétní znění dejte přečíst právníkovi.

## Akceptační kritéria: sepište je před začátkem, ne na konci

Nejčastější spor při předání zní „tohle jsme přece chtěli“ proti „tohle v zadání nebylo“. Dílo má podle zákona vadu, „neodpovídá-li smlouvě“ ([§ 2615](https://www.zakonyprolidi.cz/cs/2012-89#p2615)). Co ve smlouvě a v zadání nestojí, těžko budete po předání reklamovat. Proto se akceptační kritéria píšou na začátku.

Dobré kritérium je situace z vaší práce s jasným výsledkem:

- technik v mobilu uzavře zakázku a kancelář do druhého dne vystaví fakturu bez přepisování,
- měsíční report pro poradu vyjde na stejná čísla jako dnes z Excelu,
- dobropis k faktuře z minulého měsíce se správně promítne do účetnictví,
- obchodník najde klienta i s historií, kterou měl ve starém systému.

Špatné kritérium je „systém je intuitivní“ nebo „funguje fakturace“. Neví se, kdo a jak to posoudí.

Pište i výjimky. Zakázka se slevou na položku, faktura rozdělená na dvě střediska, zákazník, který je v evidenci dvakrát. Kvůli výjimkám dnes někdo něco dělá ručně, a právě ony se při předvádění nikdy neukážou samy. Co má o akceptaci říkat smlouva, rozebíráme v článku [Smlouva o dílo na software](/blog/smlouva-na-vyvoj-softwaru/).

:::tip Jak to děláme my
U nás platí „hotovo = důkaz“. Co má fungovat, sepíšeme s vámi předem, každé řešení má automatickou kontrolu a dokud neprojde, nepředáváme. Systém pro montážní firmu takhle stavíme po etapách: co má v každé etapě fungovat, je sepsané dopředu a podle toho se etapa předává.
:::

## Kdo testuje: lidé, kteří budou systém používat

Akceptační testy nedělá dodavatel. Ten si systém otestoval sám a jeho testy ukazují, že program dělá to, co si pod zadáním představil on. Vy potřebujete vědět, jestli to sedí na vaši práci.

Testovat mají lidé, kteří se systémem budou denně pracovat: fakturantka, dispečer, vedoucí skladu, dva obchodníci. Ne jen jednatel, který systém objednal. Uživatel brzy narazí na věci, které na poradě nikoho nenapadly. Že se číslo zakázky nedá zkopírovat. Že ve skladu nemají při příjmu zboží ruce volné na myš.

Počítejte s tím, že testování zabere lidem čas a ten musí mít vyhrazený. Domluvte dopředu, kdo testuje, kolik hodin týdně a kdo nakonec řekne „ano, převezmeme“. Má to být jeden konkrétní člověk se jménem.

:::pozor
Lhůtu na otestování si nechte tak dlouhou, aby se do ní vešla aspoň jedna měsíční uzávěrka. Některé smlouvy obsahují ustanovení, že dílo je převzaté, pokud do pár dní nevznesete výhrady. Když lidé zrovna uzavírají měsíc, nestihnou to a systém máte převzatý bez jediného testu.
:::

## Souběh se starým systémem a kontrola dat proti zdroji

Nejlepší měřítko správnosti nového systému je to, co ve firmě dnes funguje a čemu lidé věří. Proto se vyplatí nechat starý a nový systém chvíli běžet vedle sebe a porovnávat výstupy.

Jak moc na tom záleží, ukázal případ Anthropicu, firmy za AI Claude. Dubnová verze jeho přepsaného hlavního systému prošla podle [jejich zprávy](https://www.anthropic.com/research/migrating-api-to-rust) zhruba 98 % automatických testů. Na skutečném provozu ale dávala stejný výsledek jako starý systém jen asi u čtvrtiny porovnávaných požadavků. Jádro měl Claude v první verzi za týden, ověřování na provozu trvalo od dubna do září 2026. Podrobně o tom píšeme v článku [Přechod na nový systém s AI: kód je rychlý, ověření ne](/blog/ai-prepsala-system-rozhodlo-overeni/).

Ve firmě porovnáváte třeba tohle:

| Co porovnat | S čím | Kdy |
|---|---|---|
| Počet a stav otevřených zakázek | výpis ze starého systému ke stejnému dni | hned po převodu dat |
| Faktury za uzavřený měsíc | vystavené faktury, na korunu | po prvním uzavření měsíce |
| Stavy skladu | poslední inventura nebo výpis | po převodu a po měsíci |
| Report pro vedení | stejný report z dnešního Excelu | při každém souběžném měsíci |
| Historie klientů | karty pár vybraných klientů | při převodu dat |

Když čísla nesedí, buď je chyba v novém systému, nebo se ukáže, že starý počítal jinak, než si všichni mysleli. Obojí je lepší zjistit před vypnutím starého řešení. Podobný postup platí i u účetnictví, viz [přechod na jiný účetní program](/blog/prechod-na-jiny-ucetni-program/).

Souběh stojí dvojí práci, protože lidé zapisují do dvou systémů. U malé aplikace pro pár lidí proto stačí stránka scénářů a jejich poctivé otestování. Celý měsíc vedle sebe si nechte pro systém, ze kterého se fakturuje nebo vede sklad.

:::tip Z praxe
U firmy s montážemi a odečty převádíme data ze starého systému jedna ku jedné. Převod budeme kontrolovat proti starému systému, ne jen testy. Starý systém se přestane používat, až firma na vlastních záznamech uvidí, že je všechno na svém místě.
:::

## Co patří do akceptačního protokolu

Akceptační protokol je dokument, kterým systém nebo etapu převezmete. Bude se z něj vycházet při každém pozdějším sporu o vady, takže stojí za to, aby byl konkrétní. Pozor na jednu věc: když převezmete dílo bez výhrad, soud vám nepřizná právo ze zjevné vady, kterou jste při převzetí mohli vidět, pokud dodavatel namítne, že jste ji nevytkli včas ([§ 2605 odst. 2](https://www.zakonyprolidi.cz/cs/2012-89#p2605)).

Do protokolu patří:

- **Co se předává:** systém, etapa nebo modul, verze a datum.
- **Výsledek každého akceptačního scénáře:** prošel, neprošel, prošel s výhradou.
- **Seznam vad** s popisem, závažností a termínem opravy.
- **Na jakých datech se testovalo** a kdo testoval.
- **Rozhodnutí:** převzato bez výhrad, převzato s výhradami, nebo nepřevzato.
- **Co jste dostali do ruky:** přístupy, dokumentace, návod pro uživatele, kontakt na podporu.
- **Podpisy** lidí, kteří k tomu mají oprávnění za obě strany.

Drobné vady, které nebrání práci, nejsou podle zákona důvodem dílo odmítnout. Převezmete ho s výhradami a do protokolu zapíšete termín opravy, pokud smlouva neurčí jinak. Vada, kvůli které nejde fakturovat nebo nesedí sklad, je důvod systém nepřevzít. Kde je hranice, je dobré mít ve smlouvě předem.

## Zkušební provoz a vady: co je vada a co nový požadavek

Zkušební provoz je období po převzetí, kdy se systém používá naostro, ale se zvýšenou pozorností a rychlejší reakcí dodavatele. Pevnou délku pro něj zákon nestanoví. Rozumné minimum je jedno celé období, které má pro firmu význam, typicky uzavření měsíce. U systémů s čtvrtletní nebo sezónní agendou déle. Zkušební provoz skončí, až jsou vyřešené vady, které brání práci.

V tomhle období přijde nejvíc hlášení a s nimi nejčastější spor: je to vada, nebo nový požadavek?

| Typ | Příklad | Kdo platí |
|---|---|---|
| Vada | faktura má špatné DPH, i když zadání říká správně | dodavatel opravuje v rámci díla |
| Vada z nejasného zadání | zadání neříká, jak řešit dobropisy, a systém je neumí | dohoda, podle toho, co šlo ze zadání čekat |
| Nový požadavek | „chtěli bychom ještě export pro banku“ | objednatel, přes změnové řízení |
| Změna okolí | nová verze účetního programu, změna zákona | podle servisní smlouvy |

Skryté vady, na které přijdete až v provozu, oznamte bez zbytečného odkladu poté, co jste je zjistili nebo zjistit měli, nejpozději do dvou let od předání díla ([§ 2618](https://www.zakonyprolidi.cz/cs/2012-89#p2618)). Smlouva může lhůty i postup upravit jinak, proto si je v ní najděte dřív, než budete něco reklamovat. Hlaste je písemně a s příkladem: kdy, u jakého záznamu, co jste čekali a co systém udělal. Hlášení „nefunguje to“ se dlouho dohledává, hlášení s číslem zakázky jde opravit rovnou.

## Po předání: servisní smlouva, reakční doby a kdo má přístupy

Odpovědnost dodavatele za vady, případně záruka, pokud ji máte ve smlouvě, řeší jen vady. Neřeší provoz, zálohy, aktualizace ani to, kdo vám odpoví, když v pondělí ráno systém nejde. To má řešit servisní smlouva na software, v jejímž rámci se domlouvá i SLA podpory, tedy sjednaná úroveň služby.

V servisní smlouvě hledejte:

- **Kategorie závažnosti.** Co je havárie (nejde fakturovat, nikdo se nepřihlásí), co je vážná chyba a co drobnost.
- **Reakční dobu a dobu opravy** pro každou kategorii zvlášť. Reakce do hodiny je k ničemu, když oprava trvá týden.
- **Kdy podpora platí.** Pracovní dny, nebo i víkend, když fakturujete o víkendu.
- **Jak se chyba hlásí** a kde vidíte její stav.
- **Zálohy a obnova.** Jak často, kde jsou a kdy naposledy někdo zkusil data opravdu obnovit.
- **Co je v ceně podpory** a co je placená úprava.
- **Výpovědní lhůtu.** U automatického prodlužování si přečtěte článek o [lhůtách u prodlužovaných smluv](/blog/automaticke-prodlouzeni-smlouvy-lhuty/).

Stejně důležité jsou přístupy. Při předání si ověřte, že účty k serverům, doméně, databázi a zdrojovému kódu jsou na vaši firmu a máte k nim administrátorský přístup. Kdyby se s dodavatelem cokoli stalo, musí systém převzít někdo jiný. Komu podle smlouvy patří kód a co si pohlídat, rozebíráme v článku [Vlastnictví zdrojového kódu](/blog/komu-patri-zdrojovy-kod/). U nás kód, data i přístupy zůstávají u klienta. Totéž platí pro [aplikace na míru](/aplikace-na-miru/). Na co se ptát už při výběru, popisuje článek [Jak vybrat dodavatele softwaru](/blog/jak-vybrat-dodavatele-softwaru/).

:::pozor
Kdo při předání nedostane přístupy, často je už nedostane. Po zaplacení poslední faktury má dodavatel nejmenší motivaci je hledat. Dejte je do protokolu jako podmínku převzetí.
:::

## Co s tím udělat jako první

:::kroky
1. Sepište 5–10 situací z vaší práce, které musí nový systém zvládnout, včetně výjimek, kvůli kterým dnes někdo něco dělá ručně.
2. Uložte si výstupy ze starého systému za jeden uzavřený měsíc: faktury, report, seznam otevřených zakázek. To bude váš vzor pro porovnání.
3. Určete testery z řad budoucích uživatelů a jednoho člověka, který za firmu podepíše převzetí. Vyhraďte jim na testování čas.
4. Ve smlouvě nebo nabídce najděte lhůtu na otestování, délku zkušebního provozu a reakční doby. Co chybí, doplňte před podpisem.
5. Sepište seznam přístupů, které chcete mít na svou firmu, a dejte ho do protokolu jako podmínku převzetí.
:::

Pokud systém teprve plánujete, podívejte se na stránku [ERP na míru](/erp/), kde je popsané, jak u nás spolupráce probíhá od zadání po předání. A jestli chcete vidět, jak vypadá sepsaná etapa a co při předání dostanete do ruky, [zavolejte nám](/kontakt/).

## Časté otázky

### Co je akceptace softwaru?

Akceptace je převzetí systému nebo jeho etapy objednatelem. Předchází jí akceptační testy podle kritérií sepsaných na začátku a končí podpisem akceptačního protokolu, ve kterém je, co prošlo, jaké vady zůstaly a do kdy se opraví.

### Co má obsahovat akceptační protokol k softwaru?

Předmět a verzi předávaného systému, výsledek každého akceptačního scénáře, seznam vad se závažností a termínem opravy, data, na kterých se testovalo, rozhodnutí o převzetí (bez výhrad, s výhradami, nepřevzato), předané přístupy a dokumentaci a podpisy oprávněných osob.

### Jak dlouhý má být zkušební provoz systému?

Zákon délku nestanoví. Počítejte aspoň s jedním celým obdobím, které je pro firmu důležité, typicky s uzavřením měsíce, protože tam se ukáže většina výjimek. U sezónní nebo čtvrtletní agendy déle. Skončit má, až jsou vyřešené vady, které brání práci.

### Musím převzít software, který má vady?

Nemusíte, pokud vady brání tomu, aby systém sloužil svému účelu. Drobné vady, které práci nebrání, zákon řeší převzetím s výhradami, které zapíšete do protokolu i s termínem opravy. Smlouva to může upravit jinak. Zjevné vady vytkněte hned při převzetí. Kdo převezme bez výhrad, může o právo z nich přijít. Kde je hranice mezi drobnou a podstatnou vadou, má říkat smlouva.

### Co má řešit servisní smlouva na software?

Kategorie závažnosti chyb, reakční dobu a dobu opravy pro každou z nich, kdy podpora platí, jak se chyby hlásí, zálohy a jejich obnovu, co je v ceně a co je placená úprava, a výpovědní lhůtu. K tomu patří přístupy k systému na jméno vaší firmy.

Zaujalo vás, jak u nás vypadá předání systému a co dostanete jako důkaz? [Domluvte si telefonát](/kontakt/) a zjistěte, jak můžeme i vám pomoci šetřit čas a klidně spát.

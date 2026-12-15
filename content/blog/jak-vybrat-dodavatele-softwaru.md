---
title: "Jak vybrat dodavatele softwaru: na co se ptát před podpisem"
description: "Jak vybrat dodavatele softwaru na míru a nenechat se zamknout: komu patří kód a data, co znamená hotovo a co si odnesete, když spolupráce skončí."
date: 2026-12-14
author: Tomáš Andrlík
category: ERP a propojení systémů
service: erp
draft: true
---

Dodavatele softwaru na míru nevybírejte podle prezentace, ale podle odpovědí na pár nepříjemných otázek: komu bude patřit kód a data, co přesně znamená „hotovo“, jak se platí, kdo bude systém opravovat a co se stane, když spolupráce skončí. Kdo na ně odpoví konkrétně a písemně, je dobrý kandidát. Kdo uhýbá, toho za rok budete řešit vy.

:::kostka
- Zakázky na software se často pokazí na nejasném zadání a na tom, že si obě strany pod slovem „hotovo“ představují něco jiného.
- Než kohokoli oslovíte, sepište na jednu stránku, co má systém ve firmě změnit. Bez toho nejdou nabídky porovnat.
- Ve smlouvě chtějte výslovně: zdrojový kód, licenci k němu, vaše data v čitelné podobě a přístupy na jméno vaší firmy.
- Ptejte se, co se stane, když spolupráce skončí. Odpověď vám řekne o dodavateli víc než reference.
- Stejné otázky klidně položte i nám. Odpovědi máme sepsané níž v textu.
:::

## Proč se zakázky na software pokazí

Kód bývá to nejmenší. Zakázka se obvykle pokazí na tom, co se nedomluvilo, než se vůbec začalo psát.

Typický průběh vypadá takhle. Jednatel popíše na schůzce, co ho trápí. Dodavatel pošle nabídku s rozpočtem a termínem. Po půl roce dostane firma systém, který dělá přesně to, co stálo v zadání, jenže v zadání nestálo, jak se ve firmě skutečně pracuje. Následuje kolečko „víceprací“, spor o to, co bylo v ceně, a na konci systém, který používá polovina lidí.

Typické kořeny problému jsou čtyři:

- **Zadání popisuje obrazovky, ne výsledek.** „Chceme modul zakázek“ neříká, co se má změnit. „Fakturace zakázky nemá trvat tři dny“ ano.
- **Nikdo nedefinoval hotovo.** Dodavatel považuje za hotové to, co nasadil. Firma to, co jí funguje v provozu.
- **Všechno se dodává najednou.** Rok vývoje a pak velký přechod, při kterém se ukáže, co nesedí.
- **Firma nic nevlastní.** Kód, server i data jsou u dodavatele. Když se vztah pokazí, nemá kam odejít.

Na všechno z toho se dá zeptat dřív, než cokoli podepíšete.

## Než oslovíte dodavatele: jedna stránka o tom, co má systém změnit

Zadání pro vývoj systému nemusí mít padesát stran. Na začátek stačí jedna stránka, kterou napíšete sami, bez technických slov. Dodavateli ušetří hodiny dohadování a vám dá měřítko, podle kterého pak nabídky porovnáte.

Na té stránce má být:

- **Co dnes nefunguje,** popsané scénou: „Technik vyplní protokol na papír, v kanceláři ho někdo přepíše do Excelu a fakturace čeká.“
- **Co má být jinak,** ideálně měřitelně: „Faktura odejde do dvou dnů od montáže.“
- **Kdo bude systém používat** a kolik lidí: kancelář, technici v terénu, vedení.
- **S čím se musí propojit:** účetnictví, CRM, e-shop, sklad.
- **Co nechcete:** třeba aby technik v terénu vyplňoval víc polí než dnes.

Poptávka na vývoj softwaru postavená na takové stránce dostane odpovědi, které se dají porovnat. Bez ní dostanete tři nabídky na tři různé systémy. Jestli vůbec potřebujete systém na míru, nebo vám stačí hotové řešení, rozebíráme v článku o [ERP pro malou firmu](/blog/erp-pro-malou-firmu/). U CRM je to podobné, viz [Raynet, nebo CRM na míru](/blog/raynet-nebo-crm-na-miru/).

## Otázky na vlastnictví: kód, data, přístupy

Tady se rozhoduje, jestli budete za tři roky svobodní. Ptejte se přímo:

### Komu patří zdrojový kód?

Autorský zákon chrání počítačový program jako dílo ([§ 65 zákona č. 121/2000 Sb.](https://www.zakonyprolidi.cz/cs/2000-121#p65)). Pro programy na objednávku platí, že se objednatel považuje za zaměstnavatele autora a majetková práva k programu vykonává on, pokud se nedohodne jinak ([§ 58 odst. 7](https://www.zakonyprolidi.cz/cs/2000-121#p58)). Jenže kód vám většinou nepíše jeden člověk na objednávku. Píšou ho zaměstnanci dodavatele, subdodavatelé a část tvoří hotové knihovny. Tam už rozhoduje smlouva. Proto se nespoléhejte na zákon a mějte to ve smlouvě černé na bílém: jakou licenci ke kódu dostanete, jestli je výhradní a jestli smíte kód upravovat sami nebo ho dát upravit někomu jinému. Výklad konkrétní smlouvy nechte na advokátovi.

Druhá polovina otázky zní: **dostanete kód skutečně do ruky?** Licence k něčemu, co leží jen u dodavatele, vám při odchodu moc nepomůže. Chtějte přístup k úložišti kódu průběžně, ne až „při předání“.

Třetí věc: část systému často není psaná pro vás. Hotové knihovny nebo dodavatelova vlastní platforma, na které staví. Zeptejte se, která část to je a co s ní bude, když odejdete.

### V jaké podobě dostanu svoje data?

Že jsou data vaše, bere každý jako samozřejmost. Ve smlouvě to ale stát musí, včetně toho, v jaké podobě a do kdy je dostanete. Chcete celou databázi nebo kompletní export, se kterým jde dál pracovat. PDF sestavy nestačí.

Když dodavatel zpracovává osobní údaje vašich zákazníků nebo zaměstnanců, musí s vámi mít smlouvu o zpracování. GDPR v [čl. 28 odst. 3](https://eur-lex.europa.eu/legal-content/CS/TXT/?uri=CELEX:32016R0679) mimo jiné vyžaduje, aby po skončení služeb osobní údaje podle vašeho rozhodnutí vymazal, nebo vrátil. Podepsat ji chcete dřív, než do systému půjdou ostrá data.

### Na čí jméno jsou účty a přístupy?

Server, doména, cloudové účty, přístupy do propojených systémů. Ideální stav: všechno je založené na vaši firmu a dodavatel má přístup jako host, kterého můžete odebrat.

:::tip Z praxe
U montážní firmy nahrazujeme starší program, ze kterého databázi nedostaneme. Data proto skládáme z výstupů, které ten program umí vytvořit. Jde to, ale stojí to čas navíc. I proto u nás účty pro provoz nového systému zakládáme od začátku na jméno klienta, ne na nás.
:::

## Otázky na dodání: etapy, co znamená hotovo, kdo testuje

Občanský zákoník u smlouvy o dílo říká, že dílo je dokončeno, „je-li předvedena jeho způsobilost sloužit svému účelu“ ([§ 2605 zákona č. 89/2012 Sb.](https://www.zakonyprolidi.cz/cs/2012-89#p2605)). V praxi to znamená, že o tom, co je účel a jak se předvede, se musíte dohodnout předem. Jinak se o tom budete přít při převzetí.

Ptejte se:

- **Po jakých etapách systém dostanu?** Dobrá odpověď zní: první část budete používat v řádu týdnů, ne po roce. Každá etapa má vlastní výsledek, který jde vyzkoušet na skutečné práci.
- **Co přesně znamená hotovo u každé etapy?** Chtějte seznam situací, které musí projít. Například „zakázka od poptávky po fakturu bez přepisování“.
- **Kdo testuje a na čem?** Testovat jen na vymyšlených datech nestačí. Před přechodem chcete zkoušku na vašich datech a souběh, kdy starý systém ještě běží.
- **Jak se převezmou data ze starého systému** a kdo zkontroluje, že sedí.

:::tip Z praxe
Systém pro montážní firmu stavíme po etapách. První etapa převezme to, co firma dosud dělala v jiném systému, další přidávají to, co tam dnes nemá. Výpočty, které dosud dělal jiný program, kontrolujeme proti výsledkům, které starý program už spočítal, a každý rozdíl dohledáváme, než výpočet pustíme do provozu.
:::

Proč na ověřování tolik záleží, ukazuje i příběh přepisu velkého systému, o kterém píšeme v článku [AI přepsala systém, rozhodlo ověření](/blog/ai-prepsala-system-rozhodlo-overeni/). První verze jádra byla hotová rychle. Dlouho pak trvalo na provozu ověřit, že dělá totéž co předtím.

## Otázky na cenu: pevná, hodinová, etapy

Konkrétní částky tady nenajdete. Na čem cena systému na míru stojí, rozebíráme v článku [Kolik stojí ERP na míru](/blog/kolik-stoji-erp-na-miru/). Tady jde o to, jak se platí, protože způsob platby rozhoduje, kdo nese riziko.

| Model | Jak funguje | Kdo nese riziko | Na co se ptát |
|---|---|---|---|
| Pevná cena za celek | Jedna částka za celý systém podle zadání | Dodavatel, dokud se nezmění zadání | Co je „změna zadání“ a jak se naceňuje? |
| Hodinová sazba | Platíte odpracovaný čas | Vy | Jak uvidím, kolik hodin šlo kam, a kdo hlídá strop? |
| Cena po etapách | Každá etapa má svou cenu a svůj výsledek | Sdílené, po malých kusech | Můžu po etapě skončit a odejít i s tím, co už je hotové? |

Náš názor: pro firmu, která kupuje systém poprvé, je nejbezpečnější platit po etapách s jasným výsledkem každé z nich. Po každé etapě víte, co máte, a můžete se rozhodnout znovu. Pevná cena za celý rok vývoje vypadá bezpečně, dokud nezačnou vícepráce.

Ptejte se i na to, co po spuštění: kolik stojí provoz, jestli se platí licence za každého uživatele a co se stane s cenou, když přibudou lidé.

## Otázky na provoz: kde běží, kdo opravuje, co když skončíme

Systém budete používat roky a firma se za tu dobu změní. Ptejte se, kdo se o něj bude starat po spuštění:

- **Kde systém poběží** a kdo platí server. Na vašem účtu, nebo na dodavatelově?
- **Kdo opraví chybu** a za jak dlouho. Chtějte to ve smlouvě, ne jen ústně.
- **Co když dodavatel skončí** nebo vám přestane vyhovovat? Kdo jiný systém převezme a co k tomu bude potřebovat (kód, dokumentaci, přístupy).
- **Jak se systém mění,** když se změní firma. Kdo rozhoduje o úpravách a jak dlouho trvají.

Dobrý test je zeptat se: „Kdybychom za rok chtěli odejít k někomu jinému, co přesně si odneseme?“ Pokud se dodavatel zarazí, máte odpověď.

Chcete tu otázku zkusit na nás? [Zavolejte](/kontakt/), odpovíme na ni dřív, než se začneme bavit o vašem systému.

## Varovné signály v nabídce

Při výběru dodavatele informačního systému se hodně pozná už z první nabídky. Když v ní najdete něco z tohohle, ptejte se dál, nebo jděte jinam.

:::pozor
- **Kód a data zůstávají u dodavatele**, nebo o nich nabídka mlčí.
- **Licence za uživatele u systému, který vám staví na míru.** Ptejte se, za co přesně platíte.
- **Systém stojí na dodavatelově platformě**, kterou bez něj nespustíte.
- **Jeden termín na konci a nic mezi tím.** Rok vývoje bez možnosti cokoli vyzkoušet.
- **Žádná zmínka o testování na vašich datech** ani o převodu dat ze starého systému.
- **Nabídka bez otázek.** Kdo vám pošle cenu po první schůzce, aniž by se ptal, jak pracujete, nacenil něco jiného než vaši firmu.
:::

Dobré odpovědi ještě nezaručí dobrý systém. Ukážou jen, jestli dodavatel počítá s tím, že se něco pokazí, a co pak budete mít v ruce.

## Jak na ty otázky odpovídáme my

Stejné otázky patří i nám, tak rovnou odpovědi.

- **Kód, data, přístupy:** zůstávají u klienta. Účty pro provoz zakládáme na jeho firmu.
- **Dodání:** po etapách. Co má v každé fungovat, sepíšeme s vámi předem.
- **Hotovo:** u nás znamená důkaz. Každé řešení má automatickou kontrolu, a dokud neprojde, nepředáváme.
- **Licence:** u systému na míru žádné licence za uživatele neplatíte.

Jak spolupráce probíhá, popisujeme na stránce [ERP a systémy na míru](/erp/). Když řešíte hlavně obchod a zákazníky, podívejte se na [CRM na míru](/crm/).

## Co s tím udělat jako první

Tohle zvládnete za týden a bez dodavatele:

:::kroky
1. Napište jednu stránku: co dnes nefunguje, co má být jinak a podle čeho poznáte, že se to povedlo.
2. Sepište, s jakými systémy se nový musí propojit a kdo je dnes spravuje.
3. Zjistěte, na čí jméno jsou vaše současné účty, domény a servery a jestli máte přístup k vlastním datům.
4. Z otázek v tomhle článku udělejte seznam a pošlete ho každému dodavateli stejně. Odpovědi chtějte písemně.
5. Smlouvu před podpisem dejte přečíst advokátovi, hlavně části o licenci, datech a ukončení spolupráce.
:::

## Časté otázky

### Jak vybrat dodavatele softwaru na míru?

Podle toho, jak odpoví na otázky o vlastnictví kódu a dat, o etapách, o definici hotovo, o způsobu platby a o tom, co se stane po skončení spolupráce. Pošlete všem stejné zadání a stejné otázky, ať jdou nabídky porovnat. Reference jsou dobrý doplněk, ale samy o sobě nestačí.

### Komu patří zdrojový kód softwaru na zakázku?

U programu na objednávku zákon staví objednatele do role zaměstnavatele, takže majetková práva vykonává on, pokud smlouva neříká jinak (§ 58 odst. 7 autorského zákona). V praxi kód píše víc lidí a firem, proto je spolehlivé jen to, co stojí ve smlouvě: jakou licenci dostanete, jestli smíte kód upravovat a dát upravit jinému a kdy ho fyzicky dostanete.

### Co má obsahovat smlouva na software na míru?

Popis výsledku a etap, co znamená hotovo u každé etapy, jak probíhá převzetí, cenu a způsob platby, licenci ke kódu, vrácení dat, smlouvu o zpracování osobních údajů, podmínky oprav a podpory a postup při ukončení spolupráce. Konkrétní znění nechte zkontrolovat advokátovi.

### Je lepší pevná cena, nebo platba za hodiny?

Pevná cena přenáší riziko na dodavatele, ale jen dokud se nemění zadání. Hodinová sazba nechává riziko na vás. Pro první systém doporučujeme platbu po etapách, kde každá etapa má svůj výsledek a po ní se můžete rozhodnout znovu.

### Jak napsat zadání pro vývoj systému?

Začněte jednou stránkou bez technických slov: co dnes nefunguje, co má být jinak, kdo bude systém používat a s čím se musí propojit. Detailní specifikaci pak dodavatel zpracuje s vámi. Dobrý dodavatel se nad tou stránkou bude hodně ptát.

Zaujalo vás, jak by spolupráce na vašem systému vypadala krok za krokem? [Domluvte si telefonát](/kontakt/) a zjistěte, jak můžeme i vám pomoci šetřit čas a klidně spát.

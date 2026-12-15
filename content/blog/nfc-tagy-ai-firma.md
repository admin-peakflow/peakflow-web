---
title: "NFC tagy ve firmě: servis, sklad a odečty s AI"
description: "Co přinesou NFC tagy ve firmě v době AI: telefon u zařízení otevře správný záznam, AI připraví protokol a technik ho jen potvrdí. Kde to má smysl a kde ne."
date: 2026-11-30
author: Tomáš Andrlík
category: Automatizace
---

NFC tagy ve firmě nejsou novinka. Malý štítek, ke kterému technik přiloží telefon, existuje roky. Nové je to, co se stane potom. Telefon otevře správnou zakázku nebo zařízení a AI z pár nadiktovaných vět připraví protokol, odečet nebo zápis. Člověk ho jen zkontroluje a potvrdí. Pro firmy [se servisem, montážemi](/pro-montazni-firmy/), odečty nebo skladem je to jeden z nejlevnějších způsobů, jak zrušit přepisování z papíru do systému.

:::kostka
- NFC tag je pasivní štítek bez baterie. Telefon ho přečte, když ho přiložíte na pár centimetrů.
- Tag sám o sobě nic nedělá. Jen řekne telefonu „tohle je kotel č. 1234 u zákazníka X“. Hodnota je v tom, co se stane potom.
- S AI odpadá psaní: technik řekne, co udělal, a systém z toho připraví protokol a úkoly. Potvrdit to musí člověk.
- Smysl to dává tam, kde se pracuje u konkrétní věci: zařízení, měřidla, regálu, stroje, místnosti.
- Nevyplatí se to tam, kde se věci často mění nebo kde už máte čárové kódy, které fungují.
:::

## Co je NFC tag a co umí

NFC (Near Field Communication) je stejná technologie, se kterou platíte telefonem u pokladny. Podle [NFC Fóra](https://nfc-forum.org/learn/nfc-technology/), které standard spravuje, funguje na typickou vzdálenost do 2 cm. Tag nemá baterii, energii mu na okamžik dodá telefon, který ho čte.

Na tagu je jen málo dat. Běžné štítky z řady [NXP NTAG 213/215/216](https://www.nxp.com/products/NTAG213_215_216) mají 144 až 888 bajtů paměti pro uživatelská data. To stačí na odkaz nebo identifikátor, ne na historii zařízení. A to je dobře: historie patří do vašeho systému, ne na štítek, který může někdo odlepit.

Telefony NFC čtou běžně. Podle [Applu](https://support.apple.com/guide/iphone/aside/asd-nfc-reader/26/ios/26) iPhone XR, XS a novější (a SE od 2. generace) čtou tagy automaticky, bez spouštění aplikace. Android podle [své dokumentace](https://developer.android.com/develop/connectivity/nfc/nfc) tagy hledá pokaždé, když je odemčená obrazovka a NFC není vypnuté v nastavení. Technikům tak obvykle nemusíte kupovat nic dalšího.

## Proč je to zajímavé právě teď

Tag přiložený k telefonu dřív otevřel webovou stránku nebo formulář. Formulář ale musel technik vyplnit, často v rukavicích, ve sklepě nebo na střeše. Tak to skončilo u papíru, fotky lístku a přepisování večer v kanceláři.

AI mění druhou polovinu. Technik po přiložení telefonu řekne pár vět: „Vyměnil jsem čerpadlo, starý kus beru s sebou, tlak 1,5 baru, zákazník chce nabídku na nový kotel.“ Z toho vznikne:

- záznam o servisu u správného zařízení a zákazníka,
- odečet nebo naměřená hodnota ve správném poli,
- úkol pro obchod: připravit nabídku na kotel,
- podklad pro fakturaci.

Technik to vidí v telefonu a potvrdí. Nic se nezapíše bez jeho potvrzení a nic neodejde zákazníkovi samo.

:::tip Z praxe
U firmy s více než deseti obchodníky nám obchodníci popsali, že zápis po schůzce zabere 10–15 minut u počítače a často se dělá až večer. Zápisy jsou pak krátké a za půl roku z nich nikdo nic nevyčte. U techniků v terénu je to stejné, jen místo schůzky je zakázka. Čím víc se zápis odkládá, tím méně v něm je. Proto má smysl zapisovat hned na místě a co nejméně psát.
:::

## Kde NFC tagy ve firmě dávají smysl

NFC tag se vyplatí tam, kde se opakovaně pracuje u stejné věci a kde je důležité vědět, u které.

| Kde | Co tag otevře | Co z toho firma má |
|---|---|---|
| Servis zařízení (kotle, klimatizace, stroje) | kartu zařízení s historií zásahů | technik vidí, co se dělalo minule, protokol vznikne z pár vět |
| Odečty měřidel | konkrétní měřidlo a jeho poslední hodnotu | odečet nejde zapsat k jinému bytu, odchylka se ukáže hned |
| Montáže | zakázku a její stav | stav zakázky se mění na místě, ne večer v kanceláři |
| Sklad a regály | umístění a skladovou kartu | [inventura](/blog/inventura-skladu-bez-papiru/) a přesuny bez hledání v seznamu |
| Revize a kontroly (hasicí přístroje, výtahy, BOZP) | kontrolní seznam pro daný kus | doklad, že kontrola u věci opravdu proběhla |
| Úklid a údržba budov | místnost a její rozpis | přehled, co je hotové, bez papírových výkazů na dveřích |

Společné mají jedno: dnes se u nich hledá, o kterou věc jde, a pak se přepisuje. Tag odstraní hledání, AI odstraní přepisování.

:::tip Kde to dává smysl
Představte si firmu, která má v péči 3 000 kotlů. Technik dnes u zákazníka hledá zařízení v telefonu podle adresy, zapisuje do papírového protokolu a fotí výrobní štítek. Večer to někdo v kanceláři přepisuje. S tagem na kotli se po přiložení telefonu otevře karta kotle s historií a technik jen nadiktuje, co udělal. Jde o modelový příklad, ne o našeho klienta.
:::

## Kolik to může ušetřit

Ušetřený čas se u každé firmy liší. Proto ho počítejte na svých číslech. Předpoklady níže jsou ilustrační, ne průměr trhu.

:::vypocet Kolik hodin ročně jde do přepisování protokolů
**Předpoklady (dosaďte svoje čísla):**
- Technik má Z zásahů denně. V příkladu 6.
- Na jeden zásah připadá P minut hledání zařízení, vyplnění protokolu a pozdějšího přepisu do systému. V příkladu 8 minut.
- Pracovních dnů v roce je 220.

**Výpočet:**
- Denně: Z × P = 6 × 8 = 48 minut.
- Ročně: 48 × 220 = 10 560 minut, tedy zhruba 176 hodin na technika.
- Při pěti technicích: zhruba 880 hodin ročně.

Kolik z toho jde opravdu vrátit, ukáže až pilot na pár technicích. Zápis a kontrolu na místě to nezruší, jen zkrátí.
:::

K času se přidávají věci, které se hůř počítají: méně chyb v odečtech, [protokol hotový hned po zásahu](/blog/predavaci-protokol-elektronicky/), a faktura, která nečeká, až někdo dopíše papíry.

## Co NFC tagy nevyřeší

Poctivě i limity. NFC tag je jen ukazatel. Když systém za ním neumí s daty pracovat, nic se nezlepší.

:::pozor
- **Bez systému za tagem je tag k ničemu.** Musí existovat karta zařízení, zakázky nebo místa, kam se zápis uloží.
- **Štítky se ztrácejí a poškozují.** Na kovových plochách potřebujete štítky určené na kov, venku odolné provedení. Počítejte s výměnou.
- **Když už vám fungují čárové nebo QR kódy, nemusíte měnit.** NFC je pohodlnější (nemusí se mířit kamerou, funguje i ve tmě), ale QR kód vytisknete zdarma.
- **AI se může splést.** Zápis z diktátu musí technik před potvrzením přečíst. U odečtů a měření má systém hlídat nesmyslné hodnoty.
- **Rozhoduje člověk.** Co se zákazníkovi pošle, jestli se má zařízení vyměnit a za kolik, rozhoduje technik nebo obchodník, ne systém.
:::

Pokud do systému ukládáte osobní údaje zákazníků (jména, adresy, telefony), platí pro ně GDPR stejně jako pro každý jiný systém. Kde mají data ležet, rozebíráme v článku [Servery mimo EU: co to znamená pro českou firmu a GDPR](/blog/servery-mimo-eu-gdpr/).

## Co s tím udělat jako první

:::kroky
1. Vyberte jednu činnost, kde se pracuje u konkrétní věci: servis, odečty, revize nebo sklad.
2. Týden si měřte, kolik minut na jeden zásah jde do hledání a zapisování, a kolik se toho pak přepisuje v kanceláři.
3. Sepište, co musí být v protokolu nebo zápisu, aby z něj šla udělat faktura nebo další krok.
4. Zjistěte, jestli vaši technici mají telefony s NFC. U novějších telefonů to tak skoro vždy je.
5. Teprve potom řešte, jestli se tag vyplatí. U pár desítek zařízení může stačit QR kód.
:::

Další nápady, co jde v terénu a v back-office převést na systém, najdete v našem [katalogu automatizací](/katalog/). Co stavíme, ukazujeme na stránce [Služby](/sluzby/).

## Časté otázky

### K čemu se používají NFC tagy ve firmě?

Nejčastěji k tomu, aby telefon po přiložení otevřel správný záznam: kartu zařízení v servisu, měřidlo při odečtu, zakázku při montáži nebo skladovou kartu u regálu. Tag nese jen identifikátor, všechna data jsou v systému firmy.

### Jak daleko NFC tag funguje?

Velmi blízko. NFC Fórum uvádí typický dosah do 2 cm, telefon tedy musíte k tagu přiložit. Je to záměr: tag se nepřečte omylem z druhého konce místnosti.

### Potřebuje NFC tag baterii?

Ne. Běžný NFC tag je pasivní a energii mu na okamžik čtení dodá telefon. Proto vydrží roky a nemusí se nabíjet.

### Čte NFC tagy každý telefon?

Většina současných telefonů ano. iPhone XR, XS a novější a iPhone SE od 2. generace čtou tagy automaticky bez spouštění aplikace. U Androidu stačí mít zapnuté NFC v nastavení a odemčenou obrazovku.

### Je lepší NFC tag, nebo QR kód?

Záleží na situaci. QR kód vytisknete zdarma, ale musíte na něj zamířit kamerou a potřebuje světlo a čistý povrch. NFC tag stojí víc, ale stačí přiložit telefon a funguje i ve tmě nebo pod vrstvou prachu. Pro pár desítek věcí v kanceláři stačí QR, pro servis v terénu bývá pohodlnější NFC.

Zaujalo vás, co by NFC tagy a AI zjednodušily ve vaší firmě? [Domluvte si telefonát](/kontakt/) a zjistěte, jak můžeme i vám pomoci šetřit čas a klidně spát.

---
title: "Plánování montáží a servisních výjezdů bez Excelu a telefonátů"
description: "Jak plánovat montáže a servisní výjezdy, aby změna termínu neznamenala obvolat půl firmy: zakázka, materiál, kapacity part a podklady pro technika."
date: 2026-12-14
author: Tomáš Andrlík
category: Provoz a výroba
service: pro-montazni-firmy
draft: true
---

Plánování montáží bez Excelu a telefonátů znamená, že plán zná zakázku, materiál, volné party i zákazníka a že změnu termínu uvidí všichni sami, bez obvolávání. Dokud máte dva techniky, stačí na to sdílený kalendář. Jakmile se plán musí ptát skladu, obchodu a zákazníka, potřebuje být součástí systému, ve kterém zakázka žije.

:::kostka
- Plán montáží v Excelu funguje, dokud se nic nemění. První posunutý termín spustí kolečko telefonátů technikovi, skladu, obchodníkovi a zákazníkovi.
- Dobrý plán ví čtyři věci: co se montuje, jestli je materiál, která parta je volná a jestli o termínu ví zákazník.
- Sdílený kalendář stačí malému týmu. Hotová aplikace na výjezdy stačí, když ji nepotřebujete napojit na obchod a fakturaci. Jinak má plán smysl jako součást systému.
- Technik má mít v telefonu adresu, kontakt, historii místa a co obchodník slíbil. Fotka tabulky tohle neumí.
- Pravidelný servis a odečty hlídá systém. Paměť jednoho dispečera na to nestačí.
:::

## Proč plán v Excelu funguje do první změny

Plán montáží v Excelu vypadá v pondělí ráno skvěle. Řádky jsou zakázky, sloupce dny, barvy party. Vedoucí montáží ho poskládá za dvě hodiny a pošle fotku do skupiny.

Ve středu zavolá zákazník, že nebude doma. Vedoucí přesune řádek. Pak volá technikovi, aby tam nejezdil. Skladu, ať nechystá materiál. Obchodníkovi, protože zákazník mu mezitím psal. A zpátky zákazníkovi s novým termínem. Tabulka je opravená za minutu, telefonáty zaberou čtvrt hodiny. A stejně se může stát, že technik jede podle pondělní fotky.

Problém není Excel. Problém je, že tabulka nic neví o okolí. Neví, že materiál na čtvrteční montáž ještě nedorazil. Neví, že parta B má v pátek dovolenou. Neví, že zákazník už termín jednou posouval. To všechno ví vedoucí montáží v hlavě, a když onemocní, ráno se volá, kdo vlastně kam jede.

Kdy tabulka obecně přestává stačit, rozebíráme v článku [kdy Excel nestačí](/blog/kdy-excel-nestaci/). U montáží to bývá dřív než jinde, protože plán se mění každý den a visí na něm sklad, obchod i fakturace. Celou cestu zakázky od poptávky po fakturu popisujeme na stránce [software pro montážní a servisní firmy](/pro-montazni-firmy/).

## Co musí plán montáží vědět: zakázka, materiál, parta, zákazník

Kalendář montáží, který jen ukazuje „kdo kdy kam“, je polovina práce. Aby změna termínu nevyžadovala telefonáty, musí plán znát i to, co je kolem.

**Zakázka.** Co se montuje, podle jaké nabídky, s jakými rozměry ze zaměření a co obchodník zákazníkovi slíbil. Když se tohle drží jinde než plán, technik přijede a neví, že zákazník chtěl jinou barvu rámu.

**Materiál.** Je na skladě, je objednaný, kdy dorazí. Montáž naplánovaná na den, kdy materiál ještě není, patří k nejdražším chybám v plánu, protože parta pak stojí. Plán by měl na takový konflikt upozornit sám, dřív než parta ráno stojí u prázdného regálu.

**Parta a kapacita.** Kdo je volný, kdo má jakou kvalifikaci, kdo má dovolenou, kolik hodin montáž zabere. U plánování techniků se často zapomíná na přejezdy. Tři montáže v jeden den vypadají v tabulce dobře, dokud nezjistíte, že jsou na třech koncích kraje.

**Zákazník.** Ví o termínu? Potvrdil ho? Dostal připomenutí den předem? Tady vznikají výjezdy k zavřeným dveřím.

S plánem, který tyhle čtyři věci zná, se dispečink montáží smrskne na výjimky. Opisování mezi tabulkami odpadne.

## Sdílený kalendář, hotová aplikace, nebo plán jako součást systému

Nemusíte hned stavět systém. Pro řadu firem je správná odpověď jednodušší. Tady je, jak se tři varianty liší z pohledu provozu.

| | Sdílený kalendář | Hotová aplikace na výjezdy | Plán jako součást systému |
|---|---|---|---|
| Pro koho | 2–3 technici, málo změn | servisní firma, které stačí plán a protokol | firma, kde obchod, sklad, technici a účetní pracují s jednou zakázkou |
| Kdo vidí změnu | každý, kdo se do kalendáře podívá | technik v aplikaci | technik, sklad, obchodník, zákazník |
| Materiál | neví o něm | podle aplikace, často jen zapsaný ručně | ví, co je na skladě a co chybí |
| Vazba na nabídku a fakturu | žádná | podle aplikace, často přes export | zakázka jde od nabídky po fakturu bez přepisování |
| Pravidelný servis | opakovaná událost v kalendáři | obvykle ano | termín vznikne z toho, co je u zákazníka namontované |
| Kdy přestává stačit | když se plán musí ptát někoho dalšího | když se ze stejné zakázky dál přepisuje do CRM a účetnictví | u velmi malého týmu je zbytečně složitý |

Náš názor: když máte pár techniků a plán se vejde do kalendáře, nic nestavte. Když vám sedí hotová aplikace pro servisní výjezdy a nepotřebujete ji napojit na obchod a fakturaci, používejte ji dál. Některé hotové aplikace mají vlastní sklad i fakturaci. Pak se vyplatí ověřit, jestli se napojí na účetní program, který už používáte. Plán jako součást [ERP na míru](/erp/) dává smysl tam, kde se stejná zakázka zapisuje čtyřikrát: obchodník do CRM, dispečer do tabulky, technik na papír a účetní do faktury.

## Co má mít technik v telefonu, než vyjede

Vytištěný rozpis na týden přestane platit ve středu. Technik pak volá do kanceláře, kde přesně má být a co se tam dělalo minule. Přitom stačí, aby v telefonu měl:

- dnešní a zítřejší výjezdy v pořadí, s adresou a kontaktem na člověka, který bude na místě,
- co se montuje a podle čeho: rozměry ze zaměření, fotky, poznámky obchodníka,
- historii místa, tedy co se tam namontovalo, kdy byl poslední servis a co psal předchozí technik,
- jaký materiál má vézt a co čeká na místě,
- protokol, který po montáži vyplní a zákazník podepíše na displeji.

Historii místa pak nemusí nikdo dohledávat ručně. Kde jsou zakázky a protokoly pohromadě, zeptá se technik i dispečer běžnou řečí, víc na stránce [Second Brain](/second-brain/).

Na posledním bodu visí fakturace. Protokol podepsaný na místě je u zakázky dřív, než technik odjede, a faktura nečeká na pátek, až se papíry vrátí z auta.

U servisu zařízení jde ještě o krok dál. Když je na kotli nebo měřidle štítek, telefon po přiložení otevře přímo jeho kartu. Kde se to vyplatí a kde ne, rozebírá článek [NFC tagy ve firmě](/blog/nfc-tagy-ai-firma/).

:::tip Z praxe
Pro e-shop s matracemi a postelemi jsme postavili aplikaci, ve které se požadavky na přepravu skládají do týdenního plánu závozů místo Excelu. Systém navrhne trasu a připraví přepravní štítky a listy pro řidiče s navigací přes QR kód. Běží v ostrém provozu. Závozy nejsou montáže, princip je ale stejný: plán, který ví o objednávkách, a řidič, který má všechno v ruce, než vyjede.
:::

## Změny a zpoždění: kdo se o nich dozví sám

Plánování servisních výjezdů se nikdy neobejde beze změn. Zákazník onemocní, materiál nedorazí, předchozí montáž se protáhne. Změnám nezabráníte. Jde o to, aby se o nich správní lidé dozvěděli bez telefonátu.

Technik vidí nový termín v telefonu ve chvíli, kdy ho dispečer přesune. Sklad vidí, že materiál na čtvrtek se chystá až na pondělí. A zákazník dostane oznámení o novém termínu, ideálně s možností ho potvrdit.

Opačný směr je stejně důležitý. Když se technik na místě zdrží, mělo by to jít nahlásit jedním klepnutím. Dispečer pak vidí, že odpolední zákazník čeká, a rozhodne, jestli ho přesunout, nebo poslat jinou partu.

:::pozor
- **Rozhoduje člověk.** Systém navrhne, komu montáž přesunout, a upozorní na konflikt. Kterou zakázku obětovat, když se dvě nevejdou, rozhoduje vedoucí montáží.
- **Oznámení zákazníkovi musí být pravdivé.** Automatická zpráva „technik dorazí v 8:00“, když parta ještě stojí na předchozí montáži, napáchá víc škody než žádná zpráva.
- **Plán je jen tak dobrý jako zápisy z terénu.** Když technici nehlásí hotovou práci a zdržení, žádný systém plán neudrží aktuální. Zápis musí být rychlejší než papír, jinak se dělat nebude.
:::

## Pravidelný servis a opakované výjezdy

Roční prohlídka kotle, kontrola rolet po zimě, odečet na konci období. U spousty firem je seznam v sešitu nebo v hlavě jednoho technika. Zákazník, na kterého se zapomene, si příště zavolá jinam.

Pravidelný servis má vznikat z toho, co je u zákazníka namontované. Když systém ví, že u pana X je od loňského září kotel s roční prohlídkou, sám založí další termín do plánu a upozorní dispečera, když se blíží a nikdo k němu není přidělený. U odečtů je to stejné, jen místo zařízení jde o registr měřidel.

:::tip Z praxe
Pro firmu s montážemi a odečty stavíme po etapách systém, který má obchod, montáže, odečty a správu držet pohromadě místo v tabulkách. První část, obchod, je připravená k nasazení a montáže s odečty na ni navazují. V ostrém provozu u klienta zatím neběží. Aktuální stav je v [referencích](/reference/).
:::

## Kolik času plánování bere dnes

Kolik hodin jde do plánu a telefonátů kolem něj, se u každé firmy liší. Spočítejte si to na svých číslech. Čísla v příkladu jsou ilustrační, ne průměr trhu ani naše měření.

:::vypocet Kolik hodin ročně stojí plán montáží, změny a zbytečné výjezdy
**Předpoklady (dosaďte svoje čísla):**
- Sestavení týdenního plánu trvá P hodin. V příkladu 2.
- Týdně se posune Z termínů. V příkladu 8.
- Každá změna znamená T telefonátů (technik, sklad, obchodník, zákazník). V příkladu 4.
- Jeden telefonát i s dohledáním informací trvá M minut. V příkladu 4.
- Zbytečných výjezdů (zavřené dveře, chybí materiál) je V týdně, jede na ně L lidí a každý stojí H hodin i s cestou. V příkladu 1 výjezd, 2 lidi, 3 hodiny.
- Pracovních týdnů v roce počítáme 46 (52 týdnů minus dovolená a svátky).

**Výpočet:**
- Změny týdně: Z × T × M = 8 × 4 × 4 = 128 minut, tedy zhruba 2,1 hodiny.
- Plán a změny týdně: 2 + 2,1 = 4,1 hodiny.
- Ročně: 4,1 × 46 ≈ 189 hodin jen u vedoucího montáží.
- Zbytečné výjezdy ročně: V × L × H × 46 = 1 × 2 × 3 × 46 = 276 hodin party.

Dohromady 465 hodin ročně, z toho většinu neprosedí vedoucí u telefonu, ale parta v autě. Vynásobte je tím, co vás hodina vedoucího a hodina party stojí. Kolik z toho jde vrátit, ukáže až provoz na pár partách.
:::

Z čeho se skládá cena systému, který tohle převezme, rozebíráme v článku [kolik stojí ERP na míru](/blog/kolik-stoji-erp-na-miru/).

## Co s tím udělat jako první

Tohle zvládnete sami za jeden až dva týdny, bez dodavatele:

:::kroky
1. Dva týdny si zapisujte každou změnu v plánu: proč vznikla a kolik telefonátů stála.
2. Sepište, odkud plán bere informace: kdo vám říká, že je materiál, kdo potvrzuje termín se zákazníkem, kdo hlásí hotovou montáž.
3. Zeptejte se dvou techniků, co jim ráno před výjezdem nejčastěji chybí a kvůli čemu volají do kanceláře.
4. Spočítejte výjezdy, které skončily zbytečně: zákazník nebyl doma, chyběl materiál, parta neměla správný podklad.
5. Podle toho rozhodněte. Když vám pálí hlavně přehled, zkuste sdílený kalendář nebo hotovou aplikaci. Když pálí přepisování mezi obchodem, skladem a fakturou, potřebujete plán jako součást systému.
:::

Dva týdny zápisků o změnách jsou zároveň nejlepší podklad pro první hovor s dodavatelem, ať zavoláte nám, nebo někomu jinému. Jak zakázka vypadá od poptávky po podepsaný protokol, ukazujeme na stránce [pro montážní firmy](/pro-montazni-firmy/).

## Časté otázky

### Jak naplánovat montáže bez Excelu?

Ve sdíleném plánu, který vidí dispečer, technici i obchod a který zná volné kapacity part. Malému týmu stačí sdílený kalendář. Když plán musí vědět i o materiálu, nabídce a fakturaci, patří do stejného systému jako zakázka.

### Jaký je rozdíl mezi kalendářem montáží a dispečinkem montáží?

Kalendář ukazuje, kdo kdy kam jede. Dispečink k tomu řeší kapacity, materiál, přejezdy a změny: komu montáž přesunout, když parta onemocní, a kdo se o tom musí dozvědět. Kalendář je výstup, dispečink je rozhodování kolem něj.

### Jak plánovat servisní výjezdy, aby se nezapomnělo na pravidelný servis?

Termín má vznikat z evidence toho, co je u zákazníka namontované a kdy byl poslední servis. Systém pak další prohlídku založí do plánu sám a upozorní, když se blíží a nikdo k ní není přidělený.

### Kdy se vyplatí software na plánování techniků?

Když plán sestavuje a udržuje jeden člověk a každá změna stojí několik telefonátů, když technici volají do kanceláře pro podklady, nebo když se protokoly a materiál přepisují do faktury ručně. U dvou techniků s pár zakázkami týdně se obvykle nevyplatí.

### Můžeme mít plán montáží napojený na CRM a účetnictví?

Obvykle ano. Obchod může zůstat v CRM, které používáte, a faktury ve vašem účetním programu. Plán montáží se na ně napojí tak, aby se zákazník ani zakázka nepsaly dvakrát. Co přesně jde napojit, záleží na konkrétních programech a ověřuje se na začátku, před první etapou.

Zaujalo vás, jak by plán montáží mohl běžet bez Excelu a telefonátů? [Domluvte si telefonát](/kontakt/) a zjistěte, jak můžeme i vám pomoci šetřit čas a klidně spát.

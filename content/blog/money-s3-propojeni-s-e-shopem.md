---
title: "Propojení Money S3 s e-shopem: co umí konektor a kdy nestačí"
description: "Money S3 propojí s e-shopem konektor za 3 990 Kč ročně bez DPH, výměnu dat ale spouštíte ručně. Co doplnit a kdy přejít na Money ERP. Stav k 14. 12. 2026."
date: 2026-12-14
author: Tomáš Andrlík
category: ERP a propojení systémů
service: propojeni-systemu
draft: true
---

Money S3 se s e-shopem propojí modulem E-shop konektor od výrobce: zboží, ceny a zásoby jdou z Money na e-shop, objednávky a zákazníci zpátky do Money. Jenže v základu se výměna dat spouští ručně tlačítkem. Aby běžela sama, potřebujete další modul, a co konektor nepokryje (CRM, druhý systém, vlastní pravidla), se doplňuje na míru.

:::kostka
- Money S3 má pro e-shop modul E-shop konektor za 3 990 Kč ročně bez DPH. Podle výrobce funguje s e-shopy, které umějí výměnu dat v jeho formátu, mimo jiné se Shoptetem, Upgates nebo Shopify.
- Automatické spouštění výměny (třeba každých 15 minut) přidává až modul S3 Automatic, další 3 990 Kč ročně bez DPH.
- Sklad mají z placených kompletů jen Economy (jeden sklad, 2 000 skladových pohybů ročně) a Unlimited. Advanced sklad nemá.
- Money S3 je podle výrobce pro firmy do tří současně pracujících uživatelů. Nad to má Seyfor Money ERP, dříve Money S4 a S5.
- Ceny a funkce jsme ověřili na money.cz k 14. 12. 2026. Ceny jsou bez DPH.
:::

## Co Money S3 zvládne samo (podle dokumentace výrobce)

Money S3 od Seyforu je účetní program pro živnostníky a malé firmy. Kupuje se jednorázově jako komplet a první rok aktualizací je v ceně. Podle [ceníku Money S3](https://money.cz/cenik-s3/) stojí Basic 2 990 Kč, Economy 7 990 Kč, Advanced 12 990 Kč a Unlimited 19 990 Kč, vše bez DPH, stav k 14. 12. 2026.

Pro propojení je důležitější než cena kompletu to, jaké moduly máte. Automatizace v Money S3 totiž stojí hlavně na doplňkových modulech, které se platí ročně:

| Modul | Co dělá podle výrobce | Cena bez DPH k 14. 12. 2026 |
|---|---|---|
| [E-shop konektor](https://money.cz/vlastnosti/e-shop-konektor/) | výměna zboží, cen, zásob, objednávek a zákazníků s e-shopem | 3 990 Kč ročně |
| [S3 Automatic](https://money.cz/vlastnosti/automatic-s3/) | spouští vybrané činnosti podle plánu na pozadí: výměnu dat s e-shopem, kurzovní lístek ČNB, upomínky, zálohování a další | 3 990 Kč ročně |
| [Inbox](https://money.cz/inbox/) | úložiště přijatých dokladů, vyčte údaje z ISDOC, ZUGFeRD a QR kódu | 990 Kč ročně za agendu, vyčtení PDF nebo obrázku (Inbox Plus) +5 Kč za doklad |
| [API](https://money.cz/vlastnosti/api/) | rozhraní, přes které si Money předává data s e-shopem, skladovým systémem, CRM nebo jiným účetním programem | 4 990 Kč ročně |

U E-shop konektoru výrobce píše, že se výměna dat v základu spouští ručně. Kdo má jen konektor, propojení má, ale někdo musí několikrát denně kliknout. Teprve S3 Automatic stáhne objednávky a aktualizuje zásoby sám. Podle stránky modul běží na pozadí ve Windows, i když Money S3 zrovna není spuštěné. Z toho nám vychází, že je vázaný na počítač, na kterém běží. Když ho někdo vypne, objednávky se nestahují.

## Propojení s e-shopem: co si mají systémy předávat

Ať e-shop napojíte jakkoli, ve hře je vždycky stejných pět věcí. Dobré je předem rozhodnout, kde která vzniká a kde platí.

- **Zboží a ceny.** Podle výrobce jdou z Money S3 na e-shop i s obrázky, popisy a variantami. B2B zákazník vidí na e-shopu cenu z Money, včetně dealerských a VIP ceníků.
- **Zásoby.** Stav skladu se vede v Money a konektor ho propisuje na e-shop. Výrobce to formuluje tak, že Money S3 je „jediným zdrojem pravdy“.
- **Objednávky a zákazníci.** Jdou z e-shopu do Money S3. Jestli se zpátky propisují i stavy objednávek, záleží na e-shopu, ověřte si to u jeho dodavatele.
- **Faktury.** Rozhodněte, jestli daňový doklad vystavuje Money S3, nebo e-shop. Vystavovat ho na obou místech je nejčastější zdroj duplicit.
- **Úhrady.** Kdo zaplatil, ví banka a Money. Do e-shopu ani do CRM se to samo nedostane, pokud to nikdo nenastaví.

[Stránka o konektoru](https://money.cz/vlastnosti/e-shop-konektor/) vyjmenovává pronajímané platformy Shoptet, Eshop-rychle, Upgates, FastCentrik, Webnode a Shopify, u WooCommerce, PrestaShopu a Magenta odkazuje na konektory integrátorů. Podmínkou je, že e-shop umí výměnu dat ve formátu, který Money používá. To si ověřte u dodavatele e-shopu dřív, než cokoli kupujete.

Pro Shoptet má Seyfor vlastní doplněk Money S3 by Seyfor. Podle [stránky Money](https://money.cz/rozsireni/propojeni-shoptet-a-money-s3/) stojí 300 Kč měsíčně bez DPH a k němu je potřeba E-shop konektor. Jak to vypadá z pohledu e-shopu a jaké další doplňky v katalogu Shoptetu najdete, rozebírá článek [propojení Shoptetu s účetnictvím](/blog/shoptet-propojeni-s-ucetnictvim/).

Když hotové propojení nestačí, třeba kvůli druhému e-shopu, marketplace nebo CRM, doplňuje se zbytek na míru.

:::pozor
Nejčastější chyba je nerozhodnout, kdo má u skladu poslední slovo. Když se zásoby ručně upravují v e-shopu i v Money, konektor je pak přepisuje tam a zpátky a nikdo neví, které číslo platí. Podle výrobce platí Money. Držte se toho i v praxi a v e-shopu zásoby ručně neupravujte.
:::

## Sklad v Money S3: zásoby, šarže, minima

Sklad je v Money S3 modul Skladové hospodářství a objednávky. Podle [ceníku](https://money.cz/cenik-s3/) ho z placených kompletů mají Economy a Unlimited (a s omezeními i bezplatná verze Start). Advanced je výslovně bez skladové agendy, Basic je pro daňovou evidenci a fakturaci.

Podle [stránky o skladovém hospodářství](https://money.cz/vlastnosti/skladove-hospodarstvi-a-objednavky-s3/) Money S3 umí:

- šarže s datem expirace a počtem kusů, podle kterých se vybírá, co se vyskladní dřív,
- evidenci zboží podle výrobních čísel,
- minimální a maximální zásobu na každé skladové kartě s upozorněním, když stav klesne pod hranici,
- naskladnění čtečkou čárových kódů,
- inventury s vyhodnocením a zaúčtováním rozdílů.

Pro e-shop je podstatné omezení kompletu Economy: jeden sklad, nejvýš 2 000 skladových pohybů, 3 000 záznamů v deníku a 1 000 adres ročně. Unlimited tato omezení nemá.

:::vypocet Stačí e-shopu komplet Economy?
**Předpoklady (dosaďte svoje čísla):**
- Limit Economy je 2 000 skladových pohybů ročně ([ceník Money S3](https://money.cz/cenik-s3/), k 14. 12. 2026).
- Každá objednávka znamená aspoň jeden výdej ze skladu. K tomu přijdou příjemky od dodavatelů a vratky.
- E-shop přijímá objednávky každý den, počítáme 365 dní.

**Výpočet:**
- 2 000 ÷ 365 = zhruba 5,5 pohybu denně.
- E-shop se šesti objednávkami denně limit vyčerpá ještě před koncem roku, i bez příjemek a vratek.

Jak přesně Money pohyb počítá u objednávky s více položkami, si ověřte u prodejce. Pro e-shop s pravidelným provozem ale vycházejte spíš z kompletu Unlimited.
:::

Jak sklad zjednodušit bez papíru, rozebírá článek [automatizace skladu](/blog/automatizace-skladu/).

## Přijaté doklady a banka

**Banka.** Money S3 se podle [návodu výrobce](https://money.cz/navod/propojeni-money-s3-s-bankami-pres-api/) přímo napojí na FIO banku, Českou spořitelnu, Komerční banku a Tatra banku. Pro plnou funkčnost všech uvedených bank je potřeba verze minimálně 25.600. Výpisy se pak stahují přímo v Money, bez přihlašování do internetbankingu. Pravidelné stahování v nastavených intervalech zajišťuje zase S3 Automatic. Banka si za napojení může účtovat poplatek podle svého ceníku.

Úhrady Money páruje s doklady podle variabilního symbolu, další kritéria jde nastavit v konfiguraci párování ([návod k hromadnému párování](https://money.cz/navod/hromadne-parovani-uhrad/)). Platby bez symbolu nebo s chybným symbolem zůstávají na účetní.

**Přijaté faktury.** Modul Inbox vyčte údaje z elektronických faktur ve formátu ISDOC, ZUGFeRD a z QR kódu. Z obyčejného PDF nebo fotky je vyčte až placená služba Inbox Plus, podle [ceníku](https://money.cz/inbox/) za 5 Kč za doklad bez DPH. Jak se přijaté faktury vytěžují, vysvětluje článek [vytěžování faktur](/blog/vytezovani-faktur-jak-funguje/). Faktury, které do Money nechodí přes Inbox, se dál zakládají ručně.

:::tip Jak to vypadá ve firmě
Ráno účetní stáhne výpis, spáruje platby a pár nespárovaných dohledává. Mezitím se ozve obchodník, jestli zákazník z minulého týdne zaplatil, protože mu chce poslat další zboží. Účetní odpoví e-mailem. Informace „zaplaceno“ v Money je, jen ji nikdo mimo účtárnu nevidí.
:::

Tohle hotový konektor neřeší, protože obchodník v Money nepracuje. Řeší to propojení, které informaci o úhradě pošle tam, kde ji obchod vidí, tedy do CRM nebo k objednávce. Co se mezi systémy dá předávat, ukazuje stránka [propojení systémů](/propojeni-systemu/).

## Money S3, nebo S4 a S5: kde S3 naráží a kdy přejít

Money S4 a S5 se dnes jmenují Money ERP. Výrobce na [stránce o Money ERP](https://money.cz/erp/) uvádí, že se systém dříve jmenoval Money S4 a Money S5. Rozdíly popisuje takhle:

| | Money S3 | Money ERP (dříve S4 a S5) |
|---|---|---|
| Pro koho | živnostníci a malé firmy | menší a středně velké firmy |
| Současně pracující uživatelé | až 3 | víc než 3 |
| Sklad | základní skladové operace | mobilní skladové řešení a pokročilejší řízení |
| Napojení na e-shop | základní napojení | automatizace procesů na míru |
| Obchodní procesy | jednoduchá evidence dokladů a jejich vazeb | nástroje pro hodnocení a řízení procesů |
| Cena | veřejný [ceník kompletů](https://money.cz/cenik-s3/) | veřejný ceník na stránce není, cenu sdělí obchod |

Zdroj: [money.cz/erp](https://money.cz/erp/), stav k 14. 12. 2026.

Signály, že narážíte na strop Money S3:

- V Money potřebuje pracovat najednou víc než tři lidé.
- Máte víc skladů s pravidly, které jednoduchý sklad nepokryje, nebo potřebujete skladníky s mobilem.
- E-shop, marketplace a velkoobchod chcete obsluhovat z jednoho místa a s vlastními pravidly.
- Economy vám nestačí kvůli limitu skladových pohybů a v Unlimited by vám zase nestačil počet současně pracujících uživatelů.

Náš názor: kvůli e-shopu samotnému na Money ERP přecházet nemusíte. Když je problém v tom, že se objednávky a úhrady přepisují ručně, vyřeší to propojení i nad Money S3. Přechod má smysl, když narážíte na počet lidí nebo na sklad. Pak to ale není jen nová licence, je to stěhování dat. Co obnáší, popisuje článek [přechod na jiný účetní program](/blog/prechod-na-jiny-ucetni-program/), a jestli zvážit i jinou rodinu programů, ukáže [srovnání POHODA, Money a ABRA](/blog/pohoda-money-abra-srovnani/). Jak je na tom se stejnou otázkou POHODA, popisuje článek [automatizace v POHODĚ](/blog/pohoda-automatizace/).

## Hotový konektor, nebo propojení na míru

Hotový konektor je správná volba, když máte jeden e-shop, jeden sklad a jednoduchý ceník. Na Shoptetu k tomu stačí doplněk Seyforu, E-shop konektor a S3 Automatic. Nic dalšího stavět nemusíte a my vám to rádi řekneme rovnou.

Na míru se vyplatí doplňovat, když:

- objednávky chodí z víc míst, třeba z e-shopu, marketplace a B2B objednávek v PDF nebo Excelu,
- obchod pracuje v CRM a potřebuje z Money vidět faktury a úhrady,
- chcete, aby se úhrada z Money propsala do e-shopu nebo k obchodníkovi,
- přijaté faktury chodí do několika schránek a ne všechny přes Inbox,
- vedení chce přehled, který kombinuje Money, e-shop a CRM.

Často jde obojí zkombinovat. Konektor přenáší objednávky a zásoby a na míru se dodělá jen to, co neumí. Licence k Money platíte přímo výrobci. Jak na propojení u e-shopu na Shoptetu jdeme my, popisuje stránka [napojení Shoptetu](/shoptet/), obecně pak [propojení systémů](/propojeni-systemu/). S Money zatím nemáme klientský projekt, který bychom mohli ukázat, a říkáme to rovnou. Na úvodním telefonátu proto nejdřív projdeme vaši verzi, komplet a moduly a řekneme, co už máte zaplacené a jen to neběží.

:::pozor
Do účetnictví se nemá nic zapsat naslepo. Neznámý odběratel, jiná sazba DPH nebo doklad do uzavřeného období musí nejdřív vidět účetní. Dobré propojení nejdřív chvíli běží nanečisto a ostře se zapne, až čísla sedí.
:::

## Co s tím udělat jako první

Tohle zvládnete s účetní za jedno odpoledne a ušetří vám to zbytečné nákupy.

:::kroky
1. Zjistěte, jaký komplet Money S3 máte, jakou verzi a které moduly platíte (E-shop konektor, S3 Automatic, Inbox, API). Najdete to v licenci, na faktuře od Money nebo vám to řekne prodejce.
2. Zkontrolujte, jestli zaplacené moduly opravdu běží. Konektor bez S3 Automatic se spouští ručně.
3. U kompletu Economy si spočítejte skladové pohyby za poslední rok a porovnejte je s limitem 2 000.
4. Sepište, odkud do Money přicházejí doklady (e-shop, marketplace, e-mail, papír) a kdo je zapisuje.
5. Týden si nechte zapisovat, kolik času jde na opisování objednávek, dohledávání plateb a dotazy na úhrady z obchodu. Podle toho vyberte, čím začít.
:::

## Časté otázky

### Jak propojit Money S3 s e-shopem?

Výrobce k tomu nabízí modul E-shop konektor za 3 990 Kč ročně bez DPH. Přenáší zboží, ceny a zásoby z Money na e-shop a objednávky se zákazníky zpátky. E-shop musí umět výměnu dat ve formátu Money. Pro Shoptet má Seyfor vlastní doplněk za 300 Kč měsíčně bez DPH. Stav k 14. 12. 2026.

### Jak funguje import objednávek z e-shopu do Money S3?

Import objednávek zajišťuje modul E-shop konektor. Samotný ho ale někdo musí spustit ručně, výměna dat se podle výrobce v základu spouští tlačítkem. Automatické stahování objednávek a aktualizaci zásob v nastaveném intervalu přidává modul S3 Automatic za 3 990 Kč ročně bez DPH.

### Který komplet Money S3 má sklad?

Z placených kompletů Economy a Unlimited. Economy má jeden sklad a nejvýš 2 000 skladových pohybů ročně, Unlimited je bez těchto omezení. Advanced je podle ceníku bez skladové agendy. Ceník najdete na [money.cz](https://money.cz/cenik-s3/).

### Money S3, nebo S4?

Money S4 a S5 se dnes jmenují Money ERP. Podle výrobce je Money S3 pro firmy do tří současně pracujících uživatelů se základním skladem a základním napojením na e-shop. Money ERP je pro menší a středně velké firmy s víc uživateli, pokročilejším skladem a napojením na míru. Kvůli samotnému přepisování objednávek přecházet nemusíte, to vyřeší propojení.

### Umí Money S3 párovat platby automaticky?

Ano, podle variabilního symbolu a dalších kritérií z konfigurace párování. S FIO, Českou spořitelnou, Komerční bankou a Tatra bankou se Money S3 napojí přímo, pravidelné stahování výpisů zajišťuje modul S3 Automatic. Platby bez symbolu nebo s chybou řeší účetní ručně.

Zaujalo vás, co jde propojit s vaším Money a co už umí samo? [Domluvte si telefonát](/kontakt/) a zjistěte, jak můžeme i vám pomoci šetřit čas a klidně spát.

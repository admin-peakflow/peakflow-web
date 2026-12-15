---
title: "ISDOC: co to je a jak s ním přestat přepisovat faktury"
description: "Co je ISDOC, jak poznáte, že vám už chodí v PDF, co s ním umí POHODA, Money a ABRA a kdy stačí místo vytěžování. Faktury se načtou samy, bez přepisování."
date: 2026-12-15
author: Tomáš Andrlík
category: ERP a propojení systémů
service: vytezovani-faktur
draft: true
---

ISDOC je český formát elektronické faktury: soubor, ve kterém jsou údaje z faktury uložené jako data, takže je účetní program načte sám a nikdo nic neopisuje. Často ho už dostáváte schovaný v PDF od dodavatele, jen ho nikdo nenačítá. Stačí ho začít používat a u části faktur přepisování skončí bez jakékoli AI.

:::kostka
- ISDOC je národní formát pro elektronickou fakturaci. Spravuje ho Ministerstvo vnitra, aktuální verze je 6.0.2 z 23. 3. 2022.
- Chodí buď jako samostatný soubor (.isdoc, .isdocx), nebo vložený do PDF jako příloha. Na PDF faktuře ho na první pohled nevidíte.
- POHODA, Money S3, ABRA Flexi i ABRA Gen ho podle dokumentace výrobců umí načíst. Stav jsme ověřili 15. 12. 2026.
- Kde ISDOC chodí, vytěžování z PDF nepotřebujete. Pro ostatní faktury, skeny a párování s objednávkami ano.
- S Peppolem a evropskou e-fakturou ho nezaměňujte. Jde o jiný formát a jinou síť.
:::

## Co je ISDOC, jednou větou

ISDOC je faktura pro počítač. PDF je faktura pro člověka.

PDF vypadá jako papír. Účetní program v něm vidí jen obrázek s textem a neví, které číslo je variabilní symbol a které částka bez DPH. Proto ho někdo přepisuje, nebo se z něj údaje [vytěžují](/vytezovani-faktur/), tedy čtou s určitou mírou odhadu.

[ISDOC](https://isdoc.cz/) nese stejné údaje jako data s jasným významem: dodavatel, IČO, DIČ, číslo dokladu, data, částky po sazbách, položky. Program je převezme tak, jak je dodavatel vystavil. Nic se neodhaduje. Formát původně definovala pracovní skupina ICT Unie a dnes se o jeho rozvoj a údržbu stará Ministerstvo vnitra ČR.

Faktura s ISDOC se do účetnictví dostane na pár kliknutí a v údajích nebude překlep.

## Jak poznáte, že vám ISDOC už chodí

ISDOC k vám chodí jedním ze dvou způsobů.

**Samostatný soubor.** V e-mailu je vedle PDF ještě příloha s koncovkou `.isdoc` nebo `.isdocx`. Spousta lidí ji přehlédne nebo smaže, protože ji neumí otevřít.

**Vložený do PDF.** Tomu se říká ISDOC.PDF. Podle [specifikace na GitHubu projektu ISDOC](https://github.com/isdoc/isdoc.pdf) jde o běžné PDF, ke kterému jsou data faktury přiložená jako příloha. V prohlížeči vypadá jako každá jiná faktura. Data uvidíte, až když PDF otevřete třeba v Adobe Acrobat Readeru a kliknete na panel příloh se symbolem kancelářské sponky.

Některé programy na to upozorní i na faktuře samotné. POHODA podle [Stormwaru](https://www.stormware.cz/pohoda/verze12800/) dává na první stranu PDF netisknutelnou poznámku, že doklad jde importovat. Když od dodavatele, který účtuje v POHODĚ, dostáváte PDF, je velká šance, že ISDOC v něm už je.

:::tip Jak to vypadá ve firmě
Účetní ráno otevře e-mail od dodavatele, uloží PDF a opíše z něj údaje do účetnictví. V tom samém PDF jsou ty údaje přiložené jako data. Stačilo by soubor naimportovat. Nikdo jí to neřekl a faktura na to sama neupozorní.
:::

## Co s ISDOC umí POHODA, Money a ABRA

Načíst přijatou fakturu z ISDOC umějí všechny čtyři rozšířené programy. Liší se v tom, jestli zvládnou víc souborů najednou a jestli umí ISDOC vybrat přímo z e-mailu. Údaje v tabulce jsou z dokumentace výrobců a ověřili jsme je 15. 12. 2026. Co přesně máte vy, záleží na verzi a licenci.

| Program | Přijaté faktury z ISDOC | PDF s vloženým ISDOC | Vydané faktury s ISDOC |
|---|---|---|---|
| POHODA | ano, i [hromadně ze složky](https://www.stormware.cz/33-vychytavek/hromadny-import-ISDOC/) | [ano](https://www.stormware.cz/33-vychytavek/import-faktury-PDF/), [ověří i podpis PDF](https://portal.pohoda.cz/dane-ucetnictvi-mzdy/ucetnictvi/elektronicka-fakturace-v-programu-pohoda) | [vkládá do PDF](https://www.stormware.cz/pohoda/verze12800/), od května 2021 zapnuto |
| Money S3 | ano, [modul Inbox](https://money.cz/navod/inbox-automaticke-nacteni-dokladu-do-money-s3/) z e-mailu | [ano, přes Inbox](https://money.cz/novinky-a-tipy/novinky-z-money/novy-modul-inbox-v-money-s3-vas-zbavi-prepisovani-prijatych-dokladu/) | [ano](https://money.cz/vlastnosti/fakturace-s3/), i [v e-mailu](https://money.cz/novinky-a-tipy/novinky-z-money/strucny-prehled-toho-nejdulezitejsiho-co-se-delo-na-minikurzu-money-s3-2022/) |
| ABRA Flexi | [ano, po jednom](https://intercom.help/podpora-flexi/cs/articles/4566150-import-e-faktury-ve-formatu-isdoc) | [ano](https://intercom.help/podpora-flexi/cs/articles/4566150-import-e-faktury-ve-formatu-isdoc) | [v PDF faktur](https://intercom.help/podpora-flexi/cs/articles/4566150-import-e-faktury-ve-formatu-isdoc), i samostatný export |
| ABRA Gen | [ano, v agendě Dokumenty](https://help.abra.eu/cs/26.2/gen/Content/VybranePostupy/import_ISDOC_dokladu.htm) | [ano](https://www.abra.eu/ai-facts/abra-gen/integrace-api-migrace/) | [export, od verze 23.2 i v PDF](https://www.abra.eu/ai-facts/abra-gen/integrace-api-migrace/) |

Podrobnosti k tabulce:

- **POHODA** importuje přijaté i vydané faktury ze souborů .isdoc, .isdocx i z PDF. Při importu průvodcem ověří i elektronický podpis PDF. Vkládání ISDOC do PDF je od verze Květen 2021 v uživatelském nastavení zapnuté automaticky.
- **Money S3** vyčte ISDOC z e-mailové schránky v modulu Inbox a založí přijatou nebo vydanou fakturu. Inbox je [placený modul](https://money.cz/inbox/). Podle Money zpracuje i PDF s vloženým ISDOC. Podpora ISDOC je podle výrobce standardem a poštovní klient Money S3 připojí k faktuře i ISDOC.
- **ABRA Flexi** importuje průvodcem, soubory po jednom, hromadný import podporovaný není. K importu jde použít i PDF s vloženým ISDOC. PDF výstupy faktur (kromě sestav typu seznam) obsahují ISDOC, jde i samostatný export.
- **ABRA Gen** při importu hlídá, jestli už doklad nebyl naimportován. PDF s vloženým ISDOC zvládne podle ABRA bez externího nástroje. Umí export ISDOC a od verze 23.2 i PDF s přiloženým ISDOC.

Money S4 a S5 jsme do tabulky nezařadili, jejich dokumentaci k ISDOC jsme neprocházeli. Pokud v nich účtujete, zeptejte se dodavatele.

Jak se programy liší v dalších věcech, rozebíráme ve srovnání [POHODA, Money, nebo ABRA](/blog/pohoda-money-abra-srovnani/). Co jde v POHODĚ dál nastavit bez přepisování, najdete v článku [Automatizace v POHODĚ](/blog/pohoda-automatizace/). Když potřebujete POHODU propojit s dalšími systémy, je na to stránka [Napojení na POHODU](/pohoda/).

:::pozor
ISDOC přenese údaje, ne rozhodnutí. Středisko, zakázku, předkontaci a to, jestli faktura sedí s objednávkou, z něj program nevyčte. U ABRA Gen volí řadu dokladů, předkontaci a středisko v posledním kroku [průvodce](https://help.abra.eu/cs/26.2/gen/Content/VybranePostupy/import_ISDOC_dokladu.htm) člověk. Kontrola a schválení zůstávají na lidech.
:::

## Vydané faktury: jak ISDOC posílat odběratelům

Totéž platí obráceně, když fakturujete vy. Když k vydaným fakturám přidáte ISDOC, vašim odběratelům odpadne opisování a vám chyby typu „špatný variabilní symbol, platba se nespárovala“.

Programy z tabulky výše to umějí, často stačí jedno nastavení:

- V POHODĚ zkontrolujte v uživatelském nastavení sekci ISDOC. Ve verzích od května 2021 je vkládání do PDF zapnuté automaticky, takže ho možná posíláte, aniž byste o tom věděli.
- V ABRA Flexi obsahují ISDOC všechny PDF výstupy faktur kromě sestav typu seznam.
- V ABRA Gen a Money S3 si u dodavatele programu ověřte, jak máte export nastavený.

Pokud fakturujete z jiného systému, třeba ze zakázkového programu nebo e-shopu, a do účetnictví faktury jen přenášíte, zeptejte se, jestli ISDOC umí taky. Jestli faktury vznikají ručně a chcete je vystavovat rovnou ze zakázek, je to práce pro [automatizaci](/automatizace/).

## ISDOC, nebo vytěžování z PDF? Kdy co

Tady máme jasný názor. Kde dodavatel ISDOC posílá, používejte ISDOC. Je přesný, umí ho program, který už máte, a nepotřebuje žádnou AI ani nic stavět na míru.

Vytěžování dává smysl pro všechno ostatní:

- dodavatel posílá jen PDF bez dat, sken nebo fotku účtenky,
- faktury jsou zahraniční, třeba v němčině nebo angličtině,
- vyúčtování má pět stran a desítky položek,
- potřebujete fakturu porovnat s objednávkou, dodacím listem nebo smlouvou, hlídat duplicity a poslat ji ke schválení.

ISDOC vyřeší přepisování, ale ne kontrolu. Faktura přijde dvakrát, jednou jako upomínka? Účtuje dodavatel víc kusů, než jste objednali? Na to formát neodpoví.

| Situace | Co použít |
|---|---|
| Dodavatel posílá ISDOC nebo ISDOC.PDF | import ISDOC ve vašem účetním programu |
| Pár desítek faktur měsíčně bez ISDOC | ručně, nebo funkce, kterou nabízí váš program |
| Stovky faktur, různé formáty, skeny | vytěžování |
| Faktury je potřeba párovat s objednávkami a schvalovat | vytěžování s kontrolou, ISDOC jako jeden ze vstupů |

Jak vytěžování funguje, kde chybuje a jak se měří přesnost, vysvětlujeme v článku [Vytěžování faktur: jak funguje](/blog/vytezovani-faktur-jak-funguje/). Když stavíme [vytěžování faktur na míru](/vytezovani-faktur/), ISDOC v něm nijak nekonkuruje. Faktura s daty se prostě přečte bez odhadu a jde rovnou na kontrolu proti objednávce. Nejvíc práce pak zbývá u PDF a skenů.

## ISDOC vs. Peppol a evropská e-faktura: kdy řešit víc

ISDOC je český standard. Evropská e-fakturace stojí na jiných základech.

Evropská norma EN 16931 určuje, jaké údaje e-faktura obsahuje. Staví na ní i síť Peppol, přes kterou se e-faktury doručují ([dokumentace Peppol BIS Billing 3.0](https://docs.peppol.eu/poacc/billing/3.0/)). ISDOC mezi formáty Peppolu není. Peppol sám [o sobě říká](https://peppol.org/about/), že není portál: firma se připojí přes akreditovaného poskytovatele.

Prakticky:

- **Fakturujete jen v Česku.** ISDOC vám stačí. Česko povinnou e-fakturu mezi firmami zatím nemá.
- **Máte slovenské odběratele nebo dodavatele.** Slovensko od 1. 1. 2027 zavádí [povinné e-faktury](https://www.financnasprava.sk/sk/podnikatelia/dane/dan-z-pridanej-hodnoty/e-faktura) přes Peppol pro tamní plátce DPH. Když fakturujete z Česka a na Slovensku nejste usazení, povinnost nemáte, ale odběratel o e-fakturu může požádat. Podrobnosti jsou v článku [E-faktura: od kdy je povinná](/blog/e-faktura-povinna-od-kdy/).
- **Obchodujete s firmami v EU.** U přeshraničních obchodů přijde e-faktura od 1. 7. 2030. Při výběru dalšího účetního programu se proto ptejte i na EN 16931 a Peppol, ne jen na ISDOC.

ISDOC tím neztrácí smysl. Na přepisování tuzemských faktur funguje dnes a nic se kvůli tomu kupovat nemusí.

## Co s tím udělat jako první

Tohle zvládnete za jedno odpoledne s účetní:

:::kroky
1. Vytáhněte si seznam dodavatelů, od kterých vám chodí nejvíc faktur, a u posledních faktur zkontrolujte přílohy PDF a e-mailu.
2. Spočítejte, kolik faktur měsíčně už ISDOC nese a přesto se opisuje.
3. Zjistěte, jestli váš účetní program umí import ISDOC a jestli ho máte v licenci (u Money S3 jde o modul Inbox).
4. Dodavatele, kteří ISDOC neposílají, požádejte, ať ho začnou přikládat. Běžné účetní programy to umějí.
5. Zkontrolujte, jestli ISDOC posíláte vy svým odběratelům, a pokud ne, zapněte to.
6. Teprve na faktury, které zbudou bez dat, řešte vytěžování.
:::

Po tomhle odpoledni máte dvě čísla: kolik faktur měsíčně se načte samo a kolik jich zbude na ruční přepis. Podle toho druhého se pozná, jestli se [vytěžování faktur](/vytezovani-faktur/) vyplatí, nebo jestli vám stačí to, co už máte. S těmi dvěma čísly je i telefonát o tom, co dál, mnohem konkrétnější.

## Časté otázky

### Co je ISDOC faktura?

Elektronická faktura v českém formátu ISDOC. Údaje jsou v ní uložené jako data, takže je účetní program načte bez přepisování. Chodí jako samostatný soubor s příponou .isdoc nebo .isdocx, případně vložená do PDF jako příloha. Formát spravuje Ministerstvo vnitra, aktuální verze je 6.0.2.

### Jak otevřít soubor ISDOC?

Nejjednodušší je naimportovat ho do účetního programu, který ISDOC podporuje, třeba POHODY, Money S3 nebo ABRY. PDF s vloženým ISDOC otevřete v běžném prohlížeči PDF jako normální fakturu. Data uvidíte v panelu příloh, například v Adobe Acrobat Readeru pod ikonou kancelářské sponky.

### Jak udělat import ISDOC do POHODY?

POHODA podle [Stormwaru](https://www.stormware.cz/33-vychytavek/hromadny-import-ISDOC/) načte přijatou i vydanou fakturu ze souboru .isdoc, .isdocx i z PDF s přiloženým ISDOC, přes průvodce v nabídce [Soubor/Datová komunikace](https://portal.pohoda.cz/dane-ucetnictvi-mzdy/ucetnictvi/elektronicka-fakturace-v-programu-pohoda). Víc faktur najednou naimportujete hromadně, když je uložíte do jedné složky.

### Je ISDOC totéž co Peppol?

Ne. ISDOC je český formát faktury. Peppol je mezinárodní síť pro doručování e-faktur a jeho fakturační specifikace vychází z evropské normy EN 16931. Pro tuzemské faktury vám ISDOC stačí. Peppol řešte, když o něj požádají slovenští nebo jiní zahraniční partneři.

### Potřebuji k ISDOC vytěžování faktur?

U faktur, které ISDOC nesou, ne. Ty program načte sám a přesně. Vytěžování se vyplatí u faktur, které chodí jen jako PDF nebo sken, a tam, kde chcete faktury automaticky porovnávat s objednávkami, hlídat duplicity a posílat je ke schválení.

Zaujalo vás, jak dostat přijaté faktury do účetnictví bez přepisování? [Domluvte si telefonát](/kontakt/) a zjistěte, jak můžeme i vám pomoci šetřit čas a klidně spát.

---
title: "Přechod na jiný účetní program: co převést a kdy přepnout"
description: "Co se při změně účetního programu převede a co zůstane v archivu, kdy přepnout a jak ověřit saldo a sklad dřív, než zákazníkům odejdou špatné upomínky."
date: 2026-12-15
author: Tomáš Andrlík
category: ERP a propojení systémů
service: migrace-dat
draft: true
---

Při přechodu na jiný účetní program se obvykle převádí adresář, skladové karty, ceník, neuhrazené faktury a počáteční stavy. Starší roky a část dokladů zůstávají ve starém programu, který si necháte jako archiv. Nejlépe se přepíná k začátku účetního období, a když to nejde, aspoň k prvnímu dni měsíce. Hotovo je teprve ve chvíli, kdy vám s účetní sedí saldo, stav skladu a počty záznamů ve starém i novém programu.

:::kostka
- Než cokoli převedete, sepište, co je na starý program napojené: e-shop, banka, CRM, sklad, mzdy. Každé napojení se musí přepojit, jinak se začne přepisovat ručně.
- Co jde převést, určuje cílový program a jeho nástroj. Podle dokumentace výrobců se historie dokladů celá nepřevádí, třeba migrační nástroj ABRA Flexi bere z POHODY jen aktuální období.
- Přepněte k 1. lednu (u kalendářního roku), jinak k prvnímu dni měsíce. Uprostřed měsíce ne.
- Uklízí se před stěhováním, ne po něm. Duplicity v adresáři a mrtvé skladové karty by se jinak přestěhovaly s vámi.
- Účetní záznamy se podle zákona uchovávají 5 nebo 10 let, mzdové listy pro důchodové pojištění 45 let. Starý program proto nezavírejte, dokud nevíte, jak se k datům dostanete.
:::

Tenhle článek začíná tam, kde končí výběr. Jestli ještě vybíráte, začněte [srovnáním POHODA, Money a ABRA](/blog/pohoda-money-abra-srovnani/). Jak takové stěhování děláme my, od úklidu po protokol shody, popisuje stránka [migrace dat](/migrace-dat/).

## Než začnete: co je na starý program napojené

Účetní program málokdy stojí sám. Chodí do něj objednávky z e-shopu, výpisy z banky, faktury z CRM, přijaté faktury z e-mailu. A ven z něj odchází třeba export pro mzdovou účetní nebo podklady pro reporty.

Při změně účetního programu se tohle všechno přeruší. Nový program o e-shopu neví. Pokud napojení nepřepojíte do dne přepnutí, někdo začne objednávky opisovat ručně. A to „jen na pár týdnů“ se umí protáhnout na rok.

Udělejte si proto seznam. Pro každé napojení zapište tři věci: odkud data přicházejí, kdo napojení dodal a jestli existuje i pro nový program. U e-shopu na Shoptetu se podívejte do katalogu doplňků, jak píšeme v článku o [propojení Shoptetu s účetnictvím](/blog/shoptet-propojeni-s-ucetnictvim/). U věcí na míru se zeptejte dodavatele. Co se nedá přepojit hotovým doplňkem, řeší [propojení systémů](/propojeni-systemu/).

## Co se obvykle převádí a co ne

Obecnou odpověď „převede se všechno“ v dokumentaci výrobců nenajdete. Každý nástroj má hranice, Stormware a ABRA je popisují otevřeně, Money je určí až po analýze vašich dat. Tady je, co uvádějí sami, stav jejich dokumentace k 15. 12. 2026.

| Kam přecházíte | Nástroj | Co podle výrobce převede | Co podle výrobce nepřevede |
|---|---|---|---|
| do POHODY | Průvodce importem v POHODĚ | data do některých agend z formátů .mdb, .dbf a .xlsx | položky dokladů a vazbu mezi uhrazeným a hradícím dokladem ([Stormware](https://www.stormware.cz/podpora/faq/pohoda/?id=934)) |
| do POHODY | Import technickou podporou Stormware | za úplatu většinu dat účetnictví, i ta, která uživatelský import neumí ([Stormware](https://www.stormware.cz/podpora/faq/pohoda/?id=934)) | cenu stránka neuvádí, službu objednáváte předem |
| z POHODY do ABRA Flexi | Migrační nástroj ABRA Flexi | adresář s kontaktními osobami a účty, vydané a přijaté faktury (s úhradami i bez), pokladnu, skladové karty a ceník | předchozí období (zůstatky se do ABRA Flexi zadají jako počáteční stavy), pohyby skladu, interní doklady, objednávky, bankovní výpisy, majetek, mzdy, deník, hlavní knihu a sestavy ([ABRA Flexi](https://podpora.flexibee.eu/en/articles/9799594-data-migration-from-pohoda-system)) |
| do Money S3 | Převod do Money S3 | z tabulek skladové karty, adresář, hlavičky faktur, pohledávky a závazky, doklady přes XML. Jednorázový převod udělá technik Money a dodá data už ve formátu Money ([Money](https://money.cz/navod/money-s3-prevody-dat/)) | konkrétní program, ze kterého převádíte, stránka nejmenuje. Rozsah se určuje po analýze vašich dat |

Pro přechod z POHODY na Money tedy platí: Money obecný převod z jiných systémů nabízí, ale co přesně z vaší POHODY přenese, vám řekne až technik Money nad vzorkem dat. Převod dat z POHODY do ABRA Flexi je popsaný podrobněji a je z něj vidět typický vzorec. Stěhuje se to, s čím budete dál pracovat. Historie zůstává ve starém programu.

:::pozor
Mzdy a majetek hlídejte zvlášť. Migrační nástroj ABRA Flexi je z POHODY podle výrobce nepřevádí vůbec. Pokud je vede přímo vaše účetní nebo mzdová účetní v jiném programu, domluvte s ní, kde budou vedené po přepnutí, dřív než podepíšete novou licenci.
:::

## Kdy přepnout: začátek období, začátek měsíce a proč ne uprostřed

Nejčistší termín je začátek účetního období. U firmy s kalendářním rokem tedy 1. leden. Starý rok uzavřete ve starém programu, do nového převedete jen počáteční stavy, neuhrazené faktury a sklad. Celý rok pak máte v jednom programu a účetní nemusí sestavovat přehledy ze dvou.

Změna účetního programu v průběhu roku jde taky. Jen je s ní víc práce. Do nového programu se kromě zůstatků převádějí obraty od začátku roku, aby seděla rozvaha a výkaz zisku a ztráty. Čtvrtletní plátci DPH by navíc skládali přiznání za čtvrtletí ze dvou programů, proto přepínají nejlépe k začátku čtvrtletí. Když už přepínáte během roku, tak aspoň k prvnímu dni měsíce.

Se starým programem počítejte ještě pár týdnů po přepnutí. Přiznání k DPH a kontrolní hlášení za poslední období v něm se podávají až v měsíci následujícím, do 25 dnů po jeho skončení ([§ 101 a § 101e zákona o DPH](https://e-sbirka.gov.cz/sb/2004/235)).

Uprostřed měsíce nepřepínejte. Půlka faktur by byla v jednom programu, půlka v druhém, a kontrolní hlášení i inventura skladu by se dělaly na dvou místech.

Nezapomeňte na lidi. Termín přepnutí domluvte s účetní a s technikem výrobce s předstihem, protože konec a začátek roku je pro obojí nejvytíženější doba.

## Úklid před stěhováním: duplicity, číselníky, staré zásoby

Převod přestěhuje data přesně taková, jaká jsou. I s chybami. Proto se uklízí předem.

Co uklidit nejdřív

- **Duplicity v adresáři.** Stejná firma třikrát, jednou s IČO, jednou bez, jednou se starou adresou. Jak vznikají a proč vadí, popisujeme v článku [jak zavést CRM do firmy](/blog/jak-zavest-crm-do-firmy/). V účetnictví platí totéž co v CRM.
- **Neuhrazené faktury, které se nikdy neuhradí.** Patří k nim staré nedoplatky a přeplatky v haléřích. Vyřešte je s účetní ještě ve starém programu, jinak se z nich stane věčná položka v novém saldu.
- **Číselníky.** Střediska, zakázky, typy dokladů, předkontace, řady čísel. Co se už pět let nepoužívá, do nového programu nestěhujte. Nový program je příležitost číselníky zkrátit.
- **Staré zásoby a skladové karty.** Karty s nulovým stavem a bez pohybu roky, zboží, které už neprodáváte. Před převodem rozhodněte, co se přenese a co zůstane jen v archivu.

Úklid je práce pro někoho, kdo zná vaše data. Technik výrobce převede, co dostane, ale nerozhodne, který ze tří záznamů téže firmy platí. S tímhle umíme pomoct: adresář a číselníky [uklidíme před migrací](/migrace-dat/) a sporné případy dostanete ke schválení.

## Zkušební převod a kontrola: počty, saldo, stav skladu

Ostrý převod nikdy nedělejte jako první. Nejdřív se data převedou do zkušební firmy nebo kopie. Ostrý program zůstává netknutý a vy máte čas zkontrolovat, co kam dopadlo.

Kontrolujte tři věci, protože tam se chyby ukážou nejdřív:

| Co | Jak poznat, že sedí |
|---|---|
| Počty záznamů | počet firem v adresáři, skladových karet a neuhrazených faktur je stejný v obou programech, nebo víte, proč se liší (třeba o sloučené duplicity) |
| Saldo | součet neuhrazených pohledávek a závazků ke dni přepnutí se shoduje, ideálně i po jednotlivých odběratelích |
| Stav skladu | množství a hodnota zásob po skladech se shodují se stavem ve starém programu ke dni přepnutí |

Projděte i detaily, které se na součtech neukážou. Diakritika v názvech firem, kódy zboží s nulou na začátku, DIČ zahraničních firem, splatnosti. Pár náhodných faktur otevřete v obou programech vedle sebe.

Výsledek si zapište. Krátký protokol, co se porovnávalo, s jakým výsledkem a kdo to odsouhlasil, oceníte za rok při uzávěrce nebo kontrole. Proč u každého přechodu na nový systém rozhoduje právě ověření, a ne samotný převod, popisujeme v článku [AI přepsala systém, rozhodlo ověření](/blog/ai-prepsala-system-rozhodlo-overeni/).

:::pozor Jak se to typicky pokazí
Modelový příklad: převod proběhne v pátek, v pondělí se fakturuje v novém programu. Ve středu zavolá zákazník, že mu přišla upomínka na fakturu, kterou zaplatil v prosinci. Úhrada se ve starém programu spárovala, do nového se ale převedla jen faktura bez úhrady. Kontrola salda po odběratelích by to odhalila ještě před přepnutím.
:::

## Co se starým programem a doklady v něm

Starý program nevyhazujte. Je to váš archiv.

Lhůty úschovy dává zákon. Podle [§ 31 zákona o účetnictví](https://e-sbirka.gov.cz/sb/1991/563) se účetní závěrka a výroční zpráva uchovávají 10 let od konce účetního období, účetní doklady, účetní knihy, odpisové plány a inventurní soupisy 5 let. Daňové doklady podle [§ 35 zákona o DPH](https://e-sbirka.gov.cz/sb/2004/235) 10 let od konce zdaňovacího období, ve kterém se plnění uskutečnilo. Pokud jste ve starém programu vedli i mzdy, počítejte s mnohem delší lhůtou: mzdové listy a záznamy potřebné pro důchodové pojištění se podle [§ 35a zákona č. 582/1991 Sb.](https://e-sbirka.gov.cz/sb/1991/582) uchovávají 45 kalendářních let po roce, kterého se týkají. Jaké lhůty platí pro vaše konkrétní doklady, potvrdí účetní nebo daňový poradce.

Zákon o účetnictví v [§ 33](https://e-sbirka.gov.cz/sb/1991/563) dovoluje převést účetní záznam do jiné formy, pokud obsah zůstane shodný s originálem. Prakticky to znamená dvě možnosti. Buď necháte starý program běžet jen pro čtení, nebo z něj data vyexportujete do formátu, který přečtete i bez něj.

Než zrušíte licenci nebo smlouvu na servis, ověřte u výrobce, jestli půjde program dál spustit a data prohlížet. A zapište si, kde archiv je a kdo k němu má přístup. Za sedm let to nikdo nebude vědět.

## Sami, technik výrobce, nebo někdo třetí?

Rozdělte si práci podle toho, kdo za co ručí.

| Kdo | Za co ručí |
|---|---|
| Technik výrobce | Zná svůj program nejlíp. Samotný převod dokladů a počátečních stavů nechte na něm. Stormware, Money i ABRA takovou službu nabízejí za úplatu, ABRA pro přechod z POHODY vlastním migračním nástrojem pro ABRA Flexi. |
| Účetní | Za to, že účetnictví po přepnutí sedí. Odsouhlasí saldo, zůstatky a sklad a rozhodne o termínu. Bez ní přepnutí neplánujte. |
| Vy | Rozhodujete, co se stěhuje a co zůstane v archivu, a hlídáte napojení na okolní systémy. |
| Někdo třetí | Dává smysl tam, kde nástroj výrobce končí. Když data před převodem potřebují úklid, když se zároveň mění víc systémů, nebo když chcete mít výsledek odsouhlasený v protokolu. |

Tohle dělá naše [migrace dat](/migrace-dat/). Začínáme diagnostikou na vzorku vašich dat. Účetnictví vám nevedeme, data uklidíme, převod ověříme a stavy s vaší účetní odsouhlasíme.

Pokud zároveň zvažujete, jestli vedle účetnictví nepotřebujete systém na sklad nebo výrobu, přečtěte si článek [ERP pro malou firmu](/blog/erp-pro-malou-firmu/). Je lepší to vědět před migrací než po ní.

## Co s tím udělat jako první

Tohle zvládnete s účetní za jedno odpoledne, ještě než oslovíte výrobce.

:::kroky
1. Sepište všechno, co je na starý program napojené: e-shop, banka, CRM, sklad, mzdy, exporty. U každého napojení zjistěte, jestli existuje i pro nový program.
2. Rozhodněte s účetní termín přepnutí. Ideálně 1. leden, jinak první den měsíce.
3. Projděte adresář a skladové karty a odhadněte, kolik je duplicit a mrtvých položek.
4. Zeptejte se výrobce nového programu, co přesně z vašeho starého programu převede a co ne. Odpověď chtějte písemně.
5. Domluvte, kde bude archiv starého programu, kdo k němu má přístup a do kdy ho potřebujete.
:::

## Časté otázky

### Jak převést účetnictví do nového systému?

Obvykle převodem počátečních stavů, adresáře, skladových karet a neuhrazených faktur. Převod dělá technik výrobce nového programu, Stormware, Money i ABRA ho nabízejí jako placenou službu. Historie z minulých let zůstává ve starém programu jako archiv.

### Kdy je nejlepší změnit účetní program?

K začátku účetního období, u kalendářního roku k 1. lednu. Převádějí se pak jen počáteční stavy a celý rok máte v jednom programu. Když to nejde, přepněte k prvnímu dni měsíce, ne uprostřed.

### Jde změnit účetní program v průběhu roku?

Jde, ale do nového programu je potřeba převést i obraty od začátku roku a čtvrtletní plátce DPH by měl přepnout k začátku čtvrtletí, jinak přiznání skládá ze dvou programů. Postup a termín domluvte předem s účetní.

### Převede se při přechodu z POHODY celá historie dokladů?

Obvykle ne. Migrační nástroj ABRA Flexi přenese z POHODY jen aktuální období, předchozí období se zadá jen počátečními stavy. Co z POHODY převede Money, určí jejich technik po analýze dat. A když jdete opačným směrem, do POHODY, její průvodce importem podle Stormware nenačte položky dokladů ani vazby mezi fakturou a úhradou.

### Jak dlouho musím uchovávat data ze starého účetního programu?

Účetní doklady a knihy 5 let a účetní závěrku 10 let od konce účetního období podle zákona o účetnictví, daňové doklady 10 let podle zákona o DPH. Pokud jste ve starém programu vedli mzdy, mzdové listy se uchovávají 45 let po roce, kterého se týkají. Co platí pro vás, potvrdí účetní. Do té doby musí jít data otevřít, ve starém programu nebo v exportu.

Zaujalo vás, jak přestěhovat vaše data bez ztrát a ručního přepisování? [Domluvte si telefonát](/kontakt/) a zjistěte, jak můžeme i vám pomoci šetřit čas a klidně spát.

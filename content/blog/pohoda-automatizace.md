---
title: "POHODA a automatizace: co zvládne sama a co jí doplnit"
description: "Co POHODA umí automaticky už v základu, co jde propojit s e-shopem, CRM a bankou a kde se kolem ní dál přepisuje ručně. Stav podle výrobce k 12/2026."
date: 2026-12-14
author: Tomáš Andrlík
category: ERP a propojení systémů
service: pohoda
draft: true
---

POHODA sama umí víc, než většina firem využívá: stáhne a zaúčtuje bankovní výpisy, spáruje platby s fakturami, načte elektronické faktury a ve vyšších řadách pravidelně komunikuje s e-shopem. Končí tam, kde data vznikají jinde. Objednávky z e-shopu, vyhrané obchody z CRM a faktury dodavatelů v PDF do ní dál někdo opisuje. Tohle jde doplnit propojením a tam se dá ušetřit nejvíc.

:::kostka
- POHODA pokryje účetnictví, fakturaci, sklad a banku. Co se v ní automaticky děje, záleží na řadě a variantě, kterou máte.
- Homebanking s importem a zaúčtováním výpisů mají všechny varianty kromě Mini. Plánované úlohy, třeba import faktur ISDOC nebo stahování výpisů z banky, přibyly i do základní řady (podle Stormware, stav k 14. 12. 2026).
- Ručně se nejčastěji přepisují objednávky z e-shopu, vyhrané obchody z CRM, faktury dodavatelů bez ISDOC a informace o úhradách směrem k obchodu.
- Než si necháte cokoli stavět, zkontrolujte, co už v POHODĚ platíte a nemáte zapnuté. Často tam něco je.
- Zaúčtování a výjimky zůstávají na účetní. Propojení jí ubere opisování. Odpovědnost za účetnictví má dál ona.
:::

## Co účetní program POHODA pokrývá a pro jak velkou firmu

POHODA od Stormware je účetní a ekonomický program. Fakturace, účetnictví nebo daňová evidence, banka, pokladna, sklad, objednávky a zakázky. Pro typickou firmu s fakturací a skladem to znamená, že peníze žijí na jednom místě.

Stormware ji prodává ve třech řadách: základní POHODA, POHODA SQL a POHODA E1. Základní řada má varianty od Mini po Komplet, řady SQL a E1 od Jazz po Komplet. Podle [srovnání variant na stormware.cz](https://www.stormware.cz/pohoda/varianty/) se ceny pohybují od 2 980 Kč za Mini po 34 980 Kč za E1 Komplet, bez DPH (stav k 14. 12. 2026). Jde o jednorázové pořízení licence. Od dalšího roku se k ní podle [ceníku POHODY](https://www.stormware.cz/pohoda/cenik.aspx) platí roční SERVIS, v roce nákupu je zdarma. Pro majitele z toho plyne jedna praktická věc: dvě firmy „s POHODOU“ můžou mít v rukou dost odlišné nástroje. Než se začne řešit automatizace, je dobré vědět, kterou variantu máte.

Vedle desktopové POHODY existuje online fakturace mPOHODA. Podle [ceníku mPOHODY](https://www.mpohoda.cz/cenik/) stojí verze Pro 3 580 Kč ročně bez DPH (ceny platné od 1. 9. 2026, stav k 14. 12. 2026). Propojení s e-shopem a jinými systémy přes API i napojení na AI asistenty uvádí mPOHODA jen u verze Pro. Ve verzích Start a Basic je ceník neuvádí.

Pokud teprve vybíráte účetní program, začněte srovnáním [POHODA, Money, nebo ABRA](/blog/pohoda-money-abra-srovnani/).

## Co umí automaticky už v základu

Tohle jsme ověřili v dokumentaci Stormware 14. 12. 2026. Bez vývoje a bez dodavatele, jen nastavením.

**Banka.** Homebanking umí podle [srovnání variant](https://www.stormware.cz/pohoda/varianty/) export příkazů a import a zaúčtování výpisů, a to ve všech variantách kromě Mini. Funkce Automatická likvidace páruje platby s doklady podle nastavených pravidel ([novinky verze Říjen 2024](https://www.stormware.cz/pohoda/verze13800/)). Od verze Leden 2026 si můžete pro každý bankovní účet naplánovat automatické stahování pohybů z banky ([novinky verze Leden 2026](https://www.stormware.cz/pohoda/verze14200/)), podle FAQ Stormware i v základní řadě. Ruční přepisování výpisů a párování plateb s variabilním symbolem by proto ve firmě s POHODOU (mimo variantu Mini) být nemělo.

**Plánované úlohy.** Agenda Automatické úlohy spouští vybrané činnosti podle plánu. Ve verzi Květen 2025 přibyla i do základní řady, nejdřív pro import ISDOC ([novinky verze Květen 2025](https://www.stormware.cz/pohoda/verze14000/)), dnes v ní podle FAQ Stormware jde naplánovat i import bankovních pohybů. Úplný seznam činností má jen řada E1. Synchronizaci skladů a XML komunikaci uvádí Stormware jen u E1, automatickou úlohu pro internetový obchod u řad SQL a E1 ([FAQ Stormware k automatickým úlohám](https://www.stormware.cz/podpora/faq/pohoda/306/K-cemu-slouzi-agenda-Automaticke-ulohy/?id=3356)). Zeptejte se účetní, které úlohy vaše řada nabízí a které z nich opravdu běží.

**Elektronické faktury.** Fakturu ve formátu ISDOC POHODA načte sama, včetně PDF, ke kterému je ISDOC přiložený ([Stormware: import faktury z PDF](https://www.stormware.cz/33-vychytavek/import-faktury-PDF/)). Údaje se nepřepisují. Dodavatele, kteří ISDOC umějí, proto požádejte, ať ho posílají. Nic vás to nestojí a opisování jejich faktur zmizí.

**Výměna dat s jinými systémy.** POHODA má rozhraní pro import a export. Importovat jde podle [seznamu podporovaných dokladů](https://www.stormware.cz/pohoda/xml/dokladyimport/) mimo jiné faktury, objednávky, banku, příjemky, výdejky, zakázky, adresy a zásoby. Automatické spouštění XML komunikace s e-shopy přímo z programu uvádí Stormware ve [srovnání variant](https://www.stormware.cz/pohoda/varianty/) u řady E1 (Jazz, Standard, Premium a Komplet). Automatickou úlohu pro internetový obchod ale FAQ k automatickým úlohám uvádí i u řady SQL. Pro vás z toho plyne hlavně to, že doklady do POHODY zapisovat jde a kvůli propojení program měnit nemusíte.

:::pozor
Stormware POHODU pravidelně aktualizuje a funkce se mezi verzemi přesouvají do nižších řad. Co výše platí k 14. 12. 2026, si u své verze ověřte v novinkách verzí nebo u svého prodejce POHODY.
:::

## Kde se kolem POHODY přepisuje: e-shop, CRM, přijaté faktury, banka

POHODA umí dost. Ruční práce vzniká na hranách, tam, kde data přicházejí odjinud nebo kde je někdo potřebuje vidět mimo účtárnu.

**E-shop.** Každou objednávku z e-shopu někdo otevře, opíše zákazníka a položky do POHODY a vystaví fakturu. Když se překlep trefí do variabilního symbolu, platba se nespáruje a dohledává se ručně. Stav skladu se mezitím v e-shopu a v POHODĚ rozejde. Pro Shoptet to podrobně rozebírá článek [jak propojit Shoptet s účetnictvím](/blog/shoptet-propojeni-s-ucetnictvim/).

**CRM.** Obchod a účtárna spolu mluví e-mailem. Obchodník napíše, ať se vystaví faktura, účetní ji opíše. Zpátky nejde nic, takže obchodník nabízí další zakázku klientovi, který dva měsíce neplatí.

**Přijaté faktury.** ISDOC posílá jen část dodavatelů. Zbytek chodí jako obyčejné PDF, často do několika různých schránek. Na konci měsíce je někdo dohledává a opisuje do POHODY položku po položce.

**Banka.** Párování podle variabilního symbolu a dalších pravidel POHODA zvládne. Platba, kterou žádné pravidlo nezachytí, třeba bez symbolu nebo s chybným symbolem, skončí mezi nespárovanými a účetní ji řeší ručně. A informace „zaplaceno“ zůstává v POHODĚ, obchod ani e-shop se o ní nedozví.

:::tip Jak to vypadá ve firmě
Typický týden v back-office: v pondělí export objednávek z e-shopu do Excelu, úprava sloupců, import do POHODY. Postup zná jeden člověk. Ve středu obvolávání kolegů, kdo objednal fakturu od dodavatele, kterou nikdo nečeká. V pátek dotaz obchodníka do účtárny, jestli už klient zaplatil. Nic z toho není účetnictví. Je to přenášení dat mezi systémy.
:::

## Co jde propojit a co to firmě přinese

Většinu přepisování jde nahradit propojením. Čísla o penězích platí dál ta v POHODĚ. Mění se jen to, že podklady do ní přicházejí samy a obchod se sklad se dozví, co potřebují.

| Odkud | Kam | Co zmizí |
|---|---|---|
| Objednávka v e-shopu | Faktura a výdejka v POHODĚ | Opisování zákazníka, položek a dopravy, překlepy v symbolech |
| Zásoby v POHODĚ | E-shop | Ruční dorovnávání skladu, prodej zboží, které už nemáte |
| Vyhraný obchod v CRM | Faktura nebo záloha v POHODĚ | E-maily „vystav prosím fakturu“ a jejich opisování |
| Úhrada v POHODĚ | CRM a e-shop | Telefonáty do účtárny, nabídky klientům s dluhem |
| Platba bez symbolu nebo s chybou | Návrh pro účetní, ke které faktuře nejspíš patří | Dohledávání plateb po jedné, účetní jen potvrdí |
| Faktura dodavatele v PDF z e-mailu | Přijatá faktura v POHODĚ, připravená k zaúčtování | Dohledávání po schránkách a opisování položek |
| B2B objednávka v PDF nebo Excelu | Přijatá objednávka v POHODĚ | Ruční zakládání objednávek obchodní podporou |
| Data z POHODY, CRM a e-shopu | Měsíční přehled pro vedení | Skládání reportu v Excelu |

Nad propojenými daty pak může pracovat AI asistent: ráno pošle přehled faktur, které propadly, i s tím, čí je to klient. Odeslání upomínky potvrzuje člověk.

Který řádek je váš a jestli na něj nestačí hotový doplněk, projdeme za 30 minut nad vaší POHODOU. Jak to probíhá, popisuje stránka [napojení na POHODU](/pohoda/).

Přijaté faktury jsou nejčastější první krok, protože je má každá firma. Faktury ze schránky se vytěží, zkontrolují proti objednávce a připraví pro účetní. Jak to funguje a kde jsou limity, popisuje článek [vytěžování faktur: jak funguje](/blog/vytezovani-faktur-jak-funguje/), samotnou službu najdete na stránce [vytěžování faktur](/vytezovani-faktur/).

Pro e-shop existují hotové doplňky. Jen v [katalogu doplňků Shoptetu](https://doplnky.shoptet.cz/category/ucetnictvi) je v kategorii Účetnictví několik doplňků pro POHODU. Náš názor: máte-li jeden sklad a jednoduchý ceník, hotový doplněk je správná volba a na míru nic stavět nemusíte. Na míru se vyplatí doplňovat to, co doplněk neumí, třeba druhý sklad, střediska, vlastní číselné řady nebo propojení s CRM.

:::pozor
Do účetnictví se nemá nic zapsat naslepo. Neznámý odběratel, jiná sazba DPH nebo doklad do uzavřeného období musí nejdřív vidět účetní. Dobré propojení nejdřív běží nanečisto a ostře se zapíná, až čísla sedí vaší účetní.
:::

## Kdy POHODA přestává stačit

POHODA je účetní program. Dokud se firma točí kolem faktur, skladu a banky, stačí. Problém nastává, když se do ní snažíte nacpat procesy, pro které stavěná není.

Pár signálů, že narážíte na hranu:

- Zakázky řídíte v Excelu vedle POHODY, protože v ní chybí kroky, které u vás zakázka prochází: zaměření, montáž, předávací protokol, servis.
- Obchod potřebuje historii klienta, schůzky a nabídky. Na to je CRM.
- Technici v terénu potřebují mobilní formulář s fotkami a podpisem zákazníka.
- Vedení chce přehled ziskovosti zakázek, který kombinuje hodiny lidí, materiál a fakturaci.

V takové chvíli nemusíte POHODU měnit. Častěji dává smysl nechat ji na účetnictví a vedle ní mít CRM nebo malé ERP na míru, které s ní sdílí data. Kdy má systém na míru smysl a co obnáší, rozebírá článek [ERP pro malou firmu](/blog/erp-pro-malou-firmu/). Pokud řešíte výměnu účetního programu jako takového, je to jiné rozhodnutí než propojení.

Poctivě i opačně: když vám vzniká pár desítek dokladů měsíčně, propojení se nejspíš nevyplatí. Ručně je zapíšete rychleji, než se cokoli nastaví.

## Co s tím udělat jako první

Než budete s kýmkoli mluvit o propojení, udělejte si během jednoho týdne přehled. Stačí vy a vaše účetní.

:::kroky
1. Zjistěte, jakou řadu a variantu POHODY máte a kterou verzi. Když to nevíte, zeptejte se účetní nebo prodejce, od kterého licenci máte.
2. Projděte s účetní, jestli máte zapnutý homebanking, automatickou likvidaci a automatické úlohy. Zapněte, co máte zaplacené a nevyužíváte.
3. Sepište, odkud do POHODY přicházejí doklady (e-shop, CRM, e-mail, papír) a kdo je zapisuje.
4. Týden si nechte zapisovat, kolik času jde na opisování objednávek a přijatých faktur a kolik dotazů na úhrady přijde z obchodu.
5. Vyberte jedno místo, kde se přepisuje nejvíc. Tím začněte.
:::

:::vypocet
Doklady za měsíc × minuty na jeden doklad ÷ 60 × hodinová cena práce = měsíční cena opisování.
Příklad s viditelnými předpoklady: 400 dokladů × 4 minuty ÷ 60 = necelých 27 hodin. Při ceně práce 400 Kč za hodinu je to zhruba 10 700 Kč měsíčně, bez oprav překlepů a dohledávání. Dosaďte vlastní čísla z kroku 4.
:::

S tímhle přehledem bude první rozhovor o [napojení POHODY](/pohoda/) krátký a konkrétní. Inspiraci, co dalšího jde v back-office převést na systém, najdete v [katalogu automatizací](/katalog/).

## Časté otázky

### Co umí POHODA automaticky?

Homebanking importuje a zaúčtuje bankovní výpisy ve všech variantách kromě Mini a Automatická likvidace páruje platby s doklady. Faktury ve formátu ISDOC, i jako PDF s přiloženým ISDOC, načte POHODA sama. Plánované úlohy, třeba import ISDOC nebo stahování pohybů z banky, má podle [FAQ Stormware](https://www.stormware.cz/podpora/faq/pohoda/306/K-cemu-slouzi-agenda-Automaticke-ulohy/?id=3356) i základní řada, úplný seznam úloh jen řada E1.

### Umí POHODA automaticky párovat platby?

Ano. Homebanking importuje a zaúčtuje bankovní výpisy ve všech variantách kromě Mini a funkce Automatická likvidace páruje platby s doklady podle nastavených pravidel, typicky podle variabilního symbolu, nově i podle párovacího symbolu ([novinky verze Říjen 2024](https://www.stormware.cz/pohoda/verze13800/)). Platby, které žádné pravidlo nezachytí, zůstanou nespárované a řeší je účetní.

### Umí POHODA načíst fakturu z PDF?

Faktury ve formátu ISDOC, i jako PDF s přiloženým ISDOC, POHODA načte sama a import jde naplánovat jako automatickou úlohu. Obyčejné PDF bez ISDOC je potřeba nejdřív vytěžit. Pak jde faktura do POHODY připravená k zaúčtování a účetní ji jen zkontroluje.

### Potřebujeme kvůli automatizaci vyšší řadu POHODY?

Někdy ano, často ne. Část funkcí, třeba synchronizaci skladů nebo XML komunikaci v automatických úlohách, uvádí Stormware jen u řady E1. Propojení s CRM nebo vytěžování faktur na řadě nezávisí. Rozdíl v ceně řad najdete ve [srovnání variant na stormware.cz](https://www.stormware.cz/pohoda/varianty/). Porovnejte ho s tím, co by stálo doplnit jen to, co vám chybí.

Zaujalo vás, co všechno jde kolem vaší POHODY zautomatizovat? [Domluvte si telefonát](/kontakt/) a zjistěte, jak můžeme i vám pomoci šetřit čas a klidně spát.

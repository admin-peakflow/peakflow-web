---
title: "Automatizace fakturace: vystavení, upomínky a párování plateb"
description: "Od hotové práce po zaplacenou fakturu: vystavení ze zakázky, odeslání, párování plateb a upomínky. Co umí POHODA, Money a ABRA samy a co doplnit."
date: 2026-12-15
author: Tomáš Andrlík
category: Automatizace
service: automatizace
draft: true
---

Automatizace fakturace na straně vydaných faktur znamená, že faktura vznikne z dat zakázky, sama odejde odběrateli, platba se k ní sama spáruje a na nezaplacenou přijde upomínka bez toho, aby ji někdo hlídal v tabulce. Velkou část z toho umí účetní programy samy, jen ji firmy často nemají zapnutou. Doplňuje se hlavně to, co leží mimo účetnictví: hotová práce, která se do faktury nedostane včas, a informace o zaplacení, která se nedostane zpátky k obchodu.

:::kostka
- Peníze nečekají jen po splatnosti. Často jich víc stojí ještě před vystavením: práce je hotová a faktura čeká, až na ni někdo bude mít čas. Spočítejte si to ve výpočtu níže.
- Money S3 a ABRA Flexi umí pravidelnou fakturaci, k POHODĚ ji nabízí online fakturace mPOHODA. Všechny tři programy umí automatické párování plateb podle variabilního symbolu. Ověřeno v dokumentaci výrobců 15. 12. 2026.
- Upomínky se liší nejvíc: POHODA je podle dokumentace tiskne ze sestavy, Money S3 je posílá automaticky až s placeným modulem S3 Automatic a ABRA Flexi má aplikaci, která je posílá automaticky podle dnů po splatnosti.
- Na míru se doplňuje vystavení faktury z hotové zakázky, návrh u plateb, které žádné pravidlo nespáruje, a zpráva obchodu, kdo neplatí.
- Telefonát dlužníkovi, splátkový kalendář a rozhodnutí o vymáhání zůstávají na člověku.
:::

## Od hotové práce po peníze na účtu: kde se čeká

Mezi dokončenou prací a penězi na účtu je pět kroků. Zakázka se uzavře, někdo vystaví fakturu, faktura odejde, odběratel zaplatí a platba se spáruje. Když zaplatit zapomene, přijde upomínka.

Každý z těch kroků může stát. A většinou stojí na tom, že jeden člověk čeká na druhého. Technik dokončí montáž v úterý, předávací protokol odevzdá v pátek, účtárna fakturuje v pondělí. Odběratel má třicetidenní splatnost, takže peníze přijdou skoro o týden později, než musely. Nikdo přitom nic neudělal špatně.

O přijatých fakturách jsme psali v článku [vytěžování faktur: jak funguje](/blog/vytezovani-faktur-jak-funguje/). Tady jde o druhou stranu, o peníze, které mají přijít. Co z toho jde převést na systém obecně a jak vybrat, čím začít, shrnuje stránka [automatizace back-office](/automatizace/).

## Automatické vystavování faktur: z dat zakázky, ne z hlavy

Faktura by měla vzniknout z toho, co už ve firmě zapsané je. Ze zakázky, z výkazu hodin, z předávacího protokolu, z vyhraného obchodu v CRM. Když ji účetní skládá z e-mailu „vystav prosím fakturu, je to jako minule, jen o dva metry víc“, vzniká čekání i chyby.

Rozlišujeme tři situace:

**Pravidelná fakturace.** Stejné služby stejným odběratelům každý měsíc: servisní smlouvy, pronájmy, paušály. Tohle řeší účetní programy nebo jejich doplňky a stavět na míru tu většinou nic nemusíte (přehled je v tabulce níže).

**Fakturace ze zakázky.** Montáž, výroba na zakázku, projekt. Částka se liší podle toho, co se opravdu udělalo. Tady účetní program sám nestačí, protože o hotové práci neví. Faktura se dá připravit automaticky ve chvíli, kdy se zakázka uzavře: odběratel, položky, množství, ceny podle smlouvy. Účetní ji zkontroluje a potvrdí.

**Faktura z vyhraného obchodu v CRM.** Obchodník uzavře obchod a v účetnictví vznikne zálohová nebo běžná faktura. Pro Raynet a POHODU to podrobně rozebírá článek [propojení Raynetu a POHODY](/blog/raynet-pohoda-propojeni/). Raynet zavádíme a rozšiřujeme, s licencí a zavedením pomůžeme, víc na stránce [Raynet CRM](/raynet/).

:::tip Modelová situace
Vezměte montážní firmu s deseti techniky. Zakázky žijí v jedné tabulce, protokoly na papíře v autě, faktury v POHODĚ. Účetní fakturuje jednou týdně podle toho, co jí technici odevzdají. Ztracený protokol znamená práci, která se nevyfakturuje, dokud si jí někdo náhodou nevšimne. Informace o hotové práci se k účetní dostává pozdě a po kouskách.
:::

## Odeslání a formát, který odběratel načte

Splatnost běží, až když faktura dojde. A musí dojít na správnou adresu. Velké firmy mají často zvláštní schránku na faktury a fakturu poslanou obchodníkovi do osobní pošty zpracují pozdě nebo vůbec.

POHODA, Money S3 i ABRA Flexi umí poslat fakturu e-mailem. ABRA Flexi a mPOHODA umí pravidelné faktury odeslat i samy, v Money S3 spouští generování a odeslání uživatel (viz tabulka). U faktur ze zakázky se vyplatí, aby se adresa pro faktury brala z karty odběratele a ne z hlavy účetní.

Druhá věc je formát. PDF si přečte člověk. Strojově čitelnou fakturu ve formátu ISDOC si odběratel, jehož program ISDOC umí načíst, vezme rovnou do účetnictví bez opisování. Co ISDOC je a kdo ho načte, vysvětluje článek [ISDOC: co to je](/blog/isdoc-co-to-je/). Pro vás z toho plyne praktická věc: faktura, kterou odběratel nemusí opisovat, se u něj dostane ke schválení rychleji.

## Párování plateb s fakturami

Párování plateb je krok, kde účetní programy umějí nejvíc. Ruční odškrtávání výpisu proti seznamu faktur by ve firmě se zapnutou bankou být nemělo.

- **POHODA** páruje platby s doklady podle pravidel v agendě Pravidla párování dokladů, od verze Říjen 2024 i podle párovacího symbolu ([novinky verze Říjen 2024](https://www.stormware.cz/pohoda/verze13800/)). Stahování pohybů z banky jde od verze Leden 2026 naplánovat pro každý účet ([novinky verze Leden 2026](https://www.stormware.cz/pohoda/verze14200/)).
- **Money S3** páruje automaticky položky se stejnou částkou nebo variabilním symbolem a navrhne i dvojice, kde se údaje neshodují. Povolený rozdíl v částce si nastavíte sami. Umí to od verze 20.602 z roku 2020 ([novinky Money S3 20.602](https://money.cz/novinky-a-tipy/novinky-z-money/produktove-novinky/novinky-money-s3-verze-20-602)).
- **ABRA Flexi** páruje podle variabilního symbolu, částky a čísla účtu v různých kombinacích a u párování podle symbolu a částky toleruje nastavený rozdíl ([nápověda ABRA Flexi](https://podpora.flexibee.eu/cs/articles/5129779-automaticke-parovani-dokladu-wui)).

Problém jsou platby, které žádné pravidlo nezachytí. Odběratel zaplatí dvě faktury jednou platbou, zapomene variabilní symbol nebo pošle o pár korun méně kvůli poplatku. Ty skončí mezi nespárovanými a účetní je dohledává po jedné. Na míru jde doplnit návrh, ke které faktuře platba nejspíš patří, podle odběratele, částky a zprávy pro příjemce. Účetní jen potvrdí.

A pak je tu informace zpátky. Platba je spárovaná v účetnictví, ale obchodník o ní neví. Volá do účtárny, nebo hůř, nabízí další zakázku klientovi, který dva měsíce neplatí. Stav úhrad se dá posílat do CRM nebo ranního přehledu, kde ho obchod uvidí bez telefonátu.

## Automatické upomínky faktur: co poslat samo a kdy má zavolat člověk

Upomínka je místo, kde se automatizace vyplatí nejvíc a kde se zároveň dá nejvíc pokazit. Většina faktur po splatnosti není zlá vůle. Je to faktura ztracená ve schránce, nepodepsaná u vedoucího nebo zapomenutá přes dovolenou. Na takové stačí slušná připomínka pár dní po splatnosti a vyřeší se sama.

Rozumné rozdělení vypadá takhle:

| Kdy | Co | Kdo |
|---|---|---|
| Pár dní před splatností | Připomínka s fakturou v příloze, hlavně u nových odběratelů | automaticky |
| Krátce po splatnosti | Zdvořilá upomínka s fakturou a platebními údaji | automaticky |
| Delší prodlení | Druhá upomínka, upozornění vedení a obchodníka | automaticky, obchodník dostane zprávu |
| Dlouhé prodlení nebo velká částka | Telefonát, domluva splátek, případně vymáhání | člověk |
| Největší zákazníci, spor o fakturu | Nic automaticky, rozhoduje obchod | člověk |

Konkrétní počty dní si nastavte podle svých odběratelů. Jinak to bude u firmy, která fakturuje státním institucím, a jinak u e-shopu s maloobchodem.

:::pozor
Automatická upomínka nesmí odejít na fakturu, která je zaplacená, jen ještě nespárovaná. Nebo na fakturu, o které se s klientem právě jedná. Obojí poškodí vztah víc, než pomůže. Proto se upomínky spouštějí až po spárování výpisu a musí jít faktura ručně vyřadit. ABRA Flexi na to má štítek, kterým fakturu z upomínání vyjmete ([nápověda ABRA Flexi](https://podpora.flexibee.eu/cs/articles/5900890-aplikace-upominky-pouziti)).
:::

## Co umí účetní programy samy (podle dokumentace výrobců)

Než si necháte cokoli stavět, zjistěte, co máte zaplacené. Stav jsme ověřili v dokumentaci výrobců 15. 12. 2026. Funkce se mezi verzemi mění, u své verze si je ověřte u prodejce nebo účetní.

| | POHODA | Money S3 | ABRA Flexi |
|---|---|---|---|
| Pravidelná fakturace | v online fakturaci mPOHODA šablony, podle kterých se doklady samy vystaví a mohou rovnou odejít e-mailem, data se pak předávají do POHODY ([Portál POHODA, 26. 8. 2026](https://portal.pohoda.cz/pro-podnikatele/pravidelna-fakturace-bez-rucni-prace-jak-ji-automatizovat-pri-praci-v-pohode/)) | modul Periodická a hromadná fakturace, součást kompletu Unlimited. Program při spuštění upozorní na plánované faktury a uživatel spustí generování, odeslání v PDF nebo XML-money ([Money](https://money.cz/produkt/periodicka-hromadna-fakturace/)) | odběratelské smlouvy, faktury v pravidelných intervalech, nově vzniklou fakturu umí poslat e-mailem automaticky ([nápověda](https://podpora.flexibee.eu/cs/articles/4062618-automaticke-odesilani-dokladu-z-odberatelskych-smluv)) |
| Párování plateb | automatické párování podle pravidel párování dokladů | automatické párování, návrhy i při neshodě, tolerance rozdílu | automatické párování, volba kritérií, tolerance rozdílu u symbolu a částky |
| Upomínky | tisková sestava Upomínky faktur v prodlení, pro každého odběratele zvláštní stránka ([FAQ Stormware](https://www.stormware.cz/podpora/faq/pohoda/230/Mohu-z-programu-POHODA-vytisknout-upominky/?id=1264&p=2)) | upomínky z kontroly úhrad, texty pro první, druhou a poslední upomínku, tisk nebo odeslání e-mailem ([Money, podvojné účetnictví](https://money.cz/vlastnosti/podvojne-ucetnictvi-s3/)), automatické odesílání v placeném modulu S3 Automatic ([Money](https://money.cz/vlastnosti/automatic-s3/)) | aplikace Upomínky: automatické odesílání podle nastavených dnů po splatnosti pro každý typ upomínky, pro varianty Business a Premium, aktivace přes obchodní oddělení ABRA ([nápověda](https://podpora.flexibee.eu/cs/articles/5900668-aplikace-upominky-nastaveni)) |
| Faktura z hotové zakázky | program o hotové práci mimo něj neví | totéž | totéž |

Automatické e-mailové odesílání upomínek jsme v dokumentaci POHODY nenašli. Money S3 ho nabízí v placeném modulu S3 Automatic.

Náš názor: pravidelnou fakturaci a párování si zapněte v programu, který máte. Stavět je na míru nedává smysl. Doplňovat se vyplatí faktura z hotové zakázky, návrhy u nespárovaných plateb, upomínky tam, kde je program sám neposílá, a zpráva obchodu o tom, kdo neplatí. Jak to řešíme kolem POHODY, popisuje stránka [napojení na POHODU](/pohoda/).

## Kolik peněz stojí ve fakturách po splatnosti

Peníze, které firma vydělala a ještě nemá, jsou úvěr, který dáváte odběratelům zadarmo. Spočítejte si dvě čísla: kolik vás stojí čekání na vystavení a kolik prodlení po splatnosti.

:::vypocet Kolik peněz trvale čeká mimo váš účet
**Předpoklady (vymyšlená čísla, dosaďte svoje):**
- Měsíčně vyfakturujete F. V příkladu 2 000 000 Kč.
- Od hotové práce do odeslání faktury uplyne v průměru V dní. V příkladu 7.
- Po splatnosti platí podíl P faktur, v průměru o D dní. V příkladu 15 % faktur o 20 dní.
- Peníze vás stojí ročně R, třeba úrok kontokorentu, který kvůli tomu čerpáte. V příkladu 8 %.

**Výpočet:**
- Čekání na vystavení: F × V ÷ 30 = 2 000 000 × 7 ÷ 30 ≈ 467 000 Kč, které jsou trvale „venku“.
- Prodlení po splatnosti: F × P × D ÷ 30 = 2 000 000 × 0,15 × 20 ÷ 30 = 200 000 Kč.
- Dohromady zhruba 667 000 Kč. Při 8 % ročně je to kolem 53 000 Kč ročně jen na ceně peněz.

V příkladu stojí víc peněz čekání před vystavením než prodlení odběratelů. Čas účetní na dohledávání plateb a psaní upomínek v tom ještě není.
:::

## Co s tím udělat jako první

Tohle zvládnete s účetní za jeden týden, bez dodavatele:

:::kroky
1. Vezměte deset posledních faktur ze zakázek a u každé zjistěte, kdy byla práce hotová a kdy faktura odešla. Rozdíl v dnech je vaše V.
2. Vytiskněte si z účetního programu seznam pohledávek po splatnosti a spočítejte, kolik peněz v nich je a jak staré jsou.
3. Zeptejte se účetní, jestli máte zapnuté automatické párování a pravidelnou fakturaci a kolik plateb měsíčně páruje ručně.
4. Zjistěte, jak dnes vznikají upomínky: kdo je hlídá, kdy odcházejí a jestli se o nich dozví obchodník.
5. Vyberte jedno místo, kde se čeká nejdéle. Tím začněte.
:::

Když vám vyjde, že se nejdéle čeká mezi hotovou prací a fakturou nebo že účetní dohledává desítky plateb ručně, je to přesně ta část, která se doplňuje na míru. Stačí nám to, co zjistíte v krocích výše, a po telefonu řekneme, co si zapnete sami a co má smysl stavět.

Další procesy rozebírá článek [co automatizovat ve firmě](/blog/co-automatizovat-ve-firme/), hotové nápady pro back-office jsou v [katalogu automatizací](/katalog/).

## Časté otázky

### Jak automatizovat fakturaci?

Začněte tím, co umí váš účetní program a jeho doplňky: pravidelnou fakturaci, automatické párování plateb a e-mailové odesílání. Pak doplňte to, co leží mimo něj, tedy vystavení faktury z hotové zakázky nebo z vyhraného obchodu v CRM. Upomínky pouštějte až po spárování plateb, aby nechodily na zaplacené faktury.

### Umí POHODA posílat upomínky automaticky?

Podle FAQ Stormware umí POHODA vytisknout sestavu Upomínky faktur v prodlení s jednou stránkou pro každého odběratele. Automatické e-mailové odesílání upomínek jsme v dokumentaci Stormware k 15. 12. 2026 nenašli. Upomínky se dají doplnit tak, aby odcházely samy po spárování výpisu.

### Jak funguje automatické párování plateb?

Účetní program porovná pohyby z bankovního výpisu s fakturami podle variabilního symbolu, částky, případně čísla účtu. Co se shoduje, spáruje sám. Platby bez symbolu, se sloučenými fakturami nebo s rozdílem v částce zůstanou nespárované a řeší je účetní, pokud k nim nemá návrh.

### Jak nastavit pravidelnou fakturaci?

V Money S3 slouží modul Periodická a hromadná fakturace, v ABRA Flexi odběratelské smlouvy, k POHODĚ online fakturace mPOHODA se šablonami. Nastavíte odběratele, položky a interval a faktury vznikají podle plánu. Postup pro vaši verzi najdete v nápovědě výrobce.

### Kdy upomínku neposílat automaticky?

U největších zákazníků, u faktur, o kterých se jedná, a u dlouhého prodlení. Tam má zavolat obchodník nebo vedení. Automatická upomínka je dobrá na zapomenuté faktury, ne na spory.

Zaujalo vás, jak zkrátit cestu od hotové práce k zaplacené faktuře? [Domluvte si telefonát](/kontakt/) a zjistěte, jak můžeme i vám pomoci šetřit čas a klidně spát.

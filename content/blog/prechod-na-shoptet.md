---
title: "Přechod na Shoptet z jiné platformy: co převést a kdy přepnout"
description: "Přechod na Shoptet: import převede produkty a zákazníky, objednávky a hesla ne. Jak přesměrovat adresy, ať neztratíte pozice, a co ověřit po přepnutí."
date: 2026-12-14
author: Tomáš Andrlík
category: ERP a propojení systémů
service: shoptet
draft: true
---

Při přechodu na Shoptet převedete importem produkty, kategorie a zákazníky. Objednávky, doklady a hesla zákaznických účtů nepřevedete, ty si ze starého e-shopu vyexportujete a schováte. Přepíná se až nakonec, přesunem domény, když je nový e-shop zkontrolovaný, napojený na účetnictví a staré adresy stránek přesměrované na nové.

:::kostka
- Podle nápovědy Shoptetu jde importovat produkty (tabulka nebo XML) a zákazníky (CSV). Objednávky, zálohové faktury a daňové doklady importovat nejde.
- Hesla zákazníků se nepřenesou. Každý si při prvním přihlášení nastaví nové. Napište jim to v den přepnutí, ať to nevypadá jako chyba.
- Napojení na účetnictví, sklad, dopravce a platební bránu se na Shoptetu staví znovu. Počítejte s tím v plánu už od začátku.
- Pozice ve vyhledávání drží hlavně přesměrování: každá stará adresa produktu, kategorie a článku má mířit na novou.
- Doména se přesouvá jako úplně poslední krok. Výpadek bývá podle Shoptetu v řádu jednotek až nižších desítek minut.
:::

## Kdy se stěhování vyplatí a kdy ne

Migrace e-shopu na Shoptet je projekt na týdny, ne na víkend. Vyplatí se, když vás současné řešení brzdí v něčem, co Shoptet umí bez vývoje: správa produktů, napojení na srovnávače a marketplace, doplňky pro účetnictví nebo hotové šablony. Nebo když běžíte na systému od dodavatele, který už nereaguje, a každá drobná změna znamená čekat týdny.

Nevyplatí se, když vám vadí hlavně vzhled nebo pomalost. To se dá spravit i na stávající platformě a za míň práce. A nevyplatí se uprostřed sezóny. Stěhovat v listopadu e-shop, který dělá třetinu obratu před Vánoci, je zbytečné riziko.

Kolik vás bude Shoptet stát po přechodu (tarif, doplňky, poplatky za platby), rozebírá článek [kolik stojí e-shop na Shoptetu](/blog/kolik-stoji-e-shop-na-shoptetu/). Jestli vám na Shoptetu pak bude chybět úprava šablony, košíku nebo propojení se systémy, to je naše práce: [Shoptet na míru](/shoptet/).

## Co převede import produktů a zákazníků do Shoptetu a co ne

Než cokoli exportujete, sepište si, co všechno váš e-shop obsahuje. Produkty jsou jen část. Podle článku Shoptetu [Přechod na Shoptet z jiného e-shopového řešení](https://podpora.shoptet.cz/prechod-na-shoptet-z-jineho-e-shopoveho-reseni/) a navazujících návodů to vypadá takhle:

| Co | Převede import? | Poznámka podle nápovědy Shoptetu |
|---|---|---|
| Produkty | ano | Z tabulky XLSX, z XML feedu, nebo z feedu pro Heureku, pokud ho starý e-shop má |
| Kategorie | ano, s produkty | Zapisují se jako strom „hlavní kategorie > podkategorie“ ([Import produktů](https://podpora.shoptet.cz/import-produktu/)) |
| Varianty | ano, ale s přípravou | Varianty jednoho produktu musí být v tabulce pod sebou, nejvýš tři parametry na variantu. Z WooCommerce se podle Shoptetu správně nepřenesou |
| Obrázky | ano | V importu jako odkaz na obrázek, takže obrázky musí být v době importu dostupné na webu |
| Zákazníci | ano | Ze souboru CSV, i s fakturační a doručovací adresou a slevami ([Import zákazníků](https://podpora.shoptet.cz/import-zakazniku/)) |
| Hesla zákazníků | ne | Shoptet je nezná ani neumí importovat |
| Objednávky a doklady | ne | Vyexportovat a uschovat, budete je potřebovat pro účetnictví |
| Články a obsahové stránky | v návodu nezmíněno | Počítejte s ručním převodem |
| Přesměrování adres | ano, zvlášť | Vlastní import ze souboru, viz níže |

Stav podle nápovědy Shoptetu k 14. 12. 2026. Před importem si návody otevřete znovu, Shoptet je průběžně upravuje.

Pro řadu platforem má Shoptet samostatné návody, třeba [převod dat z WooCommerce](https://podpora.shoptet.cz/prevod-dat-z-woocommerce-do-shoptetu/), Upgates, PrestaShopu nebo Shopify. U WooCommerce Shoptet rovnou píše, že přenést jde jen některá data a produkty bude potřeba dál upravit, hlavně detaily. Převod si podle téhož návodu můžete udělat sami zdarma, nebo si najmout externího partnera, se kterým uzavíráte smlouvu přímo a cenu si domluvíte předem.

:::pozor
Objednávky a doklady ze starého e-shopu nejdou do Shoptetu nahrát. Než starý e-shop zrušíte, vyexportujte objednávky, faktury a dobropisy za celé období, které musíte archivovat, a uložte je tam, kde je účetní najde. Reklamace na objednávku z loňska se bude řešit podle téhle zálohy.
:::

Většinu práce udělá příprava dat. Jedinečné kódy produktů, sjednocené parametry a varianty, prázdné řádky pryč. Když máte data rozházená ve více systémech, čištění a převod děláme jako samostatnou službu: [migrace dat](/migrace-dat/).

:::tip Z praxe
U e-shopu s matracemi a postelemi jsme převáděli popisky, kategorie a články z externího editoru přímo do Shoptetu: 67 produktů, 15 kategorií a 5 článků. Kromě samotného převodu jsme sjednocovali i parametry, třeba tuhosti matrací, aby stejná vlastnost měla všude stejný název. Totéž vás čeká při stěhování, jen ve větším.
:::

## Zákaznické účty a hesla: co říct zákazníkům

Hesla zákazníků se neukládají v čitelné podobě, takže je nikdo nezná. Shoptet v nápovědě k [importu zákazníků](https://podpora.shoptet.cz/import-zakazniku/) píše, že hesla zákaznických účtů nejde exportovat ani importovat. Zákazník, který se po přechodu zkusí přihlásit, uvidí stránku, kde si požádá o nové heslo.

Z pohledu zákazníka je to drobnost. Když ho ale nikdo nevaruje, vypadá to jako chyba nebo únik dat. Doporučujeme poslat registrovaným zákazníkům krátký e-mail v den přepnutí: e-shop se přestěhoval, účet i adresy zůstaly, jen si při příštím přihlášení nastavte nové heslo. A totéž dát na pár týdnů do lišty nad přihlášením.

Zákaznická data jsou osobní údaje. Nový provozovatel platformy je bude zpracovávat za vás, a podle [čl. 28 GDPR](https://eur-lex.europa.eu/legal-content/CS/TXT/?uri=CELEX:32016R0679) k tomu potřebujete smlouvu o zpracování. Ověřte si, že ji s provozovatelem platformy máte a kde ji najdete. Co v ní má být, popisuje článek o [zpracovatelské smlouvě](/blog/zpracovatelska-smlouva/). Přenášejte jen zákazníky, které opravdu potřebujete. Účty, které deset let nenakoupily, je rozumnější při stěhování smazat než převézt.

## Napojení, která se musí znovu postavit: účetnictví, sklad, doprava, platby

Tady se plán nejčastěji podcení. Starý e-shop byl léta propojený s účetním programem, se skladem, s dopravci a s platební bránou. Nic z toho se se Shoptetem samo nepřestěhuje.

- **Účetnictví.** Pro POHODU, Money S3 i ABRU Flexi existují hotové doplňky v katalogu Shoptetu. Srovnání a jejich hranice najdete v článku [propojení Shoptetu s účetnictvím](/blog/shoptet-propojeni-s-ucetnictvim/). Ověřte číselné řady: první faktura ze Shoptetu nesmí kolidovat s poslední ze starého e-shopu.
- **Sklad.** Rozhodněte, který systém je pro stav zásob ten hlavní. Když účetnictví a e-shop vedou sklad každý zvlášť, po přechodu se stavy rychle rozjedou.
- **Doprava.** Dopravci, výdejní místa, štítky a sledování zásilek se nastavují znovu, včetně cen dopravy podle váhy.
- **Platby.** Nová platební brána znamená novou smlouvu a nové párování plateb s objednávkami v účetnictví.

Když vám hotové doplňky stačí, nic dalšího nestavte. Na míru dává napojení smysl u více skladů, velkoobchodních ceníků nebo vlastních závozů. Kdy e-shop přerůstá do potřeby vlastního systému pro sklad a zakázky, rozebírá článek [ERP pro malou firmu](/blog/erp-pro-malou-firmu/). Co pro e-shopy propojujeme, je na stránce [pro e-shopy](/pro-e-shopy/).

:::tip Z praxe
Pro e-shop s matracemi a postelemi běží v ostrém provozu naše logistická aplikace. Požadavky na přepravu se v ní skládají do týdenního plánu závozů místo Excelu a řidiči dostanou štítky a listy s navigací. Vlastní závozy jsou typická věc, na kterou hotový doplněk nestačí.
:::

## Adresy stránek a vyhledávače: přesměrování

Pozice ve vyhledávání nepatří platformě, patří adresám. Když produkt na starém e-shopu žil na `/matrace-tvrda-90x200`, Google ho zná pod touhle adresou. Na Shoptetu bude mít jinou. Bez přesměrování z ní bude chybová stránka a pozice začne padat.

Google ve svém návodu k [přesunu webu se změnou adres](https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes) doporučuje mít mapu všech starých adres a jejich nových protějšků, trvalá přesměrování (301) přímo na cílovou stránku a nechat je běžet co nejdéle, obecně aspoň rok. Upozorňuje taky, že u středně velkého webu trvá několik týdnů nebo déle, než Google začne ukazovat nové adresy.

Co na to Shoptet podle své nápovědy:

- V administraci (Marketing › Základní SEO › [Přesměrování adres (URL)](https://podpora.shoptet.cz/presmerovani-adres-url/)) jde přesměrování přidávat ručně nebo nahrát ze souboru CSV se starou a novou adresou.
- Import produktů z XML vytvoří přesměrování, když u produktu uvedete jeho původní adresu. U importu z tabulky jen s aktivním doplňkem [Pokročilé SEO](https://doplnky.shoptet.cz/pokrocile-seo) a zapnutým automatickým přesměrováním v jeho nastavení. Doplněk je placený, od tarifu Enterprise je v ceně.
- Kategorie, články a ostatní stránky se změněnou adresou je potřeba přesměrovat zvlášť.

Shoptet také doporučuje zapojit Google Search Console na starém e-shopu několik týdnů před přechodem. Budete pak mít s čím porovnávat, když po přepnutí něco chybí.

## Den přepnutí a kontrola po něm

Přepnutí znamená, že doména začne ukazovat na Shoptet. Shoptet to má popsané v návodu k [přesunu domény](https://podpora.shoptet.cz/presun-na-domenu-pri-prechodu-od-jineho-provozovatele-e-shopu/). E-shop už musí být v ostré, placené verzi a výpadek bývá podle Shoptetu v řádu jednotek až nižších desítek minut. Nameservery domény se přitom nemění, to by podle Shoptetu znamenalo výpadek až 48 hodin. Pokud vám e-maily běží přes stejnou doménu, rozhodněte předem, jestli schránky necháte u současného poskytovatele, nebo je přesunete k Shoptetu. Při přesunu se mění nastavení domény pro poštu a starou poštu je potřeba přenést.

Přepínejte ve dnu, kdy prodáváte nejméně, a ne v pátek odpoledne. Den předem zastavte úpravy produktů na starém e-shopu, ať nová data nezastarají.

Po přepnutí si projděte tenhle seznam. Nejlépe dva lidé, nezávisle:

| Co ověřit | Jak poznáte problém |
|---|---|
| Zkušební objednávka s platbou kartou i převodem | Nedorazí potvrzení, platba se nespáruje |
| Objednávka došla do účetnictví a odečetla se ze skladu | Faktura chybí nebo má špatnou číselnou řadu |
| Zásilka u dopravce | Štítek se nevytvoří, chybí výdejní místa |
| Vzorek 20 starých adres z Search Console | Některá skončí chybovou stránkou |
| Přihlášení zákazníka | Nefunguje obnova hesla |
| Feedy pro srovnávače a reklamu | Hlásí chyby nebo prázdné produkty |

První dva týdny sledujte v Search Console chybové stránky a doplňujte chybějící přesměrování. Mírný pokles návštěvnosti ve vyhledávání je po změně adres běžný. Pokles, který po měsíci neustává, znamená, že někde chybí přesměrování nebo obsah.

## Co s tím udělat jako první

:::kroky
1. Vyexportujte ze starého e-shopu objednávky a doklady za celé období archivace a ověřte s účetní, že jí formát stačí.
2. Sepište všechno, s čím je e-shop propojený: účetnictví, sklad, dopravci, platby, srovnávače, e-mailing.
3. Stáhněte seznam všech adres, které Google u vás zná (Search Console nebo mapa stránek), a seřaďte je podle návštěvnosti.
4. Najděte v nápovědě Shoptetu návod pro svou platformu a zkuste importovat 20 produktů včetně variant na zkušební e-shop.
5. Vyberte termín přepnutí mimo sezónu a od něj počítejte zpátky.
:::

Při stěhování na Shoptet vám můžeme pomoct s přípravou a vyčištěním dat před importem, s mapou přesměrování i s novým napojením na účetnictví a sklad. Pokud to chcete probrat nad svým e-shopem, [domluvte si telefonát](/kontakt/).

## Časté otázky

### Jak převést e-shop z WooCommerce na Shoptet?

Produkty a kategorie vyexportujete z WooCommerce do tabulky, upravíte sloupce podle Shoptetu a naimportujete. Shoptet má k tomu [samostatný návod](https://podpora.shoptet.cz/prevod-dat-z-woocommerce-do-shoptetu/). Varianty se z exportu WooCommerce správně nepřenesou a nastavují se zvlášť. Zákazníky převedete ze souboru CSV, objednávky ne.

### Jde do Shoptetu importovat objednávky ze starého e-shopu?

Ne. Podle nápovědy Shoptetu nejde do nového e-shopu importovat objednávky ani doklady, tedy zálohové a daňové faktury. Před zrušením starého e-shopu je vyexportujte a uschovejte.

### Přenesou se zákazníkům hesla?

Ne. Hesla jsou uložená v nečitelné podobě a Shoptet je importovat neumí. Zákazník si při prvním přihlášení na novém e-shopu nastaví nové heslo. Pošlete zákazníkům v den přepnutí krátký e-mail, ať to nepovažují za chybu.

### Jak při změně platformy e-shopu neztratit pozice ve vyhledávání?

Každou starou adresu produktu, kategorie a článku přesměrujte trvale na novou. Shoptet umí přesměrování nahrát ze souboru. Google doporučuje nechat přesměrování běžet aspoň rok a počítat s tím, že nové adresy začne ukazovat za několik týdnů, u větších webů i později.

### Jak dlouho trvá migrace e-shopu na Shoptet?

Počítejte s týdny. Samotný import zabere nejmíň času. Víc ho spolkne příprava dat, nové napojení na účetnictví, sklad a dopravce a mapa přesměrování. Termín přepnutí plánujte mimo sezónu.

Zaujalo vás, jak přestěhovat váš e-shop bez ztráty dat a pozic? [Domluvte si telefonát](/kontakt/) a zjistěte, jak můžeme i vám pomoci šetřit čas a klidně spát.

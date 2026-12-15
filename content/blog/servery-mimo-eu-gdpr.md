---
title: "Servery mimo EU: co to znamená pro českou firmu a GDPR"
description: "Kdy smíte mít data firmy na serverech mimo EU, proč je Švýcarsko jiný případ než USA a na co se ptát dodavatele. Výhody, rizika a první kroky."
date: 2026-11-30
author: Tomáš Andrlík
category: Data a GDPR
---

Data české firmy smí ležet na serverech mimo EU. Podmínkou je, že jde o zemi, které Evropská komise přiznala odpovídající ochranu osobních údajů, nebo že s dodavatelem máte uzavřené předepsané záruky a máte je podložené vlastním posouzením. Švýcarsko, Velká Británie nebo Japonsko jsou z pohledu GDPR skoro jako EU. USA jsou v pořádku jen u firem zapojených do zvláštního programu. U ostatních zemí na vás leží víc papírování i rizika.

:::kostka
- Rozhoduje, jestli na serveru leží **osobní údaje**: kontakty zákazníků, zaměstnanci, e-maily, záznamy v CRM. U čistě technických dat GDPR předávání neřeší.
- Země s rozhodnutím Komise o odpovídající ochraně (např. Švýcarsko, Velká Británie, Japonsko) jsou pro GDPR prakticky na úrovni EU. Žádné další záruky nepotřebujete.
- USA mají takové rozhodnutí jen pro firmy zapojené do programu **EU-US Data Privacy Framework**. Obě předchozí dohody s USA zrušil soud a proti té současné běží odvolání.
- Server v EU u americké firmy neznamená, že k datům nemá přístup nikdo mimo EU. Ptejte se, kdo k nim má přístup a odkud.
- Server mimo EU může dávat smysl, ale dopředu si sepište, kde vaše data leží a podle čeho se tam smí předávat.
:::

## Kdy se server mimo EU vůbec řeší

GDPR nevadí, kde stojí železo. Vadí mu, když osobní údaje opustí Evropský hospodářský prostor (EU plus Norsko, Island a Lichtenštejnsko). Tomu se říká předání do třetí země a pravidla pro něj má [kapitola V obecného nařízení](https://eur-lex.europa.eu/legal-content/CS/TXT/?uri=CELEX:32016R0679), články 44 až 49.

Osobní údaj přitom není jen rodné číslo. Je to jméno a e-mail kontaktu v CRM, docházka zaměstnanců, zápis z obchodní schůzky s klientem nebo nahrávka hovoru. Ve firmě s obchodem a back-office tak osobní údaje leží skoro v každém systému, který používáte.

Předání se týká i situací, kdy si to člověk neuvědomí. Typicky:

- účetní nebo CRM systém v cloudu, jehož provozovatel sídlí mimo EU,
- AI asistent, který přepisuje schůzky nebo odpovídá na e-maily, a data zpracovává v zahraničí,
- podpora dodavatele, která se k vašim datům připojuje z jiné země. Podle [pokynů Evropského sboru pro ochranu osobních údajů 05/2021](https://www.edpb.europa.eu/our-work-tools/our-documents/guidelines/guidelines-052021-interplay-between-application-article-3_en) se za předání považuje i přístup na dálku ze třetí země, i když data fyzicky zůstanou v EU.

## Tři cesty, jak smí data ven

GDPR zná tři základní cesty. Každá znamená pro firmu jinou míru práce a jiné riziko.

| Cesta | Kdy platí | Co musíte udělat vy |
|---|---|---|
| Rozhodnutí o odpovídající ochraně (čl. 45) | země je na seznamu Evropské komise | v podstatě nic navíc, jen to uvést v informacích o zpracování |
| Vhodné záruky, typicky standardní smluvní doložky (čl. 46) | země na seznamu není, ale dodavatel podepíše doložky schválené Komisí | podepsat doložky, posoudit právo cílové země a zdokumentovat to |
| Výjimky (čl. 49) | např. výslovný souhlas člověka nebo plnění smlouvy s ním | jen pro ojedinělé případy, ne pro běžný provoz systému |

Seznam zemí s rozhodnutím o odpovídající ochraně vede [Evropská komise](https://commission.europa.eu/law/law-topic/data-protection/international-dimension-data-protection/adequacy-decisions_en). K listopadu 2026 na něm jsou Andorra, Argentina, Brazílie, Faerské ostrovy, Guernsey, Izrael, Japonsko, Jersey, Jižní Korea, Kanada (obchodní organizace), Nový Zéland, ostrov Man, Švýcarsko, Uruguay, Velká Británie, USA (jen firmy v Data Privacy Framework) a Evropská patentová organizace. Úřad pro ochranu osobních údajů k tomu [píše](https://uoou.gov.cz/profesional/qa-otazky-a-odpovedi/predavani-osobnich-udaju-do-tretich-zemi), že tyto země jsou „prakticky na úrovni“ členských států EU a předání do nich nevyžaduje žádná dodatečná opatření.

U standardních smluvních doložek ÚOOÚ [připomíná](https://uoou.gov.cz/profesional/qa-otazky-a-odpovedi/predavani-osobnich-udaju-do-tretich-zemi), že je nemusíte hlásit ani nechávat schvalovat. Před předáním byste ale měli posoudit, jestli doložky v cílové zemi opravdu zajistí srovnatelnou ochranu. Tomu se říká posouzení dopadu předání (transfer impact assessment) a odpovědnost za něj nesete vy jako správce, i když ho za vás připraví dodavatel.

## Švýcarsko není jako ostatní země mimo EU

Švýcarsko v EU není, z pohledu GDPR je ale v jiné kategorii než třeba Indie nebo Singapur. Má od Evropské komise [rozhodnutí o odpovídající ochraně z roku 2000](https://eur-lex.europa.eu/legal-content/CS/TXT/?uri=CELEX:32000D0518). Komise ho v lednu 2024 při [první revizi](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=COM:2024:7:FIN) spolu s dalšími deseti zeměmi potvrdila jako platné.

Pro firmu to znamená, že server nebo dodavatel ve Švýcarsku se z pohledu GDPR posuzuje skoro stejně jako server v Německu. Nepotřebujete smluvní doložky ani posouzení dopadu předání. Pořád ale potřebujete běžnou smlouvu o zpracování osobních údajů, jako u každého jiného dodavatele.

Podobně je na tom Velká Británie. Komise jí 19. 12. 2025 [obnovila rozhodnutí](https://ec.europa.eu/commission/presscorner/api/files/document/print/en/ip_25_3059/IP_25_3059_EN.pdf) až do 27. 12. 2031.

:::pozor
Rozhodnutí o odpovídající ochraně se může změnit. Komise je pravidelně přezkoumává a může je pozastavit nebo zrušit, a zrušit je může i Soudní dvůr EU. Seznam proto občas zkontrolujte, hlavně u dodavatelů, na kterých stojí vaše hlavní systémy.
:::

## USA: dnes ano, ale jen u některých firem

Většina rozšířených cloudových služeb a AI nástrojů je od amerických firem, proto se otázka USA týká skoro každého. Stav k listopadu 2026 vypadá takhle:

- Evropská komise 10. 7. 2023 přijala [rozhodnutí o EU-US Data Privacy Framework](https://eur-lex.europa.eu/legal-content/EN/ALL/?uri=CELEX:32023D1795). Platí ale **jen pro americké firmy, které se do programu přihlásily** a jsou na [veřejném seznamu](https://www.dataprivacyframework.gov/list). U firmy mimo seznam potřebujete smluvní doložky.
- Obě předchozí dohody soud zrušil: Safe Harbor v roce 2015 a Privacy Shield v roce 2020 (rozsudky Schrems I a Schrems II). Firmy, které na nich stavěly, musely přes noc hledat jiný právní základ.
- Tribunál EU 3. 9. 2025 [žalobu proti současnému rámci zamítl](https://curia.europa.eu/site/upload/docs/application/pdf/2025-09/cp250106en.pdf). Žalobce se ale odvolal a [případ C-703/25 P](https://infocuria.curia.europa.eu/tabs/affair?lang=EN&searchTerm=%22C-703/25%20P%22) u Soudního dvora EU zatím běží.

Kolik může stát, když se předání nepovede ohlídat, ukazuje případ Mety. Irský dozorový úřad jí v květnu 2023 [uložil pokutu 1,2 miliardy eur](https://www.dataprotection.ie/en/news-media/press-releases/Data-Protection-Commission-announces-conclusion-of-inquiry-into-Meta-Ireland) za předávání dat do USA po rozsudku Schrems II, přestože používala smluvní doložky. Pro malou českou firmu takové číslo nehrozí, princip ale platí stejně: samotný podpis doložek nestačí, když neřeší skutečné riziko.

### Server v EU u americké firmy

Velcí američtí poskytovatelé nabízejí servery v Evropě. Pro GDPR to pomáhá, protože data neleží v USA. Americký zákon CLOUD Act ale umožňuje úřadům USA požadovat data po americké firmě bez ohledu na to, kde leží. Ředitel pro veřejné a právní záležitosti Microsoftu ve Francii 10. 6. 2025 [pod přísahou před vyšetřovací komisí francouzského Senátu](https://www.senat.fr/compte-rendu-commissions/20250609/ce_commande_publique.html) potvrdil, že by na řádně podanou žádost amerických úřadů musel data vydat. Dodal, že se to podle jeho slov evropských firem zatím netýkalo.

Pro běžnou firmu to obvykle není důvod [americké služby](/blog/google-workspace-vs-microsoft-365/) odmítnout. Je to ale důvod vědět, která data kde leží, a nejcitlivější věci (zdravotní údaje, data o dětech, obchodní tajemství) držet u dodavatele, na kterého americké právo nedosáhne. Co z toho plyne pro AI nástroje, do kterých lidé vkládají firemní texty, rozebíráme v článku [ChatGPT ve firmě: co smí zaměstnanci vkládat](/blog/chatgpt-ve-firme-firemni-data/).

## Výhody a nevýhody pro firmu

Server nebo služba mimo EU není automaticky špatně. Rozhodnutí je obchodní, jen má právní stránku, kterou je potřeba dotáhnout.

| | Mimo EU (typicky USA) | V EU nebo v zemi s rozhodnutím Komise |
|---|---|---|
| Výběr služeb | největší, nové AI nástroje často přicházejí nejdřív tam | užší, ale u běžných potřeb dostatečný |
| Papírování | smluvní doložky, posouzení dopadu, sledování soudních sporů | smlouva o zpracování a záznam v evidenci |
| Riziko změny pravidel | vyšší, rámec pro USA už dvakrát padl | nízké |
| Požadavky větších zákazníků | větší firmy a veřejný sektor se na data mimo EU často ptají v poptávce | obvykle bez otázek |
| Přístup cizích úřadů | podle práva země dodavatele | podle práva EU |

:::tip Z praxe
Když pro klienta navrhujeme nový systém, sepíšeme na jednu stránku datovou mapu: co kde leží, kdo to vidí, kdo je zpracovatel a v jaké zemi, jak dlouho se data drží a jak se mažou. Hlavní server bývá v pořádku. Problémy se skoro vždy najdou v drobnostech: přepis nahrávek běží u dodavatele v jiné zemi, AI nástroj nemá evropské servery a nejde z něj ani poznat, kdo je smluvní strana, nebo někdo pracuje s daty klienta ve svém soukromém předplatném AI. Takové věci se dají vyřešit snadno, jen o nich musíte vědět.
:::

## Co server mimo EU nevyřeší a co nezhorší

Poctivě i opačný pohled. Přesunem všeho do EU nevyřešíte bezpečnost. Únik dat ze špatně zabezpečeného serveru v Praze je pořád únik a GDPR ho posuzuje stejně přísně. Zemi serveru ani nemusíte řešit u dat, která neobsahují osobní údaje, třeba u technických logů bez identifikátorů nebo anonymních souhrnů.

Na druhou stranu kvůli serveru mimo EU nemusíte hned měnit dodavatele. U většiny firem stačí zjistit, na jakém základě data odcházejí, a doplnit chybějící dokumenty. [Měnit dodavatele](/migrace-dat/) se vyplatí hlavně tam, kde jde o citlivá data, kde vám to vyčítají zákazníci, nebo kde dodavatel neumí odpovědět, kde data leží.

## Co s tím udělat jako první

:::kroky
1. Sepište systémy a nástroje, se kterými ve firmě pracujete, včetně AI asistentů, přepisu hovorů a nástrojů, které si zaměstnanci zařídili sami.
2. U každého zjistěte, jestli v něm leží osobní údaje a v jaké zemi je dodavatel a jeho servery. Odpověď většinou najdete ve smlouvě o zpracování nebo v seznamu subdodavatelů.
3. U dodavatelů mimo EU ověřte, podle čeho data odcházejí: rozhodnutí Komise, zápis v Data Privacy Framework, nebo smluvní doložky.
4. Kde nic z toho nenajdete, napište dodavateli. Když neumí odpovědět, je to signál, že je potřeba hledat jiného.
5. Výsledek doplňte do informací o zpracování osobních údajů, které dáváte zákazníkům a zaměstnancům.
:::

Víc o tom, které práce ve firmě jde převést na systém a kde přitom data zůstávají, najdete v našem [katalogu automatizací](/katalog/). Přehled toho, co stavíme, je na stránce [Služby](/sluzby/).

## Časté otázky

### Smím mít data firmy na serveru mimo EU?

Ano. Pokud jde o osobní údaje, potřebujete k tomu právní základ podle kapitoly V GDPR: rozhodnutí Evropské komise o odpovídající ochraně pro danou zemi, nebo vhodné záruky, typicky standardní smluvní doložky doplněné posouzením rizik. Bez toho předání není v souladu s GDPR.

### Je Švýcarsko pro GDPR bezpečná země?

Ano. Švýcarsko má od roku 2000 rozhodnutí Evropské komise o odpovídající ochraně a Komise ho v lednu 2024 potvrdila. Předání do Švýcarska se proto posuzuje skoro jako předání v rámci EU a smluvní doložky nepotřebujete. Smlouvu o zpracování s dodavatelem mít musíte.

### Můžu používat americké cloudové a AI služby v souladu s GDPR?

Ano, pokud je americký dodavatel zapojený do programu EU-US Data Privacy Framework, nebo pokud s ním máte smluvní doložky a posouzení rizik. Počítejte s tím, že rámec pro USA už dvakrát padl u soudu a proti tomu současnému běží odvolání u Soudního dvora EU.

### Stačí, když má americký poskytovatel servery v Evropě?

Pomáhá to, ale úplně to nestačí. Americké úřady mohou podle zákona CLOUD Act žádat data po americké firmě i tehdy, když leží v EU. Za předání se navíc považuje i přístup podpory ze třetí země. Ptejte se dodavatele, kdo a odkud k datům přistupuje.

### Musím ÚOOÚ hlásit, že používám smluvní doložky?

Ne. ÚOOÚ doložky neschvaluje a jejich použití se mu nehlásí. Měli byste ale mít zdokumentované posouzení, že v cílové zemi opravdu zajistí srovnatelnou ochranu, a informovat o předání lidi, jejichž údaje zpracováváte.

Zaujalo vás, kde vlastně leží data vaší firmy? [Domluvte si telefonát](/kontakt/) a zjistěte, jak můžeme i vám pomoci šetřit čas a klidně spát.

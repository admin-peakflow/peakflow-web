---
title: "Gemini v Google Workspace: co umí ve firmě a kdy nestačí"
description: "Gemini v Google Workspace: co umí v Gmailu, Dokumentech a Meetu, ve které edici ho máte, co vidí z vašich dat, jak je na tom s češtinou a kde končí."
date: 2026-12-14
author: Tomáš Andrlík
category: Nástroje
service: sprava-google-workspace
draft: true
---

Gemini v Google Workspace je AI asistent pro firmy přímo v Gmailu, Dokumentech, Tabulkách, na Disku a v Meetu: shrne poštu, připraví koncept textu, sepíše zápis ze schůzky a odpovídá nad dokumenty, ke kterým máte přístup. V Gmailu ho má každá edice Business, v ostatních aplikacích je od Business Standard. Do CRM, účetnictví ani ERP nevidí a nepořádek ve sdílení souborů neopraví, spíš ho zviditelní.

:::kostka
- Gemini v Gmailu, aplikace Gemini a Gemini Notebook (dřív NotebookLM) jsou ve všech edicích Business. Gemini v Dokumentech, Tabulkách, na Disku a v Meetu je od Business Standard. Ověřeno na ceníku Googlu 14. 12. 2026.
- Samostatně se nekupuje, je v ceně licence: Business Starter 6,80 €, Standard 13,60 €, Plus 21,10 € bez DPH za uživatele a měsíc při ročním závazku.
- Podle Googlu Gemini používá jen obsah, ke kterému má přihlášený člověk přístup. Mzdová tabulka nasdílená celé firmě se tak může objevit v odpovědi komukoli.
- Česky funguje postranní panel i zápisy z Meetu. Tlačítko pro psaní konceptů v Gmailu a Dokumentech češtinu v seznamu jazyků nemá.
- Raynet, Pohodu ani vlastní ERP Gemini nevidí. Na otázky napříč systémy potřebujete asistenta napojeného i na ně.
:::

## Co Gemini ve Workspace je a kde ho najdete

Gemini ve Workspace potkáte na čtyřech místech a každé dělá něco trochu jiného.

- **Postranní panel v aplikacích.** Podle [nápovědy Googlu](https://knowledge.workspace.google.com/admin/gemini/google-workspace-with-gemini?hl=en) je v Gmailu, Dokumentech, Tabulkách, Prezentacích, na Disku, v Chatu a v Kalendáři. Shrnuje, rozebírá a píše text z vašich e-mailů a dokumentů.
- **Aplikace Gemini** na webu a v mobilu. Chat podobný ChatGPT, jen přihlášený firemním účtem. Google ji v [Privacy Hubu](https://knowledge.workspace.google.com/admin/gemini/generative-ai-in-google-workspace-privacy-hub) vede jako základní službu Workspace pro většinu edic, tedy pod stejnou smlouvou jako Gmail.
- **NotebookLM**, který Google ve firemním Workspace nově vede jako Gemini Notebook. Vložíte do něj vybrané podklady, třeba dokumenty, PDF nebo odkazy, a ptáte se jen nad nimi. Hodí se na směrnice, technickou dokumentaci nebo podklady k výběrovému řízení.
- **Workspace Studio**, kde si podle [Googlu](https://workspace.google.com/blog/product-announcements/introducing-google-workspace-studio-agents-for-everyday-work) obyčejnou větou popíšete opakovaný úkol a AI agent ho pak dělá v Gmailu, na Disku a v Chatu.

Rozdíl proti obecnému AI chatu je v tom, že nemusíte nic kopírovat. Zeptáte se v Gmailu „co jsme minulý měsíc slíbili tomu zákazníkovi z Olomouce?“ a Gemini hledá ve vaší poště. Firmy na Microsoftu řeší totéž s Copilotem, viz [Microsoft Copilot ve firmě](/blog/microsoft-copilot-ve-firme/). Kdo se mezi oběma teprve rozhoduje, má srovnání v článku [Google Workspace vs Microsoft 365](/blog/google-workspace-vs-microsoft-365/).

Co z toho lidé ve firmě uvidí, záleží na edici a na tom, co povolí správce. Když nevíte, kdo je u vás správce, je to první věc k vyřešení. Pomáháme s tím v rámci [správy Google Workspace](/sprava-google-workspace/).

## Gmail, Dokumenty, Tabulky, Meet: co umí v každém z nich

Tabulka shrnuje, co Google k jednotlivým aplikacím uvádí na [ceníku](https://workspace.google.com/intl/cs/pricing.html), v [nápovědě pro správce](https://knowledge.workspace.google.com/admin/gemini/google-workspace-with-gemini?hl=en) a v [seznamu podporovaných jazyků](https://support.google.com/docs/answer/14925782?hl=en). Stav k 14. 12. 2026.

| Aplikace | Co Gemini umí podle Googlu | Od edice | Česky |
|---|---|---|---|
| Gmail | vyhledávání, souhrny, rychlejší psaní e-mailů, postranní panel | Business Starter | panel ano, tlačítko pro psaní konceptu ne |
| Dokumenty | první verze textu, úpravy konceptu, korektura | Business Standard | panel ano, tlačítko pro psaní konceptu ne |
| Tabulky | návrh tabulky, doplnění zbytku sloupce podle vzoru, rozbor dat v panelu | Business Standard | panel ano |
| Disk | panel nad soubory, shrnutí přímo v náhledu souboru | Business Standard | ano |
| Meet | zápis ze schůzky („Take notes for me“) | Business Standard | ano |

Nejvíc práce v běžné firmě ušetří zápis z Meetu. Podle [nápovědy Googlu](https://support.google.com/meet/answer/14754931?hl=en) vznikne krátce po schůzce dokument se shrnutím a úkoly. Uloží se na Disk organizátora do složky Google Meet a připojí se k události v Kalendáři.

Pár detailů, které se vyplatí znát předem:

- Licenci s touto funkcí potřebuje organizátor schůzky, ne každý účastník.
- Organizátor volí, komu zápis přijde. Může to být i hostům mimo firmu. Google přitom za „pozvané“ považuje každého v pozvánce, ne jen ty, kdo opravdu přišli.
- Schůzka má mít jeden jazyk. Poradu půl česky, půl anglicky funkce podle Googlu nezvládne.

U porady s cenami a maržemi tedy zkontrolujte, komu zápis odejde. Jinak ho dostane i dodavatel, kterého jste do pozvánky přidali jen kvůli první půlhodině.

## Ve kterých edicích je a kolik stojí (k 14. 12. 2026)

Gemini se k Workspace nedokupuje zvlášť. Je součástí licence a rozsah se liší podle edice. Ceny jsou z [ceníku Googlu](https://workspace.google.com/intl/cs/pricing.html) k 14. 12. 2026, za uživatele a měsíc, bez DPH, při ročním závazku.

| Edice | Cena | AI v edici |
|---|---|---|
| Business Starter | 6,80 € | aplikace Gemini, Gemini v Gmailu, Workspace Studio, základní přístup ke Gemini Notebook |
| Business Standard | 13,60 € | navíc Gemini v Dokumentech, Tabulkách, Prezentacích, na Disku, v Meetu a Chatu, rozšířený přístup ke Gemini Notebook |
| Business Plus | 21,10 € | totéž co Standard, k tomu víc úložiště a správy |

Edice Business jdou koupit nejvýš pro 300 uživatelů. Google novým zákazníkům nabízí úvodní slevy, jejich výši a délku ale mění. Do rozpočtu počítejte s plnou cenou. Placený doplněk s vyšším objemem automatizací a generováním videa pro běžnou kancelářskou práci nepotřebujete.

:::vypocet Kolik stojí přechod ze Starteru na Standard kvůli AI
**Předpoklady (dosaďte svoje čísla):**
- Firma má Business Starter a Gemini v Dokumentech a Meetu chce pro L lidí. V příkladu 15.
- Rozdíl v ceně je 13,60 € − 6,80 € = 6,80 € bez DPH za uživatele a měsíc.

**Výpočet:**
- 15 × 6,80 € × 12 = 1 224 € ročně bez DPH.
- Kdy se to vrátí: dosaďte, kolik vás stojí hodina práce jednoho člověka (H). Licence se zaplatí, když mu Gemini ušetří víc než 6,80 € ÷ H hodiny měsíčně. Při H = 20 € je to zhruba 20 minut za měsíc.

V téže částce je i úložiště 2 TB místo 30 GB na člověka, schvalování dokumentů a elektronický podpis. Jestli těch 20 minut u vás padne, zjistíte za týden měření.
:::

Partnerem Googlu nejsme a licence neprodáváme. Kupujete si je přímo na svou firmu. Sami na Google Workspace fungujeme, vlastní firmu PackLabs jsme na něj převedli ze samostatných účtů Gmail. S výběrem edice a nastavením pomůžeme, a když vám bude stačit Starter, řekneme vám to. Máte poštu ještě na Seznamu nebo v Microsoft 365? Pak se začíná [přechodem na Google Workspace](/google-workspace/). Co všechno je v licenci kromě AI, popisuje článek [Google Workspace pro firmy](/blog/google-workspace-pro-firmy/).

## Co z vašich dat vidí a proč nejdřív uklidit sdílení

Google v [Privacy Hubu](https://knowledge.workspace.google.com/admin/gemini/generative-ai-in-google-workspace-privacy-hub) k firemním účtům uvádí:

- Workspace nepoužívá data zákazníka k trénování modelů bez jeho předchozího svolení nebo pokynu.
- Gemini vyhledává jen obsah ve Workspace, ke kterému má uživatel přístup.
- Interakce s Gemini zůstávají ve vaší organizaci a obsah Gemini bez vašeho svolení nesdílí mimo ni.
- Chaty a nahrané soubory v aplikaci Gemini nečtou lidští hodnotitelé.

Zní to bezpečně a proti kopírování smluv do soukromého chatu to je velký posun. Proč na tom záleží, rozebíráme v článku [ChatGPT ve firmě a firemní data](/blog/chatgpt-ve-firme-firemni-data/). Háček je ve slově „přístup“.

:::pozor
Gemini neprolomí žádná práva. Použije ta, která jste kdysi nastavili. Mzdová tabulka nasdílená „komukoli ve firmě“, nabídka s marží na Mém disku obchodníka, který odešel, složka „Vedení“ otevřená celé firmě kvůli jednomu souboru. Dnes o nich nikdo neví, takže je nikdo nenajde. Gemini je najde, když se někdo zeptá správně.

Druhá věc: podle téže stránky Googlu se na data v Gemini Notebook nevztahuje nastavení sdílení souborů ani datové oblasti vaší organizace. Pokud máte pravidlo, že data zůstávají v EU, Notebook pod něj automaticky nespadá.
:::

Stejně důležitý je obsah. Když ceník existuje ve třech verzích na třech místech, Gemini neví, která platí, a odpoví z té, kterou najde. Proto ceníky, šablony a směrnice patří jednou na sdílený disk týmu, ne do příloh a na osobní disky. Jak sdílené disky rozdělit a nastavit, popisuje článek [sdílené disky v Google Workspace](/blog/sdilene-disky-google-workspace/).

Když na projití práv nemáte člověka, uděláme to v rámci [správy Google Workspace](/sprava-google-workspace/): soupis souborů sdílených ven a odkazem, úprava práv u citlivých složek a pravidla, kdo kam smí. Až potom má smysl Gemini zapnout všem.

## Gemini česky: co funguje a co ne

Gemini česky rozumí, ale ne všude stejně. Google na stránce [podporovaných jazyků](https://support.google.com/docs/answer/14925782?hl=en) k 14. 12. 2026 uvádí:

- **Česky funguje** postranní panel v Gmailu, Dokumentech, Tabulkách a na Disku, náhled souborů na Disku a zápis ze schůzky v Meetu.
- **Česky nefunguje** tlačítko pro psaní konceptu (Help me write) v Gmailu a v Dokumentech. To podle stejné stránky umí jen osm, respektive sedm jazyků, mezi nimi angličtinu, němčinu a francouzštinu.

V praxi to znamená, že český e-mail si necháte připravit v postranním panelu, ne tlačítkem přímo v okně zprávy. Panel podle Googlu podporuje 29 jazyků, [aplikace Gemini](https://support.google.com/gemini/answer/13575153?hl=en) přes 70.

Seznam se mění, proto si ho před rozhodnutím otevřete znovu. A vyzkoušejte to na vlastních textech. Na pěti skutečných e-mailech od zákazníků hned uvidíte, jak Gemini zvládá skloňování jmen, oslovení a váš obvyklý tón.

## Kde Gemini nestačí: data mimo Workspace

Ve firmě s 30 lidmi obvykle není všechno v Googlu. Obchod je v Raynetu, faktury v Pohodě nebo Money, zakázky v ERP a sklad možná v tabulce. A otázky, které vedení zajímají nejvíc, jdou přes víc systémů najednou.

„Kteří zákazníci mají fakturu po splatnosti a zároveň otevřenou nabídku?“ Na to potřebujete účetnictví i CRM. Gemini v Gmailu najde e-mail s upomínkou, ale stav pohledávek v Pohodě nezná.

Google s napojením na další systémy počítá. Workspace Studio podle [oznámení Googlu](https://workspace.google.com/blog/product-announcements/introducing-google-workspace-studio-agents-for-everyday-work) umí propojit agenty třeba s Asanou, Jirou, Mailchimpem nebo Salesforce. České systémy jako Raynet nebo Pohoda v tom výčtu nejsou. Jestli hotové napojení existuje pro váš CRM nebo účetní program, ověřte u jejich dodavatele.

:::tip Jak to vypadá ve firmě
Obchodník se ráno v Gmailu zeptá Gemini, co je nového u klienta. Dostane shrnutí posledních e-mailů a zápis z minulé schůzky v Meetu. To je užitečné. Jestli klient zaplatil poslední fakturu a co má rozjednáno v CRM, v odpovědi chybí, protože to leží jinde. Obchodník to dohledá ručně ve dvou dalších systémech. Na tyhle dvě otázky už potřebuje asistenta, který vidí i do CRM a účetnictví.
:::

I když napojení existuje, zůstávají otázky, které za vás nevyřeší žádná licence. Co ve vaší firmě znamená „zákazník po splatnosti“? Smí obchodník vidět marže? Smí AI do CRM něco zapsat, nebo jen číst?

Náš názor: když vaše práce stojí na poště, dokumentech a schůzkách, Gemini ve Workspace je rozumná první volba a nic dalšího stavět nemusíte. Na otázky přes víc systémů je potřeba [AI asistent](/ai-asistenti/) napojený i na ně. Tomu říkáme [Second Brain](/second-brain/): AI nad dokumenty, poštou, CRM a účetnictvím, kde každý vidí jen to, co smí, a do systémů zapisuje až po schválení člověkem. Gemini a Second Brain se nevylučují. Stojí na stejném základu, uklizených právech ve Workspace.

## Co s tím udělat jako první

:::kroky
1. Podívejte se v administraci Google Workspace, jakou edici máte a kdo má práva správce.
2. Projděte sdílení u citlivých složek: mzdy, smlouvy, ceníky s maržemi, personální věci. Hledejte odkazy typu „kdokoli ve firmě“ a „kdokoli s odkazem“.
3. Najděte ceníky a šablony, které existují ve víc verzích, a nechte z každé jednu platnou na sdíleném disku.
4. Vyberte 3 až 5 lidí a jednu agendu, třeba zápisy z porad nebo odpovědi na poptávky. Měsíc měřte, kolik času jim Gemini ušetří a kolik textů museli přepsat.
5. Sepište pět otázek, které vedení nebo obchod klade nejčastěji, a u každé poznamenejte, ve kterém systému leží odpověď. Když je většina mimo Workspace, Gemini sám stačit nebude.
:::

Těch pět otázek si vezměte k telefonu. Za 30 minut probereme, na které odpoví Gemini po úklidu práv, na které až asistent napojený na CRM a účetnictví, a jestli vám nestačí to první.

Obecnější postup, jak s AI začít bez velkého projektu, najdete v článku [AI ve firmě: kde začít](/blog/ai-ve-firme-kde-zacit/).

## Časté otázky

### Je Gemini v Google Workspace zdarma?

Je v ceně licence, samostatně se neplatí. Podle ceníku Googlu k 14. 12. 2026 má každá edice Business aplikaci Gemini, Gemini v Gmailu a Gemini Notebook. Gemini v Dokumentech, Tabulkách, na Disku a v Meetu je od edice Business Standard za 13,60 € bez DPH za uživatele a měsíc při ročním závazku.

### Umí Gemini ve Workspace česky?

Částečně. Podle nápovědy Googlu funguje česky postranní panel v Gmailu, Dokumentech, Tabulkách a na Disku a zápis ze schůzky v Meetu. Tlačítko pro psaní konceptu v Gmailu a Dokumentech češtinu v seznamu podporovaných jazyků nemá, český text si proto necháte připravit v panelu.

### Používá Google firemní data k trénování Gemini?

Podle Privacy Hubu Googlu Workspace nepoužívá data zákazníka k trénování modelů bez jeho předchozího svolení nebo pokynu. Interakce s Gemini zůstávají v organizaci. U Gemini Notebook ale podle téže stránky neplatí nastavení datové oblasti vaší organizace.

### Co je NotebookLM pro firmy a proč se teď jmenuje Gemini Notebook?

Je to tentýž nástroj pod novým jménem, Google ho v Privacy Hubu uvádí jako „formerly NotebookLM“. Vložíte do něj vybrané podklady a ptáte se jen nad nimi. Ve firemním Workspace je to základní služba, edice Starter má základní přístup, Standard a vyšší rozšířený.

### Uvidí Gemini dokumenty, ke kterým zaměstnanec nemá přístup?

Ne. Podle Googlu Gemini vyhledává jen obsah, ke kterému má přihlášený člověk přístup. Problém je opačný: soubor nasdílený šířeji, než měl být, Gemini klidně použije v odpovědi. Proto se vyplatí projít práva dřív, než ho zapnete všem.

Zaujalo vás, jak připravit váš Workspace na AI a co k němu doplnit? [Domluvte si telefonát](/kontakt/) a zjistěte, jak můžeme i vám pomoci šetřit čas a klidně spát.

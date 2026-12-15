---
title: "Firemní e-mailový podpis: jednotně v Gmailu i Outlooku"
description: "Jak nasadit firemní e-mailový podpis v Google Workspace a Microsoft 365, co do něj patří ze zákona, proč se rozpadá na mobilu a kdy stačí šablona."
date: 2026-12-14
author: Tomáš Andrlík
category: Nástroje
service: google-workspace
draft: true
---

Firemní e-mailový podpis jde v Google Workspace i Microsoft 365 nastavit centrálně, takže ho lidé nemusí vkládat ručně a změna loga nebo adresy se udělá na jednom místě. Ani jeden systém to ale neumí dokonale: Google přidá jednotnou patičku jen jako text bez HTML, Microsoft přidá podpis až na serveru a obrázek do něj jde dát jen odkazem. A když jste tři, je nejrychlejší šablona, kterou si každý vloží sám.

:::kostka
- Do podpisu patří jméno, funkce, telefon, web a údaje o firmě. Obchodní listiny musí podle § 435 občanského zákoníku nést název a sídlo firmy, IČO a údaj o zápisu v rejstříku.
- Google Workspace umí jednotnou patičku pro všechny odchozí e-maily v organizační jednotce. Uživatel ji nevidí ani nesmaže, ale je to jen formátovaný text, bez vlastního HTML.
- Microsoft 365 přidá podpis pravidlem na serveru, i se jménem a telefonem z účtu odesílatele. Lidé ho ale nevidí v Odeslaných a v odpovědi skončí až pod celým vláknem.
- Mobilní aplikace Gmailu i Outlooku mají vlastní nastavení podpisu. Proto na telefonu často vypadá jinak nebo chybí.
:::

## Co má firemní podpis obsahovat a co ne

Dobrý podpis odpoví příjemci na dvě otázky: kdo mi píše a jak se mu ozvu. Všechno ostatní je navíc.

Sem patří:

- jméno a příjmení,
- funkce nebo oddělení,
- telefon (jeden, ten, který člověk opravdu zvedá),
- web firmy,
- název firmy, sídlo, IČO a zápis v rejstříku (o tom víc v další sekci).

Logo ano, ale malé a jako odkaz na obrázek na vašem webu. Část příjemců obrázky z webu nenačítá, podpis proto musí dávat smysl i bez loga. Ikony sociálních sítí jen tam, kde je firma opravdu aktivní. Citáty, bannery s akcí, tři telefonní čísla a odstavec o ochraně osobních údajů na dvacet řádků do podpisu nepatří. Takový podpis je delší než samotná odpověď „Ano, posílám.“

Jednotný e-mailový podpis má ještě jeden přínos, o kterém se moc nemluví. Když všichni ve firmě vypadají v poště stejně, zákazník pozná, že mu píše kolega toho, s kým už jednal.

:::tip Vzor firemního podpisu
Jana Nováková
obchodní manažerka
+420 600 000 000 · www.vasefirma.cz

Vaše firma s.r.o., Hlavní 1, 602 00 Brno
IČO 12345678 · zapsaná v obchodním rejstříku vedeném Krajským soudem v Brně, oddíl C, vložka 00000

Údaje jsou smyšlené. Spodní dva řádky můžou být součástí podpisu, nebo je za vás přidá jednotná patička firmy.
:::

## Patička e-mailu: povinné údaje podle zákona

Povinné údaje stanoví [§ 435 občanského zákoníku](https://www.zakonyprolidi.cz/cs/2012-89#p435) (zákon č. 89/2012 Sb.). Podnikatel musí na obchodních listinách a na webu uvádět své jméno a sídlo. Firma v obchodním rejstříku uvede i údaj o zápisu „včetně oddílu a vložky“, a když jí byl přidělen identifikující údaj, tedy IČO, uvede i ten. Podnikatel, který v obchodním rejstříku není, uvede zápis v jiném veřejném rejstříku, a když není ani tam, zápis v jiné evidenci. U živnostníka je to živnostenský rejstřík. Další údaje se uvést smí, pokud nejsou „způsobilé vyvolat klamavý dojem“.

Zákon e-mail výslovně nejmenuje. Jestli je konkrétní e-mail obchodní listinou, záleží na tom, co v něm je: nabídka, objednávka nebo potvrzení zakázky k tomu mají blíž než domluva oběda. Spornou hranici ať posoudí váš právník. Praktická odpověď je jednodušší. Údaje v patičce nic nestojí a otázku vyřeší u všech e-mailů naráz.

Proto se povinné údaje vyplatí dát do jednotné patičky, kterou nastaví správce, a ne je nechávat na jednotlivcích. Kdo si podpis tvoří sám, údaj o zápisu v rejstříku vynechá jako první.

## Podpis v Gmailu pro celou firmu: co jde v Google Workspace centrálně

Google nabízí dvě cesty a každá řeší něco jiného. Stav podle dokumentace Googlu k 14. 12. 2026.

**Jednotná patička.** Správce ji nastaví v konzoli Google Workspace pro celou [organizační jednotku](https://knowledge.workspace.google.com/admin/gmail/advanced/add-a-standard-footer-to-outgoing-emails?hl=en). Přidá se ke všem odchozím e-mailům, včetně zpráv z aliasů jako info@ nebo fakturace@. Výchozí je jen pro příjemce mimo firmu, interní poštu jde zapnout. Text může mít až 10 000 znaků, editor ale nepodporuje vlastní HTML. Obrázek musí ležet na veřejné webové adrese, obrázek z Disku v patičce použít nejde. Změna se projeví do 24 hodin.

Podle Googlu uživatelé patičku [při psaní nevidí a nemůžou ji změnit ani smazat](https://knowledge.workspace.google.com/admin/gmail/set-up-google-workspace-user-signatures-in-gmail?hl=en). Pro povinné údaje firmy je to přesně to, co chcete.

**Osobní podpis s jménem a telefonem.** Ten patička nenahradí, protože je pro všechny stejná. Google v [dokumentaci k podpisům](https://knowledge.workspace.google.com/admin/gmail/set-up-google-workspace-user-signatures-in-gmail?hl=en) popisuje, že správce může podpis nastavit hromadně všem uživatelům. Uživatel ho pak vidí v okně pro psaní a může ho upravit. Pro velké firmy s mnoha podpisy Google odkazuje na doplňky z Google Workspace Marketplace.

Prakticky: patička pro firemní údaje, osobní podpis pro jméno a kontakt. Kdo má Google Workspace a chce mít pořádek v účtech, aliasech i podpisech najednou, najde, co pro to děláme, na stránce [Google Workspace pro firmy](/google-workspace/). Co balík obsahuje, shrnuje článek [Google Workspace pro firmy](/blog/google-workspace-pro-firmy/).

## Podpis v Outlooku centrálně: co umí a neumí Microsoft 365

Microsoft jde jinou cestou. Podpis pro celou firmu se jmenuje „disclaimer“ a přidává ho [pravidlo toku pošty na serveru](https://learn.microsoft.com/en-us/exchange/security-and-compliance/mail-flow-rules/disclaimers-signatures-footers-or-headers) (dokumentace Microsoftu aktualizovaná 9. 12. 2026). Pravidlo umí HTML, obrázek odkazem na web a údaje z účtu odesílatele: jméno, funkci, oddělení, telefon, mobil i adresu kanceláře. Jeden text tak udělá osobní podpis pro každého.

Limity vypisuje Microsoft [na stránce o podpisech pro celou organizaci](https://learn.microsoft.com/cs-cz/microsoft-365/admin/setup/create-signatures-and-disclaimers) (aktualizováno 11. 12. 2026):

- podpis nejde vložit přímo pod poslední odpověď nebo přeposlání, skončí až dole pod vláknem,
- uživatelé ho nevidí v Odeslaných,
- obrázky do podpisu nejde vložit přímo do zprávy, jen odkazem,
- když u člověka chybí třeba telefon, řádek s telefonem se vynechá.

Počítejte se dvěma věcmi. V dlouhé konverzaci se podpis bez dalšího nastavení přidává ke každé odpovědi znovu a do šifrované zprávy ho pravidlo přidat nemůže. Obojí jde ošetřit, jen se na to musí myslet předem.

Část limitů podle Microsoftu řeší nástroje jiných výrobců. Jak se Microsoft 365 liší od Googlu v dalších věcech, najdete v článcích [Microsoft 365 pro firmy](/blog/microsoft-365-pro-firmy/) a [Google Workspace vs. Microsoft 365](/blog/google-workspace-vs-microsoft-365/).

| | Google Workspace | Microsoft 365 |
|---|---|---|
| Jednotný text pro celou firmu | patička v konzoli, jen formátovaný text | pravidlo na serveru, i s HTML |
| Jméno a telefon z účtu | ne, patička je pro všechny stejná | ano, z údajů v účtu odesílatele |
| Uživatel ho vidí při psaní | patičku ne, osobní podpis ano | serverový podpis ne, ani v Odeslaných |
| Uživatel ho může smazat | patičku ne, osobní podpis ano | serverový podpis ne |
| Obrázky | jen z veřejné webové adresy, ne z Disku | jen odkazem na web |
| Pod odpovědí ve vlákně | na konci celé zprávy | až pod celým vláknem |

## Proč se podpis rozpadá na mobilu

Nejčastější důvod je obyčejný: mobilní aplikace mají vlastní podpis. Gmail v telefonu umí [podpis jen pro e-maily z aplikace](https://support.google.com/mail/answer/8395?hl=cs&co=GENIE.Platform%3DAndroid). Když ho člověk nevyplní, použije se podpis z počítače. Outlook pro iOS a Android má [vlastní nastavení podpisu](https://support.microsoft.com/cs-cz/Outlook/can-i-change-my-email-signature), jeden pro všechny účty, nebo pro každý zvlášť. Kdo si tam kdysi napsal „Odesláno z mobilu“, posílá to dodnes.

Pak je tu rozvržení. Podpis poskládaný z tabulek a obrázků se na úzkém displeji zalomí jinak, než ho grafik viděl na monitoru. Ikony se seřadí pod sebe a z loga zbude prázdný rámeček s odkazem.

A e-maily v prostém textu obrázky ani formát nezobrazí. Google u své patičky výslovně uvádí, že do takové zprávy dá jen textovou verzi.

Centrální podpis na serveru tohle zčásti obchází, protože se přidá až při odeslání, ať člověk píše odkudkoli. Platí to pro pravidlo v Microsoft 365 a pro patičku v Google Workspace. Osobní podpis v aplikaci ale zůstává na každém telefonu zvlášť.

:::pozor
Nedělejte podpis jako jeden velký obrázek. V mobilu se zmenší na nečitelný proužek, telefon z něj nejde zkopírovat ani na něj ťuknout a u příjemců, kteří nenačítají obrázky, zbude jen prázdné místo. Text s malým logem přežije všude.
:::

## Nástupy, změny loga a telefonů

Podpis zastará tiše. Firma se přestěhuje, změní logo nebo ústřednu a půl roku potom ještě chodí e-maily se starou adresou. Nikdo to nehlídá, protože každý má podpis „svůj“.

Centrální nastavení tohle mění. V Microsoft 365 se podpis skládá z údajů v účtu, takže když personální oddělení nebo správce opraví funkci či telefon u člověka, opraví se i podpis. V Google Workspace změníte patičku jednou pro celou firmu.

Nástup je druhá chvíle, kdy se podpis ztrácí. Nový kolega dostane účet, ale podpis si nastaví „až bude čas“. První týden pak píše zákazníkům bez jména a telefonu. Když podpis patří do seznamu věcí, které se připraví s účtem, tohle zmizí. Co dalšího do přípravy nástupu patří, rozebírá [checklist pro onboarding zaměstnanců](/blog/onboarding-zamestnancu-checklist/).

:::tip Jak to vypadá ve firmě
Typická scéna: firma změní logo, marketing rozešle nový podpis jako přílohu e-mailu s prosbou „nastavte si prosím“. Po měsíci má nový podpis polovina lidí, část si ho upravila po svém a obchodníci v terénu mají v telefonu pořád ten starý. Centrálně nastavený podpis tenhle oběžník nepotřebuje.
:::

## Kdy stačí šablona a návod

Upřímně: když jste tři lidé, centrální nastavení nepotřebujete. Připravte jednu šablonu, každý si ji vloží do Gmailu nebo Outlooku a do aplikace v telefonu. Za deset minut je hotovo.

Šablona a návod stačí, když:

- je vás do pěti a lidé se nemění,
- všichni píšou hlavně z počítače,
- povinné údaje firmy jsou v osobním podpisu každého a jednou za rok to někdo zkontroluje.

Centrální nastavení se vyplatí, když přibývají lidé, máte obchodníky v terénu na mobilech, měníte značku nebo potřebujete jistotu, že povinné údaje jsou v každém odchozím e-mailu. Jednotnou patičku v Google Workspace nebo pravidlo v Microsoft 365 nastaví i váš vlastní správce, kvůli samotnému podpisu nikoho najímat nemusíte. Jiná situace je, když při kontrole podpisů zjistíte, že obchodník píše zákazníkům ze soukromého Gmailu, info@ čte jeden člověk a nikdo neví, kolik schránek firma platí. Pak je podpis jen příznak a řešit se má pořádek v účtech.

Specializované nástroje na správu podpisů s předplatným dávají smysl, když chcete v podpisech kampaně a statistiky prokliků. To už je marketing, ne pořádek v poště.

## Co s tím udělat jako první

:::kroky
1. Požádejte pět kolegů, ať vám pošlou jeden e-mail z počítače a jeden z telefonu. Uvidíte, kolik různých podpisů dnes firma posílá.
2. Zkontrolujte, jestli v podpisech je název firmy, sídlo, IČO a zápis v rejstříku podle § 435 občanského zákoníku.
3. Sepište jeden schválený vzor: jméno, funkce, telefon, web, firemní údaje a malé logo z vašeho webu.
4. Zjistěte, jestli máte poštu v Google Workspace, v Microsoft 365, nebo jinde. Podle toho víte, co jde nastavit centrálně.
5. Doplňte do seznamu pro nástup nového člověka řádek „podpis v počítači i v telefonu“.
:::

Pokud podpisy řešíte spolu se stěhováním pošty, aliasy a sdílenými disky, podívejte se, jak děláme [přechod na Google Workspace](/google-workspace/). Jednotné podpisy jsou jeho součástí. S výběrem edice, nastavením i migrací pomůžeme. Zůstáváte na Microsoft 365 a chcete jen uklidit účty, schránky a podpisy? I to s vámi po telefonu projdeme.

## Časté otázky

### Jak nastavit jednotný podpis v Gmailu pro celou firmu?

Správce Google Workspace nastaví v konzoli jednotnou patičku pro organizační jednotku. Přidá se ke všem odchozím e-mailům a uživatelé ji nemůžou smazat. Osobní část se jménem a telefonem si buď vloží každý sám, nebo ji správce nastaví všem najednou. Pak ji ale uživatelé můžou upravit.

### Jde nastavit podpis v Outlooku centrálně?

Ano. V Microsoft 365 se podpis pro celou firmu nastavuje pravidlem toku pošty v centru pro správu Exchange. Umí HTML a vezme si jméno, funkci a telefon z účtu odesílatele. Lidé ho ale nevidí při psaní ani v Odeslaných a v odpovědích je až pod celým vláknem.

### Jaké povinné údaje musí být v patičce e-mailu?

Podle § 435 občanského zákoníku musí obchodní listiny obsahovat název a sídlo firmy, IČO a u firem v obchodním rejstříku údaj o zápisu včetně oddílu a vložky. Zákon e-mail výslovně nejmenuje, proto je nejjednodušší mít tyto údaje v jednotné patičce u všech odchozích e-mailů.

### Proč se mi podpis nezobrazuje v e-mailech z mobilu?

Mobilní aplikace Gmailu i Outlooku mají vlastní nastavení podpisu, oddělené od počítače. V Outlooku pro telefon ho nastavíte v Nastavení, sekce Pošta, Podpis. Gmail v telefonu použije podpis z počítače, jen pokud v aplikaci nemáte vyplněný jiný.

### Může být v e-mailovém podpisu logo?

Ano, ale jako odkaz na obrázek uložený na vašem webu. Patička v Google Workspace obrázek z Disku nezobrazí a serverový podpis v Microsoft 365 obrázek do zprávy přímo nevloží. Logo držte malé a podpis nestavte jako jeden velký obrázek.

Zaujalo vás, jak mít pořádek ve firemních účtech, podpisech a poště? [Domluvte si telefonát](/kontakt/) a zjistěte, jak můžeme i vám pomoci šetřit čas a klidně spát.

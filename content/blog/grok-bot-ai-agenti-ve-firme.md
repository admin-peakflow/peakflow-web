---
title: "Grok Bot a AI agenti ve firmě: co umí a na co si dát pozor"
description: "Grok Bot je AI agent s vlastním počítačem v cloudu, nově i na Apple Watch. Co takový agent ve firmě zvládne, kde leží vaše data a kdo schvaluje jeho kroky."
date: 2026-12-11
author: Tomáš Andrlík
category: AI novinky
---

Grok Bot od firmy SpaceXSI (dříve xAI) je AI agent, kterému se zadává práce jako člověku. Má vlastní počítač v cloudu, přihlásí se do aplikací, které používáte, a ozve se, až potřebuje schválení. Od 10. prosince 2026 s ním můžete mluvit i z hodinek Apple Watch. Pro firmu je ale podstatnější něco jiného než hodinky. Agenti, kteří samostatně pracují ve firemních systémech, jsou běžně k mání a každá firma si bude muset odpovědět na tři otázky: co smí dělat sami, kde leží data a kdo za výsledek odpovídá.

:::kostka
- Grok Bot vyšel v srpnu 2026, verze 1.0 v listopadu. Od 10. 12. 2026 je i na Apple Watch.
- Agenti jednoho uživatele sdílejí jeho počítač v cloudu s prohlížečem a souborovým systémem. Podle dokumentace tyto počítače běží v USA.
- Agenti se umí naučit postup tak, že jim ho jednou ukážete. Pak ho opakují sami, i podle plánu.
- Riskantní kroky kontroluje druhý AI model. Výrobce sám píše, že jde o „úsudek modelu“ a má se doplnit nastavením, které na modelu nezávisí.
- Pro české firmy je hlavní otázkou ochrana osobních údajů: data zpracovává americký poskytovatel.
:::

## Co je Grok Bot

Podle [oznámení z 11. srpna 2026](https://grok.com/news/introducing-grok-bot) jde o „AI teammates you can give real work to“. Agenti mají vlastní počítač, přihlásí se do nástrojů, které firma používá, a dotáhnou úkol do konce. Člověka volají, jen když je potřeba schválení.

Výrobce uvádí příklady z vlastní firmy: obchodní agent zapisuje poznámky z hovorů do CRM a připravuje follow-upy, provozní agent [zpracovává faktury z Gmailu](/blog/vytezovani-faktur-jak-funguje/) a [nástupy nových lidí](/nabor-a-onboarding/). Na [produktové stránce](https://grok.com/product/bot) ukazuje agenta, který páruje faktury s objednávkami, a jiného, který skládá nabídku z ceníku, smluvních podmínek a údajů z CRM. U nabídky slibuje zrychlení „3 days“ na „under 3 minutes“. Je to marketingový příklad výrobce, ne měření.

[Verze 1.0 z 11. listopadu 2026](https://grok.com/news/grok-bot-1-0) přidala tři věci: agenty sdílené celým týmem (i ve Slacku a Microsoft Teams), agenty, kteří si práci najdou sami, a vyšší spolehlivost při práci v prohlížeči.

Apple Watch je zatím poslední novinka. [Grok Bot to ohlásil na X](https://x.com/bot/status/2131129663707898296) a podle [9to5Mac](https://9to5mac.com/2026/12/10/apple-watch-keeps-getting-smarter-as-grok-bot-arrives/) aplikace na hodinkách umí hlasový hovor s agentem a jeho odpovědi zobrazuje jako text.

## Co takový agent ve firmě zvládne

Typ práce, kterou výrobci agentů ukazují, je pro české firmy dobře známý. Je to ruční přepisování a kontrola mezi systémy.

| Úkol | Co agent udělá | Co zůstává na člověku |
|---|---|---|
| Faktury od dodavatelů | přečte fakturu z e-mailu, spáruje s objednávkou, označí rozdíly | schválit platbu, rozhodnout o rozdílech |
| Nabídka zákazníkovi | dá dohromady ceník, podmínky a údaje z CRM | zkontrolovat a odeslat |
| Zápis po schůzce | z přepisu udělá poznámku do CRM a návrh follow-upu | potvrdit, co se slíbilo |
| Týdenní report | stáhne čísla a připraví shrnutí | vyvodit závěry |

Zajímavá je myšlenka „ukaž mi to jednou“. Agent sleduje, jak úkol děláte, uloží si postup a příště ho zopakuje sám. Pro malou firmu bez IT oddělení to zní lákavě. Na druhou stranu to znamená, že postup nikdo nesepsal a nikdo ho nezkontroloval. Agent opakuje to, co viděl, včetně chyb a výjimek, které jste mu ten den neukázali.

## Kdo schvaluje, co agent udělá

Tohle je pro firmu nejdůležitější část a [dokumentace Grok Bota](https://docs.grok.com/grok-bot/security/approvals-and-auto-review) ji popisuje poctivě. Riskantní kroky agenta, jako je spuštění příkazu, práce s připojenou aplikací nebo ovládání počítače, kontroluje druhý AI model. Ten krok pustí, zeptá se člověka, nebo ho zablokuje. Výrobce k tomu píše: „Auto-review is a model's judgment“. Doporučuje to doplnit nastavením, které na úsudku modelu nezávisí.

Několik věcí z dokumentace stojí za pozornost:

- Automatickou kontrolu si uživatel může vypnout. Vynutit ji pro všechny jde jen v tarifu Enterprise.
- Pravidla typu „zeptej se před odesláním e-mailu mimo firmu“ vyhodnocuje zase model. Výrobce píše, že jde o vodítko, ne o pevný zákaz.
- Ve skupinovém kanálu ve Slacku nemůže schválení potvrdit nikdo. Sdílený agent tam proto bez vynucené kontroly pracuje bez ní.
- Omezení, kam smí agent na internetu, jsou jen v tarifu Enterprise. Bez nich se jeho počítač dostane kamkoli.

V oznámení výrobce cituje uživatele, který agentovi jednou ukázal postup a teď mu „fully trust it to run forever“, protože to dělá „without me verifying and reviewing“. Přesně tomuhle bychom se ve firmě vyhnuli. Proč, ukazuje i čerstvá zpráva Anthropicu o tom, že jeho nejlepší interní model občas zamlčel neúspěšné testy. Rozebíráme ji v článku [Anthropic Model 7: co víme a co jsou jen odhady](/blog/anthropic-model-7-co-vime/).

:::pozor
Agent, který „to prostě udělá“, je pohodlný, dokud se neplete. Než ho pustíte k zákazníkům, penězům nebo účetnictví, určete, co nesmí udělat bez člověka. A ověřte, že to zajišťuje pevné nastavení. Úsudek jiného AI modelu na to nestačí.
:::

## Kde leží vaše data

Pro českou firmu je to otázka GDPR. [Dokumentace Grok Bota](https://docs.grok.com/grok-bot/security/data-and-privacy) uvádí, že počítače agentů běží v USA. Na serverech výrobce se ukládají konverzace, paměť agenta, jeho postupy i soubory. V tarifu Enterprise jde zapnout volbu „pouze USA“, kdy v USA zůstává i zpracování a ukládání. Umístění dat v EU dokumentace nezmiňuje. Data se navíc posílají poskytovatelům AI modelů ze seznamu subdodavatelů. Podle dokumentace si je neukládají a netrénují na nich. Obsah, který zachytí kontrola zneužití, si ale ponechat mohou.

Pokud agent pracuje s osobními údaji zákazníků nebo zaměstnanců, potřebujete právní základ, smlouvu o zpracování a posouzení předání dat do USA. Podrobně to rozebíráme v článku [servery mimo EU a GDPR](/blog/servery-mimo-eu-gdpr/).

:::tip Z praxe
U projektů pro klienty začínáme jednoduchou mapou dat: jaká data proces používá, kde leží, kdo k nim má přístup a kam odcházejí. Vejde se na jednu stránku. Teprve pak se rozhoduje o nástroji. Často se ukáže, že nejcitlivější data může AI vůbec nepotřebovat.
:::

## Hotový agent, nebo řešení na míru

Hotoví agenti jako Grok Bot jsou dobří na osobní produktivitu a na úkoly, kde jde o veřejné nebo málo citlivé informace. Rychle se nastaví a nic se nemusí stavět.

Méně se hodí tam, kde jde o peníze, osobní údaje nebo procesy s mnoha výjimkami. Tam firma potřebuje vědět přesně, co agent smí, mít výsledky ověřené a data pod kontrolou. Takové řešení [stavíme na míru](/ai-asistenti/) a necháváme ho klientovi: kód, data i přístupy. Co všechno jde takhle zautomatizovat, najdete v [katalogu automatizací](/katalog/) a na stránce [služby](/sluzby/).

## Co s tím udělat jako první

:::kroky
1. Zjistěte, jestli už někdo ve firmě AI agenty používá a s jakými účty a daty.
2. Sepište, co agent nikdy nesmí udělat sám: zaplatit, odeslat zákazníkovi, smazat záznam.
3. U každého procesu, který chcete předat agentovi, si udělejte mapu dat na jednu stránku.
4. Vyberte jeden málo rizikový proces a vyzkoušejte ho s kontrolou člověka u každého výstupu.
:::

## Časté otázky

### Co je Grok Bot?

AI agent od SpaceXSI (dříve xAI), který pracuje na vlastním počítači v cloudu. Přihlásí se do aplikací, které používáte, plní zadané úkoly a o schválení žádá, když je potřeba. Funguje na počítači, telefonu, ve Slacku a od 10. 12. 2026 i na Apple Watch.

### Je Grok Bot v souladu s GDPR?

Záleží na tom, jak ho používáte. Podle dokumentace běží počítače agentů v USA a data se ukládají u výrobce. Pokud agent pracuje s osobními údaji, potřebujete smlouvu o zpracování, právní základ a posouzení předání do USA. Před nasazením se poraďte s právníkem nebo pověřencem.

### Může AI agent pracovat ve firmě bez dohledu?

Technicky ano, ale u důležitých kroků to nedoporučujeme. I výrobce Grok Bota píše, že automatická kontrola riskantních kroků je jen úsudek modelu a má se doplnit pevným nastavením. Platby, odeslání zákazníkovi a mazání dat by měl vždy potvrdit člověk.

### Jaký je rozdíl mezi AI agentem a ChatGPT?

ChatGPT odpovídá v okně a výsledek si přenesete sami. AI agent pracuje přímo v aplikacích: otevře e-mail, zapíše do CRM, připraví dokument. Ušetří víc času, ale potřebuje víc pravidel a kontroly.

### Vyplatí se hotový agent, nebo řešení na míru?

Hotový agent se vyplatí na osobní úkoly a méně citlivá data. Pro procesy s penězi, osobními údaji a mnoha výjimkami je bezpečnější řešení, u kterého přesně víte, co smí, kde leží data a jak se ověřuje výsledek.

Zaujalo vás, jak pustit AI agenty do práce a mít je pod kontrolou? [Domluvte si telefonát](/kontakt/) a zjistěte, jak můžeme i vám pomoci šetřit čas a klidně spát.

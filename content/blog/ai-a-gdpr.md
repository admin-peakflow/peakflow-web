---
title: "AI a GDPR: co vyřešit, než pustíte AI k datům zákazníků"
description: "Chcete AI napojit na CRM, e-maily nebo objednávky? Šest otázek k GDPR, které si zodpovězte předem: právní základ, zpracovatel, trénink modelu, DPIA."
date: 2026-12-14
author: Tomáš Andrlík
category: Data a GDPR
service: second-brain
draft: true
---

AI smí pracovat s daty zákazníků, ale GDPR se na ni vztahuje stejně jako na každý jiný systém. Než ji napojíte na CRM, poštu nebo objednávky, potřebujete mít zodpovězeno šest otázek: k čemu ji používáte a na jakém právním základě, kdo je zpracovatel a kde data leží, jestli se na nich model učí, kdo co uvidí, jestli je potřeba posouzení vlivu a co řeknete lidem. Většina z toho je otázka pečlivosti, ne velkého projektu. Kdo to přeskočí, řeší to pak zpětně a dráž.

:::kostka
- Jakmile AI čte jména, e-maily nebo objednávky lidí, zpracovává osobní údaje. Odpovídá za to firma jako správce, ne dodavatel AI.
- Dodavatel AI je zpracovatel. Bez smlouvy o zpracování a jasné odpovědi, kde data leží, AI k zákaznickým datům nepouštějte.
- U firemních tarifů hlavních poskytovatelů (OpenAI, Anthropic, Microsoft, Google) se vaše data ve výchozím stavu k tréninku nepoužívají (ověřeno 15. 12. 2026). U osobních účtů to neplatí.
- AI, která analyzuje e-maily nebo profiluje lidi, se podle seznamu ÚOOÚ snadno dostane k povinnému posouzení vlivu (DPIA). Projděte ho s pověřencem před spuštěním.
- O lidech má rozhodovat člověk. AI připraví návrh, schválí ho ten, kdo za něj ručí.
:::

## Kdy se GDPR týká i vašeho AI asistenta

Dokud zaměstnanec vkládá text do chatu, řešíte, co do něj smí napsat. Tomu se věnuje článek [ChatGPT ve firmě](/blog/chatgpt-ve-firme-firemni-data/). Jakmile má AI sama číst CRM, firemní poštu nebo objednávky, je to jiná situace. Shrne komunikaci s klientem, najde neuhrazené faktury, připraví odpověď na reklamaci. A při tom všem zpracovává osobní údaje.

V takových systémech jsou osobní údaje skoro všude. Jméno a e-mail kontaktní osoby u odběratele, telefon technika, poznámka ze schůzky. Že jde o B2B a druhá strana je firma, na tom nic nemění. Kontaktní osoba je pořád člověk.

GDPR přitom AI nezakazuje. Umělá inteligence a osobní údaje se nevylučují a žádná zvláštní „AI kapitola“ v nařízení není. Platí stejné články jako pro CRM nebo účetnictví, jen se u AI snáz zapomene, že se data posílají někam dál. Firemní vrstvu, která tyhle otázky řeší od začátku, stavíme jako [Second Brain](/second-brain/). Otázky níž si ale musíte položit u jakéhokoli řešení, ať je od nás, nebo od kohokoli jiného.

## Otázka 1: k čemu a na jakém právním základě

[Obecné nařízení o ochraně osobních údajů](https://eur-lex.europa.eu/legal-content/CS/TXT/?uri=CELEX:32016R0679) chce v článku 5 konkrétní účel a jen nezbytné údaje. „Napojíme AI na všechno a uvidíme“ účel není. „AI shrne e-mailovou komunikaci s klientem do karty v CRM“ účel je.

K účelu potřebujete právní základ podle článku 6. Pro AI nad zákaznickými daty to bývá plnění smlouvy (vyřízení objednávky, reklamace) nebo oprávněný zájem firmy. Souhlas zákazníků obvykle potřeba není a u běžného provozu bývá spíš na obtíž, protože ho lidé mohou kdykoli odvolat. Ani oprávněný zájem není bez práce. Potřebujete k němu sepsaný test (viz níže) a lidé proti němu mohou podat námitku podle článku 21.

Pozor na nový účel. Data, která jste sebrali kvůli dodání zboží, nemůžete automaticky použít na cokoli dalšího. Článek 6 odst. 4 GDPR chce posoudit, jestli je nový účel s původním slučitelný.

Evropský sbor pro ochranu osobních údajů (EDPB) ve [stanovisku 28/2024](https://www.edpb.europa.eu/system/files/documents/2025-05/edpb_opinion_202428_ai-models_cs_0.pdf) z 17. prosince 2024 připomíná, že mezi právními základy není žádná hierarchie a že u oprávněného zájmu je potřeba třístupňový test: oprávněný zájem, nezbytnost a vyvážení se zájmy lidí. Velkou roli hraje, co lidé mohou rozumně očekávat. Podle EDPB samotné splnění informační povinnosti nestačí a ani zmínka v zásadách ochrany osobních údajů nemusí znamenat, že lidé takové zpracování rozumně očekávají.

## Otázka 2: kdo je zpracovatel a kde data leží

Poskytovatel AI, který pro vás data zpracovává, je zpracovatel podle článku 28. Musíte s ním mít smlouvu o zpracování. Co v ní má být, rozebíráme v článku [zpracovatelská smlouva](/blog/zpracovatelska-smlouva/). OpenAI například na stránce [Enterprise privacy](https://openai.com/enterprise-privacy/) (aktualizováno 8. 1. 2026) uvádí, že s firemními zákazníky smlouvu o zpracování uzavře.

Druhá polovina otázky je místo. Pokud data odcházejí mimo EU, musí být předání ošetřené podle kapitoly V GDPR, typicky rozhodnutím Evropské komise o odpovídající ochraně nebo standardními smluvními doložkami. Proč nestačí jen „server v Evropě“, vysvětluje článek [servery mimo EU a GDPR](/blog/servery-mimo-eu-gdpr/).

Na tohle se dodavatele AI zeptejte písemně:

| Otázka | Dobrá odpověď | Varovný signál |
|---|---|---|
| Podepíšete smlouvu o zpracování? | ano, máme ji připravenou | „to u nás není potřeba“ |
| Kde se data zpracovávají a ukládají? | konkrétní země nebo region | „v cloudu“ |
| Kdo jsou vaši subdodavatelé? | seznam s rolemi a zeměmi | žádný seznam |
| Učí se model na našich datech? | ve výchozím stavu ne, písemně | „jen anonymně“ bez vysvětlení |
| Jak dlouho data držíte a jak je smažete? | konkrétní lhůta a postup | „podle potřeby“ |
| Když zákazník požádá o výmaz, zmizí jeho data i z vašeho řešení? | ano, popsaným postupem a ve lhůtě | „to se přepíše časem“ |
| Kdo u vás k datům přistupuje? | omezený okruh, se záznamem | podpora odkudkoli bez záznamu |

Stejné otázky pošlete i nám. Odpovíme písemně a ke každé řekneme, jak je to řešené v [Second Brainu](/second-brain/).

## Otázka 3: trénuje se AI na vašich firemních datech?

Odpověď záleží na tarifu, ne na značce.

Stav ověřený 15. 12. 2026: OpenAI na stránce [Enterprise privacy](https://openai.com/enterprise-privacy/) píše, že data z ChatGPT Business, Enterprise, Edu a z API ve výchozím stavu k tréninku nepoužívá. Vstupy a výstupy z API může držet až 30 dní kvůli provozu a odhalování zneužití. Anthropic [uvádí](https://privacy.claude.com/en/articles/7996868-is-my-data-used-for-model-training), že vstupy a výstupy z komerčních produktů (Claude for Work, API) ve výchozím stavu k tréninku nepoužívá, pokud zákazník výslovně nepošle zpětnou vazbu nebo to sám nepovolí. Microsoft u [Microsoft Copilot](https://learn.microsoft.com/en-us/copilot/plan/microsoft-365-copilot-privacy) píše, že dotazy, odpovědi ani data z Microsoft 365 k tréninku základních modelů nepoužívá. Google v [přehledu ochrany soukromí pro AI ve Workspace](https://knowledge.workspace.google.com/admin/gemini/generative-ai-in-google-workspace-privacy-hub) uvádí, že data firemních zákazníků k tréninku modelů nepoužívá bez jejich předchozího svolení nebo pokynu. U osobních účtů platí jiná pravidla, proto do nich zákaznická data nepatří.

Pokud ve firmě používáte Google Workspace, s výběrem licence, nastavením a zavedením vám pomůžeme. Víc najdete na stránce [Google Workspace](/google-workspace/).

Opačná situace je, když chcete model trénovat sami na datech zákazníků. To je nový účel se vším, co k němu patří. EDPB ve stejném stanovisku píše, že modely trénované na osobních údajích nelze vždy považovat za anonymní. Pro firmu, která model jen používá, je užitečný ještě jeden závěr: má si ověřit, že model nevznikl protiprávním zpracováním osobních údajů. Prakticky to znamená zeptat se dodavatele a odpověď si založit.

## Otázka 4: kdo ve firmě co uvidí

GDPR v článku 5 chce, aby data byla chráněná proti neoprávněnému přístupu, a v článku 32 vyžaduje přiměřené zabezpečení. U AI se tohle láme nejsnáz. Asistent, který má přístup ke všemu, ochotně odpoví komukoli na cokoli. Obchodník se zeptá na marži zakázky a dostane i mzdové náklady montážníků.

AI proto musí respektovat stejná oprávnění, jaká lidé mají v systémech dnes. Když obchodník v CRM nevidí klienty kolegy, nemá je vidět ani přes AI. A u každé odpovědi a každého zápisu má zůstat záznam, kdo se ptal a kdo co schválil.

V Second Brainu je to postavené takhle: oprávnění podle role, data zpracovávaná v EU, model si vybíráte vy a smlouvu s jeho poskytovatelem máte na svou firmu. Pravidla určují, který model smí vidět jaká data a kde se zpracovávají. Začíná se jen čtením a do systémů se zapíše jen to, co člověk schválí.

## Otázka 5: potřebujete posouzení vlivu (DPIA)?

Posouzení vlivu na ochranu osobních údajů (DPIA) vyžaduje článek 35 GDPR tam, kde zpracování pravděpodobně představuje vysoké riziko. Úřad pro ochranu osobních údajů vydal [seznam s kritérii](https://uoou.gov.cz/media/profesional/seznam-operaci-zpracovani-nepodlehajicich-pozadavku-na-dpia.pdf), podle kterých se potřeba posouzení vyhodnocuje.

ÚOOÚ v seznamu řadí mezi kritické hodnoty „automatizované expertní systémy, včetně umělé inteligence“, které slouží k analýzám a profilování. Kritické jsou podle něj i údaje vysoce osobní povahy a mezi ně úřad výslovně počítá údaje elektronické pošty. Posouzení se zpracovává, když dvě a více charakteristik dosáhnou kritické úrovně, nebo když je kritická jedna a aspoň pět dalších je významných.

AI, která analyzuje firemní poštu, se tak k povinnému posouzení dostane velmi snadno. Kritická může být podle seznamu i velikost. ÚOOÚ doporučuje počítat s velkým rozsahem od 10 001 dotčených lidí, nebo když k datům přistupuje víc než 20 zaměstnanců či se zpracovávají na víc než 20 místech, a zároveň jde o celostátní záběr.

:::pozor
Tenhle článek není právní rada. Posouzení vlivu zpracovávejte s pověřencem nebo právníkem a dřív, než AI pustíte k ostrým datům. A když dojdete k závěru, že posouzení potřeba není, zapište si, proč. Podle zásady odpovědnosti v článku 5 odst. 2 musíte umět doložit, že jste to zvážili.
:::

## Otázka 6: co říct zákazníkům a zaměstnancům

Informace o zpracování podle článku 13 GDPR musí odpovídat skutečnosti. Pokud AI přináší nového zpracovatele, nové místo zpracování nebo nový účel, informace upravte. Článek 13 odst. 3 chce, abyste lidi o novém účelu informovali ještě předtím, než s daty začnete takhle pracovat.

Nezapomeňte na zaměstnance. Když AI čte firemní poštu, čte i jejich e-maily. Řekněte jim, co přesně AI dělá a k čemu. A pokud ji nepoužíváte k hodnocení výkonu, napište to tam taky. Lidem to ušetří spoustu domněnek. V Second Brainu slouží údaje o používání ke zlepšování nástroje, ne k hodnocení lidí.

:::tip Modelový příklad: souhrny e-mailů do CRM
Vezměme obchodní firmu, která chce, aby AI po každém e-mailu s klientem zapsala do CRM krátký souhrn. Účel je jasný a navazuje na péči o zákazníka. Dodavatel modelu podepíše smlouvu o zpracování a ve firemním tarifu na datech netrénuje. Obchodník vidí jen souhrny svých klientů. Protože AI analyzuje e-maily, firma s pověřencem projde seznam ÚOOÚ a posouzení vlivu zpracuje. Nakonec doplní jednu větu do informací o zpracování a stručně informuje obchodníky. Musí to jen proběhnout před spuštěním, ne po něm.
:::

## Rozhodnutí o lidech nechte lidem

Článek 22 GDPR dává lidem právo nebýt předmětem rozhodnutí založeného výhradně na automatizovaném zpracování, které má pro ně právní účinky nebo se jich obdobně významně dotýká. ÚOOÚ to ve [svém letáku](https://uoou.gov.cz/media/publikace/dokumnety/09b-250109-subjekty-udaju-4web.pdf) říká lidsky: o vás nemá rozhodovat naprogramovaný software ani umělá inteligence. Pokud je automatizované rozhodnutí přípustné proto, že je nezbytné pro smlouvu, nebo na základě výslovného souhlasu, musí být k dispozici lidský zásah a člověk musí mít možnost se vyjádřit a rozhodnutí napadnout.

Ve firmě to znamená třeba zamítnutí reklamace, platební podmínky pro živnostníka nebo vyřazení uchazeče o práci. Na takové věci AI klidně připraví podklad a návrh. Rozhodnout ale má člověk, který podklady opravdu vidí, ne ten, kdo jen kliká na „schválit“. Co navíc ukládá AI Act, je samostatné téma, které tady nerozebíráme.

Stejně opatrně se zvláštními kategoriemi údajů, hlavně zdravím. Sami se zdravotními údaji pacientů nepracujeme vůbec, je to naše pevné interní pravidlo.

## Co s tím udělat jako první

Tohle zvládnete sami, ještě než budete mluvit s jakýmkoli dodavatelem:

:::kroky
1. Sepište jednou větou, co má AI dělat, nad jakými systémy a kdo ji bude používat. Když to nejde jednou větou, účel ještě není hotový.
2. Najděte v záznamech o činnostech zpracování, pod jaké zpracování to spadá a na jakém právním základě. Pokud je účel nový, poznamenejte si to.
3. Pošlete dodavateli otázky z tabulky výše a odpovědi si uložte.
4. Projděte s pověřencem seznam ÚOOÚ a rozhodněte o posouzení vlivu. Rozhodnutí zapište, ať vyjde jakkoli.
5. Určete, kde AI jen navrhuje a kde smí sama zapsat. U všeho, co se týká lidí, nechte poslední slovo člověku.
6. Upravte informace o zpracování pro zákazníky a řekněte zaměstnancům, co AI v poště a v CRM dělá.
:::

Pokud teprve vybíráte, čím začít, pomůže článek [AI ve firmě: kde začít](/blog/ai-ve-firme-kde-zacit/). Jednodušší nasazení, jako chatbot nebo interní asistent nad dokumenty, najdete na stránce [AI asistenti](/ai-asistenti/).

## Časté otázky

### Potřebuji souhlas zákazníků, když jejich data zpracovává AI?

Většinou ne. Souhlas je jen jeden ze šesti právních základů a GDPR mezi nimi nestanoví pořadí. Pokud AI slouží stejnému účelu, kvůli kterému data máte (vyřízení objednávky, péče o zákazníka), obvykle stačí stávající základ, typicky plnění smlouvy nebo oprávněný zájem. U nového účelu je potřeba posoudit slučitelnost.

### Musím pro AI asistenta zpracovat posouzení vlivu (DPIA)?

Často ano. Seznam ÚOOÚ řadí umělou inteligenci pro analýzy a profilování i údaje elektronické pošty mezi kritické hodnoty a při dvou kritických hodnotách je posouzení povinné. Rozhodnutí vždy zdokumentujte, i když vyjde, že posouzení potřeba není.

### Učí se AI na datech, která do ní firma pošle?

U firemních tarifů hlavních poskytovatelů (OpenAI a Anthropic včetně API, Microsoft Copilot, Gemini ve Google Workspace) ve výchozím stavu ne (ověřeno 15. 12. 2026). U osobních a bezplatných účtů platí jiné podmínky a záleží na nastavení každého uživatele. Vždy si to nechte potvrdit písemně a hlídejte změny podmínek.

### Je poskytovatel AI zpracovatel podle GDPR?

Když pro vás zpracovává osobní údaje podle vašich pokynů, tak ano. Potřebujete s ním smlouvu o zpracování podle článku 28 a přehled jeho subdodavatelů. Pokud data odcházejí mimo EU, musí být předání ošetřené podle kapitoly V GDPR.

### Musím zákazníkům říct, že používám AI?

Musíte je pravdivě informovat o zpracování: účel, příjemci včetně zpracovatelů, předání mimo EU a automatizované rozhodování, pokud k němu dochází. Pokud AI přináší nový účel, informujte lidi ještě předtím, než s daty pro tento účel začnete pracovat.

Zaujalo vás, jak se dá AI napojit na vaše data tak, aby to obstálo i před GDPR? [Domluvte si telefonát](/kontakt/) a zjistěte, jak můžeme i vám pomoci šetřit čas a klidně spát.

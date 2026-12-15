---
title: "Make vs Power Automate: kdy stačí a kdy chtít řešení na míru"
description: "Make, Power Automate, nebo Zapier? Co stojí podle veřejných ceníků, kde narážejí, když firma roste, a podle čeho poznat, že je čas na řešení na míru."
date: 2026-12-14
author: Tomáš Andrlík
category: Nástroje
service: automatizace
draft: true
---

Hotový nástroj typu Make, Power Automate nebo Zapier firmě stačí, když automatizace propojuje pár běžných aplikací, běží podle jasných pravidel a ve firmě je někdo, kdo ji bude hlídat. Řešení na míru se vyplatí tam, kde automatizace drží důležitý proces, musí si poradit s výjimkami a nesmí přestat fungovat ve chvíli, kdy odejde člověk, který ji naklikal. Rozhoduje méně cena licence a víc to, kdo ponese odpovědnost, až se něco pokazí.

:::kostka
- Make a Zapier se platí podle počtu provedených kroků, Power Automate hlavně podle uživatelů. Ceny ověřené k 2026-12-14 najdete v tabulce níže.
- Hotové nástroje jsou výborné na rychlé propojení dvou tří aplikací a na pokusy, jestli se automatizace vůbec vyplatí.
- Narážejí na výjimky, chybové stavy a hlavně na otázku, kdo to udržuje. Když autor odejde, firma často neví, co všechno běží.
- Licence není jediná položka. Podobně drahý bývá čas člověka, který automatizace hlídá a opravuje.
- Na míru dává smysl u procesu, na kterém stojí tržby nebo fakturace. U okrajových úloh ne.
:::

## Tři cesty k automatizaci a kdo je obvykle volí

Firmy, které chtějí přestat přepisovat data ručně, mají v zásadě tři možnosti.

První je vestavěná automatizace v systému, který už máte. CRM, účetní program i e-shop mají často vlastní pravidla a připomínky. Volí je ti, kdo chtějí co nejmenší změnu. Co umí sám Raynet, rozebíráme v článku [Automatizace v Raynet CRM](/blog/raynet-crm-automatizace/).

Druhá cesta jsou hotové nástroje pro automatizaci procesů, kterým se říká no-code: automatizaci si v nich naklikáte bez programátora. Nejznámější jsou Make, Power Automate a Zapier. Volí je typicky šikovný člověk z provozu nebo marketingu, který si chce pomoct sám, případně firma, která už platí Microsoft 365 a Power Automate má „po ruce“.

Třetí cesta je automatizace na míru. Volí ji firmy, kterým už hotové nástroje nestačí, nebo které od začátku vědí, že jde o proces, na kterém stojí byznys. Co do takové automatizace patří a jak spolupráce probíhá, popisujeme na stránce [automatizace na míru](/automatizace/).

Než začnete řešit, který nástroj je nejlepší, zeptejte se: kdo to bude udržovat a co se stane, když to v pátek večer přestane fungovat?

## Make vs Power Automate vs Zapier: hotové nástroje v kostce

Všechny tři nástroje jsou zahraniční, ceny uvádějí v dolarech a bez DPH. Stav jsme ověřili na oficiálních cenících k 2026-12-14.

| Nástroj | Pro koho se hodí | Za co platíte | Nejnižší placená varianta |
|---|---|---|---|
| [Make](https://www.make.com/en/pricing) | firmy, které chtějí složitější scénáře s větvením a nevadí jim technické rozhraní | kredity: zhruba 1 kredit za každý krok, [i za kontrolu, která nic nenajde](https://help.make.com/how-features-use-credits) | Core: od 11 USD měsíčně za 10 000 kreditů; při roční platbě je levnější, přesnou cenu pro roční a měsíční platbu ukáže ceník |
| [Power Automate](https://www.microsoft.com/en-us/power-platform/products/power-automate/pricing) | firmy postavené na Microsoft 365, Outlooku, Teams a SharePointu | uživatele (Premium) nebo automatizaci (Process) | Premium: 15 USD za uživatele měsíčně při roční platbě. Process: 150 USD měsíčně za jednoho robota, při roční platbě |
| [Zapier](https://zapier.com/pricing) | malé týmy, které chtějí rychle propojit běžné cloudové aplikace | úlohy: každý úspěšně provedený krok, spouštěč se nepočítá | Pro: 19,99 USD měsíčně za 750 úloh při roční platbě, 29,99 USD při měsíční |

Kdybychom to měli říct jednou větou: firma celá v Microsoft 365 začne u Power Automate, protože ho už má zaplacený a spravuje ho stejné IT. Firma s aplikacemi od různých výrobců sáhne po Make, a kdo chce mít první propojení hotové ještě dnes a neřeší cenu za krok, po Zapieru.

Power Automate je automatizace přímo v prostředí Microsoftu. [Licenci Free](https://learn.microsoft.com/en-us/power-platform/admin/power-automate-licensing/types) mají pracovní účty zdarma, jen se standardními konektory a bez sdílení toků. Uživatelé s Microsoft 365 mají [standardní konektory v licenci](https://learn.microsoft.com/en-us/power-platform/admin/power-automate-licensing/deep-dive-on-specific-license), prémiové konektory ne. Pokud řešíte, jestli je Microsoft vůbec vaše prostředí, pomůže článek [Microsoft 365 pro firmy](/blog/microsoft-365-pro-firmy/).

Hledáte alternativu k Zapieru? Make bývá levnější na jeden krok, Power Automate dává smysl tam, kde je firma celá v Microsoftu. Víc než na značce ale záleží na tom, jestli si automatizaci naklikáte sami, nebo za ni někdo ručí.

## Co zvládnou dobře

Hotové nástroje jsou dobré na víc věcí, než si vývojáři rádi přiznávají:

- Propojí dvě běžné aplikace za odpoledne. Nový řádek ve formuláři se objeví v tabulce, příloha z e-mailu se uloží na disk, do týmového chatu přijde upozornění.
- Rychle ověří nápad. Než za automatizaci zaplatíte víc, zjistíte, jestli ji lidi vůbec využijí.
- Mají hotová napojení na běžné cloudové služby, takže nikdo nemusí nic vymýšlet.
- U malých objemů stojí jednotky až nízké desítky dolarů měsíčně.

Když jde o jednoduchou věc, kterou dělá jeden člověk pro sebe, je hotový nástroj skoro vždycky lepší volba než cokoli na míru.

## Kde narážejí

Problémy nepřicházejí první týden. Přicházejí po půl roce, kdy je automatizací dvacet, každá od někoho jiného a nikdo nemá přehled.

### Chyby a výjimky

Hotové nástroje chyby hlásí, ale řešit je musí člověk. Make podle své nápovědy (stav k 2026-12-14) [vypne scénář](https://help.make.com/scenario-settings), když se chyba několikrát zopakuje, a scénář spouštěný okamžitě dokonce po první chybě. Zapier [Zap sám vypne](https://help.zapier.com/hc/en-us/articles/8496216132621-Zap-is-not-running), když v posledních 7 dnech skoro všechny jeho běhy končí chybou. To je rozumná ochrana. Pro firmu to ale znamená, že poptávky z webu můžou tiše přestat chodit do CRM a přijdete na to, až se ozve naštvaný zákazník.

Výjimky jsou druhý problém. Faktura s jiným formátem, zákazník bez IČO, objednávka ve dvou měnách. V nástroji se každá výjimka řeší další větví a za rok má scénář víc větví než pravidel.

### Kdo to udržuje

Automatizaci v hotovém nástroji obvykle postaví jeden člověk, často mimo IT. Je jeho účet, jeho připojení k poště a jeho znalost, proč tam ta podivná podmínka je.

:::pozor
Co když autor odejde? Microsoft má v dokumentaci samostatný návod na [osiřelé toky](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/flow-management/manage-orphan-flow-when-owner-leaves-org), tedy automatizace, jejichž vlastník z firmy odešel. Pokud používají připojení vázaná na jeho účet, můžou přestat fungovat. U ostatních nástrojů hrozí podobné riziko, pokud automatizace běží pod osobním účtem jednoho člověka. Než do hotového nástroje svěříte důležitý proces, rozhodněte, pod čím účtem poběží, kdo má druhý přístup a kde je sepsané, co automatizace dělá.
:::

### Limity tarifů

Když dojdou kredity nebo úlohy, automatizace se zastaví nebo začne stát víc. Zapier při vyčerpání limitu podle své nápovědy (stav k 2026-12-14) [buď zastaví běh](https://help.zapier.com/hc/en-us/articles/15279018245901-How-pay-per-task-billing-works-in-Zapier) do dalšího období, nebo účtuje navíc, podle toho, co máte nastavené. U Make se platí i za kontroly, které nic nenajdou, takže scénář kontrolující poštu každou minutu spotřebuje kredity i o víkendu.

## Kolik to stojí při růstu

Licence vypadá levně. Takhle to vychází u firmy, která roste. Čísla jsou vymyšlená, dosaďte svoje.

:::vypocet Co se stane s cenou, když automatizací přibude
**Předpoklady (příklad, ne měření):**
- Dnes: 300 poptávek měsíčně, každá projde 6 kroky (zápis do CRM, kontrola duplicity, upozornění obchodníkovi a další). To je 1 800 kroků.
- Za rok: k poptávkám přibudou faktury, objednávky a report. Celkem zhruba 9 000 kroků měsíčně.
- Kontrola nových dat každých 15 minut v pracovní době: 4 × 10 hodin × 22 dní = 880 kontrol měsíčně na jednu automatizaci.
- U Power Automate: dnes s prémiovými konektory pracují 2 lidé, za rok 5.

**Zapier (ceník k 2026-12-14, bez DPH, roční platba):**
- Dnes: 1 800 úloh → tarif Pro 2 000 úloh za 49 USD měsíčně.
- Za rok: 9 000 úloh → tarif Pro 10 000 úloh za 129 USD měsíčně. Při měsíční platbě 193,50 USD.

**Make (ceník k 2026-12-14, bez DPH):**
- Dnes: 1 800 kroků + 880 kontrol = 2 680 kreditů → vejde se do 10 000 kreditů tarifu Core.
- Za rok: 9 000 kroků + 4 automatizace × 880 kontrol = 12 520 kreditů → základních 10 000 nestačí. Cenu vyšších balíků Make na ceníku veřejně neuvádí, ukáže ji až kalkulačka.

**Power Automate (ceník k 2026-12-14, bez DPH, roční platba):**
- Cena neroste s počtem kroků, ale s počtem lidí, kteří toky s prémiovými konektory používají.
- Dnes: 2 uživatelé × 15 USD = 30 USD měsíčně. Za rok: 5 uživatelů × 15 USD = 75 USD měsíčně.
- Když má automatizace běžet bez vazby na konkrétního člověka, počítá ceník s licencí Process za 150 USD měsíčně.

**Co v ceníku není: čas člověka.**
- Náklad na hodinu = hrubá mzda × 1,34 ÷ 160. Při mzdě 60 000 Kč: 60 000 × 1,34 ÷ 160 ≈ 500 Kč.
- Když automatizace hlídá a opravuje 2 hodiny týdně: 2 × 4,33 × 500 ≈ 4 300 Kč měsíčně.
- Pro srovnání: 129 USD za Zapier je při [kurzu ČNB k 2026-12-14](https://www.cnb.cz/cs/financni-trhy/devizovy-trh/kurzy-devizoveho-trhu/kurzy-devizoveho-trhu/denni_kurz.txt?date=14.12.2026) (22,789 Kč/USD) zhruba 2 940 Kč. Čas člověka tedy vychází asi o polovinu dráž než licence.
:::

U malého objemu je licence zanedbatelná a hotový nástroj vyhrává. U Make a Zapieru roste cena po stupních tarifů podle počtu kroků, u Power Automate s počtem lidí. Čas na údržbu může růst rychleji než počet automatizací, protože se navzájem ovlivňují: jedna změna v CRM umí rozbít několik scénářů najednou. Podrobný rozpis, z čeho se cena automatizace skládá, najdete v článku [Kolik stojí automatizace](/blog/kolik-stoji-automatizace/).

## Signály, že je čas na řešení na míru

Podle toho, co vidíme u firem, se tyhle signály objevují v podobném pořadí:

- **Na automatizaci stojí peníze.** Fakturace, objednávky, poptávky. Když vypadne, firma přichází o zakázky nebo posílá chybné doklady.
- Výjimek je víc než pravidel. Scénář má desítky větví a nikdo si netroufne na něj sáhnout.
- Celé to umí jen jeden člověk. Když je na dovolené, nikdo neví, proč se poptávky zastavily.
- Data jdou přes čtyři a víc systémů. CRM, účetnictví, sklad, e-shop. Každé napojení zvlášť, každé jinak.
- Potřebujete, aby člověk něco potvrdil. Návrh zápisu, faktura ke schválení, odpověď zákazníkovi. Hotové nástroje to umí, ale práce s rozpracovaným stavem v nich bývá krkolomná.
- Měsíční účet za kroky roste rychleji než firma.

Dva signály ze seznamu jsou důvod se zamyslet. Při třech a víc si to nechte spočítat: po telefonu s vámi projdeme, které automatizace nechat v hotovém nástroji a u kterých se vyplatí řešení na míru. Jak taková spolupráce vypadá, popisujeme na stránce [automatizace pro firmy](/automatizace/).

:::tip Z praxe
U poradenské firmy se zhruba jedenácti obchodníky na Raynetu jsme pomáhali vybrat, čím začít. Sepsali jsme katalog možných automatizací a doporučili začít pořádkem v datech a tím, aby poptávky z webu chodily rovnou do CRM. Další věci mají smysl až nad tím. Firma si navíc předem stanovila pravidla: nic neodchází klientovi samo a obchodníci nemají ručně čistit data. Konkrétní řešení se řešilo až potom.
:::

## Kdy naopak na míru nechtějte

Řešení na míru je často zbytečné. Tady ho nechtějte:

- Proces se ještě mění. Když nevíte, jak má schvalování vypadat, vyzkoušejte ho nejdřív ručně nebo v hotovém nástroji.
- Jde o osobní pomůcku jednoho člověka. Upozornění do chatu nebo ukládání příloh nemá smysl stavět na míru.
- Objem je malý. Pár desítek případů měsíčně se často nevyplatí automatizovat vůbec.
- Vestavěná funkce stačí. Než cokoli objednáte, podívejte se, co umí systém, který už máte.
- Nemáte data v pořádku. Automatizace nad špatnými daty jen rychleji šíří chyby, ať je postavená jakkoli.

Která oblast se ve firmách vyplácí automatizovat nejdřív, rozebíráme v článku [Co automatizovat ve firmě](/blog/co-automatizovat-ve-firme/).

## Co s tím udělat jako první

Než začnete srovnávat nástroje, udělejte si inventuru. Zvládnete ji za týden sami:

:::kroky
1. Sepište všechny automatizace, které ve firmě běží, včetně těch, co si lidé naklikali sami. Ke každé napište, pod čím účtem běží a kdo ji umí opravit.
2. U každé si odpovězte: co se stane, když přestane fungovat na týden? Pokud odpověď zní „přijdeme o peníze“, patří mezi důležité.
3. Spočítejte, kolik hodin měsíčně někdo automatizace hlídá a opravuje. Bez tohohle čísla srovnáváte jen licence.
4. Podívejte se na fakturaci nástrojů za poslední půlrok. Roste rychleji než počet zakázek?
5. Vyberte jeden proces, který vás trápí nejvíc, a řešte nejdřív ten. Se sepsaným seznamem se rozhoduje za jeden telefonát, bez něj se jen hádá.
:::

Inspiraci, které automatizace firmám vracejí nejvíc času a kdy se která vyplatí, najdete v našem [katalogu automatizací](/katalog/).

## Časté otázky

### Make vs Power Automate: který je lepší?

Záleží na prostředí. Power Automate dává smysl ve firmě, která pracuje v Microsoft 365 a chce automatizovat hlavně Outlook, Teams a SharePoint. Make je pružnější pro propojení aplikací různých výrobců a platí se podle kroků, ne podle uživatelů. Pro rozhodovatele je ale důležitější, kdo automatizace postaví a bude udržovat.

### Je Power Automate v Microsoft 365 zdarma?

Základní verze ano. Podle dokumentace Microsoftu licence Microsoft 365 zahrnuje tvorbu a spouštění toků se standardními konektory. Prémiové a vlastní konektory vyžadují licenci Premium, podle ceníku k 2026-12-14 za 15 USD na uživatele měsíčně při roční platbě, bez DPH.

### Jaká je nejlepší Zapier alternativa?

Nejčastěji se srovnávají Make a Power Automate. Make bývá při větším objemu levnější na jeden krok, Power Automate je výhodný pro firmy v Microsoft 365. Všechny tři sdílejí stejné riziko: automatizace stojí na jednom člověku, který ji postavil.

### Kdy se vyplatí automatizace na míru místo no-code nástroje?

Když automatizace drží proces, na kterém stojí tržby nebo fakturace, má hodně výjimek, jde přes víc systémů nebo ji umí opravit jen jeden člověk. U jednoduchých úloh s malým objemem se na míru nevyplatí.

### Kolik stojí Make měsíčně?

Podle ceníku Make k 2026-12-14 je tarif Free zdarma s 1 000 kredity měsíčně a nejnižší placený tarif Core stojí od 11 USD měsíčně za 10 000 kreditů, bez DPH. Při roční platbě vychází levněji. Kredit se spotřebuje zhruba za každý krok automatizace, i za kontrolu, která nic nového nenajde.

Zaujalo vás, kdy stačí hotový nástroj a kdy se vyplatí řešení na míru? [Domluvte si telefonát](/kontakt/) a zjistěte, jak můžeme i vám pomoci šetřit čas a klidně spát.

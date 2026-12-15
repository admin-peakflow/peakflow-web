---
title: "SPF, DKIM a DMARC: proč firemní e-maily padají do spamu"
description: "Tři záznamy u domény rozhodují, jestli vaše nabídky a faktury dojdou. Co znamenají SPF, DKIM a DMARC, jak poznat chybu a komu nastavení zadat."
date: 2026-12-14
author: Tomáš Andrlík
category: Nástroje
service: sprava-google-workspace
draft: true
---

Když firemní e-maily padají do spamu, první věc ke kontrole jsou SPF, DKIM a DMARC. Jsou to tři krátké záznamy u domény, podle kterých Gmail, Outlook nebo Seznam poznají, že zpráva od vás opravdu přišla od vás. Když chybí nebo jsou špatně, nabídka skončí ve spamu a vy se to dozvíte, až když zákazník řekne, že nic nedostal.

:::kostka
- SPF říká, kdo smí za vaši doménu posílat poštu. DKIM zprávu podepíše. DMARC říká příjemci, co dělat, když jedno ani druhé nesedí.
- Gmail od 1. 2. 2024 vyžaduje ověření domény od všech odesílatelů, Microsoft od 5. 5. 2025 neověřenou poštu od velkých odesílatelů na Outlook.com přesouval do nevyžádané, dnes ji může i odmítnout.
- Pošta neodchází jen ze schránek. Posílá ji i web, e-shop, CRM a fakturační program, a každý z nich musí být v nastavení domény počítaný.
- Stav si ověříte sami za pět minut, bez technika. Opravu zadejte tomu, kdo spravuje doménu a poštu.
- Problémy typicky začínají po změně hostingu, přechodu na novou poštu nebo připojení nového systému.
:::

## Jak poznáte, že máte problém s doručováním

Chyba v nastavení domény nebolí. Nic nespadne, nikdo nedostane chybovou hlášku. Pozná se až v obchodě, a to se zpožděním.

Typické signály vypadají takhle:

- Obchodník volá klientovi kvůli nabídce a ten ji našel až ve spamu. Nebo ji nenašel vůbec.
- Faktury odcházejí z účetního programu a odběratelé tvrdí, že nic nepřišlo. Upomínka pak působí nepříjemně, protože první faktura „nedošla“.
- Formulář na webu měsíc mlčí. Ne proto, že by se nikdo neozval, ale protože e-maily z formuláře končí ve spamu vaší vlastní schránky.
- Potvrzení objednávky z e-shopu zákazníci nedostávají a píšou na podporu, jestli objednávka prošla.
- Na Seznamu to funguje, na Gmailu ne. Nebo naopak.

Pokud jste u sebe poznali dva a víc bodů, nastavení domény stojí za kontrolu. Doménu a poštu kontrolujeme v rámci [správy Google Workspace](/sprava-google-workspace/) i při přechodech z jiné pošty. Tyhle signály jsou typické pro domény, na které se roky nesáhlo.

## SPF, DKIM a DMARC lidskou řečí

E-mail byl navržený tak, že odesílatele nikdo neověřuje. Napsat do políčka „Od“ cizí adresu jde stejně snadno jako napsat cizí zpáteční adresu na obálku. Microsoft to ve své [dokumentaci k ověřování pošty](https://learn.microsoft.com/en-us/defender-office-365/email-authentication-about) popisuje přímo: protokol, kterým se e-maily posílají, se vůbec nesnaží ověřit, že odesílatel je ten, za koho se vydává. Proto vznikly tři doplňky.

| Zkratka | Co dělá | Přirovnání |
|---|---|---|
| **SPF** | Seznam serverů a služeb, které smějí posílat poštu za vaši doménu | Seznam lidí, kteří smějí podepisovat za firmu |
| **DKIM** | Digitální podpis každé zprávy, příjemce si ověří, že po cestě nikdo nic nezměnil | Razítko a podpis na dopise |
| **DMARC** | Pravidlo, co má příjemce udělat se zprávou, která neprošla, a komu poslat hlášení | Pokyn na podatelně: „Bez razítka nepřebírat a dát nám vědět“ |

Všechny tři jsou záznamy v nastavení domény (v DNS). Zapisuje je ten, kdo má přístup ke správě domény. U většiny firem je to registrátor domény, hosting nebo dodavatel webu.

Důležitý detail: SPF a DKIM samy o sobě nehlídají, jestli doména v políčku „Od“, kterou vidí zákazník, odpovídá doméně, která prošla kontrolou. To dělá až DMARC. Proto Microsoft ve stejné dokumentaci píše, že bez všech tří je ochrana nedostatečná.

## Proč to od roku 2024 velcí poskytovatelé vyžadují

Z doporučení se stala podmínka.

**Gmail.** Podle [pokynů pro odesílatele](https://support.google.com/a/answer/81126?hl=cs) musí od 1. února 2024 každý, kdo posílá na adresy Gmailu, mít nastavené SPF nebo DKIM. Pravidla platí pro zprávy na osobní adresy Gmailu (končící @gmail.com). Kdo posílá víc než 5 000 zpráv denně, potřebuje SPF i DKIM, k tomu DMARC a doména v „Od“ musí sedět s ověřenou doménou. Míru hlášení spamu chce Google držet pod 0,1 % a nikdy nedosáhnout 0,3 %.

**Outlook.com.** Microsoft [oznámil](https://techcommunity.microsoft.com/blog/microsoftdefenderforoffice365blog/strengthening-email-ecosystem/4399730), že domény posílající víc než 5 000 e-mailů denně na Outlook.com, Hotmail a Live musí od 5. května 2025 projít SPF, DKIM a mít DMARC. Zprávy, které to nesplní, šly do nevyžádané pošty. Podle [aktuální nápovědy Microsoftu](https://support.microsoft.com/en-us/outlook/fix-ndr-error-550-5-7-515-in-outlook-com) už Outlook.com takové zprávy může i odmítnout s chybou 550 5.7.515.

**Seznam.cz.** Seznam už v roce 2015 [oznámil](https://blog.seznam.cz/2015/03/seznamcz-email-is-tightening-its-anti-spam), že od 1. dubna 2015 hodnotí hromadné e-maily bez platného DKIM podpisu automaticky jako spam.

Běžná firma pět tisíc e-mailů denně nepošle. Neplatí to ale pro newsletter, e-shop v sezóně nebo hromadné rozesílání faktur. A i pod tou hranicí se neověřená zpráva posuzuje přísněji. Nastavit všechny tři záznamy je dnes rozumný standard i pro firmu, která pošle padesát e-mailů denně.

## Odkud všude vaše firma posílá e-maily

Na tomhle se nastavení domény láme. Doména je nastavená pro firemní poštu a nikdo nepočítal s tím, že e-maily posílá i spousta dalších systémů. Každý z nich je pro příjemce „někdo, kdo posílá za vaši doménu“, a pokud není v SPF a nepodepisuje se DKIM, vypadá jako podvodník.

| Odkud e-mail odchází | Příklad | Na co se zeptat |
|---|---|---|
| Firemní pošta | Google Workspace, Microsoft 365, pošta u hostingu | Je zapnutý DKIM podpis, nebo jen nahraný záznam? |
| Web | kontaktní a poptávkový formulář | Odesílá formulář přes ověřenou službu, nebo „nějak ze serveru“? |
| E-shop | potvrzení objednávky, změna stavu, faktura | Posílá e-shop z vaší domény a je ověřený? |
| CRM | hromadné e-maily, šablony, automatické úkoly | Posílá CRM za vás a je přidané do SPF a DKIM? |
| Fakturace a účetnictví | faktury, upomínky | Z jaké adresy faktury odcházejí a přes jaký server? |
| Newsletter | rozesílací služba | Má vlastní DKIM pro vaši doménu? |
| Ostatní | rezervace, docházka, tiskárna se skenováním do e-mailu | Kdo to kdy nastavoval? |

Google ve [své nápovědě k SPF](https://knowledge.workspace.google.com/admin/security/set-up-spf?hl=cs) začíná přesně tímhle krokem: sepsat všechny služby, které za doménu posílají. Bez toho soupisu se SPF nastaví jen napůl.

:::tip Modelová situace: nový web, žádné poptávky
Firma si nechá udělat nový web. Dodavatel webu nastaví formulář, ten posílá poptávky „z info@vasefirma.cz“ přímo ze serveru hostingu. Server ale v SPF není. Gmail obchodníka zprávu z vlastního webu vyhodnotí jako podezřelou a pošle ji do spamu. Na webu se nic nerozbilo, jen přestaly chodit poptávky. Pozná se to, až někdo zavolá, proč se mu nikdo neozval.
:::

## Jak si stav ověřit bez technika

Na základní kontrolu technika nepotřebujete. Stačí Gmail a pět minut.

**Test na skutečné zprávě.** Pošlete ze své firemní adresy e-mail na libovolnou adresu v Gmailu. Otevřete ji v počítači a klikněte na šipku pod jménem odesílatele. Podle [nápovědy Gmailu](https://support.google.com/mail/answer/180707?hl=cs&co=GENIE.Platform%3DDesktop) je zpráva ověřená, když vidíte řádek „posíláno přes“ s doménou a řádek „podepsáno od“ s vaší doménou. Otazník u jména odesílatele znamená, že ověřená není.

Pak v témže e-mailu klikněte na tři tečky vedle tlačítka Odpovědět a zvolte **Zobrazit originál** (postup je i v [nápovědě Gmailu](https://support.google.com/mail/answer/29436?hl=cs)). Nahoře uvidíte souhrn s řádky SPF, DKIM a DMARC. U všech tří má být PASS.

**Totéž pro ostatní zdroje.** Odešlete si poptávku z vlastního webového formuláře, udělejte testovací objednávku v e-shopu a nechte si poslat fakturu z účetního programu. Všechno na adresu v Gmailu a u každé zprávy se podívejte, co ukazuje „Zobrazit originál“. Tím zjistíte, který systém dělá potíže.

**Kontrola domény.** Google má veřejný nástroj [Check MX](https://toolbox.googleapps.com/apps/checkmx/), který po zadání domény zkontroluje nastavení pošty a SPF a upozorní na chyby.

:::pozor
Výsledek PASS neznamená, že e-maily nikdy neskončí ve spamu. Gmail [sám uvádí](https://support.google.com/mail/answer/180707?hl=cs), že ověření doručení nezaručuje, protože ověřit se umí i podvodníci. Roli hraje i obsah, přílohy, odkazy a to, kolik lidí vaše zprávy označí jako spam. Bez ověření ale začínáte s handicapem.
:::

Vyšlo vám někde FAIL a nevíte, kdo má doménu na starosti? Dá se to rozplést po telefonu. [Ozvěte se](/kontakt/), projdeme s vámi, odkud pošta odchází a kdo co musí nastavit.

## Kdo to má nastavit a co mu předat

Záznamy zapisuje ten, kdo má přístup ke správě domény. Hodnoty do nich ale dodává každý poskytovatel zvlášť: Google, Microsoft, e-shop, CRM. Proto se nastavení často zasekne mezi dvěma dodavateli, kde každý tvrdí, že „u nás je to v pořádku“.

Jednatel nemusí rozumět záznamům. Stačí určit jednoho člověka, který za doménu odpovídá, a předat mu:

- přístup ke správě domény (nebo kontakt na registrátora),
- seznam všech systémů, ze kterých posíláte e-maily, ideálně tabulku z předchozí kapitoly,
- výsledky vašeho testu z Gmailu, u kterých systémů nebylo PASS,
- adresu, kam mají chodit hlášení DMARC (vyplatí se samostatná schránka nebo skupina).

Postup nastavení má každý poskytovatel pošty popsaný v nápovědě. Pro Google Workspace jsou to stránky k [SPF](https://knowledge.workspace.google.com/admin/security/set-up-spf?hl=cs), [DKIM](https://knowledge.workspace.google.com/admin/security/set-up-dkim?hl=cs) a [DMARC](https://knowledge.workspace.google.com/admin/security/set-up-dmarc?hl=cs), pro Microsoft 365 rozcestník v [dokumentaci Microsoftu](https://learn.microsoft.com/en-us/defender-office-365/email-authentication-about). Google doporučuje začít DMARC v režimu, kdy se nic neblokuje a jen sbírají hlášení, a zpřísnit ho, až je jasné, že všechny vaše zdroje pošty projdou.

Pokud máte poštu v Google Workspace a nikdo ve firmě neví, kdo doménu spravuje, převezmeme to v rámci [správy Google Workspace](/sprava-google-workspace/): projdeme nastavení domény a doručitelnost pošty a opravíme, co nesedí. Když problém dělá web nebo formulář, patří k [správě webu a hostingu](/sprava-webu-a-hostingu/). Co všechno správa webu zahrnuje, rozebíráme v článku [správa webu: co obnáší](/blog/sprava-webu-co-obnasi/).

## Časté chyby po změně hostingu nebo přechodu na novou poštu

Doména fungovala roky a najednou ne. Skoro vždy za tím stojí změna, po které se na doménu zapomnělo. Seznam níž nemusíte umět opravit, stačí ho přeposlat tomu, kdo změnu dělal.

- **Dva záznamy SPF.** Nová pošta přidá svůj záznam a starý zůstane. Doména smí mít [podle pravidel SPF](https://www.rfc-editor.org/rfc/rfc7208#section-3.2) jen jeden, při dvou neprojde žádný.
- **DKIM nahraný, ale nezapnutý.** U Google Workspace se po zapsání záznamu musí podpis ještě [spustit v administraci](https://knowledge.workspace.google.com/admin/security/set-up-dkim?hl=cs). Když chybí, zprávy odcházejí bez podpisu.
- **Zapomenutý systém.** Po přechodu z hostingové pošty na [Google Workspace](/blog/google-workspace-pro-firmy/) se SPF přepíše na Google a vypadne z něj server, ze kterého posílá web nebo fakturace.
- **Přísný DMARC hned první den.** Někdo nastaví pravidlo „odmítat“ dřív, než prověří všechny zdroje. Pak se začnou ztrácet vaše vlastní faktury.
- **Nový web, starý formulář.** Při přesunu webu se změní server, ze kterého formulář posílá, a s doménou se nepočítá.
- **Subdomény.** Google [upozorňuje](https://knowledge.workspace.google.com/admin/security/set-up-spf?hl=cs), že každá subdoména, ze které se posílá, potřebuje vlastní SPF. Nezdědí ho od hlavní domény.

Pokud se rozhodujete, kam poštu přesunout, srovnání najdete v článku [Google Workspace vs. Microsoft 365](/blog/google-workspace-vs-microsoft-365/). Kontrola domény patří do přechodu od prvního dne. S výběrem edice, licencemi a [přechodem na Google Workspace](/google-workspace/) vám pomůžeme. A když už se pošta přenastavuje, je dobrá chvíle sjednotit i [firemní e-mailový podpis](/blog/firemni-emailovy-podpis/).

## Co s tím udělat jako první

:::kroky
1. Pošlete z firemní adresy e-mail na Gmail a přes „Zobrazit originál“ zkontrolujte, jestli SPF, DKIM a DMARC ukazují PASS.
2. Sepište všechny systémy, které posílají e-maily za vaši doménu: web, e-shop, CRM, fakturace, newsletter.
3. Z každého systému si pošlete testovací zprávu na Gmail a zapište si, kde výsledek není PASS.
4. Zjistěte, kdo má přístup ke správě domény. Když to nikdo neví, je to první věc k vyřešení.
5. Předejte jednomu člověku nebo dodavateli seznam systémů a výsledky testu a dohodněte termín opravy.
:::

## Časté otázky

### Proč moje e-maily padají do spamu?

Častý důvod je, že doména nemá nastavené SPF, DKIM a DMARC, nebo nastavení nepočítá se všemi systémy, ze kterých posíláte. Další důvody jsou obsah zprávy, podezřelé přílohy a odkazy nebo to, že vaše zprávy příjemci označují jako spam. Začněte kontrolou přes „Zobrazit originál“ v Gmailu.

### Co je DMARC a potřebuju ho?

DMARC je pravidlo u domény, které říká příjemci, co udělat se zprávou, která neprošla kontrolou SPF a DKIM, a kam poslat hlášení. Gmail i Outlook.com ho vyžadují od odesílatelů s více než 5 000 zprávami denně. Pro menší firmy je to rozumná ochrana proti tomu, aby někdo posílal podvodné e-maily vaším jménem.

### Jak nastavit SPF záznam?

SPF se zapisuje do nastavení domény u registrátora nebo hostingu. Hodnotu dodá poskytovatel pošty, Google i Microsoft ji mají v nápovědě. Doména smí mít jen jeden SPF záznam a v něm musí být všechny služby, které za vás posílají poštu, včetně webu, e-shopu a CRM.

### Proč e-mail z webového formuláře končí ve spamu?

Formulář většinou posílá ze serveru, kde běží web, a ten není v SPF vaší domény. Pro Gmail pak zpráva vypadá jako podvržená. Řešení zadejte tomu, kdo spravuje web: formulář má posílat přes ověřenou službu a doména s ním musí počítat.

### Kdo má SPF, DKIM a DMARC ve firmě nastavit?

Ten, kdo spravuje doménu a poštu. Ve větší firmě IT, v menší typicky dodavatel webu, hostingu nebo externí správce pošty. Hlavně ať je to jeden člověk, který o všech odesílajících systémech ví.

Zaujalo vás, jestli vaše firemní e-maily opravdu docházejí? [Domluvte si telefonát](/kontakt/) a zjistěte, jak můžeme i vám pomoci šetřit čas a klidně spát.

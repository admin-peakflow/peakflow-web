---
title: "Duplicity v CRM a adresáři: čištění dat krok za krokem"
description: "Stejná firma v CRM třikrát? Podle čeho duplicity párovat, co neslučovat naslepo, jak ověřit IČO v ARES a plátce DPH a jak zabránit návratu nepořádku."
date: 2026-12-15
author: Tomáš Andrlík
category: Data a GDPR
service: migrace-dat
draft: true
---

Čištění dat v CRM a účetním adresáři začíná párováním podle IČO, teprve potom podle e-mailu, telefonu a adresy. Údaje pak ověříte ve veřejných rejstřících a sporné dvojice před sloučením projde člověk. A aby se nepořádek nevrátil, potřebujete pravidla zadávání a pravidelnou kontrolu, ne jednorázovou brigádu.

:::kostka
- Stejná firma v adresáři třikrát znamená rozpadlý obrat zákazníka, fakturu na staré sídlo a dva obchodníky u jednoho klienta.
- Nejspolehlivější klíč je IČO. E-mail, telefon a adresa jen pomáhají a samy o sobě ke sloučení nestačí.
- ARES, registr plátců DPH a VIES jsou zdarma. Prozradí sídlo, DIČ, nespolehlivého plátce i zveřejněné účty.
- Naslepo nic neslučujte. Pobočky, holdingy a firmy se stejným jednatelem vypadají jako duplicity, ale nejsou.
- Čistý adresář je podmínka pro propojení systémů i pro AI. Nad třemi kartami jedné firmy chybuje obojí.
:::

## Kolik vás stojí nepořádek v adresáři

Duplicita v CRM málokdy bolí najednou. Bolí po kouscích. Obchodník hledá správnou kartu a najde tři: „Novák Stavby s.r.o.“, „NOVÁK STAVBY, spol. s r.o.“ a „Novák stavby“ bez IČO. Na každé je jiná část historie. Faktura odejde na adresu, ze které se firma před dvěma lety odstěhovala. Report za rok ukáže tři menší zákazníky místo jednoho velkého.

Horší je, když stejnou firmu osloví dva vaši lidé, každý s jinou nabídkou. Zákazník si toho všimne dřív než vy.

Kolik času to dělá u vás, si spočítáte sami. Čísla v příkladu jsou vymyšlená, dosaďte svoje.

:::vypocet Kolik hodin ročně tým stráví hledáním správné karty
**Předpoklady (dosaďte svoje čísla):**
- Lidí, kteří pracují s adresářem (obchod, fakturace, podpora): L. V příkladu 6.
- Kolikrát týdně každý z nich narazí na nejasnou nebo zdvojenou kartu: K. V příkladu 5.
- Kolik minut zabere dohledat tu správnou, sloučit si historii v hlavě nebo se doptat kolegy: M. V příkladu 4.
- Pracovních týdnů v roce: 46.

**Výpočet:**
- Týdně: L × K × M = 6 × 5 × 4 = 120 minut, tedy 2 hodiny.
- Ročně: 2 × 46 = 92 hodin.

Ve výpočtu nejsou chybné faktury, dobropisy, zdvojené oslovení klienta ani rozhodnutí udělaná nad špatnými čísly. Ty se počítají hůř, ale bývají dražší než samotný čas.
:::

## Jak duplicity vznikají

Skoro nikdy ze zlé vůle. Vznikají tam, kde je založit novou kartu rychlejší než najít tu starou.

- Obchodník po schůzce hledá „Novák“, nic nenajde, protože firma je uložená jako „NOVÁK“ s překlepem, a založí novou.
- Poptávka z webu přijde jen s e-mailem a jménem. Nikdo nedohledá IČO, takže vznikne nová firma.
- Při importu z Excelu nebo z jiného programu se nikdo nepodíval, co už v systému je.
- CRM a účetnictví mají každé svůj adresář. Firma se přejmenuje nebo přestěhuje a změnu zapíše jen jedno oddělení.
- Povinná pole nutí lidi něco vyplnit, a tak se do telefonu píšou vymyšlená čísla. Podle takového telefonu pak duplicitu nenajdete.

Nejvíc duplicit obvykle přibude ve chvíli, kdy firma mění systém nebo zavádí nový. Proto se úklid vyplatí udělat [před stěhováním dat](/migrace-dat/), ne po něm. Kdo teprve zavádí CRM, najde souvislosti v článku [jak zavést CRM do firmy](/blog/jak-zavest-crm-do-firmy/).

## Jak najít duplicity v CRM: IČO, e-mail, telefon, adresa

Ne každý shodný údaj znamená stejnou firmu. Tady je, jak si jednotlivé klíče vedou:

| Klíč | Jak spolehlivý | Na co si dát pozor |
|---|---|---|
| IČO | Nejlepší. Jedno IČO = jedna právnická osoba nebo podnikatel | Překlepy, chybějící nuly na začátku. U OSVČ patří IČO člověku, který může vystupovat pod několika značkami nebo názvy provozoven |
| DIČ | Dobrý doplněk k IČO | U skupinové registrace k DPH sdílí víc firem stejné DIČ |
| E-mail | Dobrý u konkrétní osoby | Obecné adresy typu info@ nebo fakturace@ a freemaily (gmail.com, seznam.cz) firmu neurčují |
| Doména e-mailu | Užitečné vodítko | Jedna doména může patřit celé skupině firem |
| Telefon | Slabší | Ústředny, společná čísla, předvolba +420 jednou ano, jednou ne |
| Název a adresa | Nejslabší | „s.r.o.“ proti „spol. s r.o.“, zkratky, pobočky na jiné adrese než sídlo |

Než začnete párovat, sjednoťte formáty. Telefony s předvolbou, PSČ bez mezery, právní forma jedním způsobem. Bez toho vám unikne polovina shod, které jsou jinak úplně zřejmé.

Prakticky to vypadá takhle. Shoda v IČO je kandidát na sloučení. Shoda v doméně a podobném názvu je kandidát na kontrolu. Shoda jen v telefonu nebo jen v adrese je v nejlepším případě poznámka, že se na to má někdo podívat.

U kontaktních osob je to jednodušší. Deduplikace kontaktů stojí na pracovním e-mailu, protože ten má každý člověk svůj. Jméno a příjmení nestačí a mobil se mění s odchodem z firmy. Osobu, která přešla k jinému zákazníkovi, neslučujte ani nepřepisujte. U staré firmy ji ukončete a u nové založte, jinak přijdete o historii.

## Ověření ve veřejných rejstřících: co z nich zjistíte

Když už adresář čistíte, ověřte rovnou i to, že údaje platí. Tři zdroje jsou veřejné a zdarma.

**ARES.** [Administrativní registr ekonomických subjektů](https://ares.gov.cz/) provozuje Ministerstvo financí. Podle [popisu na webu ministerstva](https://mf.gov.cz/cs/ministerstvo/informacni-systemy/ares) zobrazuje údaje z dalších registrů: veřejného (obchodního) rejstříku, živnostenského rejstříku, registru ekonomických subjektů ČSÚ, registru plátců DPH, insolvenčního rejstříku a dalších. Podle IČO tak zjistíte aktuální název, sídlo, právní formu nebo to, jestli firma nezanikla. Ministerstvo zároveň upozorňuje, že údaje mají jen informativní charakter.

**Registr plátců DPH.** [Registr DPH Finanční správy](https://financnisprava.gov.cz/cs/dane/dane-elektronicky/danovy-portal/registr-dph) obsahuje informace o plátcích DPH, identifikovaných osobách a nespolehlivých plátcích. Najdete v něm i bankovní účty, které plátci zveřejnili. Na tom záleží hlavně u dodavatelů. Platba nespolehlivému plátci, a za podmínek daných zákonem i platba na nezveřejněný účet, může podle [§ 109 zákona o DPH](https://e-sbirka.gov.cz/sb/2004/235) znamenat ručení za jeho nezaplacenou daň. Kdy přesně ručení vzniká, má svá pravidla a výjimky. Jak to nastavit u vás, proberte s účetní nebo daňovým poradcem.

**VIES.** U firem z jiných států EU ověříte DIČ v systému [VIES Evropské komise](https://ec.europa.eu/taxation_customs/vies/). Podle [portálu Your Europe](https://europa.eu/youreurope/business/taxation/vat/check-vat-number-vies/index_cs.htm) VIES ukáže, jestli je DIČ registrované pro přeshraniční obchod v EU. Výsledek doporučuje uschovat pro případnou daňovou kontrolu. Negativní výsledek ještě nemusí znamenat podvod. Firma třeba nemá registraci pro obchod uvnitř EU dokončenou nebo se změna do systému propsala se zpožděním.

:::pozor
Registr nepřepisuje váš adresář sám od sebe a neměl by to dělat ani nikdo jiný bez kontroly. Sídlo v ARES je sídlo, ne provozovna, kam vozíte zboží. Když slepě přepíšete adresy podle rejstříku, zničíte si dodací adresy. Rozdíly si nechte vypsat a rozhodněte o nich.
:::

## Sporné případy: proč je má schválit člověk

Sloučení dvou karet je zásah do historie zákazníka. Obchody, úkoly a komunikace se přesunou na jednu kartu a druhá zmizí. Když omylem sloučíte dvě různé firmy, pak se dohledává, co patřilo komu. Proto platí jednoduché pravidlo: jasné páry jdou do seznamu ke sloučení, všechno ostatní posoudí člověk, který firmu zná.

Typické případy, které vypadají jako duplicita, ale nejsou:

- **Mateřská a dceřiná firma.** Stejná doména, podobný název, jiné IČO. Fakturujete každé zvlášť.
- **Pobočka nebo provozovna.** Stejné IČO, jiná adresa a jiný kontakt. Často patří pod jednu firmu jako další adresa, ne jako samostatná karta. Pozor na pobočky zahraničních firem: česká organizační složka má vlastní IČO, jiné než mateřská firma.
- **OSVČ a jeho s.r.o.** Stejný člověk, stejný telefon, dva různé subjekty.
- **Nástupnická firma.** Stará firma zanikla fúzí, nová má jiné IČO. Historie patří k sobě, faktury ne.
- **Dva kontakty se stejným jménem.** Jan Novák u dvou různých zákazníků je prostě dva lidi.

Na tom stojí i práce s AI. AI umí projít tisíce záznamů a navrhnout, co nejspíš patří k sobě. U mateřské a dceřiné firmy ale nemá jak vědět, jak je u vás fakturujete. Navrhne, člověk rozhodne.

:::tip Z praxe
U poradenské firmy s více než deseti obchodníky na Raynetu nám obchod popsal typický problém: povinná pole nutila obchodníky vymýšlet údaje, třeba „1111“ místo telefonu. Klient, který po telefonu odmítl, se nikam nezapsal a za rok ho oslovil jiný kolega jako úplně nového. Firma si navíc dala pravidlo, že čištění dat nemají dělat obchodníci ručně. Doporučili jsme začít opravou Raynetu a povinných polí, až potom stavět automatizace.
:::

## Co umí vaše CRM samo

Než budete cokoli objednávat, podívejte se, co umí systém, který už máte. Většina CRM a účetních programů má aspoň ruční slučování a import.

V Raynetu, který [zavádíme a rozšiřujeme](/raynet/), popisuje nápověda [slučování duplicit](https://support.raynetcrm.com/hc/cs/articles/360000822106-Slu%C4%8Dov%C3%A1n%C3%AD-duplicit) takhle: sloučit jde vždy dva záznamy stejného typu (klienta s klientem, osobu s osobou, lead s leadem) přímo z karty záznamu. Historie se převede na záznam, který si ponecháváte, a druhý se smaže. Údaje z mazaného záznamu se doplní jen do polí, která jsou v ponechaném záznamu prázdná. Vyplněné údaje se nepřepíšou. Uživatel k tomu potřebuje právo mazat záznamy. Hromadné vyhledání podezřelých dvojic v celé databázi jsme v nápovědě nenašli. Zda jde sloučení vzít zpět, nápověda podle našeho čtení neuvádí. Před větším úklidem si to ověřte u Raynetu a udělejte si export dat.

Pro nová data má Raynet [hromadný import klientů a osob z XLSX](https://support.raynetcrm.com/hc/cs/articles/7246591997969-4-Hromadn%C3%BD-import-klient%C5%AF-a-osob). Podle nápovědy import hlídá duplicity u klientů podle IČ a názvu a u osob podle jména a e-mailu nebo telefonu a nabídne je přeskočit. Kontrola je ale jen tak dobrá jako data: firmu bez IČO nebo s jinak napsaným názvem import nepozná. Proto soubor před importem stejně sjednoťte a porovnejte s tím, co v CRM už je. Stav nápovědy jsme ověřovali 15. 12. 2026.

Co Raynet umí sám a co se dá doplnit na míru, včetně hlídání duplicit u nových poptávek, ukazuje článek [automatizace v Raynet CRM](/blog/raynet-crm-automatizace/).

U účetních programů se podívejte do nápovědy výrobce, jestli umí načíst údaje firmy podle IČO a upozornit na zdvojené IČO. Když měníte účetní program, je to ideální chvíle adresář vyčistit. Podrobnosti najdete v článku [přechod na jiný účetní program](/blog/prechod-na-jiny-ucetni-program/).

Náš názor: pár desítek duplicit zvládnete ručně v CRM. Když jich jsou stovky, nebo když máte stejné firmy v CRM i v účetnictví, ruční slučování po dvojicích nedává smysl. Tehdy se vyplatí najít všechny kandidáty najednou, projít je v jednom seznamu a sloučit až po schválení.

## Jak zabránit návratu: pravidla zadávání a pravidelná kontrola

Kvalita dat ve firmě není jednorázový úklid. Vyčištěný adresář se za rok zase zanese, pokud se nezmění, jak do něj data přicházejí.

- **Nejdřív hledat, pak zakládat.** Kdo zakládá firmu, hledá ji podle IČO, ne podle názvu.
- **IČO u každé firmy.** U nové firmy se údaje načtou z rejstříku, nepíšou se ručně.
- **Rozumná povinná pole.** Povinné je jen to, co člověk v tu chvíli opravdu zná. Jinak dostanete vymyšlené údaje.
- **Jeden adresář, nebo aspoň jeden zdroj pravdy.** Když CRM a účetnictví vedou každé svůj, rozjedou se. Řešením je [propojení systémů](/propojeni-systemu/), kde je jasné, který systém má u firmy poslední slovo.
- **Pravidelná kontrola.** Jednou za měsíc nebo za čtvrtletí seznam nových podezřelých dvojic a firem, které v rejstříku zanikly nebo se staly nespolehlivým plátcem.
- **Jeden majitel dat.** Někdo konkrétní rozhoduje o sporných sloučeních. Když to je „všichni“, není to nikdo.

Čistý adresář je i podmínka pro AI. Firemní asistent na otázku „kolik nám tenhle zákazník dluží a kdy jsme s ním naposledy mluvili“ odpoví nad třemi kartami jedné firmy špatně, a nepozná to. Co dalšího AI od firemních dat potřebuje, rozebírá článek [firemní znalostní báze pro AI](/blog/firemni-znalostni-baze-pro-ai/).

## Co s tím udělat jako první

:::kroky
1. Vyexportujte adresář z CRM i z účetnictví a spočítejte, kolik firem nemá IČO.
2. Seřaďte export podle IČO a podívejte se, kolik IČO je tam víckrát. To je první odhad, jak velký problém máte.
3. Vyberte deset velkých zákazníků a dohledejte je ručně podle názvu. Kolik karet má každý z nich?
4. Sepište, odkud do adresáře chodí nové firmy (web, e-mail, import, ručně) a kde při tom vznikají duplicity.
5. Určete jednoho člověka, který bude rozhodovat sporné případy.
6. Podle čísel z kroků 1 až 3 se rozhodněte. Desítky duplicit sloučíte sami přímo v CRM. Stovky, nebo stejné firmy v CRM i v účetnictví, už ručně po dvojicích nedávají smysl.
:::

S těmi třemi čísly (kolik firem nemá IČO, kolik IČO se opakuje, kolik karet má deset největších zákazníků) nám stačí krátký telefonát, abychom řekli, jestli to zvládnete sami, nebo jak by vypadal [úklid dat](/migrace-dat/) u vás.

## Časté otázky

### Podle čeho poznat duplicitní firmu v adresáři?

Nejrychleji podle IČO: vyexportujte adresář a seřaďte ho podle IČO, opakující se hodnoty jsou kandidáti na sloučení. Firmy bez IČO porovnejte podle domény e-mailu a podobného názvu. Před párováním sjednoťte formáty názvů, telefonů a PSČ, jinak vám řada shod unikne.

### Jak ověřit IČO a sídlo firmy?

V ARES na ares.gov.cz, který provozuje Ministerstvo financí. Podle IČO v něm najdete název, sídlo, právní formu a údaje z dalších rejstříků, třeba ze živnostenského nebo insolvenčního. Údaje mají podle ministerstva informativní charakter.

### Jak zkontrolovat nespolehlivého plátce DPH?

V registru plátců DPH na webu Finanční správy. Uvidíte tam, jestli je firma plátcem DPH, jestli je vedená jako nespolehlivý plátce a jaké bankovní účty zveřejnila. U dodavatelů je dobré to kontrolovat pravidelně, ne jen při zakládání.

### Mám duplicity slučovat automaticky?

Jen tam, kde se shoduje IČO a nic jiného nenaznačuje problém. Pobočky, mateřské a dceřiné firmy, OSVČ s vlastní s.r.o. nebo nástupnické firmy vypadají jako duplicity, ale nejsou. Ty má posoudit člověk, který zákazníka zná.

### Jak často dělat čištění dat v CRM?

Velký úklid se vyplatí před změnou systému, před propojením CRM s účetnictvím a před nasazením AI. Potom stačí jednou za měsíc nebo za čtvrtletí projít seznam nových podezřelých dvojic a firem, které v rejstříku zanikly nebo se staly nespolehlivým plátcem. Bez pravidel zadávání se adresář zanese znovu.

Zaujalo vás, jak uklidit data ve vašem CRM a účetnictví? [Domluvte si telefonát](/kontakt/) a zjistěte, jak můžeme i vám pomoci šetřit čas a klidně spát.

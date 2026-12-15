---
title: "Import dat do Raynetu: z Excelu a starého CRM bez duplicit"
description: "Co jde do Raynetu nahrát z Excelu a co ne, jak připravit firmy a kontakty, vyhnout se duplicitám a po importu ověřit, že nic nechybí. Ověřeno 12/2026."
date: 2026-12-15
author: Tomáš Andrlík
category: CRM a Raynet
service: raynet
draft: true
---

Import dat do Raynetu zvládnete z Excelu přes šablony XLSX, které Raynet nabízí pro klienty a osoby, leady a produkty. Obchodní případy, e-maily a přílohy přes šablonu nepřenesete. Aby import nenadělal duplicity, připravte tabulku s jednou firmou na řádek a IČO jako klíčem, pusťte nejdřív malý vzorek a po importu porovnejte počty se zdrojem.

:::kostka
- Šablony XLSX v Raynetu pokrývají klienty, osoby, leady a produkty. Na obchodní případy a aktivity Raynet odkazuje na API nebo integrátora, případně na import přes leady.
- O kvalitě importu se rozhoduje v Excelu, ne v Raynetu: jedna firma na řádek, IČO ověřené v ARES, jednotné telefony a jasný vlastník.
- Raynet při importu upozorní na duplicity. Podle čeho je hledá, nápověda nepopisuje, takže na firmy bez IČO nebo s jinak napsaným názvem se nespoléhejte.
- Nejdřív zkušební import na pár desítkách řádků, potom celý soubor, nakonec kontrola počtů proti zdroji.
- Historie e-mailů, přílohy a vazby mezi obchody a aktivitami šablonou neprojdou. Rozhodněte předem, co zůstane v archivu.
:::

## Co se do Raynetu dá nahrát a co ne (podle nápovědy Raynetu)

Raynet sám píše, že klienty, leady a produkty do něj [importujete pomocí šablony](https://raynet.cz/know-how/prvni-kroky-po-porizeni-crm/). Složitější data, jako jsou obchodní případy nebo aktivity v kalendáři, podle téhož článku vyžadují API nebo pomoc integrátora. Raynet přidává tip: obchodní případy jde naimportovat jako leady a v Raynetu je pak převést.

Stav jsme ověřili v nápovědě a na webu Raynetu 15. 12. 2026:

| Data | Jak je dostat do Raynetu | Na co myslet |
|---|---|---|
| Firmy (klienti) a kontaktní osoby | [hromadný import klientů a osob](https://support.raynetcrm.com/hc/cs/articles/7246591997969-4-Hromadn%C3%BD-import-klient%C5%AF-a-osob) ze šablony XLSX | šablona je na nové záznamy, ne na aktualizaci existujících |
| Leady | [import leadů](https://support.raynetcrm.com/hc/en-us/articles/205455413-Mass-Lead-Import) (anglicky) ze šablony | vlastní pole založte dřív, než si šablonu stáhnete |
| Produkty | [import produktů](https://support.raynetcrm.com/hc/en-us/articles/8144339271313-Mass-import-and-update-of-products) (anglicky) ze šablony | šablona umí i hromadně aktualizovat existující produkty |
| Obchodní případy | API nebo integrátor, případně import jako leady a převod | šablona leadu přenese jen to, pro co má sloupce |
| Aktivity, historie jednání | API nebo integrátor | |
| E-maily a přílohy | šablonu jsme pro ně nenašli | nová pošta jde do Raynetu přes propojení schránky |

Pár pravidel platí pro všechny šablony. Import podle nápovědy smí spustit jen administrátor. Po nahrání souboru Raynet ukáže chyby po řádcích, a když import pustíte i s chybami, nahrají se jen bezchybné řádky. Podle [registru dat Raynetu](https://raynetcrm.com/data-register/) je import omezený na 10 000 řádků. Na složitější převody tamtéž Raynet odkazuje na své programové rozhraní.

Pro firmu před zavedením z toho plyne jednoduchý závěr. Adresář firem a kontaktů zvládnete přenést sami. Obchodní případy s historií jsou samostatný projekt. Co dalšího k zavedení patří (proces, pole, zaškolení), popisuje stránka [zavedení Raynet CRM](/raynet/).

## Příprava tabulky: jedna firma na řádek, IČO jako klíč

Typický firemní Excel s kontakty vypadá takhle: každý řádek je člověk, firma se opakuje pětkrát, pokaždé napsaná trochu jinak. Nebo naopak řádek je firma a vedle ní sloupce „kontakt 1“, „kontakt 2“, „kontakt 3“. Ani jedno Raynet nechce.

Připravte si dva seznamy:

- **Firmy.** Jedna firma, jeden řádek. Název přesně podle rejstříku, IČO, DIČ, sídlo, případně provozovna nebo dodací adresa zvlášť.
- **Osoby.** Jeden člověk, jeden řádek. Jméno, příjmení, pozice, pracovní e-mail, telefon a firma, ke které patří.

Jak přesně šablona osoby k firmám přiřazuje, popisují pokyny přímo v ní. Vy potřebujete hlavně to, aby u každé osoby bylo jednoznačné, kam patří. Nejjistější cesta vede přes IČO, protože název „Novák stavby“ a „NOVÁK STAVBY, s.r.o.“ jsou pro počítač dvě různé firmy.

IČO si ověřte v [ARES Ministerstva financí](https://ares.gov.cz/). Rovnou tam zjistíte aktuální název a sídlo, i to, jestli firma mezitím nezanikla. Zaniklé firmy do nového CRM nestěhujte.

Když odcházíte ze starého CRM, bývá export rozdělený do několika souborů: firmy, osoby, obchody. Každý má vlastní čísla záznamů. Ta čísla si v tabulce nechte v samostatném sloupci, i když je do Raynetu nenahrajete. Až bude po importu někdo hledat, kam se poděl konkrétní zákazník, dohledáte ho podle nich ve starém systému za minutu.

Jedna drobnost, která zkazí hodně importů. Excel považuje IČO za číslo, a když začíná nulou, nulu umaže. Z osmimístného IČO je najednou sedmimístné a už nesedí s rejstříkem. Sloupec s IČO proto nastavte jako text dřív, než do něj cokoli vložíte.

## Čištění před importem: duplicity, formáty telefonů, vlastníci

Raynet podle nápovědy při importu ukáže možné duplicity a nechá vás vybrat, jestli je přeskočit, nebo importovat i s nimi. Je to užitečná pojistka, ale podle čeho duplicity hledá, nápověda neuvádí. U firmy bez IČO a s jinak napsaným názvem se na ni nespoléhejte. Duplicity proto vyčistěte už v tabulce.

**Duplicity.** Seřaďte firmy podle IČO a opakující se hodnoty slučte. Firmy bez IČO porovnejte podle domény e-mailu a podobného názvu. Pozor na pobočky, mateřské a dceřiné firmy nebo podnikatele s vlastní s.r.o. Vypadají jako duplicity, ale nejsou. Podrobně to rozebírá článek [duplicity v CRM a čištění dat](/blog/duplicity-v-crm-cisteni-dat/).

**Telefony.** V jednom sloupci najdete „+420 777 123 456“, „777123456“ i „777 123 456 (volat jen ráno)“. Zvolte jeden formát, ideálně s předvolbou, a poznámky přesuňte do vlastního sloupce. Totéž platí pro e-maily: dvě adresy v jedné buňce oddělené středníkem rozdělte.

**Vlastníci.** V Excelech bývá u firmy „Petr“, „PN“, „Novák“ nebo jméno obchodníka, který před rokem odešel. Rozhodněte, kdo bude kterou firmu v Raynetu vést, a jména sjednoťte na uživatele, které v Raynetu založíte. Firmy po odešlých lidech nenechávejte bez majitele, jinak je nikdo neotevře. Kdo má v CRM co vést a kdo za data ručí, řeší už samotné zavedení, viz [jak zavést CRM do firmy](/blog/jak-zavest-crm-do-firmy/).

**Vymyšlené údaje.** Hodnoty typu „1111“ v telefonu nebo „x“ v e-mailu smažte. Prázdné pole je lepší než nepravdivé.

:::tip Z praxe
U poradenské firmy s více než deseti obchodníky na Raynetu nám obchod popsal, že povinná pole je nutila vymýšlet údaje, třeba „1111“ místo telefonu. Podle takového telefonu pak nenajdete duplicitu ani se klientovi nedovoláte. Doporučili jsme nejdřív upravit povinná pole a data, až potom stavět cokoli dalšího. Před importem platí totéž: povinné nastavte jen to, co máte u většiny záznamů opravdu vyplněné.
:::

## Zkušební import na malém vzorku

Celý soubor rovnou do ostrého Raynetu nenahrávejte. Vyberte 20 až 50 řádků a schválně mezi ně dejte ty problematické: firmu s diakritikou v názvu, firmu s několika osobami, firmu bez IČO, zahraničního zákazníka a záznam s dlouhou poznámkou.

Po importu otevřete pár karet a podívejte se, jestli:

- osoby sedí u správné firmy,
- vlastník je ten, koho jste zamýšleli,
- telefony, e-maily a diakritika vypadají stejně jako v Excelu,
- vlastní pole jsou vyplněná, ne prázdná.

Zkušební data pak smažete. Raynet podle [nápovědy](https://support.raynetcrm.com/hc/cs/articles/7246591997969-4-Hromadn%C3%BD-import-klient%C5%AF-a-osob) dává každému importu štítek s datem a číslem a v nastavení importu jde import smazat podle typu záznamu a štítku.

:::pozor
Smazání importu podle nápovědy odstraní jen záznamy, na které nic dalšího nenavazuje. Když si obchodník k testovací firmě mezitím založí úkol nebo obchod, ta firma zůstane. Zkušební import proto dělejte ve chvíli, kdy s daty v Raynetu ještě nikdo nepracuje, a smažte ho hned po kontrole. Šablona navíc slouží jen pro nové záznamy, takže chybu v už nahraných datech import neopraví. Opravit se musí v Raynetu, nebo smazat a nahrát znovu.
:::

## Kontrola po importu: počty proti zdroji

„Vypadá to dobře“ není kontrola. Spočítejte si dopředu, kolik záznamů má v Raynetu přibýt, a po importu to porovnejte.

:::vypocet Kolik firem má po importu v Raynetu přibýt
**Předpoklady (dosaďte svoje čísla, v příkladu jsou vymyšlená):**
- Řádků s firmami v tabulce: F. V příkladu 1 240.
- Firem, které Raynet označil jako duplicitu a vy jste je přeskočili: D. V příkladu 35.
- Řádků s chybou, které jste importovali bez opravy: E. V příkladu 12.
- Firem, které v Raynetu byly před importem: R. V příkladu 0.

**Výpočet:**
- Očekávaný stav: R + F − D − E = 0 + 1 240 − 35 − 12 = 1 193 firem.

Když Raynet ukazuje jiné číslo, rozdíl dohledejte dřív, než do systému pustíte obchodníky. Stejný výpočet udělejte zvlášť pro osoby.
:::

Počty jsou první krok. Druhý je namátková kontrola. Vezměte deset největších zákazníků a u každého porovnejte kartu v Raynetu se zdrojem: počet osob, vlastníka, adresu a kategorii. Raynet podle [registru dat](https://raynetcrm.com/data-register/) umožňuje export záznamů do XLSX z jednotlivých přehledů, takže se dá porovnat i celý seznam firem se zdrojovou tabulkou.

Seznam přeskočených duplicit a řádků s chybou si uložte. Za měsíc se někdo zeptá, proč v Raynetu chybí zákazník, a vy budete mít odpověď.

## Co import nepřenese: historie e-mailů, přílohy, vazby

Tady firmy nejčastěji počítají s něčím, co šablona neudělá.

**Obchodní případy s historií.** Import přes leady je obejití. Přenese jen údaje, pro které má šablona leadu sloupce. Fáze, navázané nabídky, úkoly a záznamy z jednání tím do Raynetu nedostanete. Pokud je potřebujete, šablona nestačí a je to práce pro integrátora. Pokud ne, převeďte jen otevřené obchody a uzavřené nechte v archivu. Jak takový převod u nás vypadá z pohledu firmy, popisuje stránka [migrace dat](/migrace-dat/).

**Historie e-mailů.** Korespondence ze starého CRM nebo z Outlooku šablonou neprojde. Nová pošta se do Raynetu dostane přes propojení schránky, které Raynet [nabízí od tarifu Professional](https://support.raynetcrm.com/hc/cs/articles/21783670752157-Propojen%C3%AD-e-mailov%C3%A9-schr%C3%A1nky-s-Raynetem). Jestli a jak daleko do minulosti se při propojení načte starší pošta, si ověřte u Raynetu.

**Přílohy.** Smlouvy, nabídky v PDF a fotky ke klientům šablony neobsahují. Nechte je ve firemním úložišti a u klienta v Raynetu případně uveďte, kde je najít.

**Vazby.** Osoba u firmy se při importu klientů a osob přenese. Složitější vztahy, jako obchod s produkty, nabídka k obchodu nebo aktivita k osobě, už ne.

Starý systém proto po přechodu nerušte hned. Nechte ho nějakou dobu jen pro čtení a udělejte si z něj úplný export.

## Kdy to zvládnete sami a kdy si říct o pomoc

Sami to zvládnete, když máte jeden Excel s pár stovkami firem, u většiny je IČO a obchodní případy převádět nepotřebujete. Šablona a nápověda Raynetu na to stačí. Víc času než samotný import vám zabere čištění tabulky.

O pomoc si řekněte, když:

- kontakty leží v Excelech několika obchodníků a každý vede stejného zákazníka jinak,
- odcházíte ze starého CRM a chcete s sebou vzít obchodní případy, aktivity a vazby,
- firem jsou tisíce a duplicity se nedají projít ručně po dvojicích,
- potřebujete doložit, že nové CRM sedí se starým, například kvůli vedení nebo auditu.

Raynet [zavádíme a rozšiřujeme](/raynet/) a pomůžeme vám s výběrem tarifu, licencemi i samotným zavedením. Pro ECOTERM s.r.o. jsme Raynet zaváděli a od října 2026 se jim e-maily z obchodní schránky zapisují do Raynetu samy. Když jde o větší úklid nebo o odchod z jiného systému, podívejte se na stránku [migrace dat](/migrace-dat/). Do telefonátu stačí vědět tři věci: kde dnes data máte, kolik firem to zhruba je a jestli s sebou potřebujete obchodní případy. Řekneme vám, co zvládnete sami se šablonou a kde už se vyplatí pomoc.

Pokud teprve zvažujete, jestli Raynet ano, přečtěte si naše [zkušenosti s Raynet CRM](/blog/raynet-crm-zkusenosti/). Až budou data uvnitř, dá se nad nimi stavět dál, viz [automatizace v Raynet CRM](/blog/raynet-crm-automatizace/).

## Co s tím udělat jako první

:::kroky
1. Sepište všechna místa, kde dnes kontakty a obchody máte: Excely, starý CRM, Outlook, telefony obchodníků.
2. Vyexportujte firmy do jedné tabulky, nastavte sloupec IČO jako text a spočítejte, kolik firem IČO nemá a kolik IČO se opakuje.
3. Rozhodněte, co do Raynetu půjde (firmy, osoby, otevřené obchody) a co zůstane v archivu.
4. Sjednoťte vlastníky a určete, kdo převezme firmy po lidech, kteří odešli.
5. Připravte vzorek 20 až 50 řádků s těžkými případy a před ostrým importem si zapište, kolik firem a osob čekáte.
:::

## Časté otázky

### Jak importovat kontakty do Raynetu z Excelu?

V nastavení Raynetu si administrátor stáhne šablonu pro hromadný import klientů a osob, vyplní ji podle pokynů v ní a nahraje zpět. Raynet ukáže chyby po řádcích a možné duplicity. Před nahráním sjednoťte IČO, telefony a vlastníky a pusťte nejdřív malý vzorek.

### Dají se do Raynetu importovat obchodní případy?

Šablonou přímo ne. Raynet na svém webu uvádí, že obchodní případy vyžadují API nebo integrátora, a jako jednodušší cestu radí naimportovat je jako leady a pak převést. Tím ale přenesete jen údaje, pro které má šablona leadu sloupce, ne historii jednání.

### Jak zabránit duplicitám při importu do Raynetu?

Vyčistěte je v tabulce dřív, než ji nahrajete. Seřaďte firmy podle IČO, ověřte ho v ARES a firmy bez IČO porovnejte podle domény e-mailu a názvu. Raynet duplicity při importu sám ukáže a nabídne jejich přeskočení, ale podle čeho je hledá, nápověda neuvádí. U firem bez IČO se na to nespoléhejte.

### Jde import v Raynetu vrátit zpět?

Částečně. Podle nápovědy jde v nastavení smazat import podle typu záznamu a štítku, který Raynet každému importu přidělí. Smažou se ale jen záznamy, na které nic nenavazuje. Proto import kontrolujte hned, než s daty začnou pracovat obchodníci.

### Přenese se při přechodu na Raynet historie e-mailů?

Šablonou ne. Novou poštu do Raynetu dostanete propojením schránky, které Raynet nabízí od tarifu Professional. Starší korespondenci ze starého CRM nechte v archivu, nebo s Raynetem či integrátorem proberte, jestli a jak ji převést.

Zaujalo vás, jak dostat vaše data do Raynetu čistá a úplná? [Domluvte si telefonát](/kontakt/) a zjistěte, jak můžeme i vám pomoci šetřit čas a klidně spát.

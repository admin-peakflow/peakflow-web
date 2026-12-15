---
title: "Raynet a POHODA: jak propojit CRM s fakturací a úhradami"
description: "Propojení Raynetu s POHODOU bez opisování faktur: co si mají systémy předávat, kdy stačí doplněk zdarma a proč obchodník pořád nevidí, kdo zaplatil."
date: 2026-12-14
author: Tomáš Andrlík
category: CRM a Raynet
service: raynet
draft: true
---

Propojení Raynetu s POHODOU má jediný úkol: aby se nic nepsalo dvakrát. Vyhraný obchod jde z Raynetu do POHODY jako podklad pro fakturu a zpátky do Raynetu se vrací, co je vyfakturované a zaplacené. Jestli vám na to stačí hotový doplněk, nebo potřebujete propojení na míru, rozhodují zálohy, dobropisy, číselné řady a stav vašeho adresáře.

:::kostka
- Raynet je zdroj pravdy pro obchod (firma, kontakt, nabídka, obchodní případ), POHODA pro peníze (faktura, úhrada, saldo). Každý údaj má mít jednoho pána.
- Raynet sám nabízí zdarma export obchodních případů do POHODY jako přijatých objednávek. Placené doplňky třetích stran umí přenést objednávky, produkty nebo vystavené faktury. Stav k 14. 12. 2026.
- Zpětný tok úhrad a salda k firmě v Raynetu v popisech doplňků výslovně uvedený není. Jeden doplněk slibuje obousměrný přenos dat, co přesně vrací, je potřeba ověřit u dodavatele.
- Nejčastěji se to láme na duplicitních firmách, zálohách, dobropisech a víc řadách dokladů.
- Než cokoli koupíte, sepište si s účetní, které údaje mají téct kterým směrem. Bez toho nevybere správně nikdo.
:::

## Raynet a fakturace: co potřebuje vidět obchodník a co účetní

Typická firma s Raynetem i POHODOU to má takhle. Obchodník vyhraje zakázku, v Raynetu přepne obchodní případ na „vyhráno“ a pošle účetní e-mail: „Prosím fakturu pro tuhle firmu, položky v příloze.“ Účetní otevře POHODU a opíše odběratele, IČO, položky, ceny a splatnost. Pak měsíc nikdo neví, jestli klient zaplatil, dokud se obchodník nezeptá.

Obě strany přitom potřebují jen pár údajů od té druhé.

**Obchodník z POHODY** potřebuje vědět, jestli je faktura vystavená, jestli je zaplacená a jestli má klient něco po splatnosti. Stačí mu to vidět u firmy v Raynetu. Nemusí se kvůli tomu učit POHODU ani mít do ní přístup.

**Účetní z Raynetu** potřebuje správného odběratele (IČO, fakturační adresu, DIČ), položky s cenami, dohodnutou splatnost a informaci, jestli jde o zálohu, nebo o fakturu. Víc ne. Poznámky ze schůzek ani historie e-mailů do účetnictví nepatří.

Celé propojení tak stojí na krátkém seznamu polí. Kdo si ho sepíše dřív, než začne vybírat řešení, ušetří si polovinu debat s dodavatelem i s účetní.

## Kdo je zdroj pravdy pro který údaj

Nejvíc chyb vzniká tam, kde se jeden údaj smí měnit v obou systémech. Obchodník opraví adresu v Raynetu, účetní v POHODĚ, a za měsíc jsou dvě různé. Proto se každému údaji určí jeden zdroj pravdy a druhý systém ho jen přebírá.

| Údaj | Zdroj pravdy | Směr | Na co dát pozor |
|---|---|---|---|
| Firma (IČO, název, sídlo) | Raynet | Raynet → POHODA | Párovat podle IČO, ne podle názvu. Fakturační adresa se může lišit od sídla. |
| Nabídka a obchodní případ | Raynet | zůstává v Raynetu | Do POHODY jde až vyhraný případ, ne každá nabídka. |
| Objednávka nebo podklad k faktuře | Raynet | Raynet → POHODA | Položky, ceny, sazba DPH, splatnost. Kdo smí změnit cenu po odeslání? |
| Faktura (číslo, datum, částka) | POHODA | POHODA → Raynet | Číslo faktury přiděluje POHODA podle číselné řady, ne Raynet. |
| Úhrada a saldo | POHODA | POHODA → Raynet | Obchodník vidí stav, ale nemění ho. |
| Dobropis, storno | POHODA | POHODA → Raynet | Bez zpětného toku má obchodník v Raynetu „vyfakturováno“ u zrušené zakázky. |

Tabulka platí pro většinu firem, které prodávají přes obchodníky. Výjimky jsou. Když u vás adresy spravuje účetní a obchod je jen čte, bude zdrojem pravdy pro firmu POHODA. Důležité je rozhodnout to jednou a nahlas.

## Cesty propojení Raynetu s POHODOU: hotový doplněk, nebo na míru

Na straně POHODY je výchozí bod jasný. POHODA umí data od jiných systémů přijímat (faktury, objednávky, adresy) i je předávat dál (vydané faktury, bankovní pohyby, saldo), jak uvádí [Stormware](https://www.stormware.cz/pohoda/xml/). Stav k 14. 12. 2026. Otázka je jen, kdo a jak je bude předávat.

Na straně Raynetu uvádí napojení na další systémy až tarif Professional ([srovnání tarifů](https://raynetcrm.com/pricing/), stav k 14. 12. 2026). Ceny tarifů rozebírá článek [Raynet ceník a tarify](/blog/raynet-cenik-tarify/).

Mezi tím jsou tři cesty.

### 1. Vestavěný export od Raynetu

V [marketplace Raynetu](https://raynet.cz/integrace/) je aplikace POHODA označená „Od Raynetu“ a zdarma. Podle [jejího popisu](https://raynet.cz/marketplace/aplikace/pohoda/) z Raynetu „můžete exportovat obchodní případy do Pohody, kde se založí jako Přijaté objednávky“, a to z detailu případu i ze seznamu. O fakturách ani úhradách popis nemluví. Stav k 14. 12. 2026.

Pro firmu, kde účetní z přijaté objednávky fakturu stejně vystavuje ručně, to může stačit. Odpadne opisování položek.

### 2. Placený doplněk třetí strany

V marketplace Raynetu jsou k 14. 12. 2026 i placené doplňky jiných firem. Například [propojení od Dativery](https://raynet.cz/marketplace/aplikace/pohoda-dativery/) podle popisu přenáší objednávky a produkty z Raynetu do POHODY, s volitelným vytvořením faktury. Sám popis ale upozorňuje, že u přenesených objednávek „není možné přenést jejich následné změny“. Jiný doplněk stejné firmy podle [svého popisu](https://raynetcrm.com/marketplace/applications/invoice-transfer-pohoda-dativery/) přenáší do POHODY vystavené faktury k obchodnímu případu nebo objednávce. V obou případech jde o tok z Raynetu do POHODY.

Zpětný přenos úhrad a salda k firmě v Raynetu v popisech veřejně nabízených doplňků k 14. 12. 2026 výslovně uvedený není. Některé slibují obousměrný přenos dat obecně. Pokud úhrady v Raynetu potřebujete, ptejte se dodavatele přímo a nechte si to ukázat na svých dokladech.

### 3. Propojení na míru

Na míru má smysl jít tam, kde hotový doplněk pokryje jen polovinu. Typicky když chcete obousměrný tok (faktura a úhrada zpět do Raynetu), víc řad dokladů, zálohy, střediska nebo kontrolu duplicit před zápisem. Co na straně POHODY nabízíme, popisuje stránka [napojení na POHODU](/pohoda/). Co jde v POHODĚ zautomatizovat obecně, rozebírá článek [Automatizace v POHODĚ](/blog/pohoda-automatizace/).

Náš názor: začněte tím nejjednodušším, co pokryje vaše skutečné doklady. Na míru se staví až to, co hotové řešení prokazatelně neumí.

## Kde se to láme: duplicitní firmy, zálohy a dobropisy, více řad dokladů

Propojení na prezentaci funguje vždycky. Na ostrých datech se láme na pár opakujících se místech.

### Duplicitní firmy

Stejná firma je v Raynetu třikrát (s IČO, bez IČO, s překlepem) a v POHODĚ dvakrát. Propojení pak buď založí v adresáři POHODY další kopii, nebo přiřadí fakturu jiné kopii, než kterou má obchodník otevřenou. Za půl roku nesedí saldo na klienta a nikdo neví proč. Než se cokoli propojí, vyplatí se adresář vyčistit: sloučit dvojice a doplnit IČO.

### Zálohy a dobropisy

Zálohová faktura, daňový doklad k přijaté platbě, vyúčtování a dobropis jsou v POHODĚ různé doklady se vzájemnými vazbami. V Raynetu je to jeden obchodní případ. Když propojení zná jen „faktura ano, nebo ne“, ukáže obchodníkovi nesmysl: zaplaceno u zakázky, která byla z poloviny dobropisovaná.

### Víc řad dokladů

Firma má jednu řadu faktur pro služby, druhou pro zboží a třetí pro zahraničí. Nebo dvě střediska. Kdo rozhodne, do které řady faktura z Raynetu spadne? Pokud to neví propojení, musí to pokaždé ručně zkontrolovat účetní a polovina úspory je pryč.

:::pozor
- **Změny po odeslání.** Když obchodník po přenosu změní cenu v Raynetu a do POHODY se změna nepropíše, máte v každém systému jinou částku. Domluvte pravidlo: po přenosu se cena mění jen v POHODĚ, nebo se doklad stornuje a posílá znovu.
- **Zaúčtování je věc účetní.** Propojení má připravit doklad, ne rozhodovat o předkontaci, sazbě DPH u výjimek nebo zápisu do uzavřeného období. Co nesedí, má skončit u člověka.
- **Kde běží POHODA.** Na lokálním počítači, na serveru, nebo u poskytovatele hostingu. Na tom záleží, jaké propojení je vůbec možné. Ověřte to dřív, než něco koupíte.
:::

## Jak poznat, že vám stačí hotové řešení

Hotový doplněk bývá levnější a nemusíte ho udržovat. Spíš vám bude stačit, když platí většina z tohohle:

- Fakturujete z vyhraného obchodu jednou, bez záloh a splátek.
- Máte jednu řadu faktur a nepoužíváte střediska ani zakázky.
- Dobropisy jsou výjimka, ne běžná věc.
- Adresář v Raynetu je čistý a firmy mají IČO.
- Obchodníkovi stačí, když stav úhrady zjistí jinde než u firmy v Raynetu.

Na míru spíš potřebujete, když vám vyšlo „ne“ u dvou a víc bodů, nebo když chcete, aby obchodník viděl faktury po splatnosti přímo u klienta, ještě než mu pošle další nabídku. V tu chvíli má smysl [zavolat si s námi](/kontakt/) dřív, než koupíte doplněk, který polovinu vašich dokladů nepokryje.

:::tip Jak by to mělo vypadat
Obchodník chystá novou nabídku stálému klientovi. U firmy v Raynetu by měl vidět dvě faktury z POHODY, jednu zaplacenou a jednu 20 dní po splatnosti. Nabídku pošle, jen k ní připíše poznámku o neuhrazené faktuře. Do účtárny nevolá a nikdo nic neopisuje. Takový zpětný tok hotové doplňky ve svých popisech výslovně neslibují.
:::

Přehled o úhradách se pak dá použít i dál, například v týdenním přehledu pro vedení: kdo dluží, kolik a který obchodník má klienta na starosti. Víc v článku [Manažerský reporting bez Excelu](/blog/manazersky-reporting-bez-excelu/).

## Co s tím udělat jako první

Tohle zvládnete sami s účetní za jedno odpoledne:

:::kroky
1. Spočítejte, kolik faktur měsíčně vzniká z obchodů v Raynetu a kolik z nich účetní opisuje ručně.
2. Sepište s účetní seznam polí, která potřebuje z Raynetu, a seznam toho, co chce obchod vidět z POHODY.
3. U každého údaje rozhodněte, kde je zdroj pravdy. Klidně podle tabulky výš.
4. Projděte poslední dva měsíce dokladů: kolik bylo záloh, dobropisů a faktur v jiné řadě než hlavní.
5. Zjistěte, kde vaše POHODA běží a v jaké řadě a variantě. Bez toho nejde nic vybrat.
6. Zkontrolujte, kolik firem v Raynetu nemá IČO nebo je tam vícekrát.
:::

S těmito podklady poznáte, jestli vám stačí vestavěný export, doplněk, nebo něco víc. Když si nejste jistí, pošlete nám je a řekneme vám, kterou cestou bychom šli a proč. Co dalšího jde v Raynetu nastavit automaticky, najdete v článku [Automatizace v Raynet CRM](/blog/raynet-crm-automatizace/).

Raynet zavádíme a rozšiřujeme. Pro ECOTERM s.r.o. jsme ho zaváděli a od října 2026 se jim e-maily z obchodní schránky zapisují do Raynetu samy. Propojení Raynetu s POHODOU jako hotovou referenci zatím nemáme, říkáme to rovnou. S výběrem tarifu, licencí, zavedením i propojením vám pomůžeme, podrobnosti jsou na stránce [Raynet CRM](/raynet/).

## Časté otázky

### Jde propojit Raynet a POHODU?

Ano. Raynet nabízí zdarma export obchodních případů do POHODY jako přijatých objednávek a v jeho marketplace jsou i placené doplňky třetích stran, které přenášejí objednávky, produkty nebo faktury (stav k 14. 12. 2026). Napojení na další systémy Raynet uvádí od tarifu Professional.

### Jak dostat faktury z Raynetu do POHODY?

Hotové doplňky umí přenést objednávku s volitelným vytvořením faktury nebo vystavenou fakturu. Číslo faktury by měla přidělovat POHODA podle své číselné řady. Když máte zálohy, dobropisy nebo víc řad, ověřte si na vlastních dokladech, že je doplněk zvládne.

### Uvidí obchodník stav úhrad přímo v CRM?

Jen pokud se úhrady vracejí z POHODY zpátky do Raynetu. U veřejně popsaných doplňků jsme přenos úhrad výslovně uvedený nenašli, proto si ho u dodavatele ověřte, nebo se doplní na míru. Obchodník stav vidí, ale nemění ho. Zdrojem pravdy o úhradách zůstává POHODA.

### Musíme kvůli propojení měnit tarif Raynetu nebo POHODU?

Napojení na další systémy uvádí Raynet od tarifu Professional. U POHODY záleží na řadě, variantě a na tom, kde program běží. Ověřte to dřív, než doplněk koupíte nebo objednáte cokoli na míru.

### Co dělat s duplicitními firmami před propojením?

Vyčistit je. Propojení duplicity jen rozkopíruje do druhého systému. Firmy spárujte podle IČO, sloučte dvojice v Raynetu a teprve potom zapněte přenos do POHODY.

Zaujalo vás, jak propojit váš Raynet s účetnictvím bez dvojího zadávání? [Domluvte si telefonát](/kontakt/) a zjistěte, jak můžeme i vám pomoci šetřit čas a klidně spát.

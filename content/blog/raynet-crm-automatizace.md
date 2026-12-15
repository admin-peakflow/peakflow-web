---
title: "Automatizace v Raynet CRM: co jde nastavit a co ne"
description: "Co jde v Raynet CRM nastavit automaticky: e-maily, zápisy po schůzce, follow-upy, poptávky z webu, duplicity i reporty. A kde musí rozhodnout člověk."
date: 2026-11-30
author: Tomáš Andrlík
category: Automatizace
---

V Raynet CRM jde dnes automaticky nastavit většinu práce, kterou obchodníci dělají ručně: zápis e-mailů ke klientovi, zápis po schůzce, follow-up po nabídce, poptávky z webu, kontrolu duplicit i čísla do reportu. Část toho Raynet umí sám, zbytek se dá doplnit na míru. Rozhodnutí o klientovi, obchodní komentář a odeslání čehokoli zákazníkovi ale patří dál člověku.

:::kostka
- Obchodníci v Raynetu nejvíc času ztrácejí po schůzce a přepisováním: zápis, úkoly, e-maily, poptávky z webu a čísla do reportu.
- Raynet sám umí propojit poštu, jednoduché automatizace podle šablon, AI na shrnutí textu a ruční slučování duplicit. Ověřeno v nápovědě Raynetu 30. 11. 2026.
- Na míru se doplňuje to, co vyžaduje porozumět obsahu: zápis z pár nadiktovaných vět, follow-up s tím, co jste nabízeli, kontrola, jestli firmu už nemá kolega.
- Automatizace stojí na kvalitě dat. Když se do povinných polí píše „1111“, nejdřív se opravuje Raynet, až potom se staví.
- Do Raynetu se nemá nic zapsat bez potvrzení obchodníka a nic nemá odejít klientovi samo.
:::

## Co obchodníci v Raynetu dnes přepisují

Raynet zavádí firma proto, aby měla obchod na jednom místě. Pak zjistí, že do CRM se data nedostávají sama. Někdo je tam musí dostat. A ten někdo je obchodník, typicky večer.

Na analytickém sezení u poradenské firmy s více než deseti obchodníky na Raynetu nám obchod popsal svůj běžný týden. Tyhle věci zazněly nejčastěji:

- Po schůzce 10–15 minut u počítače: založit klienta, projekt, obchodní případ, úkoly a zápis. Často až večer, takže zápisy jsou krátké a za půl roku z nich nikdo nic nevyčte.
- Poptávka z webového formuláře odešla e-mailem vedení a odtud se ručně přeposílala obchodníkovi. K obchodníkovi se dostala za dny.
- Korespondence s klientem se do Raynetu dostala jen zčásti, a když ano, tak jako surový text s celou historií vlákna.
- Čísla do pravidelného reportu se opisovala z Raynetu ručně.
- Klient, který po telefonu řekl „ne“, se nikam nezapsal. Za rok ho oslovil jiný kolega jako úplně nového.

Jde o popis obchodníků a vedení, ne o naše měření. Podobné scény ale slyšíme skoro všude, kde má Raynet víc než pár lidí.

## Co jde v Raynet CRM nastavit automaticky

Díky posledním aktualizacím Raynetu umíme [napojit AI přímo do CRM](/blog/raynet-ai/) a základní úpravy v něm dělat automaticky. Pro firmu z toho plyne osm oblastí, kde se práce dá vrátit lidem.

### E-maily z obchodní schránky u klienta

E-mail s klientem patří ke klientovi. Kolega, který ho po vás převezme, má za pět minut vědět, co jste si psali. Raynet umí propojit schránku a e-maily přiřadit ke klientovi podle adresy (podrobnosti v tabulce níže). Na míru jde doplnit, aby se místo surového vlákna uložil krátký souhrn: o čem byla řeč, co klient chce a co je domluveno.

:::tip Z praxe
Pro ECOTERM s.r.o. jsme zaváděli Raynet CRM. Od 7. 10. 2026 se jim e-mailová komunikace z obchodní schránky zapisuje do Raynetu automaticky. Když se zápis kvůli výpadku na chvíli zastaví, po obnovení se sám dožene, takže v historii klienta nic nechybí a nikdo to nemusí hlídat.
:::

### Zápis po schůzce

Obchodník po schůzce nadiktuje nebo napíše pár vět v mobilu. Z nich vznikne zápis, návrh úkolů („ozvat se v červnu“) a případně nové projekty u správného klienta. Obchodník vidí náhled a potvrdí ho. Bez potvrzení se nic nezapíše. Místo čtvrthodiny u počítače jde o pár minut z auta. Kolik přesně, změříme u klienta až na pilotu.

### Follow-up, na který se nezapomene

Jakmile odejde nabídka, založí se úkol „zavolat za tři dny“. Rozdíl proti obyčejnému připomenutí je v obsahu: v úkolu je rovnou, co jste nabízeli, za kolik a komu. Před telefonátem tak nikdo nehledá v e-mailu.

### Poptávky z webu a z e-mailu

Formulář z webu nebo poptávka z e-mailu se rovnou objeví v Raynetu jako lead, se zdrojem a s doplněnými údaji o firmě z veřejných rejstříků. Obchodník dostane zprávu do mobilu. Nikdo nic nepřeposílá ani nepřepisuje.

### Duplicitní firmy

Než se lead nebo klient založí, ověří se podle IČO, e-mailu a telefonu, jestli už firma v Raynetu není. Když je, upozorní se na to. U staré databáze se dá jednorázově najít, [které záznamy jsou nejspíš totéž](/blog/duplicity-v-crm-cisteni-dat/), a připravit je ke sloučení.

### Pondělní report

[Čísla do reportu](/blog/raynet-reporty/) (schůzky, nabídky, výhry, co je po termínu) přijdou každému obchodníkovi hotová. Komentář, co funguje a co ne, píše dál obchodník sám. Ten má zůstat jeho slovy.

### Hájení klientů mezi obchodníky

Když dva obchodníci jednají s jednou firmou, je to ztracený čas a často i spor. Pravidla, komu klient patří, jde v Raynetu hlídat dřív, než dojde ke schůzce: kdo firmu vede, od kdy a kdy nárok vyprší, protože se jí nikdo nevěnoval.

### Plánování cest

Obchodník napíše „ve čtvrtek jedu do Pardubic“ a dostane seznam klientů v okolí, kterým má smysl se ozvat, i s důvodem. Jedna cesta, víc schůzek. Podle provozoven, ne jen podle sídla v obchodním rejstříku.

Celý přehled toho, co pro obchod a back-office stavíme, najdete na stránce [Raynet CRM a automatizace obchodu](/sluzby/#automatizace).

## Co Raynet umí sám a co se doplňuje

Než si necháte cokoli stavět, podívejte se, co Raynet umí bez dalších nákladů. Část věcí stačí jen zapnout. Stav jsme ověřili v [nápovědě Raynetu](https://support.raynetcrm.com/hc/cs) a na [raynet.cz](https://raynet.cz/produkt/) 30. 11. 2026.

| Oblast | Co Raynet umí sám | Co se doplňuje na míru |
|---|---|---|
| E-maily | [propojení schránky](https://support.raynetcrm.com/hc/cs/articles/21783670752157-Propojen%C3%AD-e-mailov%C3%A9-schr%C3%A1nky-s-Raynetem) s Gmailem, Outlookem nebo jinou schránkou od tarifu Professional, [automatické přiřazení](https://support.raynetcrm.com/hc/cs/articles/22692490275613-Rejnetov%C3%A1n%C3%AD) e-mailu ke klientovi podle adresy | souhrn vlákna místo surového textu, dohnání po výpadku, pravidla, co se do CRM zapisuje |
| Follow-upy a úkoly | [automatizace](https://raynet.cz/blog/automatizace/) se spouštěčem, podmínkou a akcí, přes 50 šablon, třeba úkol k novému leadu nebo upozornění na konec smlouvy. V tarifu START [nejsou](https://support.raynetcrm.com/hc/cs/articles/33862752580893-Aktivn%C3%AD-funkce-Automatizace) | úkol, ve kterém je obsah nabídky a domluvy |
| Zápisy | [Raynet AI](https://support.raynetcrm.com/hc/cs/articles/17929287156381-RAYNET-AI) od tarifu Professional shrne nebo učeše napsaný text a shrne historii klienta, [diktování](https://support.raynetcrm.com/hc/cs/articles/9427351488669-Diktov%C3%A1n%C3%AD-z%C3%A1pis%C5%AF-v-mobiln%C3%AD-aplikaci) přes klávesnici telefonu | z pár vět zápis, úkoly a projekty u správného klienta, s potvrzením |
| Poptávky z webu | [propojení libovolného formuláře](https://support.raynetcrm.com/hc/cs/articles/115004813286-Jak-dostat-popt%C3%A1vky-z-webu-do-Raynetu-pomoc%C3%AD-webov%C3%A9ho-formul%C3%A1%C5%99e) od tarifu Professional | doplnění z rejstříků, kontrola, jestli firmu už nemá kolega, předání obchodníkovi |
| Duplicity | [ruční sloučení](https://support.raynetcrm.com/hc/cs/articles/360000822106-Slu%C4%8Dov%C3%A1n%C3%AD-duplicit) dvou klientů, osob nebo leadů z karty záznamu | vyhledání podezřelých dvojic v celé databázi a návrh ke sloučení |
| Reporty | [reporty a analýzy](https://raynet.cz/produkt/) přímo v Raynetu | čísla hotová do zprávy, přehledy z více systémů |
| Hájení klientů, trasy | vestavěnou funkci na pravidla hájení ani na plánování trasy po klientech jsme v nápovědě neověřili, netvrdíme ji | pravidla hájení, klienti v okolí a plán dne |

Náš názor: když vám stačí jednoduché připomínky a přehledy, začněte vestavěnými automatizacemi a reporty Raynetu. Na míru má smysl stavět tam, kde automatizace musí rozumět obsahu e-mailu nebo zápisu, kde jde o víc systémů najednou, nebo kde chcete, aby obchodník každý zápis potvrdil.

## Kolik času přepisování stojí

Firmy obvykle podceňují, kolik hodin jde do opisování. Spočítejte si to na vlastních číslech. Předpoklady jsou vidět, takže je můžete nahradit svými.

:::vypocet Kolik hodin ročně obchodník stráví zápisy po schůzkách
**Předpoklady (dosaďte svoje čísla):**
- Obchodník má S schůzek týdně. V příkladu 8.
- Zápis a založení záznamů v Raynetu po jedné schůzce trvá Z minut. V příkladu 12, tedy střed rozpětí 10–15 minut, které nám uvedli obchodníci jednoho klienta. Není to měření ani průměr trhu.
- Pracovních týdnů v roce je 46 (po odečtení dovolené a svátků).

**Výpočet:**
- Týdně: S × Z = 8 × 12 = 96 minut, tedy 1,6 hodiny.
- Ročně: 1,6 × 46 ≈ 74 hodin na jednoho obchodníka.
- Při 10 obchodnících: zhruba 740 hodin ročně jen na zápisy po schůzkách.

Follow-upy, poptávky, e-maily a report v tom ještě nejsou. Kolik z toho jde vrátit, záleží na tom, jak u vás zápis vypadá. Proto se to měří na pilotu se 2–3 obchodníky, ne odhaduje dopředu.
:::

## Poctivě o limitech

Ne všechno se vyplatí automatizovat a ne všechno se smí. Tady jsou hranice, které vidíme u každého projektu.

:::pozor
- **Rozhoduje člověk.** Komu klient patří při sporu, jestli je zápis pravdivý, co se klientovi pošle. Automatizace připraví návrh, obchodník ho potvrdí. Nic neodchází klientovi samo.
- **Špatná data se zautomatizují taky.** Když povinná pole nutí obchodníky vymýšlet údaje („1111“ místo telefonu), každá automatizace nad nimi bude chybovat. Nejdřív se upraví povinná pole a doplní data, potom se staví.
- **Malý tým se nevyplatí.** Při dvou obchodnících a pár schůzkách týdně často stačí vestavěné automatizace Raynetu a dobré návyky.
- **Citlivé e-maily.** Raynet sám u automatického přiřazování pošty [upozorňuje](https://support.raynetcrm.com/hc/cs/articles/22692490275613-Rejnetov%C3%A1n%C3%AD), že se mohou spárovat i zprávy s citlivým obsahem. Rozhodněte předem, které složky a typy pošty do CRM nepatří.
- **Víc záznamů neznamená lepší CRM.** Každý e-mail a každá drobná poznámka je v Raynetu záznam. Klient, se kterým jsme pracovali, se blížil limitu počtu záznamů svého tarifu, a velkou část tvořily poznámky typu „volat“ nebo „ok“. Automatizace má zapisovat méně a lépe, ne víc.
:::

:::tip Z praxe
U poradenské firmy s více než deseti obchodníky jsme doporučili začít opravou Raynetu a napojením formulářů. Teprve nad tím stavět asistenta obchodníka a další automatizace. Firma si navíc dala jasná pravidla: žádné nahrávání telefonátů, žádné automatické odesílání klientům a žádné ruční čištění dat obchodníky. Taková pravidla je dobré sepsat dřív, než se cokoli staví.
:::

## Co s tím udělat jako první

Tohle zvládnete sami, bez dodavatele, za jeden týden:

:::kroky
1. Požádejte 2–3 obchodníky, ať si týden zapisují, kolik minut stráví v Raynetu po každé schůzce a čím přesně.
2. Sepište, odkud vám chodí poptávky (web, e-mail, telefon, akce) a za jak dlouho se dostanou k obchodníkovi.
3. Projděte povinná pole v Raynetu a najděte ta, kam lidé píšou vymyšlené údaje.
4. Zjistěte, jestli máte zapnuté propojení pošty a vestavěné automatizace a co přesně dělají.
5. Vyberte jednu věc, která vadí nejvíc. Tou začněte, ne všemi naráz.
:::

Inspiraci, co dalšího jde v obchodě a back-office převést na systém, najdete v našem [katalogu automatizací](/katalog/).

## Časté otázky

### Má Raynet CRM vlastní automatizace?

Ano. Raynet má funkci Automatizace se spouštěčem, podmínkou a akcí a přes 50 šablon, třeba úkol k novému leadu, follow-up ke schůzce nebo upozornění na konec smlouvy. V tarifu START není dostupná. Na jednoduchá pravidla stačí. Na práci s obsahem e-mailů a zápisů se doplňuje řešení na míru.

### Jak dostat e-maily automaticky do Raynetu?

Raynet umí od tarifu Professional propojit schránku z Gmailu, Outlooku nebo jiné poštovní služby a e-maily přiřadit ke klientovi podle e-mailové adresy. Když je adresa u víc záznamů, e-mail zůstane nepřiřazený. Souhrn vlákna místo celého textu nebo dohnání po výpadku se doplňuje na míru.

### Jak propojit webový formulář s Raynetem?

Raynet podle své nápovědy umožňuje propojit libovolný kontaktní formulář z webu, a to od tarifu Professional. Nastavení udělá správce webu nebo dodavatel. Ke kontrole duplicit a doplnění údajů o firmě z rejstříků je potřeba nastavit víc než samotné propojení.

### Jak v Raynetu sloučit duplicitní firmy?

Na kartě klienta, kontaktní osoby nebo leadu vyberete Sloučit a zvolíte druhý záznam. Historie se převede a původní záznam se smaže. Nápověda popisuje slučování po dvojicích. Když máte duplicit stovky, vyplatí se je nejdřív najít a projít hromadně.

### Vyplatí se automatizace Raynetu malé firmě?

U dvou nebo tří obchodníků často stačí vestavěné automatizace Raynetu. Automatizace na míru se vyplácí tam, kde obchodníci tráví po schůzkách hodiny týdně, poptávky čekají dny nebo se data přepisují z víc systémů. Začněte tím, že si týden měříte čas, než cokoli objednáte.

Zaujalo vás, co všechno jde v Raynetu nastavit automaticky? [Domluvte si telefonát](/kontakt/) a zjistěte, jak můžeme i vám pomoci šetřit čas a klidně spát.

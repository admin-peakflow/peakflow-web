---
title: "Komu patří zdrojový kód a data? Jak nezůstat závislí na dodavateli"
description: "Kód je váš, ale máte ho v ruce? Licence, přístupy k doméně a hostingu, export dat. Čtyři otázky, podle kterých poznáte závislost na dodavateli softwaru."
date: 2026-12-14
author: Tomáš Andrlík
category: ERP a propojení systémů
service: crm
draft: true
---

Věta „kód je váš“ v nabídce sama o sobě nic nezaručuje. Vlastnictví zdrojového kódu má v praxi čtyři vrstvy: práva ke kódu podle smlouvy, kód fyzicky ve vašich rukou, přístupy k doméně, hostingu a účtům na jméno vaší firmy a data, která dostanete celá v čitelném formátu. Kde chybí jediná z nich, jste na dodavateli závislí, i když vám formálně „všechno patří“.

:::kostka
- Autorská majetková práva podle českého zákona převést nejdou. Dostanete licenci nebo oprávnění práva vykonávat, a rozhoduje, co přesně stojí ve smlouvě.
- Licence bez kódu v ruce je při odchodu od dodavatele málo. Chtějte přístup k úložišti kódu průběžně, ne až „při předání“.
- Doména, hosting a účty u třetích stran mají být založené na vaši firmu. Dodavatel dostane přístup, ne vlastnictví.
- U krabicového softwaru kód nedostanete nikdy. Tam rozhoduje, jak rychle a v jakém formátu vyexportujete data.
- Na konci článku je kontrolní seznam, se kterým projdete smlouvu i stávající systém za odpoledne.
:::

## Co znamená vlastnictví zdrojového kódu v praxi

Běžná situace: firma má pět let systém na míru, dodavatel zdraží podporu nebo přestane odpovídat na e-maily. Vedení chce přejít jinam a zjistí, že kód leží na účtu dodavatele, doména je registrovaná na jeho jednatele a data jdou vyexportovat jen po tabulkách, bez příloh a historie. Ve smlouvě přitom stojí „zdrojový kód je majetkem objednatele“.

Tohle je vendor lock-in, česky závislost na dodavateli softwaru. Většinou nevzniká zlým úmyslem, ale pohodlností. Proto se na „kód je váš“ dívejte jako na čtyři samostatné otázky.

| Vrstva | Na co se ptát | Co je špatná odpověď |
|---|---|---|
| Práva | Jakou licenci dostanu a smím kód upravovat a dát upravit jinému? | „To je standardní, neřešte to.“ |
| Kód | Kde kód leží a mám k němu přístup už teď? | „Pošleme vám ho, až to dokončíme.“ |
| Přístupy | Na koho jsou doména, hosting a účty u třetích stran? | „Máme to u sebe, je to jednodušší.“ |
| Data | V jakém formátu a za jak dlouho dostanu všechna data? | „Export uděláme, když bude potřeba.“ |

Jak se tyhle otázky hodí do celého výběru dodavatele, rozebíráme v článku [jak vybrat dodavatele softwaru](/blog/jak-vybrat-dodavatele-softwaru/). U [CRM na míru](/crm/) od nás platí, že kód, data i přístupy zůstávají u vás, takže údržbu může převzít i jiný dodavatel.

## Práva: licence a převod, v čem je rozdíl

V českém právu narazíte na zvláštnost. Autor se majetkových práv nemůže vzdát a [podle § 26 autorského zákona](https://www.zakonyprolidi.cz/cs/2000-121#p26) jsou nepřevoditelná. Formulace „dodavatel převádí na objednatele autorská práva“ tak sama o sobě neříká, co přesně dostáváte. V praxi jde buď o licenci, nebo o oprávnění majetková práva vykonávat.

Pro počítačové programy má zákon zvláštní pravidlo. Program vytvořený na objednávku se [podle § 58 odst. 7](https://www.zakonyprolidi.cz/cs/2000-121#p58) považuje za zaměstnanecké dílo a objednatel za zaměstnavatele. Zaměstnavatel pak podle § 58 odst. 1 majetková práva vykonává svým jménem a na svůj účet, „není-li sjednáno jinak“. Ta poslední slova jsou důležitá: smlouva může pravidlo otočit. Jednoduché je to, když objednáváte přímo u programátora na volné noze. Když objednáváte u firmy, kód píšou její zaměstnanci a subdodavatelé. K práci zaměstnanců vykonává práva nejdřív ona, u subdodavatelů záleží na jejích smlouvách s nimi. Co z toho přejde na vás, pak určuje smlouva. Proto se na výchozí pravidlo nespoléhejte a chtějte to napsané.

Když se ve smlouvě mluví o licenci, sledujte tři věci podle [občanského zákoníku](https://www.zakonyprolidi.cz/cs/2012-89#p2358):

- **Výhradní, nebo nevýhradní.** Při výhradní licenci dodavatel stejnou licenci nesmí dát nikomu dalšímu a pokud se nedohodnete jinak, nesmí ani sám dílo stejným způsobem užívat ([§ 2360](https://www.zakonyprolidi.cz/cs/2012-89#p2360)). Když výhradnost výslovně nesjednáte, platí, že je licence nevýhradní ([§ 2362](https://www.zakonyprolidi.cz/cs/2012-89#p2362)). Výhradní licence navíc vyžaduje písemnou smlouvu ([§ 2358](https://www.zakonyprolidi.cz/cs/2012-89#p2358)).
- **Podlicence.** Dát oprávnění z licence dál třetí osobě, třeba novému dodavateli, můžete jen tehdy, když to smlouva dovoluje ([§ 2363](https://www.zakonyprolidi.cz/cs/2012-89#p2363)).
- **Postoupení.** Celou licenci postoupit jinému můžete jen s písemným souhlasem poskytovatele ([§ 2364](https://www.zakonyprolidi.cz/cs/2012-89#p2364)). Výjimkou je prodej závodu nebo jeho samostatné části, kde se souhlas vyžaduje, jen když si ho smlouva vyhradí ([§ 2365](https://www.zakonyprolidi.cz/cs/2012-89#p2365)). Souhlas předem se hodí třeba pro převod systému na sesterskou firmu.

Nevýhradní licence k softwaru na míru nemusí být chyba, dodavatel často používá vlastní obecné části, které staví i pro jiné. Rozhodující je, že smíte celý systém užívat bez časového omezení, upravovat ho a nechat upravit kýmkoli jiným. A že licence platí dál i po skončení servisní smlouvy. Licence, která zaniká s paušálem za podporu, je spíš pronájem než vlastnictví. Co dalšího do smlouvy patří, popisuje článek [smlouva na vývoj softwaru](/blog/smlouva-na-vyvoj-softwaru/).

:::pozor
Konkrétní znění licenčních ustanovení vždy nechte zkontrolovat advokátovi. Tenhle článek vám pomůže položit správné otázky, právní radu nenahrazuje.
:::

## Kód: kde leží a kdo se k němu dostane

Licence ke kódu, který máte jen na papíře, vám při rozchodu s dodavatelem moc nepomůže. Kód musí ležet někde, kam se dostanete bez jeho svolení.

Ptejte se na tohle:

- **Kde je úložiště kódu (repozitář) a na čí účet je založené?** Nejlepší je účet vaší firmy, kam dodavatel dostane přístup. Když kód leží u dodavatele, chtějte aspoň průběžný přístup ke čtení.
- **Je tam všechno, co je potřeba ke spuštění?** Kód bez popisu, jak systém sestavit a nasadit, je jako klíče bez adresy.
- **Je tam historie změn?** Z ní nový tým pozná, kdo co a kdy měnil.
- **Jaké cizí knihovny a komponenty systém používá a pod jakou licencí?** Část kódu skoro vždy nepíše váš dodavatel. Mějte přehled, co to je a jestli to smíte používat dál.

Někdy se jako pojistka nabízí úschova zdrojového kódu u nezávislé třetí strany. Kód se uloží mimo dodavatele a vydá se vám při předem sepsaných událostech, třeba když dodavatel skončí nebo přestane poskytovat podporu. Dává smysl tam, kde kód z dobrých důvodů průběžně nedostanete. U systému na míru, který je celý váš, je jednodušší a levnější mít přístup k úložišti přímo.

## Přístupy: doména, hosting, účty třetích stran

Tady vzniká nejvíc závislostí, protože to nikdo nepovažuje za „software“. Účty u platebních bran, e-mailových služeb nebo map se zakládají na e-mail vývojáře. Projděte si, na koho jsou založené:

- doména a správa jejích záznamů,
- hosting nebo cloudový účet, kde systém běží,
- e-mailová služba, přes kterou systém posílá zprávy,
- placené služby třetích stran, které systém používá,
- zálohy a místo, kam se ukládají.

Správně je vlastníkem firma, platí se na firemní fakturu a dodavatel má uživatelský přístup, který jde jedním kliknutím odebrat. Stejně jako u odchodu zaměstnance platí, že co je na jméno konkrétního člověka, odchází s ním.

S přístupy souvisí i otázka, kde data fyzicky leží. Když systém nebo některá služba zpracovává osobní údaje mimo EU, přibývají povinnosti, které popisuje článek [servery mimo EU a GDPR](/blog/servery-mimo-eu-gdpr/).

:::tip Modelová situace
Vyprší platba za hosting na kartě bývalého vývojáře a systém přes noc spadne. Firma neví, kde je přihlášení, a doménu nemůže převést, protože není její. Seznam přístupů na jednu stránku tomu předejde.
:::

## Data: v jakém formátu a jak rychle je dostanete

Kód se dá napsat znovu. Pětiletou historii zakázek, klientů a dokladů ne. Export dat ze systému je proto nejdůležitější vrstva, u softwaru na míru i u krabice.

Dobrý export splňuje čtyři podmínky:

1. **Je úplný.** Všechny tabulky, ne jen ty, které jsou vidět na obrazovce. Včetně příloh, poznámek, historie změn a vazeb mezi záznamy (který kontakt patří ke které firmě a zakázce).
2. **Je čitelný.** Ve formátu, který otevřete bez původního systému, třeba CSV nebo Excel, u větších systémů kompletní záloha databáze s popisem, co je v které tabulce.
3. **Je rychlý.** Víte předem, za kolik dní ho dostanete. „Na vyžádání“ bez lhůty není odpověď.
4. **Je vyzkoušený.** Jednou ho opravdu udělejte a otevřete. Teprve pak víte, že funguje.

Kolik práce převod dat obnáší, i když export funguje, ukazuje stránka [migrace dat](/migrace-dat/).

Pozor na záměnu s GDPR. [Právo na přenositelnost podle čl. 20 GDPR](https://eur-lex.europa.eu/legal-content/CS/TXT/?uri=CELEX:32016R0679) má fyzická osoba k osobním údajům, které o ní zpracováváte. Firmě vůči dodavateli systému žádné takové právo nedává.

Pomůže vám jiný článek GDPR. Zpracovatelská smlouva musí podle [čl. 28 odst. 3 písm. g)](https://eur-lex.europa.eu/legal-content/CS/TXT/?uri=CELEX:32016R0679) říkat, že dodavatel po skončení služby osobní údaje podle vašeho rozhodnutí vrátí, nebo vymaže. Zkontrolujte, že tam je i lhůta a formát.

## U krabicového softwaru: kód mít nebudete, ptejte se na export

U hotového CRM nebo ERP kód patří výrobci a vy platíte za přístup. To je v pořádku. Závislost tu vzniká jinde, v datech a v úpravách na míru. Kdy se vyplatí krabice a kdy vlastní systém, srovnáváme v článku [Raynet, nebo CRM na míru](/blog/raynet-nebo-crm-na-miru/).

U cloudových služeb vám od září 2025 pomáhá evropský [akt o datech (nařízení 2023/2854)](https://eur-lex.europa.eu/legal-content/CS/TXT/?uri=CELEX:32023R2854). Podle čl. 25 smí být výpovědní lhůta pro zahájení přechodu k jinému poskytovateli nejvýš dva měsíce a samotné přechodné období obvykle nejvýš 30 kalendářních dnů. Poskytovatel vám má na žádost předat všechna exportovatelná data. Od 12. ledna 2027 si za přechod nesmí účtovat žádné poplatky (čl. 29). Část těchto povinností, například zákaz poplatků, se ale podle čl. 31 nevztahuje na služby, jejichž většina hlavních funkcí byla vytvořena na zakázku pro jednoho zákazníka a které se nenabízejí v širokém komerčním měřítku. U systému na míru se tedy na nařízení nespoléhejte a řešte vše ve smlouvě.

Před podpisem s výrobcem krabice si nechte písemně odpovědět:

- Které údaje jde vyexportovat sami a které jen přes podporu?
- Exportují se i přílohy, e-maily, poznámky a historie, nebo jen hlavní záznamy?
- Co se s daty stane po ukončení smlouvy a jak dlouho je ještě můžete stáhnout?
- Kolik vlastních polí a úprav postavíte tak, že je jinde budete stavět znovu?

## Kontrolní seznam na jednu stránku

| Otázka | Systém na míru | Krabicový software |
|---|---|---|
| Jakou licenci mám a smím systém upravovat a dát upravit jinému? | musí být ve smlouvě výslovně | podle podmínek výrobce, upravujete jen v rámci nastavení |
| Mám kód v ruce? | přístup k úložišti už během vývoje | nedostanete, ptejte se na export |
| Je u kódu popis, jak systém spustit? | ano, je součástí předání | netýká se vás |
| Na koho jsou doména, hosting a účty? | na vaši firmu, dodavatel má přístup | účet ve službě na vaši firmu, správci jsou vaši lidé |
| Jak dostanu všechna data? | úplná záloha s popisem, lhůta ve smlouvě | export sami, rozsah a formát ověřený |
| Zkusili jsme export naostro? | jednou ročně | před podpisem a pak jednou ročně |
| Co když dodavatel skončí? | kód a přístupy máte, převezme jiný | lhůta na stažení dat po konci smlouvy |

Každé „nevím“ v tabulce je riziko, které teď aspoň znáte. U systémů, kde je závislost nejdražší, tedy [ERP](/erp/) a [CRM na míru](/crm/), si seznam projděte před podpisem. Stejné otázky položte i nám. U systémů, které stavíme, zůstávají kód, data i přístupy u vás a na telefonu vám sloupec „systém na míru“ projdeme řádek po řádku.

## Co s tím udělat jako první

Na tohle nepotřebujete dodavatele ani právníka, jen pár hodin:

:::kroky
1. Sepište všechny systémy, které firma používá, a u každého, kdo je dodavatel.
2. Najděte smlouvy a u každé zjistěte, co se v ní píše o licenci, kódu a datech.
3. Ověřte, na koho jsou registrované domény a založené hostingy a placené služby. Co je na soukromou osobu, převeďte na firmu.
4. U jednoho systému, bez kterého firma nefunguje, si sami vyžádejte nebo udělejte export dat a zkuste ho otevřít mimo systém.
5. Výsledek dejte na jednu stránku a uložte ji tam, kde ji najde i někdo jiný než vy.
:::

## Časté otázky

### Komu patří zdrojový kód softwaru na zakázku?

U programu na objednávku zákon považuje objednatele za zaměstnavatele, který majetková práva vykonává, pokud smlouva neříká jinak (§ 58 odst. 1 a 7 autorského zákona). Kód ale často obsahuje i cizí části. Spolehlivé je jen to, co máte ve smlouvě a k čemu máte přístup.

### Jde autorská práva k softwaru převést na firmu?

Podle § 26 autorského zákona jsou majetková práva nepřevoditelná. Firma získává licenci nebo oprávnění práva vykonávat. Důležité je, aby smlouva výslovně dovolila systém upravovat a nechat ho upravit jinému dodavateli.

### Co je úschova zdrojového kódu?

Uložení kódu u nezávislé třetí strany, která ho vydá objednateli při předem sjednaných událostech, třeba když dodavatel skončí. Když máte přístup k úložišti kódu sami, úschovu obvykle nepotřebujete.

### Jak poznat vendor lock-in u stávajícího systému?

Zkuste odpovědět na čtyři otázky: máte kód nebo aspoň platnou licenci k úpravám, víte, kde kód leží, jsou doména a hosting na vaši firmu a umíte dostat všechna data v čitelném formátu. Každé „nevím“ je místo, kde jste na dodavateli závislí.

### Platí akt o datech i pro systém na míru?

Nařízení (EU) 2023/2854 upravuje přechod mezi poskytovateli služeb zpracování dat, typicky cloudových. Na služby, jejichž většina hlavních funkcí byla vytvořena na zakázku pro jednoho zákazníka a které se nenabízejí v širokém měřítku, se část povinností o přechodu nevztahuje, mimo jiné zákaz poplatků. U systému na míru proto řešte export dat a předání ve smlouvě.

Zaujalo vás, co přesně byste u systému od nás dostali do vlastnictví? [Domluvte si telefonát](/kontakt/) a zjistěte, jak můžeme i vám pomoci šetřit čas a klidně spát.

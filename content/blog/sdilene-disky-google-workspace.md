---
title: "Sdílený disk Google: jak nastavit strukturu a práva ve firmě"
description: "Soubory na Mém disku patří člověku, ne firmě. Jak ve firmě rozdělit sdílené disky Google, komu dát jakou roli a jak přestěhovat data bez ztráty přístupů."
date: 2026-12-14
author: Tomáš Andrlík
category: Nástroje
service: sprava-google-workspace
draft: true
---

Sdílený disk Google patří firmě, Můj disk patří jednomu člověku. Proto má všechno, s čím pracuje tým, ležet na sdílených discích: obvykle jeden disk na oddělení nebo velký okruh práce, s malým počtem správců a rolemi podle toho, kdo má soubory měnit a kdo je jen číst. Soubory z osobních disků se dají přestěhovat, ale ne každý soubor se přesune sám a část lidí může přijít o přístup, pokud to nikdo nepohlídá.

:::kostka
- Soubory na sdíleném disku vlastní organizace. Když autor odejde, zůstanou. Na Mém disku zůstávají jeho.
- Disky dělte podle toho, kdo potřebuje přístup, ne podle toho, jak vypadá organizační schéma. Jeden disk na oddělení plus pár společných je pro většinu firem do 50 lidí dost.
- Google má pět rolí: Správce, Správce obsahu, Přispěvatel, Komentátor a Čtenář. Většině lidí stačí Přispěvatel, správce má být na každém disku jeden až dva.
- Při stěhování se nepřenese přístup zděděný z nadřazené složky a soubory, které vlastní někdo mimo firmu, se nepřesunou vůbec. Proto se struktura a práva navrhují předem.
- AI asistent v Google Workspace vidí jen to, k čemu má přístup přihlášený člověk. Pořádek v discích je tak zároveň pořádek v tom, co AI najde.
:::

## Můj disk a sdílený disk: komu soubory patří

Na Mém disku je vlastníkem ten, kdo soubor vytvořil. Může ho nasdílet celé firmě, ale pořád je jeho. Když odejde a jeho účet se smaže, s ním mizí i soubory, které nikdo předem nepřevedl.

Na sdíleném disku je to jinak. Google v [nápovědě pro správce](https://knowledge.workspace.google.com/admin/drive/set-up-shared-drives-for-your-organization) píše (stav k 14. 12. 2026), že soubory na sdílených discích vlastní organizace, ne jednotlivec, a zůstanou dostupné, i když jejich autor firmu opustí.

V praxi se to dělí takhle. Na Můj disk patří rozpracované osobní věci a poznámky. Nabídky, smlouvy, ceníky, výkresy, podklady pro účetní a všechno, co bude za rok potřebovat někdo jiný, patří na sdílený disk.

Sdílené disky jsou podle stejné nápovědy v edicích Business Standard, Business Plus i Enterprise. Business Starter je má taky, jen bez výchozích pravidel sdílení pro sdílené disky a bez pokročilé ochrany dat.

Máte všechno na osobních discích a nevíte, kde začít? Úklid a nastavení děláme v rámci [správy Google Workspace](/sprava-google-workspace/).

## Kolik sdílených disků založit a podle čeho je rozdělit

Nejčastější chyba je jeden obří disk „Firma“, do kterého vidí všichni. Druhá nejčastější je opak: disk pro každý projekt, za rok jich je dvě stě a nikdo neví, který je aktuální.

Rozhoduje jedna otázka: kdo k těm souborům potřebuje přístup? Práva na sdíleném disku se nastavují hlavně pro celý disk. Složku můžete navíc nasdílet někomu, kdo členem disku není. Opačně je to těžší: schovat část disku před jeho členy jde jen po složkách a nastavit to smí jen Správce disku. Když proto do jednoho disku dáte mzdy i marketing, budete práva neustále obcházet.

Rozumný začátek pro firmu kolem 20 až 50 lidí:

- jeden disk na oddělení (obchod, výroba, nákup, účetnictví a finance, personalistika),
- jeden společný disk pro celou firmu (směrnice, šablony, loga, kontakty),
- zvlášť disk pro věci s omezeným přístupem, typicky mzdy, smlouvy se zaměstnanci a vedení,
- disk pro spolupráci s externisty, pokud s nimi sdílíte víc než pár souborů.

Firmě do deseti lidí často stačí dva tři disky: společný, finance a personalistika s omezeným přístupem a případně jeden pro externisty. Sedm disků pro pět lidí je jen víc klikání. Disky přidávejte, až když se objeví skupina lidí, která má vidět něco jiného než ostatní.

Na limity Googlu u běžné firmy nenarazíte. Podle [stránky s limity sdílených disků](https://support.google.com/a/answer/7338880) (stav k 14. 12. 2026) unese jeden disk 500 000 položek včetně koše a přímo do něj můžete přidat nejvýš 600 členů (z toho nejvýš 100 skupin).

:::tip Příklad struktury
Výrobní firma s obchodem a montážemi by mohla mít disky „01 Obchod“, „02 Výroba“, „03 Montáže“, „04 Nákup“, „05 Finance“, „06 Personalistika (omezený přístup)“ a „00 Firma společné“. Montéři jsou na disku Montáže jako Čtenáři, protože potřebují vidět výkresy, ne je měnit. Finance vidí jen účetní a vedení. Čísla na začátku drží pořadí v levém menu u všech stejné.
:::

### Struktura složek a pojmenování, které přežije odchod člověka

Název složky ani souboru nesmí záviset na tom, kdo ho založil. „Pavlovy nabídky“ nebo „Jana nové“ přestanou dávat smysl první den po odchodu Pavla nebo Jany. Pojmenujte věc podle obsahu a období, třeba „Nabídky 2026“ nebo „Smlouvy dodavatelé“.

U souborů se osvědčuje datum ve tvaru rok, měsíc, den na začátku (2026-12-14 Nabídka ...), protože se tak samy seřadí. A jedna verze. Kopie „finál“, „finál2“ a „opravdu finál“ nejsou potřeba, Google Dokumenty a Tabulky si historii verzí drží samy.

Domluvená pravidla sepište na jednu stránku a dejte ji na společný disk. Za půl roku se k nim budete vracet při každém nástupu.

## Role a oprávnění na sdíleném disku Google

Google na sdílených discích rozlišuje pět úrovní přístupu. Shrnutí vychází z [nápovědy Google Workspace k rolím na sdílených discích](https://support.google.com/a/users/answer/12380484), stav k 14. 12. 2026. Anglické názvy jsou v závorce.

| Role | Co smí | Komu ji dát |
|---|---|---|
| Správce (Manager) | všechno: přidávat a odebírat členy, měnit jejich role, omezit přístup ke složkám, natrvalo mazat z koše, smazat celý disk | vedoucímu oddělení a jednomu zástupci, ne celému týmu |
| Správce obsahu (Content manager) | přidávat, upravovat, přesouvat soubory v rámci disku a vyhazovat je do koše | asistentce nebo člověku, který drží pořádek ve složkách |
| Přispěvatel (Contributor) | přidávat a upravovat soubory, zakládat složky, přesunout soubory z Mého disku na sdílený disk. Nesmí přesouvat ani mazat soubory, které už na disku jsou | většině lidí v oddělení |
| Komentátor (Commenter) | soubory vidět a komentovat | kolegům z jiného oddělení, kteří připomínkují |
| Čtenář (Viewer) | soubory jen vidět | lidem, kteří podklady potřebují k práci, ale nemají je měnit |

Náš názor: Přispěvatel je pro běžné lidi lepší výchozí role než Správce obsahu. Nic nesmaže ani nepřesune, takže omylem přetažená složka nezmizí celému týmu.

Členy přidávejte přes skupiny (třeba obchod@vasefirma.cz), ne jednotlivě. Když nastoupí nový obchodník, přidáte ho do skupiny a má přístup všude, kde má mít. Když odchází, odeberete ho ze skupiny a přístupy zmizí všude najednou.

## Sdílení souborů mimo firmu: co povolit a co ne

Sdílení se zákazníky, účetní kanceláří nebo dodavateli je normální. Problém je, když o něm nikdo neví. Odkaz „kdokoli s odkazem“ přeposlaný v e-mailu před dvěma lety funguje dál.

Správce Workspace může podle [nápovědy Googlu k externímu sdílení](https://knowledge.workspace.google.com/admin/drive/manage-external-sharing-for-your-organization) sdílení mimo firmu vypnout, povolit jen pro důvěryhodné domény, upozorňovat uživatele před sdílením ven nebo zakázat sdílení odkazem. Jde to nastavit pro celou firmu i pro vybrané oddělení. U sdílených disků se navíc dá podle [nápovědy ke správě sdílených disků](https://knowledge.workspace.google.com/admin/drive/manage-shared-drives-as-an-admin) určit, jestli k obsahu smí lidé mimo firmu a jestli ho smí dostat i lidé, kteří nejsou členy disku.

My bychom to rozdělili takhle:

- Personalistika, mzdy a vedení: sdílení ven vypnuté.
- Obchod a nákup: sdílení ven povolené, ale s upozorněním, aby člověk věděl, že soubor opouští firmu.
- Spolupráce s externisty: samostatný disk, kam externisty přidáte jako členy. Když spolupráce skončí, odeberete je z jednoho místa.

Jednou za čtvrt roku si nechte vypsat, co je nasdílené ven, a projděte to s vedoucími oddělení. Kontrolu a pravidla sdílení děláme v rámci [správy Google Workspace](/sprava-google-workspace/), včetně toho, co se dotkne lidí a musí se jim předem oznámit.

## Stěhování z osobních disků: na co si dát pozor

Přesun z Mého disku na sdílený disk vypadá jako přetažení myší. Pravidla Googlu jsou ale přísnější, než lidé čekají. Shrnutí podle [nápovědy k přesunu na sdílené disky](https://support.google.com/drive/answer/13045066) a [nápovědy pro správce](https://knowledge.workspace.google.com/admin/drive/move-your-organizations-content-to-shared-drives), stav k 14. 12. 2026:

- Ve výchozím nastavení přesunete jen soubory a složky, které vlastníte. Správce může přesun povolit i editorům.
- Složku na sdílený disk přesune jen ten, kdo je na cílovém disku Správce.
- Soubory, které vlastní někdo mimo firmu, se přesunout nedají vůbec.
- Co se přesunout nedá, zůstane u vlastníka na Mém disku a na sdíleném disku se místo toho objeví jen zástupce. Když vlastník odejde a jeho účet se smaže bez převodu souborů, zástupce nikam nevede.
- Jedním přesunem jde nejvýš 100 000 položek.

:::pozor
Přístup, který měl člověk jen díky nadřazené složce, se při přesunu nepřenese. Kolega, který dnes vidí složku „Zakázky“ proto, že je nasdílená celá horní složka, ji po přesunu na sdílený disk neuvidí, dokud ho na disk nepřidáte. Lidé, kteří měli k souboru přímé sdílení, přístup podle Googlu zachovají. Proto nejdřív založte disky a členy a až potom stěhujte.
:::

Nejhorší varianta je nechat stěhování na lidech „až budou mít čas“. Polovina souborů se přesune, polovina zůstane, a za měsíc nikdo neví, která verze platí. Domluvte termín, vlastníky jednotlivých složek a kdo zkontroluje, že nic nechybí. Jestli na to ve firmě nikdo nemá čas, stěhování naplánujeme a pohlídáme za vás, včetně kontroly, že nikdo nepřišel o přístup.

Když stěhujete i z jiného úložiště (OneDrive, server, Dropbox), řešte to v jednom kroku s [přechodem na Google Workspace](/google-workspace/). Strukturu disků a práva přitom navrhujeme dřív, než se cokoli přesune. Co dělat s účtem a soubory po odcházejícím kolegovi, řešíme v rámci [správy Google Workspace](/sprava-google-workspace/).

## Co to znamená pro AI nad dokumenty

Gemini má podle [Googlu](https://support.google.com/a/users/answer/17010577) stejný přístup k datům jako přihlášený uživatel. Na Disku pracuje jen se soubory, ke kterým se ten člověk dostane (stav k 14. 12. 2026).

Pro firmu z toho plynou dvě věci. Dobré: když jsou mzdy na disku, kam obchodník nemá přístup, AI mu je neukáže. Horší: když jsou podklady k zakázkám rozházené po osobních discích tří lidí, AI je ostatním nenajde. A co je nasdílené zbytečně široce, s tím AI klidně pracuje i pro lidi, kterým to nepatří.

Sdílené disky s rozumnými právy jsou proto první krok k tomu, aby AI odpovídala z firemních dokumentů. Jak na to navázat, popisujeme v článcích o [firemní znalostní bázi pro AI](/blog/firemni-znalostni-baze-pro-ai/) a o [Gemini v Google Workspace](/blog/gemini-v-google-workspace/). Celkový přehled, co dalšího v licenci máte, najdete v článku [Google Workspace pro firmy](/blog/google-workspace-pro-firmy/).

## Co s tím udělat jako první

Tohle zvládnete sami během jednoho týdne:

:::kroky
1. Zeptejte se vedoucích oddělení, kde dnes leží jejich důležité soubory: na Mém disku, na sdíleném disku, na serveru, v e-mailu.
2. Sepište na papír návrh disků: jeden na oddělení, jeden společný a jeden pro citlivé věci. U každého napište, kdo je Správce.
3. Ke každému disku doplňte skupiny lidí a jejich role. Většina lidí Přispěvatel, správci nejvýš dva.
4. Zjistěte, kdo z lidí, kteří už odešli, má pořád účet nebo soubory, na kterých tým závisí.
5. Rozhodněte, co se smí sdílet mimo firmu a co ne, a teprve potom začněte stěhovat.
:::

## Časté otázky

### Jaký je rozdíl mezi Mým diskem a sdíleným diskem?

Soubory na Mém disku vlastní člověk, který je vytvořil. Soubory na sdíleném disku vlastní organizace, takže zůstanou i po odchodu autora. Na sdíleném disku se navíc přístup řídí hlavně členstvím v disku a rolí, ne tím, s kým kdo co nasdílel.

### Kdo může vytvořit sdílený disk v Google Workspace?

V edicích Business a Enterprise mohou sdílené disky ve výchozím nastavení vytvářet všichni uživatelé. Správce to může omezit. U firmy, která chce mít ve struktuře pořádek, doporučujeme, aby nové disky zakládal jen správce nebo vedení.

### Kolik souborů a lidí unese jeden sdílený disk?

Podle Googlu nejvýš 500 000 položek včetně složek a koše a nejvýš 600 přímých členů, z toho nejvýš 100 skupin. Stav k 14. 12. 2026.

### Proč nejde přesunout složku na sdílený disk?

Složku přesune jen ten, kdo je na cílovém disku Správce. Ve výchozím nastavení navíc přesunete jen soubory, které vlastníte, a soubory vlastněné někým mimo firmu se nepřesunou vůbec. Když je ve složce 25 a více nepřesunutelných položek, nebo aspoň 10 % obsahu, Google podle [nápovědy k přesunu](https://support.google.com/drive/answer/13045066) přesun celé složky odmítne (stav k 14. 12. 2026).

### Jsou sdílené disky v Business Starter?

Ano, ale s omezeními. Podle nápovědy Googlu v Business Starter chybí výchozí pravidla sdílení pro sdílené disky a pokročilá ochrana dat. Co přesně vám ve Starteru bude chybět, záleží na tom, jak chcete hlídat sdílení. S výběrem edice, licencemi i zavedením pomůžeme v rámci [přechodu na Google Workspace](/google-workspace/).

Zaujalo vás, jak by struktura disků a práv mohla vypadat u vás? [Domluvte si telefonát](/kontakt/) a zjistěte, jak můžeme i vám pomoci šetřit čas a klidně spát.

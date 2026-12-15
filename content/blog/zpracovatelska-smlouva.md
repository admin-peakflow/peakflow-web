---
title: "Zpracovatelská smlouva: kdy ji potřebujete s dodavatelem softwaru"
description: "Zpracovatelská smlouva s dodavatelem CRM, hostingu nebo AI: kdy ji podle čl. 28 GDPR musíte mít, co v ní číst a na co se zeptat, než mu svěříte data."
date: 2026-12-14
author: Tomáš Andrlík
category: Data a GDPR
service: propojeni-systemu
draft: true
---

Zpracovatelskou smlouvu (smlouvu o zpracování osobních údajů) potřebujete s každým dodavatelem, který s osobními údaji vašich zákazníků nebo zaměstnanců pracuje pro vás: s provozovatelem CRM, cloudového účetnictví, hostingu e-shopu nebo s firmou, která vám staví automatizace nad ostrými daty. Nemusí to být samostatný dokument, ale náležitosti z [čl. 28 GDPR](https://eur-lex.europa.eu/legal-content/CS/TXT/HTML/?uri=CELEX:32016R0679) v něm být musí. U krabicového softwaru ji obvykle najdete v obchodních podmínkách, u řešení na míru si ji musíte vyžádat sami.

:::kostka
- Vy jste správce: rozhodujete, proč a jak se s údaji pracuje. Dodavatel, který je zpracovává pro vás a podle vašich pokynů, je zpracovatel.
- Smlouva musí být písemná (elektronická forma stačí) a musí popsat předmět, dobu, povahu a účel zpracování, typ údajů a kategorie lidí, kterých se týkají.
- Dodavatel smí zapojit dalšího zpracovatele (cloud, hosting, AI službu) jen s vaším písemným povolením. Chtějte jejich seznam.
- Po skončení spolupráce se data podle vašeho rozhodnutí vrátí nebo smažou. Dohodněte to předem, ne při výpovědi.
- Tohle je přehled pro jednatele, ne právní rada. Sporné smlouvy ať projde právník.
:::

## Správce a zpracovatel na příkladu firmy s CRM a e-shopem

Vezměme firmu, která prodává přes e-shop, obchod vede v CRM a účetnictví má u externí účetní. Podle [čl. 4 GDPR](https://eur-lex.europa.eu/legal-content/CS/TXT/HTML/?uri=CELEX:32016R0679) je správce ten, kdo určuje účely a prostředky zpracování. To je ta firma. Rozhodla, že bude evidovat zákazníky, posílat jim faktury a volat jim po nabídce.

Zpracovatel je ten, kdo s údaji pracuje pro správce. V naší firmě to bude:

- provozovatel CRM, protože kontakty a historie obchodu leží na jeho serverech,
- hosting e-shopu, kde je databáze objednávek ([ÚOOÚ to u e-shopů uvádí výslovně](https://uoou.gov.cz/profesional/qa-otazky-a-odpovedi/informace-pro-e-shopy)),
- externí účetní, kterou ÚOOÚ na stejné stránce bere jako typického zpracovatele,
- dodavatel, který propojuje e-shop s CRM a účetnictvím a má k datům přístup.

Kdo zpracovatel není? Doručovatel, který jen doručí zásilku, je podle [poradny ÚOOÚ](https://uoou.gov.cz/poradna/poradna-gdpr/zpracovatel) samostatný správce. Když pro vás ale zásilky i kompletuje nebo tiskne, je už zpracovatel. Technik, který opravuje notebook a osobní údaje uvidí jen mimochodem, taky ne. Tam ÚOOÚ doporučuje mít ve smlouvě výslovně, že údaje nezpracovává, a k tomu doložku o mlčenlivosti.

Role se neurčuje podle toho, jaká firma to je, ale podle toho, co s daty dělá. Říkají to i [pokyny EDPB 07/2020 k pojmům správce a zpracovatel](https://uoou.gov.cz/media/zahranici/dokumenty/schvalene-pokyny/pokyny-07-2020-k-pojmum-spravce-a-zpracovatele-v-gdpr.pdf), které jsou česky na webu ÚOOÚ. Když dodavatel začne vaše data používat pro vlastní účely, stává se pro to zpracování podle čl. 28 odst. 10 sám správcem. Typicky když na nich trénuje vlastní produkt nebo je prodává dál.

Když vám dodavatel [propojuje systémy](/propojeni-systemu/), tedy CRM s e-shopem, účetnictvím nebo skladem, vidí objednávky, kontakty i faktury najednou. Často je to jediný člověk mimo firmu, který má přístup ke všemu. Smlouva s ním patří k věci stejně jako smlouva o dílo.

## Kdy zpracovatelskou smlouvu potřebujete a kdy ne

Rychlé pravidlo: dodavatel ukládá, čte nebo mění osobní údaje, za které odpovídáte vy, a dělá to kvůli službě pro vás? Pak smlouvu potřebujete. Jestli je dodavatel malý, nebo velký, na tom nezáleží.

| Situace | Je dodavatel zpracovatel? | Smlouva podle čl. 28 |
|---|---|---|
| CRM, cloudové účetnictví, docházka v cloudu | ano, data jsou u něj | ano, obvykle v obchodních podmínkách |
| Hosting a správa webu s formuláři nebo e-shopem | ano | ano |
| Automatizace nebo aplikace na míru nad vašimi daty | ano, pokud má k datům přístup | ano, vyžádejte si ji |
| Migrace dat ze starého systému | ano, po dobu migrace | ano, i když jde o pár týdnů |
| Doručovatel, který jen doručuje | ne, je samostatný správce | ne |
| Servis techniky bez práce s daty | ne | ne, ale doložka o mlčenlivosti |

Hranice není vždy ostrá. Když si nejste jistí, zeptejte se dodavatele, v jaké roli se sám vidí, a nechte si to napsat.

Podle ÚOOÚ [nemusí jít o samostatnou smlouvu](https://uoou.gov.cz/poradna/poradna-gdpr/zpracovatel). Stačí, když jsou náležitosti z čl. 28 obsahem smluvního ujednání, třeba článku ve smlouvě o dílo nebo přílohy obchodních podmínek. Písemnou formu (i elektronickou) vyžaduje čl. 28 odst. 9.

## Co v ní podle GDPR musí být (podle čl. 28)

[Čl. 28 odst. 3 GDPR](https://eur-lex.europa.eu/legal-content/CS/TXT/HTML/?uri=CELEX:32016R0679) říká, co musí smlouva popsat a k čemu se zpracovatel zavazuje. Pro jednatele je užitečnější vědět, na co se v textu dívat.

| Co musí obsahovat | Na co se při čtení dívat |
|---|---|
| předmět a dobu trvání, povahu a účel zpracování | sedí to na službu, kterou kupujete? Ne obecné „zpracování dat“ |
| typ osobních údajů a kategorie lidí | jsou tam zákazníci, zaměstnanci, uchazeči? Nechybí něco citlivého? |
| zpracování jen na základě vašich doložených pokynů | co se počítá jako pokyn (smlouva, nastavení v aplikaci, e-mail) |
| mlčenlivost lidí, kteří s daty pracují | týká se i externistů dodavatele? |
| zabezpečení podle [čl. 32](https://eur-lex.europa.eu/legal-content/CS/TXT/HTML/?uri=CELEX:32016R0679) | konkrétní opatření, nebo jen odkaz na zákon? |
| pravidla pro další zpracovatele | povolení obecné, nebo konkrétní? Jak se dozvíte o změně? |
| pomoc s žádostmi lidí a s povinnostmi podle čl. 32 až 36 | kdo vám pomůže, když zákazník chce výpis svých údajů nebo dojde k úniku |
| vymazání nebo vrácení dat po skončení | v jakém formátu, do kdy a co se smaže ze záloh |
| informace k doložení souladu a audit | co vám dodavatel ukáže, když se zeptáte |

Smlouva musí být písemná, elektronická forma stačí (čl. 28 odst. 9). Komise k tomu vydala [standardní smluvní doložky mezi správcem a zpracovatelem](https://eur-lex.europa.eu/eli/dec_impl/2021/915/oj) (prováděcí rozhodnutí 2021/915). Použít je nemusíte, ale jsou dobrým měřítkem, co má v kvalitní smlouvě být. Pozor, nejsou nástrojem pro předávání dat mimo EU. O tom píšeme v článku [servery mimo EU a GDPR](/blog/servery-mimo-eu-gdpr/).

:::pozor
Opsaný článek 28 nestačí. ÚOOÚ v [závěru jedné ze svých kontrol](https://uoou.gov.cz/cinnost/ochrana-osobnich-udaju/ukoncene-kontroly/kontroly-za-rok-2024-1/kontrolni-cinnost-v-oblasti-ochrany-osobnich-udaju-2024/kraj-uoou-0358923) upozorňuje, že obsah zpracovatelské smlouvy nemá spočívat „jen v přepisu jednotlivých náležitostí“, ale má upravit konkrétní práva a povinnosti stran. Když ve smlouvě nenajdete, jaká data, k čemu a jak dlouho, je to signál ke zpřesnění.
:::

## Další zpracovatelé: cloud, hosting, AI služby

Váš dodavatel málokdy provozuje všechno sám. Aplikace běží v cizím cloudu, e-maily odesílá cizí služba a čím dál častěji je uprostřed i AI služba, která text shrne nebo roztřídí. Každý z nich je další zpracovatel.

Podle čl. 28 odst. 2 je dodavatel smí zapojit jen s vaším předchozím písemným povolením, konkrétním nebo obecným. U obecného vás musí informovat o každé změně a vy můžete vznést námitku. Za další zpracovatele vám pak dodavatel odpovídá (odst. 4).

U AI služeb se ptejte konkrétně. Která služba to je, kde data zpracovává a jestli je poskytovatel nepoužívá pro vlastní účely. Když dodavatel na otázku, kudy vaše data tečou, neumí odpovědět do druhého dne, neví to ani on. Podrobnosti máme v článku [ChatGPT ve firmě a firemní data](/blog/chatgpt-ve-firme-firemni-data/).

## Krabicový software: smlouva bývá v obchodních podmínkách, kde ji najít

U CRM, cloudového účetnictví nebo kancelářského balíku se o smlouvě nevyjednává. Bývá to dokument s názvem jako „zpracovatelský dodatek“, „Data Processing Addendum“ nebo „DPA“, odkázaný z obchodních podmínek, často v patičce webu u ochrany osobních údajů. Někdy ho správce účtu potvrzuje v administraci.

Jak to vypadá u velkého hráče? Google má pro Workspace [Cloud Data Processing Addendum](https://cloud.google.com/terms/data-processing-addendum/), který je součástí smlouvy se zákazníkem. Stav v prosinci 2026: o novém dalším zpracovateli dá Google vědět aspoň 30 dní předem. Nesouhlasit můžete jediným způsobem, a to výpovědí smlouvy do 90 dní od oznámení. [Seznam dalších zpracovatelů](https://workspace.google.com/intl/en/terms/subprocessors.html) je veřejný i se zeměmi zpracování. Po skončení smlouvy Google data smaže po lhůtě na obnovení až 30 dní, nejpozději do 180 dní. U velkého dodavatele tedy podmínky nevyjednáte, můžete je jen znát. S výběrem, licencí a zavedením [Google Workspace](/google-workspace/) pomůžeme.

U krabicového softwaru si zkontrolujte tři věci: že dokument existuje a platí pro váš tarif, kde je seznam dalších zpracovatelů a jak se dozvíte o změnách, a co se stane s daty, když přestanete platit.

## Software a automatizace na míru: na co se zeptat dodavatele

Tady žádné hotové obchodní podmínky nejsou, a tak se smlouva často „zapomene“. Přitom právě dodavatel na míru mívá k datům nejširší přístup: vidí CRM, účetnictví i e-maily, protože je mezi sebou propojuje. Než podepíšete, zeptejte se:

- Kde budou data a systém běžet? Na vašem účtu, nebo na účtu dodavatele?
- Kdo konkrétně u dodavatele bude mít přístup a jak se přístupy ruší?
- Vyvíjí a testuje se na ostrých datech, nebo na zkušebních?
- Jaké další zpracovatele řešení používá (hosting, odesílání e-mailů, AI služba)?
- Komu patří přístupy a co se stane, když spolupráci ukončíte?

Stejné otázky dostáváme i my a odpovídáme na ně před podpisem. Kde pracujeme s osobními údaji, jsme zpracovatel a smlouvu podle čl. 28 GDPR uzavíráme ještě před začátkem prací. Přístup správce používáme jen po dobu, kdy je potřeba, a kód, data i přístupy zůstávají vám.

Další otázky k výběru najdete v článku [jak vybrat dodavatele softwaru](/blog/jak-vybrat-dodavatele-softwaru/).

:::tip Z praxe
U ERP pro firmu s montážemi nese systém osobní údaje koncových zákazníků a jejich kontaktních osob: jména, adresy a telefony. Vývoj a testy proto běží na demo datech a ostrá data nepatří na notebook vývojáře. U [propojení systémů](/propojeni-systemu/) i u aplikací na míru platí, že kód, data i přístupy zůstávají u klienta.
:::

## Co se děje s daty po skončení spolupráce

Podle čl. 28 odst. 3 písm. g) zpracovatel po skončení služeb data podle vašeho rozhodnutí vymaže, nebo vrátí, pokud zákon nevyžaduje jejich uložení. Řeší se to obvykle až ve chvíli, kdy chcete přejít jinam, a to už dodavatel nemá důvod spěchat.

Do smlouvy nebo aspoň do e-mailu s dodavatelem si dejte:

- v jakém formátu data dostanete (export, který jde načíst jinde, ne PDF sestavy),
- do kdy po výpovědi je export k dispozici,
- kdy a jak se smažou kopie a zálohy,
- kdo vám smazání potvrdí.

Když vás přechod čeká, [migrace dat](/migrace-dat/) jde naplánovat tak, aby starý systém zůstal po přechodnou dobu jen pro čtení a smazal se až po kontrole.

## Co s tím udělat jako první

:::kroky
1. Sepište dodavatele, kteří mají přístup k osobním údajům: CRM, účetnictví, mzdy, docházka, web, e-shop, e-mail, IT správa, automatizace.
2. U každého najděte zpracovatelskou smlouvu nebo dodatek a uložte si verzi, která platí dnes.
3. Stáhněte si seznamy dalších zpracovatelů a zjistěte, jak vás dodavatel informuje o změnách.
4. Zkontrolujte, co se stane s daty po výpovědi, a zkuste si export nanečisto.
5. Kde smlouva chybí nebo jen opisuje čl. 28, požádejte o doplnění. Sporné body ať posoudí právník.
:::

## Časté otázky

### Musí být zpracovatelská smlouva (smlouva o zpracování osobních údajů) samostatný dokument?

Nemusí. Podle ÚOOÚ stačí, když požadované náležitosti jsou obsahem smluvního ujednání mezi vámi a zpracovatelem. Může to být článek smlouvy o dílo, příloha obchodních podmínek nebo dodatek potvrzený elektronicky.

### Existuje vzor zpracovatelské smlouvy podle GDPR?

Oficiálním měřítkem jsou [standardní smluvní doložky Komise](https://eur-lex.europa.eu/eli/dec_impl/2021/915/oj) z rozhodnutí 2021/915. Jejich použití je dobrovolné. Ať použijete jakýkoli vzor, musí popsat vaše konkrétní zpracování: jaká data, čí, k čemu a jak dlouho.

### Jaký je rozdíl mezi správcem a zpracovatelem?

Správce určuje účely a prostředky zpracování, typicky vaše firma. Zpracovatel zpracovává údaje pro správce podle jeho pokynů, typicky dodavatel softwaru, hostingu nebo externí účetní. Za výběr zpracovatele odpovídá správce.

### Co dělat, když dodavatel zpracovatelskou smlouvu nemá?

Požádejte o ni. Odpovědnost za výběr zpracovatele nesete vy jako správce. Dodavatel, který s vašimi daty pracuje a smlouvu podle čl. 28 odmítá, vám tím říká hodně o tom, jak k datům přistupuje.

### Co hrozí, když zpracovatelskou smlouvu nemáte?

Chybějící smlouva je porušením povinnosti správce i zpracovatele. [Čl. 83 odst. 4 GDPR](https://eur-lex.europa.eu/legal-content/CS/TXT/HTML/?uri=CELEX:32016R0679) za to umožňuje pokutu až 10 milionů eur, u podniku až 2 % celosvětového ročního obratu za předchozí rok, podle toho, co je vyšší. V praxi je větší potíž jinde: při úniku dat nebo sporu s dodavatelem nemáte v ruce nic, čím byste doložili, co směl s daty dělat.

Zaujalo vás, jak u nás vypadá práce s vašimi daty a kdo k nim má přístup? [Domluvte si telefonát](/kontakt/) a zjistěte, jak můžeme i vám pomoci šetřit čas a klidně spát.

---
title: "Optimalizace pro AI vyhledávání: jak dostat firmu do ChatGPT"
description: "Co doopravdy rozhoduje, jestli vaši firmu zmíní ChatGPT a AI přehledy Googlu, a co je jen stará SEO rada pod novým jménem. Kontrolní seznam o 7 bodech."
date: 2026-12-14
author: Tomáš Andrlík
category: Weby a hosting
service: tvorba-webu
draft: true
---

Optimalizace pro AI vyhledávání není zvláštní trik. Do odpovědí ChatGPT, AI přehledů v Googlu (oficiálně Přehledy od AI) nebo AI sumarizací Seznamu se firma dostane stejnou cestou jako do běžných výsledků. Podle dokumentace samotných provozovatelů musí být web dostupný jejich vyhledávacím robotům, zaindexovaný a musí na něm být jasné, užitečné odpovědi, tedy totéž, co platí pro běžné SEO. Místo v odpovědi AI vám nikdo slíbit nemůže. Co máte pod kontrolou, se dá zkontrolovat za odpoledne. Napravit to už trvá déle.

:::kostka
- Google píše, že pro AI Přehledy a režim AI nejsou potřeba žádné zvláštní soubory, značky ani úpravy. Platí stejné zásady jako pro běžné vyhledávání.
- ChatGPT, Perplexity i Seznam mají vlastní roboty. Když je zablokujete, váš web nebude zdrojem, ze kterého odpověď vzniká.
- Pomáhá obsah, který odpovídá na konkrétní otázky zákazníků a obsahuje fakta, která jinde nenajdou: ceny, postupy, parametry, reference.
- „GEO optimalizace“ je z velké části staré dobré SEO pod novým jménem. Kdo slibuje umístění v ChatGPT, slibuje něco, co neovlivní.
- Jestli vás Google v AI odpovědích ukazuje, uvidíte v Search Console. U ostatních služeb se to dá zjistit jen částečně.
:::

## Co se změnilo: část lidí se ptá AI místo vyhledávače

Zákazník, který dřív napsal do Googlu „pultrudované profily dodavatel“, dnes často napíše celou větu do ChatGPT. Nebo ji napíše do Googlu a nahoře dostane souhrn od AI. Google spustil [Přehledy od AI v Česku 20. května 2025](https://blog.google/intl/cs-cz/produkty-sluzby/objevujte-ziskavejte-odpovedi/google-spousti-v-cesku-prehledy-od-ai/) a [režim AI v češtině 7. října 2025](https://blog.google/intl/cs-cz/produkty-sluzby/objevujte-ziskavejte-odpovedi/rezim-ai-novinka-ve-vyhledavani-prichazi-do-ceska). Seznam ukazuje ve vyhledávání [AI sumarizace](https://blog.seznam.cz/2025/03/kdyz-se-vyhledavac-meni-v-odpovidac-jak-funguji-ai-sumarizace/) hlavně u informačních dotazů.

Co to dělá s návštěvností? Nejčastěji se cituje studie [Pew Research Center z července 2025](https://www.pewresearch.org/short-reads/2025/07/22/google-users-are-less-likely-to-click-on-links-when-an-ai-summary-appears-in-the-results/). Sledovala skutečné prohlížení 900 dospělých Američanů v březnu 2025. Souhrn od AI se objevil u 18 % jejich hledání na Googlu. Když tam byl, klikli na běžný výsledek v 8 % návštěv, bez něj v 15 %. Na odkaz přímo v souhrnu klikli v 1 % případů.

Čtěte to opatrně. Jde o americká data a o popis chování, ne o důkaz příčiny. Souhrny se navíc ukazují častěji u otázek typu „co“ nebo „proč“, kde lidé klikají jinak než u hledání konkrétní firmy. Studie neříká, co s tím. Náš závěr je prostý: když se odpověď objeví rovnou ve vyhledávači, chcete být zdrojem, ze kterého vznikla.

Na tom stavíme i [tvorbu webů](/tvorba-webu/): web má jít najít v Googlu, na Seznamu i v AI vyhledávání a poptávka z něj má dojít rovnou k obchodu.

## Jak AI vybírá zdroje: co provozovatelé sami uvádějí

Spousta rad o „SEO pro AI“ je dohad. Co provozovatelé píšou ve své dokumentaci, je naopak docela střízlivé. Ověřili jsme to 14. 12. 2026.

| Služba | Co uvádí provozovatel | Co z toho plyne pro váš web |
|---|---|---|
| Google (Přehledy od AI, režim AI) | Stránka musí být [zaindexovaná a smí se zobrazit s úryvkem textu](https://developers.google.com/search/docs/appearance/ai-features). Zásady SEO podle Googlu platí dál. Nové strojově čitelné soubory, „AI textové soubory“ ani markdown nejsou potřeba, Google je nepoužívá. | Když vás najde Google, můžete se objevit i v AI odpovědi. Zvláštní úpravy pro AI nejsou. |
| ChatGPT | Pro vyhledávání slouží robot OAI-SearchBot. Weby, které ho zakážou, se [v odpovědích ChatGPT search nezobrazí](https://developers.openai.com/api/docs/bots). Robot GPTBot pro trénink modelů je samostatné nastavení. OpenAI výslovně píše, že [umístění není zaručené](https://help.openai.com/en/articles/9237897-searching-the-web-with-chatgpt). | Trénink modelů můžete zakázat a vyhledávání nechat povolené. To je rozumné výchozí nastavení pro firmu, která chce být vidět a nechce dávat obsah zadarmo. |
| Perplexity | PerplexityBot slouží k [zobrazení a prolinkování webů ve výsledcích](https://docs.perplexity.ai/guides/bots). Perplexity doporučuje ho v robots.txt povolit. | Když PerplexityBot zablokujete, z výsledků Perplexity vypadnete. Podle Perplexity se tento robot k tréninku modelů nepoužívá. |
| Seznam | AI sumarizace podle Seznamu většinou čerpají [ze tří až pěti zdrojů](https://blog.seznam.cz/2025/03/kdyz-se-vyhledavac-meni-v-odpovidac-jak-funguji-ai-sumarizace/) a zdroj vždy uvádějí. Web se dá z AI odpovědí [vyřadit](https://o-seznam.cz/napoveda/vyhledavani/seznambot/zakaz-tvorby-ai-odpovedi-z-vaseho-webu/) přes robots.txt nebo značku „nosnippet“. | Kdo se z AI odpovědí vyřadit nechce, nemusí nic dělat. Pozor jen na to, že „nosnippet“ vypne i běžný úryvek ve výsledcích. |

Google píše, že obsah není potřeba rozsekat na drobné kousky, aby mu AI rozuměla. Doporučuje naopak psát [jedinečný obsah od lidí, kteří tomu rozumí](https://developers.google.com/search/docs/appearance/ai-features), a ne obecné rady, které už jsou na stovce jiných webů.

## Co pomáhá: jasné odpovědi, struktura, doložená fakta a zmínky jinde

Část následujících bodů je v dokumentaci. Zbytek je naše úvaha a jako úvahu ho označujeme.

**Doložené:**

- **Robot vás musí vidět.** Stránku zablokovanou pro vyhledávače nebo AI roboty AI nepřečte, takže z ní odpověď nesestaví. O firmě pak může mluvit jen podle toho, co o vás píšou jinde. To je jediné tvrdé pravidlo, které platí u všech služeb výše.
- **Musíte být v indexu.** Google bere do AI funkcí jen stránky, které má zaindexované. Seznam ukazuje AI sumarizace přímo ve výsledcích svého vyhledávání.
- **Jedinečný obsah.** Google výslovně odlišuje odborný obsah od „komoditního“, který jen opakuje obecně známé věci.

**Naše úvaha, kterou žádný provozovatel takhle nepíše:**

- **Odpověď na otázku hned na začátku stránky.** Zákazník se ptá „kolik stojí…“, „jak dlouho trvá…“, „jaký je rozdíl mezi…“. Když má stránka odpověď v prvním odstavci, jde ji snadno převzít.
- **Fakta, která jinde nejsou.** Parametry výrobků, dodací lhůty, pro koho služba je a pro koho ne, ukázky z praxe. Obecné „jsme spolehlivý partner“ AI nemá z čeho citovat.
- **Zmínky na jiných webech.** Oborové katalogy, články, profil na mapách, recenze. AI sestavuje odpověď z víc zdrojů, takže pomáhá, když o vás píše víc než jen váš web. Přímé měření, kolik to přidá, nemáme.
- **Stejné údaje všude.** Název firmy, adresa, obor a kontakty mají na webu, v mapách a v katalozích sedět. Když se liší, AI neví, čemu věřit.

:::tip Z praxe
U webu výrobce sklolaminátových profilů v pěti jazycích měl Google v září v indexu 4 stránky. Po přestavbě webu a doplnění blogu o reálných použitích jich měl v listopadu v indexu 209. Co to udělalo s odpověďmi AI, změřené nemáme, proto to netvrdíme. Platí ale pravidlo výše: stránka, která v indexu není, do AI odpovědi Googlu nemůže. Ukázky najdete mezi [weby, které jsme postavili](/weby/).
:::

## Optimalizace pro AI vyhledávání a běžné SEO: co je stejné a co je nová nálepka

Když si odmyslíte nové zkratky (GEO, AEO, LLMO), zbyde seznam, který zná každý, kdo kdy řešil SEO. Rychlý web, který se dá procházet. Srozumitelné nadpisy. Jedna stránka na jedno téma. Text, který odpovídá na otázku, a ne jen opakuje klíčová slova. Aktuální informace.

Google to říká přímo: [zásady SEO platí i pro AI funkce](https://developers.google.com/search/docs/appearance/ai-features) a strukturovaná data se hodí jako součást běžného SEO, pro AI ale nutná nejsou.

Takže „web připravený na AI vyhledávání“ je hlavně dobře postavený web. Přidané jsou dvě věci: zkontrolovat, že nezakazujete AI vyhledávací roboty, a psát obsah tak, aby se z něj dala vytáhnout jasná odpověď. Kolik stojí web, který to splňuje od začátku, rozebíráme v článku [kolik stojí web](/blog/kolik-stoji-web/).

## Co nefunguje a co vám nikdo nemůže slíbit

:::pozor
- **Garance umístění v ChatGPT neexistuje.** OpenAI sám píše, že umístění zaručené není. Kdo vám ho prodává, prodává přání.
- **Speciální „AI soubory“ vás do odpovědí nedostanou.** Podle Googlu mu nové strojově čitelné soubory ani zvláštní značky pro AI nejsou potřeba, nepoužívá je. U jiných služeb jsme podobnou podporu v dokumentaci nenašli.
- **Plošné zakázání robotů.** Když ve snaze chránit obsah zablokujete všechny AI roboty, přestanete být zdrojem i pro AI vyhledávání. U OpenAI jde trénink zakázat zvlášť a vyhledávání nechat.
- **Masové generování článků.** Stovky obecných textů napsaných AI jsou přesně ten „komoditní“ obsah, který Google odlišuje od odborného.
- **Jednorázové pozorování.** Že vás ChatGPT jednou zmínil, nic neznamená. Odpovědi se liší podle formulace dotazu i podle člověka.
:::

## Jak poznat, jestli vás AI zmiňuje

U Googlu je to nejjednodušší. V Search Console je [report výkonu v generativní AI](https://support.google.com/webmasters/answer/16984139) s kliky a zobrazeními z Přehledů od AI a režimu AI. Google ho podle nápovědy zpřístupnil všem webům od 31. 8. 2026. Když má web v AI funkcích málo zobrazení, report se nemusí ukázat. V nastavení Search Console je také volba, jestli se web v AI funkcích Googlu [smí zobrazovat](https://support.google.com/webmasters/answer/16908024). Výchozí stav je povoleno, ale vyplatí se to jednou zkontrolovat.

U ostatních služeb se dá sledovat jen část. V analytice webu uvidíte návštěvy, které přišly z AI služeb, pokud člověk klikl na odkaz. Kolikrát vás AI zmínila bez kliknutí, nezjistíte.

Zbytek je ruční test. Sepište si 10 otázek, které vaši zákazníci opravdu kladou, a jednou za měsíc je položte ChatGPT a Googlu v režimu AI a podívejte se, co k nim ukazuje AI sumarizace Seznamu. Zapište si, jestli vás zmínili a kterou stránku citovali. Není to měření, ale ukáže vám, kde chybí obsah.

Takhle pravidelně sledujeme, jestli ChatGPT a režim AI v Googlu zmiňují e-shop, který jsme předělávali. Výsledky nezveřejňujeme jako důkaz čehokoli, slouží k rozhodnutí, co na web dopsat.

## Kontrolní seznam pro firemní web

Tohle projdete sami nebo se správcem webu. Většina bodů je stejná jako u běžného SEO.

:::kroky
1. Zkontrolujte v souboru robots.txt, že nezakazujete Googlebot, SeznamBot, OAI-SearchBot ani PerplexityBot. Trénink AI můžete zakázat zvlášť.
2. Ověřte v Search Console, kolik stránek má Google v indexu, a projděte ty, které tam nejsou.
3. Ověřte, že stránky nemají značku „nosnippet“ nebo „noindex“ tam, kde být nemají.
4. U každé služby nebo produktu napište v prvním odstavci, co to je, pro koho a v čem se lišíte.
5. Doplňte fakta, která jinde nejsou: parametry, lhůty, ukázky práce, odpovědi na časté otázky.
6. Zkontrolujte, že firma má stejné údaje na webu, v mapách a v oborových katalozích.
7. Jednou za měsíc se v Search Console podívejte do reportu výkonu v generativní AI.
:::

Body 1 až 3 a 7 jsou kontrola na hodinu. Body 4 až 6 jsou práce na týdny: někdo musí sepsat, co obchod říká zákazníkům po telefonu, a dostat to na web. A když Search Console ukáže, že Google zná jen zlomek stránek, které web má, nebývá to věc nastavení, ale toho, jak je web postavený. To už je na přestavbu, ne na odpoledne.

Pokud web spravuje externí dodavatel, patří tyhle body do běžné péče o web. Co všechno má správa webu obsahovat, popisujeme v článku [správa webu: co obnáší](/blog/sprava-webu-co-obnasi/).

## Co s tím udělat jako první

Nezačínejte novými zkratkami. Začněte tím, co se dá ověřit hned.

:::kroky
1. Z kontrolního seznamu udělejte dnes jen body 1 a 2: robots.txt a počet stránek v indexu. Zabere to čtvrt hodiny.
2. Sepište 10 otázek, které zákazníci kladou obchodu po telefonu, a u každé si poznačte, jestli na ni web odpovídá.
3. Položte těch 10 otázek ChatGPT a Googlu a zapište si, koho zmínili místo vás a ze které stránky čerpali. Z toho je vidět, jaký obsah vám chybí.
:::

Když chcete na webu odpovídat zákazníkům i mimo pracovní dobu, podívejte se na článek o [AI chatbotu na webu](/blog/ai-chatbot-na-web/). Pokud web potřebuje přestavět od základu, s přípravou na Google, Seznam i AI vyhledávání pomůžeme v rámci [tvorby webu](/tvorba-webu/).

## Časté otázky

### Jak se dostat do odpovědí ChatGPT?

Web musí být dostupný robotovi OAI-SearchBot, kterého OpenAI používá pro vyhledávání. Pak rozhoduje obsah: jasné odpovědi na otázky zákazníků a fakta, která jinde nejsou. OpenAI uvádí, že umístění v odpovědích není zaručené.

### Co je GEO optimalizace?

GEO (generative engine optimization) je název pro úpravy webu s cílem objevit se v odpovědích AI. Velká část doporučení je totožná s běžným SEO. Google ve své dokumentaci píše, že pro jeho AI funkce nejsou potřeba žádné zvláštní úpravy navíc.

### Potřebuji pro AI vyhledávání soubor llms.txt?

Pro Google ne. Ten píše, že nové „AI textové soubory“ ani zvláštní značky nepoužívá. U jiných AI služeb jsme jejich podporu v oficiální dokumentaci nenašli. Sami jsme ho na jeden e-shop dali, je to práce na chvíli a ničemu neškodí. Nepočítáme s ním ale jako s něčím, co rozhoduje, a jako samostatnou službu ho nekupujte.

### Jak zjistím, jestli mě Google ukazuje v AI přehledech?

V Search Console je report výkonu v generativní AI s kliky a zobrazeními z Přehledů od AI a režimu AI. Pokud má web málo zobrazení, report se nemusí ukázat.

### Mám AI robotům zakázat přístup na web?

Vyhledávacím ne. Když je zakážete všechny, nebudete ani v AI vyhledávání. Rozumný kompromis je povolit roboty pro vyhledávání a zakázat ty, které sbírají data pro trénink modelů, pokud vám to vadí.

Zaujalo vás, jak připravit váš web na Google, Seznam i AI vyhledávání? [Domluvte si telefonát](/kontakt/) a zjistěte, jak můžeme i vám pomoci šetřit čas a klidně spát.

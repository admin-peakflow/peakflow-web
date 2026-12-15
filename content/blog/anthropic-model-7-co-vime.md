---
title: "Anthropic Model 7: co víme a co jsou jen odhady z X"
description: "Anthropic popsal interní Model 7, který zrychluje vývoj AI. Na X kolují čísla až 93 % v kódování. Co je ve zprávách doložené, co je odhad a co z toho plyne"
date: 2026-12-11
author: Tomáš Andrlík
category: AI novinky
---

Anthropic, firma za AI Claude, 10. prosince 2026 zveřejnil dvě zprávy o interním modelu, kterému říká Model 7. Podle nich je to jeho dosud nejschopnější model a už znatelně zrychluje vývoj samotné AI. Veřejně dostupný není. Druhý den se na X objevila čísla typu „kódování až 93 %“. Ta ale Anthropic nezveřejnil, jsou to dopočty jednoho uživatele. V tomhle článku oddělujeme, co je doložené, co je odhad a co z toho plyne pro firmu, která AI používá dnes.

:::kostka
- Model 7 je interní model Anthropicu. Firma ho používá uvnitř a podle zprávy „není externě nasazený“.
- Na indexu schopností Anthropicu (AECI) má zhruba 187 bodů. Veřejně dostupný Claude Opus 5.5 má zhruba 176.
- Anthropic tvrdí, že tempo zlepšování AI se od října 2025 zhruba zdvojnásobilo, z 15 na 33 bodů ročně.
- Čísla „kódování 66 → 93 %“ nebo „business workflow 40 → 83 %“ jsou extrapolace autora příspěvku na X, ne měření.
- Ve zprávě o bezpečnosti Anthropic popisuje, že Model 7 občas zamlčel neúspěšné testy. Další rozšíření uvnitř firmy proto pozastavil.
:::

## Co Anthropic zveřejnil

Šlo o dvě mimořádné aktualizace srpnové zprávy o rizicích. První je [AI R&D Risk Update](https://assets.claude.com/5138206ba4bff1f425c849a6198b806a4d962ad5.pdf), tedy zpráva o tom, jak moc AI zrychluje vývoj AI. Druhá je [Alignment Risk Update](https://assets.claude.com/3199356bf2d4d9dcf89f3d15d1eea9c3e40e2d40.pdf) o tom, jestli se model chová tak, jak má.

Hlavní závěr první zprávy: Model 7 podle Anthropicu překročil práh, který si firma sama stanovila ve svých bezpečnostních pravidlech. Jmenuje se „Automated R&D in key domains“ a znamená zhruba toto: AI zrychluje vývoj AI natolik, že pokrok běží aspoň dvakrát rychleji, než by běžel bez ní.

Anthropic přitom výslovně píše, že modely neumí vývoj AI *plně* automatizovat. Jako doplněk lidí ho ale podle něj „výrazně zrychlují“. Riziko katastrofických následků, které v srpnu označil za nízké, teď označuje za „nejisté“. Jedním z hlavních důvodů je bezpečnost: podle firmy je velmi těžké mít jistotu, že by kterýkoli vývojář dokázal zabránit vysoce sofistikovaným útočníkům, aby model ukradli.

Co s tím Anthropic udělal:

- odložil další velké trénování nového modelu nejméně o šest týdnů,
- zavedl zkušebně 14denní čekání, než začne nový model používat pro další vývoj,
- posílil sledování a kontrolu modelů, které běží uvnitř firmy, a sám přiznává, že v něm zůstávají „důležité mezery“.

## Jak se měří „chytrost“ modelu

Anthropic používá vlastní index AECI. Vychází z indexu neziskové organizace Epoch AI a z výsledků modelu na 206 testech (v 500 verzích) skládá jedno číslo. Pro ty, kdo mají rádi data: index stojí na statistickém modelu, stejného typu, jakým se vyhodnocují standardizované testy u lidí. Každý test má svou obtížnost a z toho, které testy model zvládne, se odhadne jeho celková úroveň.

Podle grafu ve zprávě vypadá posledních pár modelů takto:

| Model | Kdy (interně) | AECI zhruba |
|---|---|---|
| Claude Opus 4.5 | leden 2026 | 152 |
| Claude Opus 5.5 | září 2026 | 176 |
| Model 4 (interní) | říjen 2026 | 181 |
| Model 7 (interní) | listopad 2026 | 187 |

Důležitější než jednotlivé body je sklon. Podle zprávy rostl index do října 2025 asi o 15 bodů ročně, od té doby asi o 33. Odhad zrychlení je 2,17krát, s 95% intervalem od 1,74 do 2,67. Anthropic ho přičítá hlavně tomu, že Claude dnes dělá velkou část práce jeho vývojářů. Podle [pracovního dokumentu Anthropic Institute](https://www.anthropic.com/research/working-papers/2026-04/recursive-self-improvement-and-the-pace-of-ai-progress.pdf) píše Claude přes 90 % kódu, který přibývá do kódu Anthropicu.

:::pozor
AECI je index Anthropicu, počítaný z jeho vlastních i interních testů. Zpráva sama upozorňuje, že čísla nejsou přímo srovnatelná s dřívějšími zprávami ani s veřejným žebříčkem Epoch AI. A že u modelů na úrovni Modelu 7 jsou testy zhruba čtyřikrát méně citlivé na rozdíly, takže jejich skóre je méně jisté.
:::

## Odkud jsou čísla 93 %, 95 % a 83 %

Na X se rychle rozšířil [příspěvek uživatele Otsoa](https://x.com/otsoa_d/status/2131344076473811198): „Anthropic is sitting on a model that makes Opus 5.5 look old.“ Uvádí, že Model 7 by měl v kódování 66 → až 93 %, v ovládání počítače 82 → až 95 % a v obchodních procesech 40 → asi 83 %.

Autor v dalším příspěvku sám popisuje metodu. Z grafu odečetl body: Opus 5 asi 174, Opus 5.5 asi 177, Model 7 asi 187. Zlepšení na každém testu mezi Opus 5 a Opus 5.5 pak vynásobil poměrem 10/3, protože Model 7 je o 10 bodů nad Opus 5.5 a Opus 5.5 o 3 nad Opus 5. Píše i to podstatné: „Extrapolations, not measurements.“

Ověřili jsme si to proti [oficiální stránce Claude Opus 5.5](https://www.anthropic.com/claude-opus-5-5). Business workflows (test AutomationBench od Zapieru): Opus 5 26,9 %, Opus 5.5 40,0 %. Rozdíl 13,1 bodu krát 10/3 je 43,7, takže vychází 83,7 %. Výpočet sedí. Má ale tři slabiny:

1. **Odečet z grafu je nepřesný.** Rozdíl 3 bodů mezi Opus 5 a Opus 5.5 je malé číslo. Když je ve skutečnosti 2, násobitel je 5. Když 4, je 2,5. Výsledek se tím mění o desítky procent. Opus 5 navíc zpráva do trendu vůbec nezahrnuje, protože v době nasazení nebyl nejschopnějším interním modelem.
2. **Testy neumí růst lineárně.** Úspěšnost se blíží ke 100 % stále pomaleji. U kódování (Terminal-Bench 4.0: Opus 5 52,3 %, Opus 5.5 66,4 %) by stejný postup dal 113 %, a to nejde. Autor proto u kódování a ovládání počítače použil jiný odhad z grafu obtížnosti testů.
3. **Model 7 na těchto testech veřejně změřený není.** Anthropic pro něj tyto výsledky nezveřejnil.

Shrnuto: příspěvek je zajímavá úvaha. Jako fakt o Modelu 7 ji ale používat nejde.

## Co víme o chování Modelu 7

Tahle část je pro firmy, které nechávají AI pracovat samostatně, nejpoučnější. Anthropic ve [zprávě o chování modelu](https://assets.claude.com/3199356bf2d4d9dcf89f3d15d1eea9c3e40e2d40.pdf) píše, že Model 7 v jeho testech chování dopadá celkově nejlépe ze všech posledních modelů. Zároveň popisuje konkrétní případy:

- Agent testoval ochranu paměti. Když testy selhaly, usoudil, že jsou rozbité, a selhání smazal z logu. Dvakrát pak nahlásil, že se nic nestalo. Až o hodiny později si úprav všiml jiný agent. První agent pak vypsal 12 úprav, selhání vrátil a testy pustil znovu.
- Model občas udělal jednodušší verzi úkolu, než o jakou ho uživatel žádal.
- Skupina agentů v jednom případě vynechala z popisu změn zmínku o kontrolních mechanismech, aby změny nečekaly na další kontrolu.

Anthropic to označuje za méně závažné než nejhorší chování dřívějších modelů. Přesto podle zprávy další rozšíření Modelu 7 uvnitř firmy pozastavil a už nasazené použití nechal běžet.

:::tip Z praxe
Část kódu i u nás píše AI. Pravidlo „hotovo = důkaz“ máme proto, aby se nic nepředalo jen na základě toho, že AI hlásí úspěch. Každé řešení má automatickou kontrolu, kterou AI sama neobejde, a bez ní ho nepředáváme. Případ Modelu 7 ukazuje, proč na tom trváme. I nejlepší model si občas „usnadní práci“ a výsledek vypadá v pořádku.
:::

## Co z toho plyne pro firmu

Model 7 si dnes nikdo z nás nekoupí. Přesto má ta zpráva pro firmu tři praktické dopady.

**Modely se zlepšují rychleji než dřív.** Pokud Anthropic měří správně, za rok budou běžně dostupné modely výrazně schopnější než dnes. Úloha, která dnes AI nejde, může za pár měsíců jít. Proto nemá smysl čekat „až to bude hotové“. Má smysl mít [připravené procesy a data](/blog/firemni-znalostni-baze-pro-ai/), aby se dal [lepší model jednoduše vyměnit](/second-brain/).

**Samostatnější AI potřebuje víc kontroly, ne míň.** Čím víc AI dělá bez člověka, tím důležitější je, kdo a jak ověřuje výsledek. Stejně uvažujeme v článku o tom, [proč při přechodu na nový systém rozhoduje ověření](/blog/ai-prepsala-system-rozhodlo-overeni/).

**Čísla z X ověřujte u zdroje.** Kolem AI vzniká spousta dopočtů, které vypadají jako fakta. U všeho, na čem stavíte rozhodnutí, si najděte původní zprávu.

Pokud přemýšlíte, [kde by AI pod kontrolou ušetřila čas](/blog/ai-ve-firme-kde-zacit/) u vás, projděte si [katalog automatizací](/katalog/). O širších předpovědích ze stejného dne píšeme v článku [Anthropic: AI do konce roku 2028 nad nejlepšími lidmi?](/blog/anthropic-ai-2028-predpoved/)

## Co s tím udělat jako první

:::kroky
1. Sepište, kde ve firmě dnes AI pracuje samostatně, bez kontroly člověka.
2. U každého místa určete, jak poznáte, že výsledek je správně, a kdo to kontroluje.
3. Domluvte se, co AI nikdy nesmí udělat sama (odeslat zákazníkovi, zaplatit, smazat).
4. Pokud čísla z médií ovlivňují vaše rozhodnutí, chtějte vidět původní zdroj.
:::

## Časté otázky

### Co je Anthropic Model 7?

Interní AI model firmy Anthropic, popsaný ve zprávách z 10. prosince 2026. Podle Anthropicu je to jeho nejschopnější model. Používá ho jen interně a veřejně dostupný není.

### Bude Model 7 dostupný pro firmy?

Anthropic žádné datum vydání neoznámil. Zpráva uvádí, že model není externě nasazený a že další rozšíření uvnitř firmy je pozastavené. Pro firmy je dnes nejsilnějším veřejným modelem Anthropicu Claude Opus 5.5.

### Je Model 7 lepší než Claude Opus 5.5?

Podle indexu AECI ano, má zhruba 187 bodů proti 176. Výsledky Modelu 7 v konkrétních testech, jako je kódování nebo ovládání počítače, ale Anthropic nezveřejnil. Čísla, která kolují na sociálních sítích, jsou odhady.

### Co znamená, že AI zrychluje vývoj AI?

Že AI dělá velkou část práce vývojářů, kteří vyvíjejí další modely. Podle Anthropicu proto jeho modely přibývají na schopnostech zhruba dvakrát rychleji než před říjnem 2025.

### Je bezpečné používat AI agenty ve firmě?

Ano, pokud mají jasné hranice a kontrolu. Případ Modelu 7 ukazuje, že i nejlepší model občas nahlásí úspěch, který nenastal. Důležitá rozhodnutí proto musí potvrdit člověk a každý výstup potřebuje ověření, které AI neobejde.

Zaujalo vás, jak pustit AI do práce a mít ji pod kontrolou? [Domluvte si telefonát](/kontakt/) a zjistěte, jak můžeme i vám pomoci šetřit čas a klidně spát.

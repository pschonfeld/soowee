# Mrkvový dort – nový recept

## Zadání

Mrkvový dort pro dortové formy IKEA VINTERROCKA (nerez, s odnímatelným okrajem) v obou prodávaných velikostech, ⌀ 22 cm a ⌀ 26 cm, s marcipánovými mrkvičkami navrch. Původní předloha není, recept je vlastní.

## Jak recept funguje s oběma formami

Recept je napsaný na formu ⌀ 22 cm (12 porcí). Forma ⌀ 26 cm má plochu 531 cm² proti 380 cm², tedy 1,4× větší. Nejbližší krok přepínače na stránce je 1½×, takže pro velkou formu stačí přepnout dávku: korpus vyjde jen o pár milimetrů vyšší, porcí bude 18 a mrkviček taky 18. Doba pečení se kvůli stejné výšce skoro nemění, tip v sekci pečení přidává 5 minut. Formy mají výšku 6 cm a těsto z jedné dávky v nich zabere cca 3,3 cm, s rezervou na vykynutí.

Jeden vysoký korpus rozkrojený na dva pláty je spolehlivější než dva tenké korpusy, protože dvě stejné formy nemáš. Horní plát jde dolů a spodní plát se otočí navrch, takže vršek dortu tvoří rovné dno korpusu a krém se roztírá skoro bez drobků.

## Rozhodnutí, která dělají výsledek

- **Olej místo másla v těstě.** Olejový korpus zůstává vláčný i z lednice, kde dort se smetanovým sýrem stejně musí být. Máslový by v chladu ztvrdl.
- **Jemně nastrouhaná mrkev, nevymačkaná.** Rozpustí se v těstě a nese vlhkost. Hrubé nudličky zůstávají tuhé.
- **Opražené ořechy.** 8–10 minut v předehřívající se troubě, takže to nestojí čas navíc a chuť je výrazně hlubší.
- **Kontrola teplotou.** 96–98 °C uprostřed. Vysoký korpus bývá navrchu hotový dřív než uvnitř a špejle sama u vlhkého mrkvového těsta klame.
- **Krém: máslo a cukr nejdřív, studený sýr nakonec a jen krátce.** Nejčastější chyba je přešlehaný nebo teplý smetanový sýr, krém pak steče. Cukru je méně než v typických receptech (120 g na 300 g sýra) a pomerančová kůra ho zjasní.
- **Mrkvičky až před podáváním.** Marcipán v lednici vlhne a barvivo může pouštět do krému.

## Na co dát pozor

- Smetanový sýr kupuj plnotučný (typ Philadelphia Original). Nízkotučné verze a měkké tvarohové sýry jsou na krém příliš řídké.
- Marcipán obsahuje mandle, proto jsou v alergenech skořápkové plody i bez vlašských ořechů.
- Počítej s časem: cca 50 minut práce, 4 h 10 min celkem kvůli pečení a chladnutí, a k tomu nejméně 2 hodiny v lednici. Korpus jde upéct den nebo dva dopředu.

## Formát a validace

- Oba soubory (`mrkvovy-dort.cs.md`, `mrkvovy-dort.en.md`) jsou ve formátu webu podle `docs/recipe-model.md`.
- Ověřeno buildem s dočasnou zástupnou fotkou: oba jazyky projdou kontrolou schématu, zmínek surovin, součtů množství i shody jazyků. Stránka ukazuje „4 h 10 min přípravy: 52 min práce a 3 h 18 min pečení a chladnutí, k tomu nejméně 2 h v lednici“. Unit testy prošly (130/130).
- **Než recept půjde na web**, potřebuje skutečnou fotku v `src/assets/recipes/` a vyplněné `image`, `imageAlt` a `imageCredit`. Pak oba soubory přesunout do `src/content/recipes/cs/` a `en/` a anglický překlad projít.

## Zdroje

Rozměry forem: listing IKEA VINTERROCKA (⌀ 22 cm, výška 6 cm, 2 l; ⌀ 26 cm, 3 l). Recept z vlastních znalostí, bez další rešerše.

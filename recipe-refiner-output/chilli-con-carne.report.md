# Chilli con carne – nový recept

## Zadání

Autentická, „pro home“ verze chilli con carne. Doma se vaří podle receptu z iprima Fresh (chilli s čokoládou, rýží a kukuřičnými tortillami), bez kukuřice, s rýží a zakysanou smetanou. Původní texaský recept zatím neznáte.

Stránku iprima.cz se z tohoto prostředí načíst nepodařilo (doména není v povolené síti), takže návrh se s vaším receptem neporovnává řádek po řádku. Vychází z toho, jak česká verze obvykle vypadá: mleté hovězí, fazole, rajčata, mleté chilli a kousek čokolády.

## Co je na texaském chilli jinak

Texaské chilli („bowl of red“) je v podstatě hovězí dušené v omáčce ze sušených papriček. Fazole ani rajčatová omáčka do něj nepatří a to je největší rozdíl proti české verzi. Recept proto stojí na čtyřech změnách.

**Kostky hovězí plece místo mletého masa.** Plec má dost kolagenu a prorostlého tuku, takže se za 2,5–3 hodiny rozpadá a omáčku zahustí. Mleté maso by se za tu dobu vyvařilo do suché drti.

**Omáčka ze sušených papriček místo mletého chilli.** Ancho dává sladkou, rozinkovou chuť, guajillo jasnější ovocnou kyselost, chipotle kouř a pálivost. Papričky se krátce opečou nasucho, namočí ve vývaru a rozmixují. Tohle je ta „hloubka“, kterou mleté chilli z pytlíku nedá. Výsledek je spíš středně pálivý; ostřejší chilli udělá třetí paprička chipotle.

**Masa harina na konci.** Kukuřičná mouka z nixtamalizované kukuřice omáčku zahustí a dodá jí jemnou chuť tortilly. V Texasu je to standard.

**Čokoláda zůstala.** Do přísně texaské verze nepatří, ale 20 g hořké čokolády zakulatí hořkost papriček a odpovídá tomu, na co jste zvyklí. Kdo chce puristickou verzi, prostě ji vynechá.

Rýže a zakysaná smetana jsou v receptu tak, jak je jíte. Fazole a rajčata jsou v Obměnách s přesným množstvím, kdyby se vám bez nich stýskalo.

## Kde sehnat suroviny

Sušené papričky ancho a guajillo, chipotle v adobu i masa harina mají české e-shopy s mexickými potravinami a větší supermarkety. Pokud je neseženete, Obměny uvádějí náhrady (mleté chilli ancho, uzená paprika, jemná kukuřičná mouka), chuť ale bude plošší.

## Časy

Stránka ukazuje „3 h 45 min celkem: 1 h 5 min práce a 2 h 40 min dušení“. Rýže se vaří souběžně, když se chilli dusí bez víka, proto její minuty nejsou v součtu. Chilli je druhý den lepší, takže se vyplatí uvařit ho den předem.

## Formát a validace

Oba soubory (`chilli-con-carne.cs.md`, `chilli-con-carne.en.md`) jsou ve formátu webu podle `docs/recipe-model.md`. Ověřeno buildem s dočasnou zástupnou fotkou: oba jazyky projdou kontrolou schématu, zmínek surovin, součtů množství i shody jazyků. Zástupné soubory jsem po buildu zase smazal.

Než recept půjde na web, potřebuje fotku v `src/assets/recipes/` s vyplněným `image`, `imageAlt` a případně `imageCredit`. Pak oba soubory přesunout do `src/content/recipes/cs/` a `en/`, doplnit recept do testů jako u mrkvového dortu a anglický překlad projít.

## Zdroje

Texaský postup (sušené papričky ancho a guajillo, hovězí plec, masa harina na konci, bez fazolí a rajčat) se shoduje napříč recepty z Texas Monthly, Chili Pepper Madness a The Forked Spoon, které jsem viděl jen ve výsledcích vyhledávání:

- https://www.texasmonthly.com/recipe/chili-no-beans/
- https://www.chilipeppermadness.com/recipes/texas-chili
- https://theforkedspoon.com/texas-chili-recipe/

Množství a časy jsou z vlastních znalostí.

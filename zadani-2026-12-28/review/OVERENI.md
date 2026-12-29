# Výsledek ověření

Poslední kompletní běh `npm.cmd test`: **15 scénářů prošlo, 0 selhalo, 0 přeskočeno** (1,9 minuty). Běh 29. 12. 2026 po doplnění všech čtyř hlavních videí a všech fotografií tréninkové galerie.

Po závěrečném doplnění přesného znění tří konzultačních vět a nadpisu čtyř kroků prošlo také všech **6 dotčených kontrol** (1,1 minuty): všechny routy a rozlišení, fotografie, videa, kontextové odkazy, původní typografie a původní struktury stránek. Následně bylo obnoveno osm dotčených snímků se šesti načtenými řezy původního písma.

- 28 rout na 1440/1280/768/390/360 px: jedno H1, žádné interní značky copy, všechny vložené obrázky dekódovatelné a bez vodorovného přetékání.
- Původní tři CSS bajtově shodné s GitHub základem. Vypočtená typografie, tlačítka, testové karty a newsletter odpovídají původní verzi na desktopu i mobilu. Stávající podstránky mají zachované původní sloupce a komponenty; zdroje fotografií odpovídají mapě zadání.
- Navigace v sedmi položkách, mobil, klávesnice, historie, 9 bloků homepage a A/B s pouze odlišnou fotografií.
- Konzultace: e-mail bez telefonu, telefon bez e-mailu, neplatné a chybějící údaje, dvojklik, téma a UTM. Trénink a newsletter oddělené. Žádné POST požadavky ani ukládání testovacích dat.
- Šest referencí, filtry, původní AUTOGARD a osm skutečných testových cílů. Lokální odkazy a kotvy se načtou bez 404.
- Fotografie na předepsaných stránkách mají správná ID a manifestové velikosti, PNG deriváty zachovávají alfa kanál.
- Všechna čtyři videa: délka odpovídá zdroji, rozlišení 1280 px, přehrávání i přetočení ke konci, načtení českého VTT, zavření a návrat fokusu. Server vrací správné video/mp4 a 206/416 pro rozsahy bajtů. Neexistující video ukáže srozumitelnou chybu.
- Načítání na zpomaleném mobilním připojení (150 ms, 180 KiB/s); úvod a CTA zůstávají použitelné. Žádný MP4 požadavek před kliknutím.

Srovnávací automatické testy blokují externí Google Fonts pro obě porovnávané verze stejně. Samostatné finální snímky v `screenshots/` pořizuje skutečný místní náhled s načteným původním písmem; 58 souborů pokrývá obě hero varianty i každou routu na desktopu a mobilu.

Ověření se týká testovací implementace. Nezahrnuje produkční odeslání, skutečné doručení e-mailu, odbornou/jazykovou kontrolu titulků, souhlasy k médiím ani potvrzení termínů a obchodních podmínek. Tyto body zůstávají uvedené v kontrolním seznamu.

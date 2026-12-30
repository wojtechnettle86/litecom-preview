# Zapracování připomínek k v01

Zdroj: uživatelem dodaný dokument Web litecom-pripominky-k-v01.docx. Zapracování a aktualizaci stejného testovacího odkazu uživatel výslovně schválil v chatu. Tyto připomínky nahrazují předchozí požadavky v dotčených částech vzhledu a skladby stránek.

## Celý web

- [x] Texty tlačítek velkými písmeny, odstraněné šipky z konverzních tlačítek.
- [x] Hlavní konzultační CTA se žlutým pozadím a viditelným okrajem; ostatní tlačítka bez viditelného okraje.
- [x] Menu s logem zůstává při posunu nahoře; výška hlavičky se respektuje u kotev.
- [x] V rozbaleném menu je otevřené podmenu aktuální oblasti.
- [x] Dostupné tlačítko Nahoru; ovládání klávesnicí a návrat fokusu na logo.
- [x] Animace sedmi hlavních nadpisů HP při příchodu do záběru. Při omezení pohybu jsou nadpisy rovnou viditelné.

## Homepage

- [x] Tučně „zlepšit řízení firmy“ v podnadpisu hero.
- [x] Zrušený datový dovětek pod čísly.
- [x] Čtyři problémové karty bez čísel a šipek, s odpovídajícími dodanými fotografiemi.
- [x] Tlačítko S čím vám pomůžeme žluté, s okrajem a uprostřed.
- [x] Video Jak pracujeme přes celou šířku levého sloupce; tlačítko pod sekcí uprostřed, žluté s okrajem.
- [x] U HP referencí odstraněné malé řádky firma/osoba, tlačítka uprostřed pod obrazovou plochou.
- [x] Konzultační sekce: nadpis uprostřed, na desktopu jeden řádek, velké video, podklad z hero fotografie s modrým překryvem, hlavní CTA pod videem.
- [x] Pepův blok zachovaný.
- [x] Obrázky ve třech kartách testů, tlačítko Všechny testy uprostřed.
- [x] Závěrečný kontaktní blok zachovaný, sjednocený vzhled tlačítka.

## S čím pomáháme

- [x] Drobečková navigace používá název z menu.
- [x] Čtyři obrázkové karty bez čísel a šipek, zarovnané akce.
- [x] Odstraněná nadbytečná samostatná velká fotografie.

## Čtyři hlavní oblasti

- [x] Úvodní popis přes dostupnou šířku, CTA až pod prvním blokem s fotografií a textem, uprostřed stránky.
- [x] Zachovaný metodický blok každé služby.
- [x] Odstraněné opakující se původní reference a mezilehlé konzultační výzvy vyjmenované v dokumentu.
- [x] Jedna případová sekce „Jak může změna vypadat v praxi.“ se zadaným shrnutím.
- [x] Autentický obraz případu vlevo, tlačítko Přečíst příběh a příslušné testy vpravo.
- [x] Řízení: Martin Práchynský a Velký test firmy.
- [x] Vedení: Robert Filiczký a Komunikační test; zachovaný tematický odkaz na komunikační trénink.
- [x] Obchod: Pavel Pinter/TANKER, Prodejní test a Test finančních schopností.
- [x] Rozvoj: Jiří Kaván; zachovaný odkaz na samostatné předávání firmy.
- [x] Před newsletterem tři zbývající oblasti, aktuální oblast vynechaná.

## Média a ověření

Pavel Pinter: skutečný obraz vozidla TANKER připojený k [jeho případové studii](https://www.litecom.cz/cs/case-study/10626-pavel-pinter), nikoli domnělý portrét. Robert Filiczký: skutečný obraz připojený k [jeho případové studii](https://www.litecom.cz/cs/case-study/9135-robert-filiczky). Přesné zdroje, rozměry a webové soubory jsou v reference-photo-sources.json. Ostatní přiřazení médií zůstává z dodaných podkladů.

Automatické scénáře pro tyto změny jsou v tests/review-v01.spec.cjs. Výsledek dokončených běhů a rozsah kontroly jsou v OVERENI.md. Formuláře zůstávají výslovně testovací; termíny, podmínky, mediální práva a produkční integrace nadále vyžadují původně uvedené potvrzení.

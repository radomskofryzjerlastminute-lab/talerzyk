# Talerzyk 2.7

Licznik kalorii ze zdjęcia posiłku, wydzielony z aplikacji „Nawyki i Talerz” jako osobna, publiczna aplikacja.
Adres: **https://talerzyk.radomskolastminute.pl/**

## Co jest w środku
- 🍽️ kalorie, białko, węglowodany i tłuszcz ze zdjęcia, z głosu albo wpisane ręcznie (AI: Gemini lub Claude);
- 💧 płyny, 👟 kroki, 🏋️ trening, ⚖️ waga z trendem, 🌙 przerwa nocna, 🥦 jakość jedzenia, historia;
- 📤 nowa zakładka **Poleć**: Udostępnij, Facebook, Messenger, WhatsApp, kopiuj link, kod QR, ☕ Postaw kawę, odnośniki do „Kiedy wywóz?” i „Wydarzeń”;
- 👋 powitanie dla nowych osób (np. z Facebooka) i opis prywatności;
- podgląd linku na Facebooku (grafika `og-grafika.png`, tytuł i opis);
- instalacja na telefonie (PWA), działanie offline, skróty z ikony „Dodaj posiłek” i „Dodaj wodę”.

Względem Talerza z Nawyków: usunięte powiązania z Nawykami, cel przerwy nocnej ustawia się teraz w Profilu, import przyjmuje też kopię z aplikacji „Nawyki i Talerz”.

## Nowości w 2.7: czytelniejsze okno posiłku i nowy film
- W oknie „Nowy posiłek” lista **🧾 Twój posiłek** (rozpoznane produkty, gramy, kcal, „Zakończ posiłek”) jest teraz **zaraz pod kafelkami „Z AI”**, nad sekcją „Bez AI”. Wcześniej leżała pod wszystkimi kategoriami kasy samoobsługowej i trudno ją było znaleźć.
- Zmiana dotyczy tylko kolejności w `app.html` (blok `#result`), bez zmian w zapisie danych.
- Nowy film na stronie startowej (`film.mp4`, 720×1280, ok. 5 MB); adres z `?v=2.7`, żeby przeglądarki pobrały nową wersję.

## Nowości w 2.5: witaminy i kolorowy talerz
- W zakładce **Historia** są dwie nowe karty.
- **🥕 Witaminy i minerały – 7 dni**:
  - pokazuje średnią z poprzednich dni (bez dzisiaj, bo dzień jeszcze trwa) dla błonnika, witaminy C, wapnia, żelaza i witaminy B12;
  - ocenia kolorem: dobrze (≥ 80% normy), średnio (50–80%), za mało (< 50%);
  - normy zależą od płci i wieku z profilu (polskie normy żywienia);
  - podpowiada produkty dla składnika, którego było najmniej;
  - ma osobną ramkę o witaminie D: liczba porcji ryb w tygodniu, a od września do kwietnia informację o suplementacji.
- **🌈 Kolorowy talerz – 7 dni**:
  - liczy, w ile dni pojawiły się warzywa i owoce w kolorach: zielone, czerwone/fioletowe, pomarańczowe/żółte, białe oraz strączki;
  - pokazuje, ile różnych roślin było w tygodniu, i podpowiada brakujący kolor.
- Wartości są w nowym pliku **`skladniki.js`**, na 100 g, dla wszystkich 210 produktów: `[błonnik, wit. C, wapń, żelazo, B12, kolor]`.
  - Pozycje z AI są dopasowywane do listy po nazwie.
  - Karta pokazuje, jaki procent kalorii udało się dopasować.
  - Dodajesz produkt do `produkty.js`? Dopisz też wiersz w `skladniki.js`.
- Strona startowa: kafelek 6 „Witaminy i kolorowy talerz”, nowe pytanie w FAQ.

## Nowości w 2.0: strona startowa
- `index.html` to teraz **strona tytułowa**:
  - film z okładką;
  - 6 kafelków „Jak to działa” ze zdjęciami;
  - przykładowy dzień (3 zrzuty z aplikacji);
  - korzyści;
  - uwaga o limitach darmowego AI;
  - 13 pytań i odpowiedzi;
  - kawa z kodem QR;
  - regulamin i polityka prywatności;
  - inne aplikacje.
- Sama aplikacja jest teraz w **`app.html`**. Kto już ma profil albo otwiera Talerzyk z ikony na telefonie, trafia od razu do aplikacji. Stronę startową zawsze zobaczysz pod adresem `/?o`. W aplikacji, w zakładce Poleć → Prywatność, są do niej linki.
- Nowe pliki:
  - `film.mp4` (54 s, ok. 4 MB);
  - `okladka.jpg`;
  - zdjęcia kafelków (`zdjecie.webp`, `lista.webp`, `woda.webp`, `restauracja.webp`, `znajomi.webp`, `talerz.webp`), zrzuty ekranu (`ekran-*.webp`) i `kawa-qr.png` do buycoffee.to/radomskolastminute – wszystko w głównym folderze, bez podfolderów.
- `manifest.webmanifest`: start z `app.html`.

## Nowości w 1.3: kasa samoobsługowa
- Okno „Nowy posiłek” ma dwie części:
  - **🤖 Z AI**: zdjęcie, mowa i opis słowami. Bez klucza zdjęcia nie działają, a opis i mowa liczą się z listy produktów.
  - **🛒 Bez AI**: wybór jak w kasie w dyskoncie, wyszukiwarka i wpisywanie ręczne.
- Kasa: 15 kategorii z dużymi ikonami (pieczywo, warzywa, owoce, mięso, wędliny, ryby, nabiał, dania obiadowe, zupy, fast food, słodycze, przekąski, napoje…). Po dotknięciu kategorii widać kafelki produktów z kaloriami porcji.
- Dotknięcie produktu dodaje porcję, a każde kolejne dokłada sztukę lub porcję. Na kafelku pojawia się „✓ 240 g”, a na dole okna czarny pasek z liczbą pozycji i sumą kalorii, który przewija do „Zapisz”.
- Grupę i ikonę produktu ustawisz w `produkty.js` (dwa ostatnie pola wiersza); lista kategorii jest w `window.GRUPY` na początku pliku.

## Nowości w 1.1
- **Liczenie bez klucza AI**: wbudowana lista ponad 200 polskich produktów i dań (`produkty.js`).
  - Wpisz albo powiedz, co jesz, np. „2 jajka, kromka chleba z masłem, kawa z mlekiem” lub „schabowy, ziemniaki i mizeria”, i dotknij ➜. Talerzyk sam rozpozna produkty i ilości (sztuki, kromki, łyżki, szklanki, gramy, „pół”, „duży”).
  - 🔎 Wyszukiwarka w oknie posiłku: wpisz „jogurt” i dotknij produktu, a doda się typowa porcja. Gramy można poprawić.
  - Z kluczem AI opis liczy Gemini. Gdy AI nie odpowie, Talerzyk sam policzy z listy.
- **🔑 Przewodnik „darmowy klucz w 2 minuty”**: 4 kroki z przyciskiem do Google AI Studio i przyciskiem „📋 Wklej klucz i sprawdź”. Otwiera się z powitania, z Profilu i z okna posiłku po zrobieniu zdjęcia bez klucza.
- Wartości na liście są typowe (na 100 g) i szacunkowe. Listę możesz rozszerzać w `produkty.js` – jeden wiersz na produkt, opis formatu jest na początku pliku.

## Uruchomienie (GitHub Pages + subdomena, tak jak smieci i wydarzenia)
1. Na tym samym koncie GitHub, na którym są `smieci` i `wydarzenia`, utwórz repozytorium `talerzyk` (Public).
2. Wgraj **wszystkie pliki z tego folderu** do głównego folderu repozytorium (razem z plikiem `CNAME`).
3. Settings → Pages → Source: „Deploy from a branch”, gałąź `main`, folder `/ (root)` → Save.
4. U operatora domeny `radomskolastminute.pl` dodaj rekord DNS – taki sam jak dla `smieci`:
   - typ **CNAME**, nazwa **talerzyk**, wartość **NAZWA-KONTA.github.io** (nazwa Twojego konta GitHub).
5. Po kilku-kilkunastu minutach: Settings → Pages → Custom domain powinno pokazać `talerzyk.radomskolastminute.pl` → zaznacz **Enforce HTTPS**.

Jeśli wolisz inny adres (np. `kalorie.radomskolastminute.pl`), zmień go w pliku `CNAME`, w `index.html` i `app.html` (szukaj `talerzyk.radomskolastminute.pl` – 4 miejsca: znaczniki og i `SHARE_URL`), w `robots.txt`, `sitemap.xml` i wygeneruj nowy `qr.png`.

## Facebook
1. Po uruchomieniu wklej adres w **Sharing Debugger**: https://developers.facebook.com/tools/debug/ → „Scrape Again”. Facebook pobierze grafikę i opis.
2. Do posta dołącz grafikę `post-facebook-1080.png` (jest obok paczki) albo po prostu wklej link – podgląd zrobi się sam.
3. Przykładowy post:

> 🍽️ **Talerzyk** – zrób zdjęcie talerza, a kalorie policzą się same.
> Do tego woda, kroki, waga i dzienny limit na odchudzanie. Za darmo, bez konta i bez reklam – wszystko zostaje w Twoim telefonie.
> 👉 talerzyk.radomskolastminute.pl
> Działa w przeglądarce, a jednym dotknięciem dodasz go do ekranu telefonu jak zwykłą aplikację.

Uwaga: osoby otwierające link w aplikacji Facebook widzą go w przeglądarce Facebooka. Talerzyk pokazuje im wtedy w Profilu przycisk „Otwórz w Chrome”, bo zainstalować aplikację da się tylko w Chrome lub Safari.

## Klucz AI
Liczenie ze zdjęć wymaga klucza AI, który każdy wkleja u siebie (Profil → 📸 Rozpoznawanie zdjęć). Darmowy klucz Gemini zakłada się w 2 minuty kontem Google. Bez klucza można wpisywać posiłki ręcznie. Klucze zostają w telefonie użytkownika – nigdy nie wpisuj klucza do plików w repozytorium.

## Twoje własne dane z „Nawyki i Talerz”
Nowy adres to osobna pamięć przeglądarki, więc dane nie przejdą same. Przenosisz je tak:
1. W starej aplikacji: Więcej → Kopie i dane → **📦 Pełna kopia ze zdjęciami** (albo w zakładce Jedzenie → Profil → Zapisz kopię).
2. W Talerzyku: Profil → 💾 Kopia danych → **⬆️ Wczytaj** i wybierz ten plik.
Przejdą profil, wszystkie dni z posiłkami i napojami, waga, ulubione, zdjęcia posiłków, wygląd i cel postu. Klucz AI wklej ponownie.

Dodatkowy zysk: Talerzyk ma teraz własne ok. 5 MB pamięci przeglądarki, niedzielone z innymi aplikacjami.

## Aktualizacje – same, od razu
- Numer wersji na serwerze jest w pliku **`version.json`**, np. `{"v":"1.2","note":"…"}`.
- Talerzyk sprawdza go przy uruchomieniu, przy każdym powrocie do aplikacji i co 5 minut. Gdy jest nowszy, aplikacja **od razu się przeładowuje** i pokazuje „✨ Zaktualizowano do wersji …” z krótkim opisem zmian.
- Gdy akurat coś wpisujesz albo masz otwarte okno posiłku, nic nie zginie. Pojawi się pasek „✨ Nowa wersja jest gotowa – Odśwież”, a aktualizacja wczyta się sama po zamknięciu okna.
- Profil → stopka: „🔄 Sprawdź aktualizację” wymusza sprawdzenie od razu.
- Po wgraniu plików na GitHuba nowa wersja trafia do telefonów zwykle w ciągu 1–10 minut, bo tyle GitHub Pages czasem trzyma starą kopię.

Każda paczka ode mnie ma już ustawiony nowy numer w 4 miejscach: `version.json`, `APP_VERSION` w `index.html`, `?v=` przy skryptach w `index.html` i `VERSION` w `sw.js`. **Wgrywaj zawsze wszystkie pliki z paczki.**

## Historia wersji
- **2.6** – strona startowa: poprawione rozciągnięte zdjęcia, nowe czyste zrzuty i pasek 5 ekranów w ramkach telefonu (bilans, posiłki, płyny, witaminy, kolorowy talerz) ze strzałkami
- **2.7** – lista posiłku zaraz pod „Z AI” (nad „Bez AI”), nowy film na stronie startowej
- **2.5** – witaminy i minerały (błonnik, C, wapń, żelazo, B12, podpowiedź o witaminie D) oraz kolorowy talerz w Historii; nowy plik `skladniki.js`
- **2.4** – zdjęcia strony startowej przeniesione z folderu `img/` do głównego folderu (łatwiejsze wgrywanie na GitHuba – bez podfolderów)
- **2.3** – przejście z aplikacji na stronę startową: dotknięcie logo „Talerzyk.” w nagłówku albo kafelek „O Talerzyku” w zakładce Poleć; na stronie startowej przycisk „Wróć do aplikacji”
- **2.2** – nowy film na stronie startowej (z muzyką)
- **2.1** – adres kontaktowy kontakt@radomskolastminute.pl w regulaminie, polityce prywatności, pytaniach, stopce i aplikacji
- **2.0** – strona startowa z filmem, kafelkami, pytaniami, kawą, regulaminem i polityką prywatności; aplikacja przeniesiona do `app.html`
- **1.9** – lista posiłków: pełne nazwy (do 2 linii), makro w jednej linii, posiłki bez zdjęcia mają ikonę głównego produktu
- **1.8** – nowe ikony produktów zgodne z nazwami: ok. 120 własnych rysunków (`ikony.js`) – osobna miska dla każdej zupy i kaszy, kubki jogurtów, kartony mleka, schabowy, pierogi, gołąbek, rzodkiewka, buraki, borówki, maliny, śliwki, wędliny, ryby, napoje i dodatki; emoji zostały tam, gdzie pasowały (jabłko, banan, pomidor, hamburger…). Wszystkie ikony działają też na Windows 10 i starszych telefonach.
- **1.7** – w karcie Płyny lista „🥤 Napoje dzisiaj”: każdy napój z nazwą, godziną, ml i kcal oraz ✕ do usunięcia (z potwierdzeniem „Usuń?”); w Posiłkach wiersz „Napoje” prowadzi do tej listy; napoje z posiłku zachowują swoją nazwę.
- **1.6** – napoje dodane w oknie posiłku (z kasy, z opisu i ze zdjęcia AI) trafiają do karty Płyny i na wykres; kalorie napojów liczą się raz. Kawa, tak jak alkohol, jest widoczna w Płynach, ale nie liczy się do celu wody ani do wykresu nawodnienia.
- **1.5** – pod listą produktów przycisk „➕ Dodaj kolejny produkt do posiłku” (wraca do wyboru produktów); ikony, które na Windows 10 i starszych telefonach wyświetlały się jako prostokąty (tortilla, fasola, groszek, borówki, papryka, oliwa, buraki, woda gazowana), zamienione na obsługiwane.
- **1.4** – „🧾 Twój posiłek” jak paragon (ikona, nazwa, gramy); na dole przyciski „➕ Dodaj kolejny produkt” i „✓ Zakończ posiłek”; usunięty niejasny „＋ Składnik”; „Własny produkt – przepisz z etykiety” z opisem, co wpisać.
- **1.3** – okno posiłku w dwóch częściach: „Z AI” i „Bez AI”; wybór jak w kasie samoobsługowej (15 kategorii z ikonami → kafelki produktów, kolejne dotknięcie dokłada porcję, pasek z sumą na dole).
- **1.2** – aplikacja aktualizuje się sama, numer wersji w `version.json`, przycisk „Sprawdź aktualizację”.
- **1.1** – liczenie kalorii bez klucza (lista ponad 200 produktów, wyszukiwarka, opis słowami), przewodnik „darmowy klucz w 2 minuty”.
- **1.0** – pierwsza wersja Talerzyka: osobna aplikacja na talerzyk.radomskolastminute.pl, zakładka Poleć, podgląd na Facebooku.

## Pliki
- `index.html` – cała aplikacja;
- `produkty.js` – lista produktów i dań do liczenia bez AI;
- `ikony.js` – własne ikony produktów (rysunki SVG);
- `pamiec.js` – zdjęcia posiłków w IndexedDB;
- `sw.js` – działanie offline;
- `version.json` – numer aktualnej wersji (z niego aplikacja wie, że trzeba się zaktualizować);
- `manifest.webmanifest`, `icon-*.png`, `apple-touch-icon.png`, `favicon.svg` – instalacja i ikony;
- `og-grafika.png` – podgląd linku na Facebooku; `qr.png` – kod QR w zakładce Poleć;
- `CNAME` – adres talerzyk.radomskolastminute.pl dla GitHub Pages; `robots.txt`, `sitemap.xml`.

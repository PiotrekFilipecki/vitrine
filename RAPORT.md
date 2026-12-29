# VITRINE · Wishlista

29.12.2026 · `feat/wishlist-return` · do oceny Piotrka, bez publikacji.

W demie HTML i Next.js otwórz `#wishlist` i wybierz **Return in a week**. Zobaczysz trzy przykładowe premiery.
Zapisz Court sneaker, żeby utrwalić termin premiery. Po powrocie szkło odsłoni różnicę od poprzedniej wizyty.
Suwak i przykładowe produkty nie zmieniają zapisanej historii.

- Zapis lokalny w przeglądarce, wspólny dla kart tej samej domeny i portu. Bez synchronizacji między urządzeniami.
- Zablokowany localStorage ogranicza zapis do bieżącej strony. Komunikat pojawia się w oknie.
- Zmiana dotyczy katalogu demonstracyjnego. Motyw Shopify, Storefront API i paczki npm pozostają bez zmian.
- Brak nowych usług, zależności i stałych kosztów. Przy otwarciu lista przygotowuje obrazy trzech etapów szkła. Sam suwak zmienia krycie.
- Przybliżenie między etapami może wyglądać nieco inaczej niż płynna interpolacja parametrów w karcie produktu.

## Kontrola

Build, typecheck, lint i 85 testów jednostkowych przeszły. Po poprawkach przeszło 16 testów wishlisty i 30 dotychczasowych przypadków demo w Chromium i WebKit.
Przy pierwszym uruchomieniu dwa testy wymagały powtórki. Serwer Python przerwał pobieranie zdjęć, a WebKit zgłosił anulowany prefetch przy natychmiastowym przeładowaniu. Powtórki na serwerze Node i po oczekiwaniu na zakończenie pobierania zachowują wszystkie asercje.
Niesprawdzone na fizycznym telefonie, w Firefoksie i z VoiceOver. Build zgłasza istniejące ostrzeżenie tsup o pominięciu importu typów JSX.

| Skill                       | Zastosowanie                    | Wynik                                                                                                                                                                                             |
| --------------------------- | ------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| taste-guardrail             | Lock i Exit Check z KIERUNEK-v2 | Papier, tusz i zdjęcia z repo. Jedyny efekt to szkło.                                                                                                                                             |
| piotrek-frontend-design     | Układ                           | Pojedynczy but obok dużej daty, na telefonie zdjęcie pod suwakiem.                                                                                                                                |
| copywriter-pl               | Angielskie akcje                | Osobne opisy dla podglądu i zapisanych produktów.                                                                                                                                                 |
| design-motion:motion-design | Powrót                          | Łagodne przejście między ujęciami. Suwak przerywa ruch, reduced motion pomija animację.                                                                                                           |
| a11y-gate                   | Osiem bramek                    | Kontrast 15,62 i 6,51 do 1. Klawiatura, fokus, semantyka, etykiety, obrazy, reduced motion i komunikaty sprawdzone w kodzie i testach. axe bez naruszeń przy 320, 390 i 1440 px w oknie podglądu. |
| code-reviewer               | Kontrola kodu i testów          | Wspólny moduł, osobne funkcje dla czasu. Test Tab sprawdza dodatkowy przystanek na przycisku zapisu.                                                                                              |
| security-perf-auditor       | Zapis i obciążenie              | Identyfikatory sprawdzane z katalogiem, tekst przez textContent. Pomiar po ustaniu ruchu wykazał zero aktywnych kontekstów.                                                                       |

[Decyzja o zapisie i animacji](docs/adr/0004-wishlist.md) · [Logi komend i testów](docs/vitrine/devlog/Wishlist.md)

## 29.12.2026 · Landing i własne zdjęcie

Strona główna Pages, linki w obu sklepach i README. Wybór pliku lub upuszczenie zdjęcia, kalendarz i podgląd ostatnich 30 dni, pauza, oryginał i powrót do przykładu. Bez dodanych usług, kont, uploadu, zależności i stałych opłat.

Build, typecheck, lint oraz 85 testów Vitest przeszły. Playwright najpierw 53/54, po sprawdzeniu skrótu Option+Tab w WebKit powtórka 8/8 dla landingu. Pozostałe 46 scenariuszy przeszło w pierwszym przebiegu. Wybór zdjęcia testowego po załadowaniu strony w obu silnikach dał zero żądań HTTP. Testy mobilne w emulacji. [Pełne wyniki i skille](docs/vitrine/devlog/Launch.md) · [Decyzja](docs/adr/0005-launch-preview.md).

## 29.12.2026 · Kontrola zmian na main

Osobny workflow dla pull_request z odczytem kodu, bez pozostawiania danych logowania w checkout. Wymaga builda, typechecku, lintowania, testów Vitest i złożenia Pages. CODEOWNERS obejmuje też reguły i workflow. Skille code-reviewer i security-perf-auditor. Testy zmian repo uruchamia workflow VITRINE checks. Testy przeglądarkowe są osobne, opisane w CONTRIBUTING.md.

## 29.12.2026 · Film „How it works”

Prawdziwy przebieg wyboru zdjęcia słuchawek i ustawienia daty w lokalnym podglądzie, suwak i premiera. Zapis klatek w Chromium, montaż FFmpeg. 405 klatek przy 24 kl./s daje 16,875 s. Angielskie napisy na obrazie i opis pod filmem. README ma animowany podgląd i link do odtwarzacza. Pliki wideo ładowane na żądanie, bez zewnętrznego odtwarzacza i stałych opłat.

Skille użyte w obu fazach wizualnych opisuje devlog Launch. code-reviewer i security-perf-auditor obejmują nawigację, fokus, brak pobierania wideo przed kliknięciem i odtwarzanie. Test WebKit wykrył brak powrotu fokusu do linku po Escape. Po zamknięciu fokus wraca jawnie do How it works.

## 29.12.2026 · Współautorstwo

Z kopii historii main usunięto 58 automatycznych wpisów współautora. Sprawdzone 63 pary drzew, autorów, committerów i treści komunikatów. Oryginalne podpisy dwóch commitów GitHuba znajdują się w prywatnym backupie. Opublikowane tagi wydań pozostają przy oryginałach. Konfiguracja projektu wyłącza automatyczny dopisek w nowych commitach i opisach PR. Przegląd code-reviewer i security-perf-auditor obejmuje zakres zmian oraz przywrócenie reguł main.

W odtworzonej kopii przeszły build, typecheck, lint, 85 testów Vitest i składanie GitHub Pages (96 plików).

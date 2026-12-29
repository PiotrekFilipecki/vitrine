# ADR-0005 · Podgląd premiery

29.12.2026 · Strona główna repo na GitHub Pages zastępuje przekierowanie. Store zostaje pod dotychczasowym adresem. Dema HTML i Next.js odsyłają do jednego podglądu.

- Źródłem jest index.html i launch/ w katalogu repo. Skrypt Pages kopiuje je bez dodatkowego bundlera. Ten sam serwer i te same ścieżki względne obsługują testy oraz adres /vitrine/.
- Zdjęcie z urządzenia jest lokalnym URL blob. Przeglądarka koduje pojedynczy kadr do PNG o dłuższym boku do 1600 px, jak pełnowymiarowe zdjęcia Store. Zmiana zdjęcia zwalnia poprzedni URL. Limit wejścia 20 MiB ogranicza rozmiar pliku przed dekodowaniem. Przy dużej rozdzielczości dekodowanie nadal wymaga pamięci urządzenia. Brak uploadu, logowania, zewnętrznych fontów i zapisu w magazynach przeglądarki. CSP blokuje połączenia z API.
- Data to dzień kalendarza użytkownika. Ostatnie 30 dni zgodnie z presetami z ADR-0003. Wspólny z wishlistą moduł z ADR-0004 miesza trzy obrazy zamiast renderować shader przy każdym kroku. Poza zakresem wcześniejszych dat obraz pozostaje całkowicie zmrożony, więc dłuższa zapowiedź startuje w podglądzie 30 dni przed premierą.
- Podgląd działa do odświeżenia. Nie zmienia daty produktu w Shopify, nie chroni tajnych zdjęć i nie dodaje pozycji do wishlisty. Kod biblioteki i interfejs motywu są bez zmian.

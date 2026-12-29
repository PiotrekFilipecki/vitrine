# ADR-0004 · Wishlista w demo VITRINE

29.12.2026 · propozycja do oceny Piotrka na gałęzi `feat/wishlist-return`.

## Decyzja

Oba dema na katalogu przykładowym używają tego samego modułu ES i natywnego okna dialogowego.
Next.js podłącza moduł po hydratacji i odpina przy zmianie trasy. W trybie Storefront API moduł pozostaje wyłączony.
Biblioteka, motyw Liquid oraz publiczne API pozostają bez zmian.

## Data i zapis

Dotąd premiera przesuwała się każdego dnia. Teraz zapis buta wyznacza premierę za dziewięć dni kalendarzowych o 10 UTC, według reguły Q1.
W localStorage zostają tylko identyfikator z katalogu, czas zapisu i czas wizyty. Usunięcie produktu usuwa datę.
Dla braku pamięci trwałej przewidziano listę na bieżącą stronę. Każdy origin ma osobną listę.
Trzy premiery przykładowe i pozycja suwaka istnieją tylko w podglądzie.

## Obraz

Przy otwarciu lista przygotowuje trzy warstwy z presetów 30, 7 i 1 dzień z ADR-0003.
Suwak i powrót zmieniają krycie między sąsiednimi ujęciami. To przybliżenie interpolacji parametrów na karcie produktu.
Pozwala uniknąć kolejki renderów przy przeciąganiu. W dniu premiery widać zdjęcie źródłowe.
Przed ukończeniem renderu i bez WebGL działa CSS blur. Przy reduced motion widać od razu docelowy stan.

## Konsekwencje

Brak synchronizacji między urządzeniami i wersjami demo na różnych domenach. Synchronizacja kart działa w obrębie origin.
Nie dochodzą usługi, konta ani zależności. Moduł nie służy do ukrywania poufnych zdjęć.

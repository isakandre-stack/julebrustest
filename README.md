# Julebrustest

Blindtest av julebrus for jobben. Deltakerne gir hver brus et terningkast fra 1 til 6 på mobilen, og fasiten avsløres på storskjerm.

## Sider

- `index.html`: deltakersiden (åpnes via QR-kode)
- `admin.html`: admin (innlogging med Dialr-kontoen), brus, fasit, status og deltakere
- `resultat.html`: storskjerm med QR-kode, live teller og avsløring (mellomrom eller klikk for neste)

## Gangen på festen

1. Legg inn ekte brus og fasit i admin
2. Sett status til **Åpne for stemmer** og vis `resultat.html` på storskjermen
3. Når alle har levert: **Steng**
4. Trykk **Avslør**, og bla gjennom avsløringen på storskjermen fra siste plass til vinneren

## Teknisk

Ren HTML og JavaScript, ingen byggesteg. Data ligger i Supabase (Dialr-prosjektet) i egne tabeller med prefikset `julebrus_`. All sikkerhet ligger i Row Level Security og databasefunksjoner, så den publiserbare nøkkelen i `felles.js` er trygg å ha åpent.

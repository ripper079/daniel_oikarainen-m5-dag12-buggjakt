# Buggjakt: logg

Appen har **elva buggar**. Några syns som röda tester, andra syns bara om du läser koden, provar appen eller använder DevTools. Skriv en rad per bugg du hittar. Gör två omgångar: först prova och felsöka, sedan läsa koden.

## Omgång 1: prova och felsök (20 minuter)

Tid start: \_**\_ Tid slut: \_\_**

| #   | Symptom (vad såg du?)                                    | Fil och rad        | Hur hittade du den? (test, DevTools, läsning) | Rättad?                                          |
| --- | -------------------------------------------------------- | ------------------ | --------------------------------------------- | ------------------------------------------------ |
| 1   | Bakgrund saknas                                          | Hela sidan         | Hela sidan saknas färger                      |                                                  |
| 2   | Nav länkar saknas                                        | header/nav         | Totalt uppenbart                              |                                                  |
| 3   | Knapp till APi anropas                                   | Brevid vegetariskt | Totalt uppenbart                              |                                                  |
| 4   | Filtrering vegetariskt - funkar ej                       | x                  | Visar kött och fisk alternativ                |                                                  |
| 5   | Order spec - Saknas - Kassa visar fel                    | x                  | Under korgen                                  |                                                  |
| 6   | Går ej resetta sidan med reload - Måste starta om server | x                  | När korgen inte funka - villa jag nolla all   | Går ta bort manuellt via Stoarage->Local Storage |
| 7   | Dubbel meddelande till köket vid inskriving av text      | x                  | Under korgen                                  |                                                  |

Antal buggar jag hittade i omgång 1:

## Omgång 2: läs koden (20 minuter)

Tid start: \_**\_ Tid slut: \_\_**

| #   | Symptom eller misstanke | Fil och rad                                                          | Bekräftat med test eller DevTools? | Rättad? |
| --- | ----------------------- | -------------------------------------------------------------------- | ---------------------------------- | ------- |
| 1   | Saknas limmet main fil  | main.js inte inkluderad i index.html. Ska ligga i en script funktion | snabb inspektion                   |         |
| 2   | Ser lite tom ut         | index.html                                                           | snabb inspektion                   |         |

Antal nya buggar jag hittade i omgång 2:

## Så hittade jag dem (strategi)

Vilka metoder fungerade bäst? (Rödgröna tester? Console? Network? Läsa koden?)

## Ett test per bugg

Pekar på vilket test i src/tests-egna.ts som visar varje bugg (rött före, grönt efter):

| #   | Test |
| --- | ---- |
| 1   |      |

## Reflektion

Vilken bugg var svårast att hitta, och varför? Vilken hade du aldrig hittat utan verktyg?

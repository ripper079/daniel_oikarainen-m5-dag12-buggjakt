# Buggjakt: logg

Appen har **elva buggar**. Några syns som röda tester, andra syns bara om du läser koden, provar appen eller använder DevTools. Skriv en rad per bugg du hittar. Gör två omgångar: först prova och felsöka, sedan läsa koden.

## Omgång 1: prova och felsök (20 minuter)

Tid start: \_**\_ Tid slut: \_\_**

| #   | Symptom (vad såg du?)                                    | Fil och rad        | Hur hittade du den? (test, DevTools, läsning) | Rättad?                                          |
| --- | -------------------------------------------------------- | ------------------ | --------------------------------------------- | ------------------------------------------------ |
| 1   | Bakgrund saknas                                          | Hela sidan         | Hela sidan saknas färger                      |                                                  |
| 2   | Nav länkar saknas                                        | header/nav         | Totalt uppenbart                              |                                                  |
| 3   | Knapp till APi anropas                                   | Brevid vegetariskt | Totalt uppenbart                              |                                                  |
| 4   | Filtrering vegetariskt - funkar ej                       | x                  | Visar kött och fisk alternativ                | JA                                               |
| 5   | Order spec - Saknas - Kassa visar fel                    | x                  | Under korgen                                  | JA                                               |
| 6   | Går ej resetta sidan med reload - Måste starta om server | x                  | När korgen inte funka - villa jag nolla all   | Går ta bort manuellt via Stoarage->Local Storage |
| 7   | Dubbel meddelande till köket vid inskriving av text      | x                  | Under korgen                                  | JA                                               |

Antal buggar jag hittade i omgång 7:

## Omgång 2: läs koden (20 minuter)

Tid start: \_**\_ Tid slut: \_\_**

| #   | Symptom eller misstanke                                  | Fil och rad                                                          | Bekräftat med test eller DevTools?               | Rättad? |
| --- | -------------------------------------------------------- | -------------------------------------------------------------------- | ------------------------------------------------ | ------- |
| 1   | Saknas limmet main fil                                   | main.js inte inkluderad i index.html. Ska ligga i en script funktion | snabb inspektion                                 | JA      |
| 2   | Ser lite tom ut                                          | index.html                                                           | snabb inspektion                                 |         |
| 3   | Hur den beräknar helgena kommer bugga                    | tider.js - 5                                                         | Snabbanalys i källkod                            | JA      |
| 5   | npx tsc --noEmit --watch                                 | 3 fel i terminalen. korg.ts är ett av felen                          | VSCode bekräftade dessa                          | JA      |
| 6   | Saknar funktion för att tomma localstorage               | lagring.ts - Enbart spara och ladd data från localstorage            | Snabbanalys i källkod                            |         |
| 7   | Formatering av pris - fel skall inte visa ,00 vid heltal | Rad 3 - function formateraPris                                       | Webb output stämmer inte med kommentar i pris.ts | JA      |
| 8   | Totalpris fungerar inte - tar inte hänsyn till antal     | Rad 3 - function formateraPris                                       | Webb output                                      | JA      |

Antal nya buggar jag hittade i omgång 7:

## Så hittade jag dem (strategi)

Vilka metoder fungerade bäst? (Rödgröna tester? Console? Network? Läsa koden?)
Bärjade med 20 min manuellt test av sidan, och sedan 20 min kod analys. Försökte hitta "low fruit hanging" first och återgärdade dessa.
Tester (befintliga samt egna skriva), console log output, network fliken och även ett lighthouse test.
Använde även mkt av VS Code find funktion för att hitta t.ex ==

## Ett test per bugg

Pekar på vilket test i src/tests-egna.ts som visar varje bugg (rött före, grönt efter):

| #   | Test                                                   |
| --- | ------------------------------------------------------ |
| 1   | taBort: Daniel Test - Tom korg ändrar ingenting        |
| 2   | antalSt: Daniel Test - summerar antal                  |
| 3   | totalPris: Daniel Test - Flera rader och antal st      |
| 4   | formateraPris: Daniel Test - Avrundat till 2 decimaler |

## Reflektion

Vilken bugg var svårast att hitta, och varför? Vilken hade du aldrig hittat utan verktyg?
Tillgängligheten, tar längst tid att hitta och åtgärda. Men dom svåraste buggarna...det är dom jag har troligtvis har missat...

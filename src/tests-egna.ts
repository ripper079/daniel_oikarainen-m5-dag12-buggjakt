import { test, testAsync, assertEqual, assertTrue } from "./testlib";
import { laggTill, taBort, totalPris, antalSt } from "./korg";
import { meny } from './tests'
import { formateraPris } from "./pris";

// DINA tester. Skriv ett test för varje bugg du hittar, INNAN du rättar den. Testet ska vara rött först och grönt efter rättningen.
// Mall:
//
// import { test, testAsync, assertEqual, assertTrue } from "./testlib";
// import { laggTill } from "./korg";
// test("laggTill: id som sträng ökar samma rad", () => {
//   assertEqual(laggTill([{ id: 1, antal: 1 }], "1"), [{ id: 1, antal: 2 }]);
// });
//
// För tester som rör DOM: skapa element med document.createElement i testet.
// För localStorage: localStorage.setItem("kafe-korg", "{trasig") och kontrollera att laddaKorg() inte kraschar.


test("taBort: Daniel Test - Tom korg ändrar ingenting", () => {
  assertEqual(taBort([], 1), []);
});


test("antalSt: Daniel Test - summerar antal", 
    () => assertEqual(antalSt([{ id: 2, antal: 13 }, { id: 5, antal: 8 }]), 21));


test("totalPris: Daniel Test - Flera rader och antal st", () => 
    assertEqual(totalPris([{id: 1, antal:5}, {id: 3, antal:4}], meny), 411));



test("formateraPris: Daniel Test - Avrundat till 2 decimaler", () =>
    assertEqual(formateraPris(72.557), "72,56 kr"));

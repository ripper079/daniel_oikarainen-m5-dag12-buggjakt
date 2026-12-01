import type { Ratt, KorgRad } from "./typer";
import { formateraPris } from "./pris";
import { totalPris } from "./korg";

export function visaMeny(container: HTMLElement, meny: Ratt[]): void {
  container.replaceChildren();
  for (const ratt of meny) {
    const kort = document.createElement("article");
    const bild = document.createElement("img");
    bild.src = ratt.bild;
    bild.alt = `${ratt.beskrivning?.trim().toLocaleLowerCase()}`;
    const rubrik = document.createElement("h3");
    rubrik.textContent = ratt.namn;
    const pris = document.createElement("p");
    pris.textContent = formateraPris(ratt.pris);
    const knapp = document.createElement("button");
    knapp.type = "button";
    knapp.className = "lagg-till";
    knapp.dataset.id = String(ratt.id);
    knapp.textContent = "Lägg i korgen";
    knapp.setAttribute("aria-label", `Lägg i korgen ${ratt.namn}`);
    kort.append(bild, rubrik, pris, knapp);
    container.append(kort);
  }
}

// Visar korgen som en lista, totalsumman och (om det finns) kundens kommentar till köket.
export function visaKorg(container: HTMLElement, korg: KorgRad[], meny: Ratt[], kommentar: string): void {
  container.replaceChildren();
  let orderlist = document.createElement("ul");
  for (const rad of korg) {
    const ratt = meny.find((r) => r.id === rad.id);
    if (ratt) {      
      //Skapa knapp
      const raderaKnapp = document.createElement("button");
      raderaKnapp.type = "button";
      raderaKnapp.className = "ta-bort";
      raderaKnapp.dataset.id = `${rad.id}`;
      raderaKnapp.textContent = "Ta bort";
      raderaKnapp.setAttribute("aria-label", `Ta bort ${ratt.namn}`);
      //Skapa list item
      const listItem = document.createElement("li");
      listItem.textContent = `${rad.antal} × ${ratt.namn} = ${formateraPris(rad.antal * ratt.pris)} `;
      listItem.append(raderaKnapp);
      orderlist.append(listItem);
    }
  }  
  const p = document.createElement("p");
  p.className = "summa";
  p.textContent = `Summa: ${formateraPris(totalPris(korg, meny))}`;
  container.append(p);
  if (kommentar) {
    const pComment = document.createElement("p");
    pComment.className = "kommentar";
    pComment.textContent = `Till köket: ${kommentar}`;

  }
  container.append(orderlist);
}

export function visaStatus(element: HTMLElement, text: string): void {
  element.textContent = text;
}

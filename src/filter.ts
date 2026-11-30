import type { Ratt } from "./typer";
// Filtrerar menyn på kategori ("alla" eller en kategori) och, om baraVeg är true, bara vegetariska rätter.
export function filtrera(meny: Ratt[], kategori: string, baraVeg: boolean): Ratt[] {      
  /*
  const filtreradRatt: Ratt[] = meny.filter( (ratt) => (kategori === "alla" || ratt.kategori === kategori));
  
  //Filtrera även vegetarisk rätter
  if (baraVeg)
    return filtreradRatt.filter((ratt) => ratt.vegetarisk);

  return filtreradRatt;  
  */

  return baraVeg ?
  meny
    .filter( (ratt) => (kategori === "alla" || ratt.kategori === kategori))   // Filtrera på kategori
    .filter ((ratt) => ratt.vegetarisk)                                       // och dessutom dom som är veg
  : 
  meny
    .filter( (ratt) => (kategori === "alla" || ratt.kategori === kategori));  // Filtrera enbart på kategori
}

export function calculateKpis(array, refernce, totalUnits, totalValue) {
  const numberRefernce = array.filter((plante) => plante.quantity > 1);
  const numberUnitsInStock = array.reduce(
    (sum, plante) => sum + Number(plante.quantity),
    0,
  );
  const totalValuer = array.reduce(
    (sum, plante) => sum + Number(plante.price),
    0,
  );
  console.log(numberRefernce);
  refernce.textContent = numberRefernce.length;
  totalUnits.textContent = numberUnitsInStock;
  totalValue.textContent = ` ${totalValuer} DH`;
}

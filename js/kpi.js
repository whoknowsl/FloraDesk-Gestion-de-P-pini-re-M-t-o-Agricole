export function calculateKpis(array, refernce, totalUnits, totalValue) {
  const numberRefernce = array.filter((plante) => plante.quantity > 1).length;
  const numberUnitsInStock = array.reduce(
    (sum, plante) => sum + Number(plante.quantity),
    0,
  );
  const totalValuer = array.reduce(
    (sum, plante) => sum + Number(plante.price) * Number(plante.quantity),
    0,
  );
  refernce.textContent = numberRefernce;
  totalUnits.textContent = numberUnitsInStock;
  totalValue.textContent = ` ${totalValuer} DH`;
}

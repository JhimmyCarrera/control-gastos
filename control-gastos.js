const presupuesto = 2000;
const gastos = [];

function agregarGasto(descripción, monto){
  gastos.push({
    descripción: descripción,
    monto: monto
  })
}

function calcularTotal(){
  let suma = 0;
  for (const gasto of gastos){
    suma = suma + gasto.monto;
  }
  return suma;
}
function gastoMasCaro() { 
  if (gastos.length === 0) {
    return null;
  }
  let mayor = gastos[0];
  for (const gasto of gastos) {
    if (gasto.monto > mayor.monto) {
      mayor = gasto;
    }
  }
  return mayor;
}
agregarGasto("Comida", 900);
agregarGasto("Transporte", 450);
agregarGasto("Internet", 800);
const total = calcularTotal();
if (total > presupuesto ){
  console.log("Te pasaste por; ", total - presupuesto);
} else {
  console.log("Te quedan; ",  presupuesto - total);
}

const mayorGasto = gastoMasCaro();
if (mayorGasto) {
  console.log("Gasto más caro: ", mayorGasto.descripción, mayorGasto.monto);
} else {
  console.log("No hay gastos registrados");
}

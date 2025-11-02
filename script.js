const caja = [
  { valor: 500, cantidad: 0 },
  { valor: 200, cantidad: 0 },
  { valor: 100, cantidad: 0 },
  { valor: 50, cantidad: 1 },
  { valor: 20, cantidad: 4 },
  { valor: 10, cantidad: 8 },
  { valor: 5, cantidad: 2 },
  { valor: 2, cantidad: 5 },
  { valor: 1, cantidad: 4 },
  { valor: 0.5, cantidad: 0 },
  { valor: 0.2, cantidad: 0 },
  { valor: 0.1, cantidad: 1 },
  { valor: 0.05, cantidad: 2 },
  { valor: 0.02, cantidad: 3 },
  { valor: 0.01, cantidad: 1 }
];

// Sumamos todo el dinero de la caja
function totalCaja(array) {
  return array.reduce((total, item) => total + item.valor * item.cantidad, 0);
}

// Función devolver cambio
function devolverCambio(cantidad, caja) {
  let cambio = JSON.parse(JSON.stringify(caja));
  cambio.forEach(item => item.cantidad = 0);

  for (let i = 0; i < caja.length; i++) {
    const valor = caja[i].valor;
    let disponible = caja[i].cantidad;

    while (cantidad >= valor - 0.001 && disponible > 0) {
      cantidad = +(cantidad - valor).toFixed(2);
      disponible--;
      cambio[i].cantidad++;
    }

    if (cantidad === 0) break;
  }

  if (cantidad > 0) return null;
  return cambio;
}

// Función calcular cambio
function calcularCambio(precio, entregado, caja) {
  const totalEntregado = totalCaja(entregado);
  const diferencia = +(totalEntregado - precio).toFixed(2);

  alert(`Total entregado: ${totalEntregado.toFixed(2)}€\nPrecio: ${precio.toFixed(2)}€\nCambio a devolver: ${diferencia.toFixed(2)}€`);

  if (diferencia < 0) {
    alert("Falta dinero para pagar el artículo.");
    return;
  }

  if (diferencia === 0) {
    alert("Pago justo. No se devuelve cambio.");
    for (let i = 0; i < caja.length; i++) {
      caja[i].cantidad += entregado[i].cantidad;
    }
  } else {
    const cambio = devolverCambio(diferencia, caja);
    if (!cambio) {
      alert("No hay suficiente cambio en la caja.");
      return;
    }

    let mensaje = "Desglose del cambio:\n";
    cambio.forEach(item => {
      if (item.cantidad > 0) mensaje += `${item.valor}€ x ${item.cantidad}\n`;
    });
    alert(mensaje);

    for (let i = 0; i < caja.length; i++) {
      caja[i].cantidad += entregado[i].cantidad - cambio[i].cantidad;
    }
  }

  let estadoCaja = "Estado actualizado de la caja:\n";
  caja.forEach(item => estadoCaja += `${item.valor}€ x ${item.cantidad}\n`);
  alert(estadoCaja);
}

// Llamar a la función principal
calcularCambio(13.73, entregado, caja);
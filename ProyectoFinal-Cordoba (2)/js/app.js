import { renderUI } from './ui.js';
import { obtenerDolar } from './api.js';

renderUI();

document.addEventListener("click", async (e) => {
  if (e.target.id === "convertir") {
    const monto = document.getElementById("monto").value;
    const tipo = document.getElementById("tipo").value;

    if (!monto || monto <= 0) {
      Swal.fire("Error", "Ingrese un monto válido", "error");
      return;
    }

    const dolar = await obtenerDolar();

    let resultado;

    if (tipo === "usd") {
      resultado = monto * dolar.venta;
    } else {
      resultado = monto / dolar.compra;
    }

    document.getElementById("resultado").innerHTML =
      `Resultado: $${resultado.toFixed(2)}`;

    Swal.fire({
      title: "Conversión realizada",
      text: "Operación exitosa",
      icon: "success"
    });
  }
});
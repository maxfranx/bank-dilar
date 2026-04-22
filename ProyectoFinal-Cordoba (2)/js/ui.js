export function renderUI() {
  const app = document.getElementById("app");

  app.innerHTML = `
    <div class="container">
      <h1>💱 Convertidor</h1>

      <input type="number" id="monto" placeholder="Ingrese monto">

      <select id="tipo">
        <option value="usd">USD → ARS</option>
        <option value="ars">ARS → USD</option>
      </select>

      <button id="convertir">Convertir</button>

      <div class="resultado" id="resultado"></div>
    </div>
  `;
}
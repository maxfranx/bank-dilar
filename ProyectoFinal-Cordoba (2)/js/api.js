export async function obtenerDolar() {
  try {
    const res = await fetch("https://api.bluelytics.com.ar/v2/latest");
    const data = await res.json();

    return {
      compra: data.blue.value_buy,
      venta: data.blue.value_sell
    };
  } catch (error) {
    const res = await fetch("../data/fallback.json");
    const data = await res.json();
    return data;
  }
}
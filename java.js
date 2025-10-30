const pesos = {
    "Entrada-F": 14, "Entrada-O": 8, "Entrada-S": 12, "Entrada-G":2,
    "F-G": 10, "F-O": 6,
    "G-R": 5, "G-O": 3,
    "R-O": 5, "R-A": 7, "R-S": 1,
    "O-S": 4, "O-Salida": 6,"F-Salida": 3,
    "S-Salida": 15,"S-Salida": 9
  };
  
  let tramosSeleccionados = [];
  
  function agregarTramo() {
    const select = document.getElementById("segmento");
    const tramo = select.value;
  
    if (tramo === "") {
      alert("Selecciona un tramo válido.");
      return;
    }
  
    tramosSeleccionados.push(tramo);
    mostrarTramos();
    select.value = ""; // reinicia selección
  }
  
  function mostrarTramos() {
    const contenedor = document.getElementById("listaTramos");
    contenedor.innerHTML = "<h3>Tramos seleccionados:</h3>" +
      tramosSeleccionados.map(t => `🚩 ${t.replace("-", " → ")} (${pesos[t]})`).join("<br>");
  }
  
  function calcularTotal() {
    if (tramosSeleccionados.length === 0) {
      alert("Primero selecciona algunos tramos.");
      return;
    }
  
    let total = 0;
    let filas = "";
  
    tramosSeleccionados.forEach(seg => {
      total += pesos[seg] || 0;
      filas += `<tr><td>${seg.replace("-", " → ")}</td><td>${pesos[seg]}</td></tr>`;
    });
  
    document.getElementById("resultado").innerHTML = `
      <h3>Resultado del Camino:</h3>
      <table>
        <tr><th>Tramo</th><th>Peso</th></tr>
        ${filas}
        <tr><th>Total</th><th>${total}</th></tr>
      </table>
    `;
  }
  
  function reiniciar() {
    tramosSeleccionados = [];
    document.getElementById("listaTramos").innerHTML = "";
    document.getElementById("resultado").innerHTML = "";
  }
  
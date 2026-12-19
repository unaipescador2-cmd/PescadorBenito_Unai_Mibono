// ─────────────────────────────────────────────────────────────
//  PARTE 1 · Tu primer objeto: miBono (objeto literal)
//  Sigue las fichas del PDF. Aquí no hay nada hecho: empieza tú.
// ─────────────────────────────────────────────────────────────

// Paso 2 · Objeto literal con sus propiedades
const miBono = {
  titular: "Lucía Gómez",
  saldo: 10,
  viajes: 0,

  // Paso 3 · Métodos (sintaxis corta, nada de flechas, y siempre con this)

  // Suma el importe al saldo de ESTE objeto
  recargar(importe) {
    this.saldo += importe;
  },

  // Cobra un viaje: resta 1,50 € y suma 1 viaje
  validar() {
    this.saldo -= 1.5;
    this.viajes += 1;
  },

  // Devuelve un texto con los datos usando un template literal
  resumen() {
    return `${this.titular} · saldo ${this.saldo} € · viajes ${this.viajes}`;
  }
};

// ─────────────────────────────────────────────────────────────
//  PARTE 2 · La clase Bono
//  PARTE 4 · toJSON() y Bono.fromJSON() (al final de la clase)
//  Sigue las fichas del PDF. Aquí no hay nada hecho: empieza tú.
// ─────────────────────────────────────────────────────────────

class Bono {
  // Paso 4 · Propiedades estáticas: pertenecen a la CLASE, no a cada bono
  static PRECIO_VIAJE = 1.5;
  static RECARGA_MINIMA = 5;
  static RECARGA_MAXIMA = 50;
  static totalCreados = 0;

  // Paso 7 · Campo privado: solo se puede leer o cambiar desde dentro de la clase
  #titular;

  // Paso 8 · El PIN también es privado: nadie lo puede leer desde fuera
  #pin;

  // Paso 4 · El constructor se ejecuta cada vez que se hace new Bono(...)
  constructor(titular, pin) {
    this.titular = titular; // pasa por el setter de abajo, que lo valida

    // Paso 8 · El PIN tienen que ser exactamente 4 cifras
    if (!/^\d{4}$/.test(pin)) {
      throw new Error("El PIN tiene que tener exactamente 4 cifras");
    }
    this.#pin = pin;

    this.saldo = 0;
    this.viajes = 0;
    this.historial = [];

    // Al final, cuando el bono se ha creado bien, lo contamos
    Bono.totalCreados++;
  }

  // Paso 5 · Devuelve el precio de un viaje (lo pide a la constante static)
  precioViaje() {
    return Bono.PRECIO_VIAJE;
  }

  // Paso 5 · Recarga solo si el importe es un número entre el mínimo y el máximo
  recargar(importe) {
    if (typeof importe !== "number" ||
        Number.isNaN(importe) ||
        importe < Bono.RECARGA_MINIMA ||
        importe > Bono.RECARGA_MAXIMA) {
      return false; // no vale: no tocamos nada
    }
    this.saldo += importe;
    this.historial.push({ tipo: "Recarga", importe, fecha: new Date().toISOString() });
    return true;
  }

  // Paso 5 · Cobra un viaje si hay saldo suficiente
  validar() {
    const precio = this.precioViaje();
    if (this.saldo < precio) {
      return false; // sin saldo: no cambiamos nada
    }
    this.saldo -= precio;
    this.viajes++;
    this.historial.push({ tipo: "Viaje", importe: -precio, fecha: new Date().toISOString() });
    return true;
  }

  // Paso 6 · Getters: se leen como propiedades, sin paréntesis (bono.saldoTexto)

  // El saldo con 2 decimales, coma decimal y el símbolo del euro: "8,50 €"
  get saldoTexto() {
    return this.saldo.toFixed(2).replace(".", ",") + " €";
  }

  // Cuántos viajes enteros se pueden pagar con el saldo actual
  get viajesRestantes() {
    return Math.floor(this.saldo / this.precioViaje());
  }

  // El tipo de bono (BonoJoven lo cambiará por "Joven")
  get tipo() {
    return "General";
  }

  // Paso 7 · Getter y setter del titular

  // Se ejecuta al leer: bono.titular
  get titular() {
    return this.#titular;
  }

  // Se ejecuta al asignar: bono.titular = "..."
  set titular(nuevo) {
    const limpio = String(nuevo).trim(); // quita los espacios de los lados
    if (limpio.length < 3) {
      throw new Error("El titular necesita al menos 3 letras");
    }
    this.#titular = limpio;
  }

  // Paso 8 · Comprueba si un PIN coincide con el guardado
  comprobarPin(pin) {
    return pin === this.#pin;
  }

  // Paso 8 · Cambia el PIN solo si el actual es correcto y el nuevo son 4 cifras
  cambiarPin(actual, nuevo) {
    if (!this.comprobarPin(actual) || !/^\d{4}$/.test(nuevo)) {
      return false;
    }
    this.#pin = nuevo;
    return true;
  }

  // ── PARTE 4 · Guardar y recuperar ──────────────────────────

  // Paso 10 · Qué se guarda al hacer JSON.stringify(bono).
  // JSON no ve los #privados ni los getters, así que los ponemos a mano.
  toJSON() {
    return {
      tipo: this.tipo,
      titular: this.titular,
      pin: this.#pin,
      saldo: this.saldo,
      viajes: this.viajes,
      historial: this.historial
    };
  }

  // Paso 11 · Reconstruye un bono de verdad a partir del objeto plano de JSON.parse
  static fromJSON(datos) {
    const bono = datos.tipo === "Joven"
      ? new BonoJoven(datos.titular, datos.pin, datos.edad)
      : new Bono(datos.titular, datos.pin);

    bono.saldo = datos.saldo;
    bono.viajes = datos.viajes;
    bono.historial = datos.historial;
    return bono;
  }
}

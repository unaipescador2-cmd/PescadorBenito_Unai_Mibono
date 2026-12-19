// ─────────────────────────────────────────────────────────────
//  PARTE 3 · La clase BonoJoven (hereda de Bono)
//  Sigue las fichas del PDF. Aquí no hay nada hecho: empieza tú.
// ─────────────────────────────────────────────────────────────

// Paso 9 · BonoJoven es un Bono con descuento: hereda todo de Bono
class BonoJoven extends Bono {
  static DESCUENTO = 0.5;

  constructor(titular, pin, edad) {
    // Comprobamos la edad ANTES de crear el bono
    if (typeof edad !== "number" || Number.isNaN(edad) || edad >= 26) {
      throw new Error("El Bono Joven es solo para menores de 26 años");
    }
    super(titular, pin); // el constructor de Bono pone titular, pin, saldo, viajes...
    this.edad = edad;
  }

  // Reescribe el precio: el del padre (super) con el descuento aplicado
  precioViaje() {
    return super.precioViaje() * (1 - BonoJoven.DESCUENTO);
  }

  // Reescribe el tipo para que la web pinte la tarjeta morada
  get tipo() {
    return "Joven";
  }

  // validar() NO se toca: lo hereda de Bono y ya usa this.precioViaje()

  // Paso 10 · Lo mismo que guarda Bono, más la edad
  toJSON() {
    return { ...super.toJSON(), edad: this.edad };
  }
}

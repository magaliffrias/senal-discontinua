class Mundo {

  constructor() {
    this.escenas = [];
    this.indice = 0;
    this.escenaActual = null;
    this.resultado = "";
  }

  agregarEscena(escena) {

    this.escenas.push(escena);

    if (this.escenaActual === null) {
      this.escenaActual = escena;
      this.reproducirSonido();
    }

  }

  cambiarEscena(indice) {

    if (indice >= 0 && indice < this.escenas.length) {

      this.indice = indice;
      this.escenaActual = this.escenas[indice];

      this.reproducirSonido();

    }

  }

  siguienteEscena() {

    if (this.indice < this.escenas.length - 1) {

      this.indice++;
      this.escenaActual = this.escenas[this.indice];

      this.reproducirSonido();

    }

  }

  reproducirSonido() {

    detenerSonidos();

    switch (this.indice) {

      case 0:
        sonidoInicio.loop();
        break;

      case 1:
        sonidoMenu.loop();
        break;

      case 2:
        sonidoCelular.loop();
        sonidoHabitacion.loop();
        
        break;

      case 3:
        sonidoPasillo.loop();
        
        break;

      case 4:
        sonidoSala.loop();
        break;

      case 5:
    if (this.resultado === "ojos") {
     sonidoMusica.loop();
  }
  break;

    }

  }

}
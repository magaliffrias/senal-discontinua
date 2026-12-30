class PantallaInicio extends Escena {

  draw() {

    background(10);

    textAlign(CENTER, CENTER);

    // titulo
    fill(255, 100, 180);
    textSize(50);
    text("SEÑAL DISCONTINUA", width / 2, 80);

    // descripcion 
    fill(220);
    textSize(18);
    text(
      "una experiencia interactiva point and click.\n\n" +
      "la señal es inestable. algo intenta comunicarse,\n" +
      "pero la transmisión llega fragmentada.",
      width / 2,
      220
    );

    // control
    fill(180);
    textSize(16);
    text(
      "ENTER: Comenzar la experiencia",
      width / 2,
      360
    );

    // autora
    fill(140);
    textSize(14);
    text(
      "Autora: Magali Frias\n" +
      "Informatica I - Licenciatura en Artes Multimediales\n" +
      "2026",
      width / 2,
      height - 60
    );
  }

  keyPressed() {

    if (keyCode === ENTER) {
      mundo.cambiarEscena(1);
    }
  }
}
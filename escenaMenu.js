class Menu extends Escena {

  draw() {

    background(15);

    fill(255);

    textSize(40);
    text("MENÚ", width / 2, 120);

    textSize(24);

    text("1 - La Habitación", width / 2, 250);
    text("2 - El Pasillo", width / 2, 320);
    text("3 - La Sala", width / 2, 390);
    text("4 - La Señal", width / 2, 460);

    fill(180);

    textSize(16);

    text(
      "Presioná un número",
      width / 2,
      height - 80
    );
  }

  keyPressed() {

    if (key === "1") {
      mundo.cambiarEscena(2);
    }

    if (key === "2") {
      mundo.cambiarEscena(3);
    }

    if (key === "3") {
      mundo.cambiarEscena(4);
    }

  }

}
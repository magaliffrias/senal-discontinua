class EscenaHabitacion extends Escena {

  constructor() {
    super();

    this.particulas = [];
    this.mensajeAbierto = false;

    // Poster
    this.poster = {
  x: width - 180,
  y: 200,
  w: 110,
  h: 160,
  angulo: 0,
  cayendo: false
};
  }

  draw() {

    image(fondoHabitacion, 0, 0, width, height);

    //  movimiento póster
if (this.poster.cayendo && this.poster.angulo > -25) {
  this.poster.angulo -= 1.2;
}

    // póster
    push();
    translate(this.poster.x, this.poster.y);
    imageMode(CENTER);
    rotate(radians(this.poster.angulo));
    image(poster, 0, 0, this.poster.w, this.poster.h);
    pop();

    // particulas
    if (frameCount % 10 === 0 && this.particulas.length < 80) {

      this.particulas.push({
        x: random(width),
        y: random(height),
        t: random(2, 5),
        v: random(0.2, 0.8)
      });

    }

    // texto
    noStroke();
    fill(255);
    textAlign(CENTER, CENTER);

    textSize(34);
    text("LA HABITACIÓN", width / 2, 70);

    textSize(24);
    text("Presioná M para volver al menú", width / 2, height - 35);

    if (this.mensajeAbierto) {
      textSize(22);
      text("Presioná ESPACIO para avanzar", width / 2, height - 55);
    }

    // particulas
    noStroke();

    for (let p of this.particulas) {

      fill(255, 180, 230, 80);
      circle(p.x, p.y, p.t);

      p.y += p.v;

      if (p.y > height) {
        p.y = 0;
        p.x = random(width);
      }

    }

    // brillo celular
    let brillo;

    if (!this.mensajeAbierto) {
      brillo = 90 + sin(frameCount * 0.05) * 50;
    } else {
      brillo = 150 + sin(frameCount * 0.08) * 70;
    }

    const celularX = 120;
    const celularY = height - 120;

    fill(255, 90, 180, brillo);
    circle(celularX, celularY, 170);

    // celular
    rectMode(CENTER);
    fill(20);
    stroke(100);
    strokeWeight(2);
    rect(celularX, celularY, 80, 145, 12);

    // pantalla
    noStroke();
    fill(255, 90, 180);
    rect(celularX, celularY, 64, 105, 4);

    // auricular
    fill(70);
    rect(celularX, celularY - 58, 18, 3, 2);

    // cam
    fill(40);
    circle(celularX + 18, celularY - 58, 4);

    // boton
    noFill();
    stroke(180);
    strokeWeight(2);
    circle(celularX, celularY + 60, 12);

    // texto pantalla
    noStroke();
    fill(255);
    textAlign(CENTER, CENTER);
    textSize(11);

    if (!this.mensajeAbierto) {
      text(
        "1 mensaje\nsin leer",
        celularX,
        celularY
      );
    } else {
      text(
        "¿Me podés\nver?",
        celularX,
        celularY
      );
    }

  }

  mousePressed() {

    // click en el poster
  if (
  mouseX > this.poster.x - this.poster.w / 2 &&
  mouseX < this.poster.x + this.poster.w / 2 &&
  mouseY > this.poster.y - this.poster.h / 2 &&
  mouseY < this.poster.y + this.poster.h / 2
) {

  this.poster.cayendo = true;

    }

    // click en el celular
    if (
      mouseX > 80 &&
      mouseX < 160 &&
      mouseY > height - 192 &&
      mouseY < height - 48
    ) {

      this.mensajeAbierto = true;

    }

  }

  keyPressed() {

    if (this.mensajeAbierto && key === " ") {
      mundo.siguienteEscena();
    }

    if (key === "m" || key === "M") {
      mundo.cambiarEscena(1);
    }

  }

}
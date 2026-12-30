class EscenaSala extends Escena {

  constructor() {
    super();

    this.particulas = [];
    this.objetos = [];
    this.finalListo = false;

    for (let i = 0; i < 35; i++) {
      this.objetos.push({
        x: random(80, width - 80),
        y: random(80, height - 80),
        tam: random(50, 110),
        tipo: random() < 0.5 ? "ojo" : "reloj",
        visible: true
      });
    }
  }

  draw() {

    background(15);
    imageMode(CENTER);

    // Crear partículas
    if (frameCount % 10 === 0 && this.particulas.length < 80) {

      this.particulas.push({
        x: random(width),
        y: random(height),
        t: random(2, 5),
        v: random(0.2, 0.8)
      });

    }

    // partículas 
    noStroke();
    fill(255, 80);

    for (let p of this.particulas) {

      circle(p.x, p.y, p.t);

      p.y += p.v;

      if (p.y > height) {
        p.y = -10;
        p.x = random(width);
      }

    }

    let quedanOjos = false;
    let quedanRelojes = false;

    // ojos y relojes
    for (let o of this.objetos) {

      if (!o.visible) continue;

      if (o.tipo === "ojo") {
        quedanOjos = true;
        image(ojo, o.x, o.y, o.tam, o.tam);
      } else {
        quedanRelojes = true;
        image(reloj, o.x, o.y, o.tam, o.tam);
      }

    }

    if (!this.finalListo) {

      if (!quedanRelojes) {
        mundo.resultado = "ojos";
        this.finalListo = true;
      }

      if (!quedanOjos) {
        mundo.resultado = "relojes";
        this.finalListo = true;
      }

    }

    noStroke();
    fill(255);
    textAlign(CENTER, CENTER);

    textSize(34);
    text("LA SALA", width / 2, 70);

    if (this.finalListo) {
      textSize(28);
      text("Presioná ESPACIO para continuar", width / 2, height - 70);
    }

  }

  mousePressed() {

    if (this.finalListo) return;

    for (let o of this.objetos) {

      if (!o.visible) continue;

      let clic =
        mouseX >= o.x - o.tam / 2 &&
        mouseX <= o.x + o.tam / 2 &&
        mouseY >= o.y - o.tam / 2 &&
        mouseY <= o.y + o.tam / 2;

      if (clic) {
        o.visible = false;
        break;
      }

    }

  }

  keyPressed() {

    if (this.finalListo && key === " ") {
      mundo.siguienteEscena();
    }

    if (key === "m" || key === "M") {
      mundo.cambiarEscena(1);
    }

  }

}
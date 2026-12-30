class EscenaPasillo extends Escena {

  constructor() {
    super();

    this.progreso = 0;
    this.puertaAbierta = false;

    this.puertas = [];
    this.crearPuertas();

    this.centroX = 0;
    this.centroY = 0;
    this.anchoCentro = 0;
    this.altoCentro = 0;
  }

  crearPuertas() {

  this.puertas = [];

  let puertasMezcladas = shuffle([...puertas]);

  let indice = 0;

  for (let i = 0; i < 3; i++) {


    this.puertas.push({
      lado: "izq",
      x: 180,
      y: 200 + i * 170,
      img: puertasMezcladas[indice++],
      ancho: 0,
      alto: 0,
      xActual: 0,
      yActual: 0
    });

    this.puertas.push({
      lado: "der",
      x: width - 180,
      y: 200 + i * 170,
      img: puertasMezcladas[indice++],
      ancho: 0,
      alto: 0,
      xActual: 0,
      yActual: 0
    });

  }


  }

  moverPuertas() {

    for (let p of this.puertas) {

      if (random() < 0.5) {
        p.lado = "izq";
        p.x = random(120, width * 0.4);
      } else {
        p.lado = "der";
        p.x = random(width * 0.6, width - 120);
      }

      p.y = random(150, height - 180);

    }

  }

  draw() {

    background(10);

    rectMode(CENTER);
    imageMode(CENTER);
    textAlign(CENTER, CENTER);

    let t = this.progreso * this.progreso;

    let cx = width / 2;
    let cy = height * 0.25;

    // pasillo

    stroke(255, 90, 180);
    strokeWeight(8);

    let pisoIzq = width * 0.25 - t * 550;
    let pisoDer = width * 0.75 + t * 550;

    line(pisoIzq, height, width * 0.45, cy);
    line(pisoDer, height, width * 0.55, cy);

    // puertas laterales

    for (let p of this.puertas) {

      let x;

      if (p.lado == "izq") {
        x = p.x - t * 300;
      } else {
        x = p.x + t * 300;
      }

      let y = p.y + t * 120;

      let altoPuerta = 130 + t * 160;
      let anchoPuerta = altoPuerta * (p.img.width / p.img.height);

      p.xActual = x;
      p.yActual = y;
      p.ancho = anchoPuerta;
      p.alto = altoPuerta;

      image(
        p.img,
        x,
        y,
        anchoPuerta,
        altoPuerta
      );

    }

    // puerta del fondo

    let alto = 180 + t * 480;
    let ancho = alto * 0.65;

    let puertaY = cy + t * 250;

    this.centroX = cx;
    this.centroY = puertaY;
    this.anchoCentro = ancho;
    this.altoCentro = alto;

    if (this.puertaAbierta) {

      image(
        puertaAbierta,
        cx,
        puertaY,
        ancho,
        alto
      );

    } else {

      image(
        puertaCerrada,
        cx,
        puertaY,
        ancho,
        alto
      );

    }

    // textos

    noStroke();
    fill(255);

    textSize(34);
    text("EL PASILLO", width / 2, 70);

    textSize(18);

    if (!this.puertaAbierta) {

      text(
        "Se escucha un sonido extraño en la sala...",
        width / 2,
        height - 120
      );

      text(
        "Hacé click sobre las puertas",
        width / 2,
        height - 80
      );

    } else {

      text(
        "La puerta está abierta",
        width / 2,
        height - 120
      );

      text(
        "Presioná ESPACIO para entrar",
        width / 2,
        height - 80
      );

    }

    text(
      "M para volver al menú",
      width / 2,
      height - 40
    );

  }

  mousePressed() {

    // comprobar si se hizo click en la puerta del fondo
    if (
      mouseX > this.centroX - this.anchoCentro / 2 &&
      mouseX < this.centroX + this.anchoCentro / 2 &&
      mouseY > this.centroY - this.altoCentro / 2 &&
      mouseY < this.centroY + this.altoCentro / 2
    ) {

     if (!this.puertaAbierta) {

  this.progreso += 0.08;

  if (this.progreso >= 1) {

    this.progreso = 1;
    this.puertaAbierta = true;

    if (sonidoPuerta && !sonidoPuerta.isPlaying()) {
      sonidoPuerta.play();
    }

  }

}

      return;

    }

    // comprobar puertas laterales
    for (let p of this.puertas) {

      if (
        mouseX > p.xActual - p.ancho / 2 &&
        mouseX < p.xActual + p.ancho / 2 &&
        mouseY > p.yActual - p.alto / 2 &&
        mouseY < p.yActual + p.alto / 2
      ) {

        this.moverPuertas();
        return;

      }

    }

  }

  keyPressed() {

    if (this.puertaAbierta && key === " ") {
      mundo.siguienteEscena();
    }

    if (key === "m" || key === "M") {
      mundo.cambiarEscena(1);
    }

  }

}
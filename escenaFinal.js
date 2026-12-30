class EscenaFinal extends Escena {

  constructor() {
    super();

    this.particulas = [];
    this.tiempo = 0;
    this.estadoLlamada = 0;
    this.inicioMensaje = 0;

    this.inicioVoz = 0;
    this.golpeReproducido = false;

    for (let i = 0; i < 250; i++) {

      this.particulas.push({
        x: random(width),
        y: random(height),
        tam: random(1, 3),
        vx: random(-0.4, 0.4),
        vy: random(-0.4, 0.4),
        alpha: random(80, 255)
      });

    }

  }

  draw() {

    imageMode(CORNER);
    rectMode(CORNER);

    this.tiempo++;

    // final 1 - ojos

    if (mundo.resultado === "ojos") {

      if (this.tiempo < 60) {

        background(0);

      } else {

        image(finalUno, 0, 0, width, height);

        textAlign(CENTER, CENTER);

        fill(255, 90, 180);
        textSize(22);
        text("LA SEÑAL FUE INTERRUMPIDA", width / 2, 220);

        fill(255);
        textSize(16);
        text("La habitación ya no es la misma.", width / 2, 270);

        textSize(18);
        text(
          "Presioná S para volver al inicio",
          width / 2,
          height - 40
        );

      }

    }

    // final 2 - relojes

    else if (mundo.resultado === "relojes") {

      background(0);

      if (this.estadoLlamada === 0) {

        if (!sonidoCelular.isPlaying()) {
          sonidoCelular.loop();
        }

        let brillo = 150 + sin(frameCount * 0.15) * 70;

        noStroke();
        fill(255, 90, 180, brillo);
        circle(width / 2, height / 2, 180);

        rectMode(CENTER);

        fill(20);
        stroke(120);
        strokeWeight(2);
        rect(width / 2, height / 2, 90, 160, 15);

        noStroke();
        fill(255, 90, 180);
        rect(width / 2, height / 2, 72, 118, 6);

        fill(70);
        rect(width / 2, height / 2 - 62, 18, 3, 2);

        fill(40);
        circle(width / 2 + 18, height / 2 - 62, 4);

        noFill();
        stroke(180);
        strokeWeight(2);
        circle(width / 2, height / 2 + 66, 12);

        noStroke();
        fill(255);

        textAlign(CENTER, CENTER);
        textSize(10);

        text(
          "LLAMADA\nENTRANTE\n\nDESCONOCIDO",
          width / 2,
          height / 2
        );

        textSize(18);
        text(
          "Hacé click para contestar",
          width / 2,
          height - 40
        );

      }

      else {

        if (sonidoCelular.isPlaying()) {
          sonidoCelular.stop();
        }

        // despues de 5 segundos se corta la voz y suena el golpe
        if (
          !this.golpeReproducido &&
          millis() - this.inicioVoz >= 5000
        ) {

          if (sonidoVoz.isPlaying()) {
            sonidoVoz.stop();
          }

          sonidoGolpe.play();
          this.golpeReproducido = true;

        }

        background(0);

        fill(255, 90, 180);

        textAlign(CENTER, CENTER);
        textSize(38);

        let mensaje = "Ahora te veo yo.";

        let letras = min(
          floor((frameCount - this.inicioMensaje) / 5),
          mensaje.length
        );

        text(
          mensaje.substring(0, letras),
          width / 2,
          height / 2
        );

        fill(255);
        textSize(18);

        text(
          "Presioná S para volver al inicio",
          width / 2,
          height - 40
        );

      }

    }

  }

  mousePressed() {

    if (
      mundo.resultado === "relojes" &&
      this.estadoLlamada === 0
    ) {

      if (sonidoCelular.isPlaying()) {
        sonidoCelular.stop();
      }

      this.estadoLlamada = 1;
      this.inicioMensaje = frameCount;

      this.inicioVoz = millis();
      this.golpeReproducido = false;

      sonidoVoz.play();

    }

  }

  keyPressed() {

    if (key === "s" || key === "S") {

      if (sonidoVoz.isPlaying()) {
        sonidoVoz.stop();
      }

      if (sonidoGolpe.isPlaying()) {
        sonidoGolpe.stop();
      }

      mundo.cambiarEscena(0);

    }

  }

}
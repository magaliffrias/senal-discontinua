const mundo = new Mundo();

let sonidoInicio;
let sonidoMenu;
let sonidoHabitacion;
let sonidoCelular;
let sonidoPasillo;
let sonidoSala;
let sonidoFinal1;
let sonidoFinal2;
let sonidoPuerta;

let fondoHabitacion;
let poster;
let puertaAbierta;
let puertaCerrada;
let puertaUno
let puertaDos
let puertaTres
let puertaCuatro
let puertaCinco
let puertaSeis
let ojo;
let reloj;
let voz;
let golpe;
let musica;

let puertas = [];

function preload() {

  //sonidos
  sonidoInicio = loadSound("sonidos/inicio.wav");
  sonidoMenu = loadSound("sonidos/menu.wav");
  sonidoHabitacion = loadSound("sonidos/habitacion.wav");
  sonidoCelular = loadSound("sonidos/celular.wav");
  sonidoPasillo = loadSound("sonidos/pasillo.wav");
  sonidoSala = loadSound("sonidos/sala.wav");
  sonidoFinal1 = loadSound("sonidos/final1.wav");
  sonidoFinal2 = loadSound("sonidos/final2.wav");
  sonidoPuerta = loadSound("sonidos/puerta.wav");
  sonidoVoz = loadSound("sonidos/voz.wav");
  sonidoGolpe = loadSound("sonidos/golpe.wav");
  sonidoMusica = loadSound("sonidos/musica.wav");

  sonidoCelular.setVolume(1.5);
  sonidoPasillo.setVolume(0.05);

  // habitación
  fondoHabitacion = loadImage("imagenes/habitacion.jpg");
  poster = loadImage("imagenes/poster.jpg");

  //pasillo
  puertaAbierta = loadImage("imagenes/puerta_abierta.png");
  puertaCerrada = loadImage("imagenes/puerta_cerrada.png");
  puertaUno = loadImage("imagenes/puerta_uno.png");
  puertaDos = loadImage("imagenes/puerta_dos.png");
  puertaTres = loadImage("imagenes/puerta_tres.png");
  puertaCuatro = loadImage("imagenes/puerta_cuatro.png");
  puertaCinco = loadImage("imagenes/puerta_cinco.png");
  puertaSeis = loadImage("imagenes/puerta_seis.png");

  //final 1
  finalUno = loadImage("imagenes/final_uno.jpg");

  //sala
  ojo = loadImage("imagenes/ojo.png");
  reloj = loadImage("imagenes/reloj.png");


  puertas = [
  puertaUno,
  puertaDos,
  puertaTres,
  puertaCuatro,
  puertaCinco,
  puertaSeis

];

}
  function detenerSonidos() {

  sonidoInicio.stop();
  sonidoMenu.stop();
  sonidoHabitacion.stop();
  sonidoCelular.stop();
  sonidoPasillo.stop();
  sonidoSala.stop();
  sonidoFinal1.stop();
  sonidoFinal2.stop();
  sonidoMusica.stop();

}

function setup() {

  createCanvas(
    windowWidth,
    windowHeight
  );

  sonidoPuerta.setVolume(1);
  sonidoCelular.setVolume(1);

  sonidoHabitacion.setVolume(0.3);
  sonidoPasillo.setVolume(0.3);

  textAlign(CENTER, CENTER);
  textFont("monospace");

  mundo.agregarEscena(
    new PantallaInicio()
  );

  mundo.agregarEscena(
    new Menu()
  );

  mundo.agregarEscena(
    new EscenaHabitacion()
  );

   mundo.agregarEscena(
    new EscenaPasillo() 
  );

  mundo.agregarEscena(
    new EscenaSala()
  );

  mundo.agregarEscena(
    new EscenaFinal()
  );
}

function draw() {
  mundo.escenaActual.draw();
}

function keyPressed() {
  mundo.escenaActual.keyPressed();
}

function mousePressed() {


  userStartAudio();
  mundo.escenaActual.mousePressed();

}
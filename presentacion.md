# TP Primera Mitad del Año – Desarrollo de la Idea

## Título: Señal Discontinua

### Idea General

La propuesta consiste en una experiencia interactiva desarrollada en p5.js que explora el misterio y el terror psicológico desde una estética cybercore y "girly horror". La obra presenta el recorrido de una persona que recibe una señal extraña en su teléfono celular y, a medida que avanza, la realidad comienza a transformarse. El objetivo no es generar miedo explícito, sino una sensación de extrañeza, incertidumbre y curiosidad mediante la construcción de atmósferas visuales.

---

## Referentes

Los principales referentes son los videojuegos de terror psicológico y las estéticas digitales contemporáneas.

* Samsara Room: por la mecánica point and click basada en la exploración de un único espacio que se transforma progresivamente, el uso de acertijos para avanzar y la construcción de una narrativa sugerida a través del entorno.
* Yume Nikki: por la exploración de espacios oníricos y la creación de imágenes extrañas y ambiguas.
* Estética cybercore y glitch art: por el uso de colores neón, errores digitales, e interfaces tecnológicas.

Estos referentes comparten la idea de generar emociones a través de la ambientación, la sugerencia y la transformación progresiva del espacio.

---

## Disparadores

Los principales disparadores del proyecto son:

* La sensación de caminar sola de noche.
* La luz de la pantalla del celular en un espacio oscuro.
* La idea de recibir un mensaje o una señal de origen desconocido.
* La mezcla entre lo girly y lo inquietante
* La percepción de que algo en el entorno es extraño, aunque no se pueda identificar exactamente qué es

La propuesta busca construir un terror suave y psicológico basado en la incertidumbre y en la alteración progresiva de la realidad.

---

## Estructura

La aplicación estará organizada en seis pantallas:

1. Pantalla de inicio: presentación de la obra e instrucciones de interacción.

2. Pantalla de navegación: permite visualizar las escenas principales y comenzar el recorrido.

3. Escena 1 – La Habitación:
   Un espacio oscuro y silencioso donde el único punto de luz es la pantalla de un celular que acaba de recibir un mensaje.

4. Escena 2 – El Pasillo:
   La persona abandona la habitación y el entorno comienza a deformarse y alterarse (las puertas cambian de lugar)

5. Escena 3 – La Sala:
   El espacio físico desaparece y se convierte en una composición abstracta de figuras geométricas, donde el usuario debe eliminar las que considere correctas para avanzar.

6. Pantalla final 1 y 2:
   Cierre de la experiencia mediante un último mensaje que sugiere si la señal fue recibida con éxito (en caso de haber eliminado las figuras vacías) o que la señal fue interrumpida (si el usuario eliminó las figuras sólidas)

---

## Herramientas de Processing (p5.js)

Para el desarrollo de la aplicación se utilizarán:

* Variables y condicionales.
* Funciones.
* Ciclos for.
* Arrays.
* Interacción mediante teclado y mouse.
* Animaciones utilizando frameCount.
* Transformaciones mediante translate() y rotate().
* Uso de transparencia y variaciones de color.
* Generación de partículas.
* Uso de noise() para movimientos orgánicos y cambios visuales.

---

## Paleta de Colores y Aspecto Visual

La propuesta adopta una estética cybercore, girly horror y de collage digital, combinando fotografías intervenidas con recursos gráficos inspirados en la estética de internet de principios de los 2000.

Paleta principal:

Negro profundo (#0D0D0D)
Rosa neón (#FF5FA8)
Blanco (#FFFFFF)

La pantalla permanece predominantemente oscura, permitiendo que el rosa y el blanco funcionen como puntos de atención. Los escenarios están construidos a partir de collages digitales que combinan fotografías, recortes e imágenes editadas, complementados con efectos de ruido, estática, partículas y destellos de luz. Esta combinación de elementos genera una atmósfera inquietante y refuerza la sensación de exploración propia del juego.

---

## Guion de Desarrollo

1. Definición del concepto y la estética general.
2. Investigación de referentes visuales y de terror psicológico.
3. Diseño de la estructura de pantallas y navegación.
4. Programación del sistema de escenas en p5.js.
5. Desarrollo del sistema generativo de partículas.
6. Incorporación de interacciones mediante teclado y mouse.
7. Selección y edición de imágenes para las escenas.
8. Construcción de las tres escenas principales y sus transiciones.
9. Construcción de los dos finales.
10. Ajuste final de colores, movimientos y atmósferas para reforzar la experiencia de misterio e incertidumbre.

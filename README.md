# El Empanao

Juego de fiesta para el móvil, de 3 a 16 personas. Es una sola página web, sin cuentas ni servidores propios, y también una app de Android.

## Cómo se usa
- **Con internet:** quien crea la partida abre la web o la app, elige Cole o Montón y enseña el QR. Los demás entran con el navegador, sin instalar nada.
- **Sin internet:** con la app de Android, al crear se activa «Jugar sin internet». Los demás se conectan a la misma wifi (o a la que comparte ese móvil) y escanean el QR.

El móvil que crea la partida es el que la lleva, así que no puede cerrarse del todo mientras se juega. Si se recarga, la partida sigue. Las fotos y respuestas van cifradas.

Para volver atrás está la flecha de arriba o el botón de atrás del móvil. En una partida pregunta antes: quien la creó puede volver a la sala o cancelarla para todos, y los demás pueden salirse.

## Reglas en corto
- **Gana quien más puntos tenga.** Se empieza con 3, van con un decimal, nunca bajan de 0 y se juega a 25 (o a 15, 40 o 60). Quien acaba con menos es El Empanao.
- **Cole:** preguntas de primaria (1 punto), ESO (2) y bachiller (3). Quien falla no suma y va a la sartén.
- **Montón:** no hay respuesta buena. Cada uno se lleva tantos puntos como gente haya puesto lo mismo. Quien va solo no suma y va a la sartén.
- Quien va a la sartén defiende lo suyo en voz alta y se vota cuál es la más mierda: pierde un punto.
- **El casino del horno:** apuestas con fichas de 0,2, 0,5 y 1, hasta 4 puntos, con una zanahoria de crupier. Si aciertas se multiplica lo apostado por la cuota, que calcula la app según lo que ha fallado cada uno en la partida. Si no, lo pierdes. A quien está a cero, la casa le fía 1.
- **La ruleta del horno** (se activa en Ajustes): cuando alguien llega a la mitad de la meta juegan todos. Rojo, negro, par o impar pagan ×2, las docenas ×3 y un número ×36, con un premio máximo. Después se vota si hay otra: por defecto hace falta el 80 % y son 3 tiradas como mucho.
- **El chopped:** la app avisa de que en las próximas rondas hay uno. Le sale otra pregunta y disimula. Si le pillan pierde puntos, y si no, se los quita a quien quiera.
- **Combinadas:** una lista de la compra secreta con 2 a 4 cosas que crees que van a pasar. Si salen todas, les quitas esos puntos a quien quieras. Si no, los pierdes tú.
- Casi todo se cambia o se apaga en Ajustes.

## Qué hay aquí
- `index.html`: el juego entero. `manifest.json` e `icono.png`: para ponerlo en la pantalla de inicio. `Empanao.apk`: la app.
- `firma/`: la firma de la app y su contraseña. No se publica nunca, y sin ella no se puede actualizar la app instalada.
- `fuente/`: el código. Se cambia ahí y se monta con `python3 fuente/build.py`.
  - `cole.js` y `monton.js`: las preguntas, una por línea. `textos.js`: lo que dicen la abuela, la zanahoria y el tutor.
  - `mesa.js`: las reglas. `pantallas.js`: las pantallas. `estilo.css`: el aspecto. `sonido.js`: los sonidos. `musica.js`: las piezas de música, escritas nota a nota, y cuándo suena cada una (`sintonia` en `juego.js`). `escena.js`: el fondo y las migas.
  - `android/apk.sh`: monta la app de Android (hay que subir `VERSION` cada vez).
  - `tutorial.js`: los pasos de «Cómo se juega» (textos y dibujos de ejemplo).
  - `pruebas/`: partidas simuladas con varios móviles. `equilibrio.mjs` juega cientos de golpe para ver cuánto duran y si las apuestas están equilibradas.

## Cómo añadir preguntas
- Cole: `nivel|asignatura|pregunta|respuesta;otra forma de decirla|tipo|pregunta para el chopped`. Nivel: P (primaria), E (ESO) o B (bachiller).
- Montón: `grupo|tipo|pregunta|pregunta para el chopped`. Con tipo `gente` se contesta tocando a alguien de la partida.

## Cómo se conecta
Por dos servidores públicos y gratuitos de mensajes (EMQX y HiveMQ). La clave va en el enlace y no pasa por ellos. No tienen garantía: si un día fallan los dos, sigue funcionando el modo sin internet de la app.

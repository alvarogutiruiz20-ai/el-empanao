# El Empanao

Juego de fiesta para el móvil, de 3 a 16 personas. Es una sola página web, sin cuentas ni servidores propios, y también una app de Android.

## Cómo se usa
- **Con internet:** quien crea la partida abre la web o la app, elige Cole o Montón y enseña el QR. Los demás entran con el navegador, sin instalar nada.
- **Sin internet:** con la app de Android, al crear se activa «Jugar sin internet». Los demás se conectan a la misma wifi (o a la que comparte ese móvil) y escanean el QR.

El móvil que crea la partida es el que la lleva, así que no puede cerrarse del todo mientras se juega. Si se recarga, la partida sigue. Las fotos y respuestas van cifradas.

Para volver atrás está la flecha de arriba o el botón de atrás del móvil. En una partida pregunta antes: quien la creó puede volver a la sala o cancelarla para todos, y los demás pueden salirse.

## Reglas en corto
- **Cole:** preguntas de primaria, ESO y bachiller. A la sartén va quien falla.
- **Montón:** no hay respuesta buena. A la sartén va quien no coincide con nadie.
- Quien va a la sartén defiende lo suyo en voz alta y se vota cuál es la más mierda: un punto. Los puntos son malos.
- **El chopped:** la app avisa de que en las próximas rondas hay uno. Le sale otra pregunta y disimula.
- **Combinadas:** una lista de la compra secreta con 2 a 4 cosas que crees que van a pasar. Si salen todas, repartes los puntos. Si no, te los comes.
- Casi todo se cambia o se apaga en Ajustes.

## Qué hay aquí
- `index.html`: el juego entero. `manifest.json` e `icono.png`: para ponerlo en la pantalla de inicio. `Empanao.apk`: la app.
- `firma/`: la firma de la app y su contraseña. No se publica nunca, y sin ella no se puede actualizar la app instalada.
- `fuente/`: el código. Se cambia ahí y se monta con `python3 fuente/build.py`.
  - `cole.js` y `monton.js`: las preguntas, una por línea. `textos.js`: lo que dicen la abuela y el tutor.
  - `mesa.js`: las reglas. `pantallas.js`: las pantallas. `estilo.css`: el aspecto. `sonido.js`: los sonidos. `musica.js`: las piezas de música, escritas nota a nota, y cuándo suena cada una (`sintonia` en `juego.js`). `escena.js`: el fondo y las migas.
  - `android/apk.sh`: monta la app de Android (hay que subir `VERSION` cada vez).
  - `tutorial.js`: los pasos de «Cómo se juega» (textos y dibujos de ejemplo).
  - `pruebas/`: partidas simuladas con varios móviles.

## Cómo añadir preguntas
- Cole: `nivel|asignatura|pregunta|respuesta;otra forma de decirla|tipo|pregunta para el chopped`. Nivel: P (primaria), E (ESO) o B (bachiller).
- Montón: `grupo|tipo|pregunta|pregunta para el chopped`. Con tipo `gente` se contesta tocando a alguien de la partida.

## Cómo se conecta
Por dos servidores públicos y gratuitos de mensajes (EMQX y HiveMQ). La clave va en el enlace y no pasa por ellos. No tienen garantía: si un día fallan los dos, sigue funcionando el modo sin internet de la app.

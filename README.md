# El Empanao

Juego de fiesta para el móvil, de 3 a 16 personas. Es una sola página web, sin cuentas ni servidores propios, y también una app de Android.

## Cómo se usa
- **Con internet:** quien crea la partida abre la web o la app, elige Cole o Montón y enseña el QR. Los demás entran con el navegador, sin instalar nada.
- **Sin internet:** con la app de Android, al crear se activa «Jugar sin internet». Los demás se conectan a la misma wifi (o a la que comparte ese móvil) y escanean el QR.

El móvil que crea la partida es el que la lleva, así que no puede cerrarse del todo mientras se juega. Si se recarga, la partida sigue. Las fotos y respuestas van cifradas.

Para volver atrás está la flecha de arriba o el botón de atrás del móvil. En una partida pregunta antes: quien la creó puede volver a la sala o cancelarla para todos, y los demás pueden salirse.

## Reglas en corto
- **Gana quien más puntos tenga.** Se empieza con 3, van con un decimal, nunca bajan de 0 y se juega a 25 (o a 15, 40 o 60). Quien acaba con menos es El Empanao.
- **Cole:** preguntas de primaria (1 punto), ESO (2), cultura general (2,5) y bachiller (3). Quien falla no suma y va a la sartén. Con «Cada vez más difícil» (ajuste, puesto de serie) se empieza con las de primaria y se acaba con las de bachiller. El «Modo adulto» (ajuste) saca sobre todo cultura general, luego ESO, luego primaria y muy poco bachiller, sin Mates, Física, Química ni Inglés de la ESO o bachiller.
- **Montón:** no hay respuesta buena. Cada uno se lleva tantos puntos como gente haya puesto lo mismo. Quien va solo no suma y va a la sartén.
- Todos los que van a la sartén caen juntos, se defienden en voz alta y los que se han librado votan la más mierda tocando su filete: pierde un punto (si empatan, los dos). Si caen todos, votan todos, pero no a sí mismos.
- Se puede jugar sin sartén (en Ajustes): quien falla se empana y pierde un punto, y al final los que pierden se doran juntos.
- **La nevera:** las respuestas salen en táperes cerrados con un papelito, en baldas de más a menos puntos. Vale lo mismo «un paraguas», «mi paraguas» y «paraguas», en mayúsculas, en plural o sin tilde.
- **Dar por buena:** si una respuesta mala también valía, la votáis en la nevera y puntúa. En ajustes se quita, o se elige si hacen falta más de la mitad de los demás o todos.
- **Las voces:** Cuki se presenta en las combinadas y lleva el casino; la abuela regaña en la cocina. Cada frase suena en un solo móvil, el de quien le toca según lo que pase, y nunca en dos a la vez.
- **La portada** es la cocina: la nevera llena de notas, el horno debajo de la encimera con el empanao encima, que habla si lo tocas, y la abuela fregando de espaldas.
- **La chuleta** (Cole): avisa 3 segundos al otro y luego ves durante 5, en directo, lo que está escribiendo. Se corta en los 5 últimos segundos y no se puede sacar si quedan menos de 13. En Ajustes se elige si hay 1, 2 o 3 por partida.
- **La apuesta rápida** sale en 1 de cada 5 rondas; en Ajustes se elige del 10 al 50 %.
- **A la pizarra** (Cole): en Ajustes también se elige en cuántas rondas sale, del 10 al 50 % (de serie, 20 %).
- **El casino del horno:** apuestas con chapas de refresco de 0,2, 0,5 y 1, hasta 4 puntos, con Cuki, la galleta crupier. Si aciertas se multiplica lo apostado por la cuota, que calcula la app según lo que ha fallado cada uno en la partida. Si no, lo pierdes. A quien está a cero, la casa le fía 1.
- **De la nevera al horno:** cuando entráis todos a la vez (a la ruleta, o a apostar por quien sale a la pizarra) la nevera se cierra, la cámara va al horno, se abre y entráis. Al salir, al revés. Tocando la pantalla se salta. Quien apuesta porque quiere entra con un fundido.
- **La ruleta del horno** (se activa en Ajustes): cuando alguien llega al 25, al 50 (de serie) o al 75 % de la meta, según el ajuste, se vota si abre el casino, y si sale que sí juegan todos. En Ajustes se puede hacer obligatoria la primera (se abre sin votar) y elegir el tiempo para apostar; si todos dan a listo, la bola sale sin esperar, y es la misma tirada en todos los móviles. Es una ruleta europea que es un exprimidor con un garbanzo por bola, con el mantel de croché entero: se arrastra la ficha (o se toca) y se deja en un número (×36), entre dos (×18), en una fila de tres (×12), en una esquina de cuatro (×9), en dos filas (×6), en una docena o columna (×3) o en color, par, impar o mitad (×2). Mientras se lleva la ficha se ve lo que cubre, lo que multiplica, lo que se gana y lo que cabe. **Tope de lo que se gana** (ajuste): puesto, ninguna jugada puede dar más de la mitad de la meta; quitado, un número puede ganar la partida. Después de cada tirada se vota si hay otra: por defecto hace falta el 80 % y son 3 como mucho.
- **La meta** se recomienda sola: 25 en Cole; en Montón, 25 hasta 4 personas, 40 de 5 a 7 y 60 desde 8. Se puede elegir otra.
- **El chopped:** la app avisa de que en las próximas rondas hay uno. Le sale otra pregunta y disimula. Si le pillan pierde puntos, y si no, se los quita a quien quiera.
- **Combinadas:** una lista de la compra secreta con 1 a 6 cosas que crees que van a pasar. Eliges de quién, qué, cuántas veces y cuántas fichas te juegas, y paga según lo difícil que sea. Si salen todas, les quitas esos puntos a quien quieras, en cuanto salgan. Si falla una, pierdes lo que te jugaste. A mitad se puede cerrar y cobrar una parte.
- En Ajustes, todo lo de jugarse los puntos (combinadas, apuesta rápida, a la pizarra, la ruleta y el tiempo para apostar) va junto en «El gambling», con un interruptor que lo quita o lo pone de golpe.
- Casi todo se cambia o se apaga en Ajustes. Con «Guardar cambios» se queda así para las próximas partidas, aunque se cierre la app.

## Qué hay aquí
- `index.html`: el juego entero. `manifest.json` e `icono.png`: para ponerlo en la pantalla de inicio. `Empanao.apk`: la app.
- `firma/`: la firma de la app y su contraseña. No se publica nunca, y sin ella no se puede actualizar la app instalada.
- `fuente/`: el código. Se cambia ahí y se monta con `python3 fuente/build.py`.
  - `cole.js` y `monton.js`: las preguntas, una por línea. `combinadas.js`: lo que se puede apuntar en la lista de la compra y cuánto paga (sale de jugar 900 partidas de mentira en un momento). `viaje.js`: el paso de la nevera al horno (su dibujo sale de `hornear/cuarto.py`). `textos.js`: lo que dicen la abuela, la zanahoria y el tutor.
  - `ruleta.js`: el viaje de la bola, la cámara y el arrastre de las fichas. Las reglas de la ruleta están en `mesa.js`. La rueda se dibuja con `hornear/exprimidor.py`.
  - `mesa.js`: las reglas. `pantallas.js`: las pantallas. `estilo.css`: el aspecto. `sonido.js`: los sonidos. `voces/`: las voces de Cuki y de la abuela, hechas con elevenlabs.io (plan gratis, sin uso comercial); `montar.py` prepara las frases. `voces.js`: qué se dice en cada escena y en qué móvil, para que nunca hablen dos a la vez. `musica.js`: las piezas de música, escritas nota a nota, y cuándo suena cada una (`sintonia` en `juego.js`). `escena.js`: el fondo y las migas.
  - `android/apk.sh`: monta la app de Android (hay que subir `VERSION` cada vez).
  - `tutorial.js`: «Cómo se juega»: el juego base paso a paso y los extras en desplegables (textos y dibujos de ejemplo).
  - `pruebas/`: partidas simuladas con varios móviles. `equilibrio.mjs` juega cientos de golpe para ver cuánto duran y si las apuestas están equilibradas. `ruleta.mjs`, `cae.mjs` y `gira.mjs` prueban la ruleta.

## Cómo añadir preguntas
- Cole: `nivel|asignatura|pregunta|respuesta;otra forma de decirla|tipo|pregunta para el chopped`. Nivel: P (primaria), E (ESO), G (cultura general) o B (bachiller).
- Montón: `grupo|tipo|pregunta|pregunta para el chopped`. Con tipo `gente` se contesta tocando a alguien de la partida.

## Cómo se conecta
Por dos servidores públicos y gratuitos de mensajes (EMQX y HiveMQ). La clave va en el enlace y no pasa por ellos. No tienen garantía: si un día fallan los dos, sigue funcionando el modo sin internet de la app.

/* ══ Lo que dice la abuela y los comentarios del boletín. {n} es el nombre ══ */
const DICE={
sala:["Pasad, que se enfría.","¿Ya estáis todos? Pues a la mesa.","Lavarse las manos, que os conozco."],
espera:["El que no conteste no cena.","Sin copiar, que tengo ojos en la nuca.","Venga, que se va el frío.","Piensa, hijo, piensa. O haz como que piensas."],
bien:["Mira qué listos. Hoy no se empana nadie.","Todos bien. Qué aburrimiento de cena.","Esto no me lo esperaba yo de vosotros."],
uno:["{n}, criatura, ¿tú desayunas?","A {n} le falta un hervor.","{n}, a ti te sentaban al lado de la ventana, ¿no?","Lo de {n} es de llevarlo al médico.","Pobre {n}. Y parecía normal.","A {n} se le ha ido la sesera con la grasa.","{n}, menos mal que eres buena gente."],
varios:["Entre todos no hacéis un filete.","Vaya bandeja de empanaos me ha salido.","Esto es una epidemia."],
caz:["¡Ya decía yo que olía a chopped!","Embutido detectado. ¡A la basura!","¿Tú te creías que ibas a colar en mi nevera?"],
mal:["Eso era filete de verdad, desgraciaos.","Habéis acusado a un inocente. Tonto, pero inocente.","Ni es chopped ni es ná. Es que es así."],
cuela:["¡Tres rondas con el chopped en la nevera y nadie lo ha olido!","Os la han metido doblada, con mortadela.","Y luego me decís que la que no ve soy yo."],
rev:["Por copiones. Hoy aquí solo cobra el raro.","Donde va Vicente, va la gente. Y se queda sin cenar."],
roto:["Se te ha caído la compra al suelo.","Eso te pasa por apostar en vez de estudiar.","Ni para hacer la compra vales."],
acaba:["¡A comer! A ver qué hay debajo del papel de aluminio.","Se acabó. Ahora vamos a ver quién está más hecho."],
final:["{n}, con ese rebozado no te reconoce ni tu madre.","Lo de {n} no es un filete, es un edredón.","A {n}, que alguien le ponga limón, a ver si espabila."],
/* Cuki, la galleta crupier del casino del horno. Siempre amable: ni ironías ni pullas */
cr_lista:["¿Qué creéis que va a pasar hoy? Apúntamelo.","Dime tus pronósticos, que yo te guardo la lista."],
cr_una:["¡Me gusta! Con otra más paga mucho mejor.","Apuntada. Dime otra o pégala ya."],
cr_vale:["¡Qué buena pinta tiene! Pégala cuando quieras.","Muy bien visto. ¿Otra más o la pegamos?"],
cr_llena:["¡Lista completa! Qué valiente."],
cr_pegada:["¡Guardada! No se la enseño a nadie.","Hecho. Ojalá se cumplan todas."],
cr_sin:["Sin problema. Otro día será."],
cr_hola:["¡Hola! Qué alegría veros por aquí.","¡Bienvenidos! Poneos a gusto, que aquí se está calentito.","¡Hagan juego! Mucha suerte a todos.","Pasad, pasad. Os tenía la mesa preparada."],
cr_como:["Arrastra una ficha y suéltala donde más te guste.","Lleva tus fichas a los números que quieras. ¡Mucha suerte!"],
cr_poco:["Buena manera de empezar.","Poquito a poco también se gana.","¡Me gusta! Con calma y buena letra."],
cr_ficha:["Excelente elección.","¡Qué buen gusto tienes!","Muy bien visto.","Me encanta esa jugada.","Ahí hay muy buena pinta."],
cr_todo:["¡Qué valiente! Te deseo toda la suerte.","¡Con todo! Cruzo los dedos por ti.","¡Vamos allá! Yo voy contigo."],
cr_hecho:["Excelente elección. ¡Mucha suerte!","Apuntado. Ojalá salga el tuyo.","¡Listo! Cruzo las miguitas por ti.","Muy buena jugada. Vamos a ver qué dice la suerte."],
cr_mira:["Tranquilidad, que lo vas a hacer genial.","Respira. ¡Tú puedes con esto!","Yo confío en ti."],
cr_cero:["Esta la vemos juntos. ¡Ya verás cómo remontas!","Quédate conmigo, que en la próxima vuelves."],
cr_gana:["¡Enhorabuena! Te lo mereces.","¡Bravo! Qué alegría me has dado.","¡Toma ya! Qué bien has jugado."],
cr_pierde:["¡Uy, qué cerquita! A la próxima va la tuya.","No pasa nada. Lo has hecho muy bien.","Ánimo, que queda mucha partida."],
cr_abre:["¿Os apetece una ruleta? Me haría mucha ilusión.","Tengo la mesa lista. ¿Jugamos?"],
cr_otra:["¿Echamos otra? Yo encantada.","Lo estamos pasando muy bien. ¿Una más?"],
cr_si:["¡Qué bien! Fichas a la mesa.","¡Genial! Vamos a por ella."],
cr_no:["¡Gracias por venir! Volved cuando queráis.","Ha sido un placer. ¡Mucha suerte con el resto!"],
empate:["Todos iguales. Ni para ganar os ponéis de acuerdo."]};
/* Boletín: comentarios según la nota de cada asignatura (0-2, 3-4, 5-6, 7-8, 9-10) */
const NOTA=[
["No es que no llegue, es que no ha salido de casa.","Hemos corregido el examen con pena.","Ha puesto bien el nombre. Con dudas.","El libro lo devolvió con el plástico.","Sabe menos que el pupitre.","Le preguntas la hora y suspende.","Ni copiando. Y copió.","Un cenicero habría sacado lo mismo."],
["Lo intenta. No se nota, pero lo intenta.","Confunde pensar con poner cara.","Con esfuerzo, llega a mediocre.","Atiende cuando suena el timbre.","Tiene capacidad. La tiene vacía."],
["Un cinco raspado, como su personalidad.","Aprueba por cansancio del profesor.","Ni frío ni calor. Como un sándwich de gasolinera.","Ha acertado lo que venía en el dibujo."],
["Bien. Se habrá sentado al lado de alguien.","Notable. Hemos mandado revisar el examen.","Sorprende para bien, que ya era hora."],
["Sobresaliente. Y de qué le sirve, si no liga.","Huele a empollar desde el pasillo.","Diez en esto y cero en calle.","Lo sabe todo menos cuándo callarse."]];
/* Comentario general según la media (0-3, 3-5, 5-7, 7-9, 9-10) */
const TUTOR=[
["{n} es la prueba de que se puede respirar sin usar el cerebro. Recomendamos plancha, no estudios.","Hemos hablado con sus padres. Dicen que ya lo sabían y que devoluciones no se admiten.","{n} no repite curso porque el curso ha pedido no repetir con {n}.","En clase, {n} hace bulto. Y ni eso lo hace bien."],
["{n} tiene un gran futuro sujetando puertas.","A {n} se le ve venir. Despacio, porque va empanao.","{n} se deja llevar por las malas compañías: sus propias ideas.","Buen fondo. El problema es encontrarlo."],
["{n} cumple. Como cumple un yogur caducado de ayer.","{n} ni molesta ni ayuda. Podría ser una planta.","Va tirando. Cuesta abajo, pero tirando."],
["{n} promete. Lleva prometiendo desde primero.","{n} tiene buena cabeza. Lástima del uso.","{n} va bien, y por favor que deje de decirlo."],
["{n} lo ha acertado casi todo. En el recreo no tiene con quién hablar.","Matrícula para {n}. Que alguien le presente gente.","{n} ya ha corregido este boletín. Tenía dos comas mal."]];
const ALMA={mucho:["Sois la misma persona con dos móviles.","Compartís neurona. Hoy iba justita.","Buscaos un piso."],poco:["Vive en su propio planeta, y sin cobertura.","Piensa distinto. O no piensa.","No coincide ni con su reflejo."]};

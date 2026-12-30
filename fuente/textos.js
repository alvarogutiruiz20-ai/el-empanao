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
/* La zanahoria, crupier del casino del horno */
cr_hola:["Hagan juego, señores. Hagan juego.","Bienvenidos al casino. Aquí se entra crudo y se sale frito.","Pasen, pasen. A 180 grados se piensa mejor.","Buenas noches. ¿Qué van a perder hoy los señores?","Adelante. La casa invita al calor."],
cr_poco:["Vaya, un gran inversor.","Con eso le pongo un colín y gracias.","Tomo nota: apuesta usted con miedo.","¿Le traigo cambio en migas?"],
cr_ficha:["Muy buen gusto, si me permite.","Se ve que usted entiende.","Una cantidad con mucha clase.","Me gusta cómo brilla usted con esta luz."],
cr_todo:["¡Señoras y señores, tenemos un valiente!","Todo un caballo ganador. O un burro.","Así se arruinó mi primo el nabo."],
cr_hecho:["Excelente elección. No va más.","Excelente elección. Yo habría hecho lo contrario.","Apuntado queda. Ya no hay vuelta atrás.","Magnífico. Que la suerte le pille confesado.","Sabia decisión. Le guardo el abrigo."],
cr_mira:["Hablan de usted. Bien no, pero hablan.","Tranquilidad. Solo se juegan su fama.","Respire. Aquí todos han pasado por el horno."],
cr_cero:["Sin fichas no hay paraíso. Mire y aprenda.","Usted hoy viene a ver escaparates."],
cr_gana:["¡Enhorabuena! La casa llora por dentro.","Paga la casa. Con dolor, pero paga.","¡Qué arte! Vuelva pronto, que esto hay que recuperarlo."],
cr_pierde:["Qué lástima. Qué lastimita más grande.","La banca le da las gracias.","No se lo tome a mal. Tómeselo con pan.","Casi. Bueno, casi no: nada."],
cr_otra:["¿Otra tirada? El horno sigue caliente.","¿Se van ya? Si ahora viene la buena."],
cr_si:["¡Así me gusta! Fichas a la mesa.","Sabía yo que aquí había vicio."],
cr_no:["Se cierra el casino. Dejen propina.","Una retirada a tiempo es una victoria. Eso dicen los que pierden."],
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

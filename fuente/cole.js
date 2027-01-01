/* Versión Cole. Una pregunta por línea:
   nivel|asignatura|pregunta|respuesta;otras formas de decirla|tipo|pregunta parecida para el chopped (se puede dejar vacía)
   Nivel: P primaria, E ESO, G cultura general, B bachiller. Tipo: num, año, sitio, persona, animal, cosa, palabra.
   Si no hay pregunta parecida, al chopped le sale otra cualquiera del mismo tipo. */
const COLE=`
P|Mates|¿Cuánto es 7 por 8?|56|num|¿Cuánto es 6 por 9?
P|Mates|¿Cuánto es 9 por 6?|54|num|¿Cuánto es 7 por 8?
P|Mates|¿Cuánto es 12 por 12?|144|num|¿Cuánto es 11 por 11?
P|Mates|¿Cuántos lados tiene un hexágono?|6|num|¿Cuántos lados tiene un octógono?
P|Mates|¿Cuántos lados tiene un pentágono?|5|num|¿Cuántos lados tiene un heptágono?
P|Mates|¿Cuánto es la mitad de 250?|125|num|¿Cuánto es la cuarta parte de 1.000?
P|Mates|¿Cuántos minutos son dos horas y media?|150|num|¿Cuántos minutos son dos horas?
P|Mates|¿Cuántos segundos tiene una hora?|3600|num|¿Cuántos minutos tiene un día entero?
P|Mates|¿Cuántas unidades son dos docenas y media?|30|num|¿Cuántas unidades son tres docenas?
P|Mates|¿Cuánto es 100 menos 37?|63|num|¿Cuánto es 100 menos 27?
P|Mates|¿Cuántas caras tiene un dado normal?|6|num|¿Cuántas esquinas tiene un cubo?
P|Mates|¿Cuántos grados tiene un ángulo recto?|90|num|¿Cuántos grados suman los ángulos de un triángulo?
P|Mates|¿Cómo se llama el triángulo que tiene los tres lados iguales?|equilátero;equilatero|palabra|¿Cómo se llama el triángulo que tiene solo dos lados iguales?
P|Mates|¿Cómo se llama el resultado de una multiplicación?|producto;el producto|palabra|¿Cómo se llama el resultado de una división?
P|Mates|¿Cuánto es 1.000 dividido entre 8?|125|num|¿Cuánto es 1.000 dividido entre 5?
P|Mates|¿Cuántos gramos son un kilo y cuarto?|1250|num|¿Cuántos gramos son tres cuartos de kilo?
P|Mates|¿Cuántos centímetros hay en 3 metros y medio?|350|num|¿Cuántos centímetros hay en 2 metros y medio?
P|Mates|Si un pantalón de 40 euros está al 25 % de descuento, ¿cuánto pagas?|30|num|¿Cuánto es el 25 % de 40?
P|Mates|¿Qué número romano es XIX?|19|num|¿Qué número romano es XXI?
P|Mates|¿Qué número romano es la L?|50|num|¿Qué número romano es la C?
P|Naturales|¿Cuántas patas tiene una araña?|8|num|¿Cuántas patas tiene una hormiga?
P|Naturales|¿Cuántas patas tiene una mosca?|6|num|¿Cuántas patas tiene una araña?
P|Naturales|¿Qué planeta está más cerca del Sol?|Mercurio|cosa|¿Cuál es el planeta más grande del sistema solar?
P|Naturales|¿Cuál es el planeta más grande del sistema solar?|Júpiter|cosa|¿Qué planeta es famoso por sus anillos?
P|Naturales|¿A qué planeta llaman el planeta rojo?|Marte|cosa|¿Qué planeta está más cerca del Sol?
P|Naturales|¿Cuántos planetas tiene el sistema solar?|8|num|¿Cuántos días tarda la Luna en dar la vuelta a la Tierra, más o menos?
P|Naturales|¿Cuántos huesos tiene un adulto?|206|num|¿Cuántos días tiene un año bisiesto?
P|Naturales|¿Cuál es el hueso más largo del cuerpo?|fémur;el femur|cosa|¿Qué hueso protege el cerebro?
P|Naturales|¿Qué gas necesitamos respirar para vivir?|oxígeno;o2;el oxigeno|cosa|¿Qué gas echamos al soltar el aire?
P|Naturales|¿Cómo se llaman los animales que solo comen plantas?|herbívoros;herbivoro|palabra|¿Cómo se llaman los animales que comen de todo?
P|Naturales|¿Cómo se llama la cría de la vaca?|ternero;ternera;becerro;becerra|animal|¿Cómo se llama la cría de la oveja?
P|Naturales|¿Cómo se llama la cría del caballo?|potro;potrillo;potra|animal|¿Cómo se llama la cría de la cabra?
P|Naturales|¿En qué se convierte un renacuajo?|rana;en rana;sapo;rana o sapo|animal|¿En qué se convierte una oruga?
P|Naturales|¿Cuál es el animal más grande del mundo?|ballena azul;la ballena azul;ballena|animal|¿Cuál es el animal terrestre más grande?
P|Naturales|¿Cuál es el animal terrestre más rápido?|guepardo;chita;onza|animal|¿Qué animal tiene el cuello más largo?
P|Naturales|¿Qué mamífero puede volar?|murciélago;el murcielago|animal|¿Qué ave no puede volar y vive en la Antártida?
P|Naturales|¿Qué parte de la planta absorbe el agua del suelo?|raíz;raices;las raices;la raiz|cosa|¿Qué parte de la planta la sujeta de pie?
P|Naturales|¿Cómo se llama el proceso con el que las plantas fabrican su alimento?|fotosíntesis;la fotosintesis|palabra|¿Cómo se llama el paso de líquido a gas?
P|Naturales|¿A cuántos grados hierve el agua al nivel del mar?|100;100 grados|num|¿A cuántos grados se congela el agua?
P|Naturales|¿Cuántas estaciones tiene el año?|4|num|¿Cuántos puntos cardinales hay?
P|Naturales|¿Qué órgano bombea la sangre?|corazón;el corazon|cosa|¿Qué órgano usamos para respirar?
P|Naturales|¿Con qué órgano respiran los peces?|branquias;las branquias;agallas|cosa|¿Con qué órgano respiramos nosotros?
P|Naturales|¿Cuántos dientes tiene un adulto con la boca completa?|32|num|¿Cuántos dientes de leche tiene un niño?
P|Naturales|¿Cuántos ojos tienen la mayoría de las arañas?|8|num|¿Cuántos brazos tiene un pulpo?
P|Naturales|¿Cuál es la estrella más cercana a la Tierra?|Sol;el sol|cosa|¿Cuál es el satélite de la Tierra?
P|Naturales|¿Cuántos estómagos o cámaras tiene el estómago de una vaca?|4|num|¿Cuántas jorobas tiene un camello?
P|Naturales|¿Qué insecto fabrica la miel?|abeja;abejas;la abeja|animal|¿Qué insecto pica y chupa sangre en verano?
P|Naturales|¿Cómo se llaman los animales que nacen de un huevo?|ovíparos;oviparo|palabra|¿Cómo se llaman los animales que nacen del vientre de su madre?
P|Geografía|¿Cuál es la capital de Francia?|París|sitio|¿Cuál es la capital de Bélgica?
P|Geografía|¿Cuál es la capital de Italia?|Roma|sitio|¿En qué ciudad italiana se va en góndola?
P|Geografía|¿Cuál es la capital de Portugal?|Lisboa|sitio|¿Qué ciudad portuguesa da nombre a un vino dulce?
P|Geografía|¿Cuál es la capital de Alemania?|Berlín|sitio|¿En qué ciudad alemana se celebra el Oktoberfest?
P|Geografía|¿Cuál es el río más largo de la península ibérica?|Tajo;el tajo|sitio|¿Cuál es el río más caudaloso de España?
P|Geografía|¿Qué río pasa por Sevilla?|Guadalquivir;el guadalquivir|sitio|¿Qué río pasa por Badajoz?
P|Geografía|¿Qué río pasa por Zaragoza?|Ebro;el ebro|sitio|¿Qué río pasa por Valladolid?
P|Geografía|¿Cuántas provincias tiene Andalucía?|8|num|¿Cuántas provincias tiene Extremadura?
P|Geografía|¿Cuántas comunidades autónomas tiene España, sin contar Ceuta y Melilla?|17|num|¿Cuántas provincias tiene España?
P|Geografía|¿Cuál es la montaña más alta de España?|Teide;el teide|sitio|¿Cuál es la montaña más alta de la península?
P|Geografía|¿Cuál es la capital de Extremadura?|Mérida|sitio|¿Qué ciudad extremeña tiene un aeropuerto?
P|Geografía|¿Qué océano hay entre España y América?|Atlántico;oceano atlantico;el atlantico|sitio|¿Cuál es el océano más grande del mundo?
P|Geografía|¿En qué continente está Egipto?|África|sitio|¿En qué continente está la India?
P|Geografía|¿Cuántos continentes se estudian en el cole en España, contando la Antártida?|6|num|¿Cuántos océanos hay?
P|Geografía|¿Con cuántos países tiene frontera España, contando Andorra, Marruecos y Gibraltar como británico?|5|num|¿Cuántos archipiélagos tiene España?
P|Geografía|¿Qué provincia andaluza no tiene mar y es famosa por el aceite?|Jaén|sitio|¿Qué provincia andaluza tiene la Mezquita?
P|Geografía|¿En qué ciudad está la Alhambra?|Granada|sitio|¿En qué ciudad está la Giralda?
P|Geografía|¿En qué ciudad está la Giralda?|Sevilla|sitio|¿En qué ciudad está la Mezquita?
P|Geografía|¿Cuál es el país más grande del mundo?|Rusia|sitio|¿Cuál es el país con más habitantes del mundo?
P|Geografía|¿Cuál es el país más pequeño del mundo?|Vaticano;el vaticano;ciudad del vaticano|sitio|¿Qué país tan pequeño está entre España y Francia?
P|Geografía|¿Qué estrecho separa España de Marruecos?|Gibraltar;estrecho de gibraltar;el de gibraltar|sitio|¿Qué ciudad española está en la costa de África?
P|Lengua|¿Qué tipo de palabra es «rápidamente»?|adverbio;un adverbio|palabra|¿Qué tipo de palabra es «rápido» en «coche rápido»?
P|Lengua|¿Qué tipo de palabra es «bonito»?|adjetivo;un adjetivo|palabra|¿Qué tipo de palabra es «mesa»?
P|Lengua|¿Cómo se llama una palabra que significa lo contrario que otra?|antónimo;antonimos|palabra|¿Cómo se llama una palabra que significa lo mismo que otra?
P|Lengua|¿Cuántas letras tiene el abecedario español?|27|num|¿Cuántas letras tiene el abecedario inglés?
P|Lengua|¿Cuántas sílabas tiene «murciélago»?|4|num|¿Cuántas vocales distintas tiene «murciélago»?
P|Lengua|¿Cuántas sílabas tiene «hipopótamo»?|5|num|¿Cuántas sílabas tiene «elefante»?
P|Lengua|¿Quién escribió el Quijote?|Cervantes;miguel de cervantes|persona|¿Quién era el escudero de don Quijote?
P|Lengua|¿Cómo se llama el escudero de don Quijote?|Sancho Panza;sancho|persona|¿Cómo se llama la amada de don Quijote?
P|Lengua|¿Cómo se llama el caballo de don Quijote?|Rocinante|animal|¿Qué animal montaba Sancho Panza?
P|Lengua|¿Cuál es el femenino de «caballo»?|yegua|animal|¿Cuál es el femenino de «toro»?
P|Lengua|¿Cuál es el femenino de «carnero»?|oveja|animal|¿Cuál es la hembra del zorro?
P|Lengua|«Aguja» lleva tilde, ¿en qué letra?|en ninguna;ninguna;no lleva;no lleva tilde;no;en ninguno|palabra|«Árbol» lleva tilde, ¿en qué letra?
P|Lengua|¿Cómo se llama una palabra con la fuerza en la última sílaba?|aguda;agudas|palabra|¿Cómo se llama una palabra con la fuerza en la penúltima sílaba?
P|Lengua|Un grupo de abejas es un…|enjambre;colmena|palabra|Un grupo de peces es un…
P|Lengua|Un grupo de lobos es una…|manada;jauria|palabra|Un grupo de ovejas es un…
P|Lengua|¿Cuál es el participio de «romper»?|roto|palabra|¿Cuál es el participio de «escribir»?
P|Lengua|«Yo ___ en el examen» con el verbo caber, en presente.|quepo|palabra|«Yo ___ la verdad» con el verbo saber, en presente.
P|Inglés|¿Cómo se dice «martes» en inglés?|tuesday|palabra|¿Cómo se dice «jueves» en inglés?
P|Inglés|¿Cómo se dice «miércoles» en inglés?|wednesday|palabra|¿Cómo se dice «lunes» en inglés?
P|Inglés|¿Qué animal es un «turkey»?|pavo;un pavo|animal|¿Qué animal es un «duck»?
P|Inglés|¿Qué significa «kitchen»?|cocina;la cocina|cosa|¿Qué significa «chicken»?
P|Inglés|¿Qué significa «spoon»?|cuchara;una cuchara|cosa|¿Qué significa «fork»?
P|Inglés|¿Cómo se escribe el número 12 en inglés?|twelve|palabra|¿Cómo se escribe el número 20 en inglés?
P|Inglés|¿Cuál es el plural de «child»?|children|palabra|¿Cuál es el plural de «woman»?
P|Inglés|¿Qué significa «butterfly»?|mariposa;una mariposa|animal|¿Qué significa «fly» si es un bicho?
P|Inglés|¿Qué mes es «August»?|agosto|palabra|¿Qué mes es «April»?
P|Historia|¿Quién llegó a América en 1492?|Colón;cristobal colon|persona|¿Qué reina pagó el primer viaje de Colón?
P|Historia|¿En qué año llegó Colón a América?|1492|año|¿En qué año murió Franco?
P|Historia|¿Cómo se llamaba la carabela que no era ni la Pinta ni la Niña?|Santa María;la santa maria|cosa|¿Cómo se llama el barco que se hundió por un iceberg en 1912?
P|Historia|¿Qué construían los faraones para que los enterraran?|pirámides;piramide;las piramides|cosa|¿Qué usaban los romanos para llevar el agua a las ciudades?
P|Historia|¿Qué pueblo construyó el acueducto de Segovia?|romanos;los romanos;roma|palabra|¿Qué pueblo construyó la Alhambra?
P|Historia|¿Qué descubrieron los hombres de la Prehistoria para calentarse?|fuego;el fuego|cosa|¿Qué invento redondo cambió el transporte?
P|Música|¿Cuántas líneas tiene un pentagrama?|5|num|¿Cuántas notas musicales hay, de do a si?
P|Música|¿Qué nota va después de fa?|sol|palabra|¿Qué nota va después de sol?
P|Música|¿Qué instrumento obligaban a tocar a todo el mundo en el cole?|flauta;la flauta;flauta dulce|cosa|¿Qué instrumento tiene teclas blancas y negras?
P|Música|¿Cuántas cuerdas tiene una guitarra española?|6|num|¿Cuántas cuerdas tiene un violín?
P|Plástica|¿Qué color sale si mezclas azul y amarillo?|verde|palabra|¿Qué color sale si mezclas rojo y azul?
P|Plástica|¿Qué color sale si mezclas rojo y amarillo?|naranja|palabra|¿Qué color sale si mezclas rojo y blanco?
P|Plástica|¿Quién pintó el Guernica?|Picasso;pablo picasso|persona|¿Quién pintó Las meninas?
P|Gimnasia|¿Cuántos jugadores de cada equipo hay en el campo en un partido de fútbol?|11|num|¿Cuántos jugadores de cada equipo hay en la pista en fútbol sala?
P|Gimnasia|¿Cuántos jugadores de cada equipo hay en la pista en baloncesto?|5|num|¿Cuántos jugadores de cada equipo hay en la pista en voleibol?
P|Gimnasia|¿Cuántos anillos tiene la bandera olímpica?|5|num|¿Cada cuántos años son los Juegos Olímpicos de verano?
P|Mates|¿Cuánto es 8 por 8?|64|num|¿Cuánto es 8 por 9?
P|Mates|¿Cuánto es 7 por 6?|42|num|¿Cuánto es 7 por 4?
P|Mates|¿Cuánto es 9 por 9?|81|num|¿Cuánto es 7 por 9?
P|Mates|¿Cuánto es 15 por 4?|60|num|¿Cuánto es 15 por 3?
P|Mates|¿Cuánto es 25 por 4?|100|num|¿Cuánto es 25 por 3?
P|Mates|¿Cuánto es 1.000 menos 1?|999|num|¿Cuánto es 1.000 menos 10?
P|Mates|¿Cuánto es el doble de 75?|150|num|¿Cuánto es el triple de 75?
P|Mates|¿Cuánto es 96 dividido entre 8?|12|num|¿Cuánto es 72 dividido entre 8?
P|Mates|¿Cuántos días son 6 semanas?|42|num|¿Cuántos días son 5 semanas?
P|Mates|¿Cuántos minutos son tres cuartos de hora?|45|num|¿Cuántos minutos son un cuarto de hora?
P|Mates|¿Cuántos años son un siglo y medio?|150|num|¿Cuántos años son dos décadas?
P|Mates|¿Cuántos lados tiene un decágono?|10|num|¿Cuántos lados tiene un eneágono?
P|Mates|¿Cuántas aristas tiene un cubo?|12|num|¿Cuántas caras tiene un cubo?
P|Mates|¿Cuántos mililitros tiene un litro?|1000;mil|num|¿Cuántos mililitros tiene medio litro?
P|Mates|¿Cuántos kilos son una tonelada?|1000;mil|num|¿Cuántos kilos son media tonelada?
P|Mates|¿Cómo se llama el número de arriba de una fracción?|numerador|palabra|¿Cómo se llama el número de abajo de una fracción?
P|Mates|¿Cómo se llama la línea que va del centro de un círculo hasta el borde?|radio|palabra|¿Cómo se llama la línea que cruza un círculo de lado a lado pasando por el centro?
P|Mates|¿Cómo se llama el ángulo que mide más de 90 grados?|obtuso;angulo obtuso|palabra|¿Cómo se llama el ángulo que mide menos de 90 grados?
P|Mates|¿Qué número romano es la D?|500|num|¿Qué número romano es la M?
P|Mates|Vas en una carrera y adelantas al segundo. ¿En qué puesto te pones?|segundo;2;el segundo;en segundo|num|Vas en una carrera y adelantas al tercero. ¿En qué puesto te pones?
P|Mates|¿Cuánto es 3 + 2 × 4?|11|num|¿Cuánto es 2 + 3 × 5?
P|Mates|Repartes 50 caramelos entre 8 niños. ¿Cuántos sobran?|2|num|Repartes 50 caramelos entre 7 niños. ¿Cuántos sobran?
P|Naturales|¿Cómo se llama el satélite de la Tierra?|Luna|cosa|¿Cómo se llama la galaxia en la que vivimos?
P|Naturales|¿Cómo se llama la galaxia en la que vivimos?|Vía Láctea|cosa|¿Cómo se llama la estrella más cercana a la Tierra?
P|Naturales|¿Cuál es el animal más alto del mundo?|jirafa|animal|¿Qué animal se pasa el día colgado de una rama y va lentísimo?
P|Naturales|¿Cómo se llama la cría del cerdo?|lechón;cochinillo;lechona;cerdito;cochinito|animal|¿Cómo se llama la cría de la gallina?
P|Naturales|¿Cómo se llama la cría de la oveja?|cordero;borrego;corderito|animal|¿Cómo se llama la cría de la cabra?
P|Naturales|¿Cómo se llama la cría del lobo?|lobezno;lobato|animal|¿Cómo se llama la cría del ciervo?
P|Naturales|¿Cómo se llama la casa de las abejas?|colmena;panal|palabra|¿Cómo se llama la casa de las hormigas?
P|Naturales|¿Cómo se llaman los animales que solo comen carne?|carnívoros|palabra|¿Cómo se llaman los animales que comen de todo?
P|Naturales|¿Cómo se llaman los animales que tienen columna vertebral?|vertebrados|palabra|¿Cómo se llaman los animales que no tienen columna vertebral?
P|Naturales|La rana, ¿es reptil, anfibio o mamífero?|anfibio|palabra|La serpiente, ¿es reptil, anfibio o mamífero?
P|Naturales|El delfín, ¿es pez o mamífero?|mamífero|palabra|El tiburón, ¿es pez o mamífero?
P|Naturales|¿Cuántas patas tiene un cangrejo, contando las pinzas?|10|num|¿Cuántos brazos tiene un pulpo?
P|Naturales|¿Cuántos brazos tiene normalmente una estrella de mar?|5|num|¿Cuántas patas tiene una hormiga?
P|Naturales|¿Qué animal cambia de color para esconderse?|camaleón|animal|¿Qué animal se hace una bola con pinchos?
P|Naturales|¿Qué animal lleva a su cría en una bolsa y va dando saltos?|canguro|animal|¿Qué animal es blanco y negro y come bambú?
P|Naturales|¿Qué animal es blanco y negro y come bambú?|panda;oso panda|animal|¿Qué animal es blanco y negro y parece un caballo?
P|Naturales|¿Qué animal guarda agua o grasa en sus jorobas?|camello;dromedario|animal|¿Qué animal tiene trompa?
P|Naturales|¿De qué animal sale la lana?|oveja|animal|¿De qué animal sale el jamón?
P|Naturales|¿Cómo se llama el paso de sólido a líquido?|fusión;derretirse;fundirse|palabra|¿Cómo se llama el paso de líquido a sólido?
P|Naturales|¿Cómo se llama el paso de líquido a gas?|evaporación;vaporización;ebullición;evaporarse|palabra|¿Cómo se llama el paso de sólido a líquido?
P|Naturales|¿Con qué órgano pensamos?|cerebro|cosa|¿Con qué órgano respiramos?
P|Naturales|¿Cuántos pulmones tenemos?|2|num|¿Cuántos corazones tenemos?
P|Naturales|¿Cuáles son los dientes que tienen punta, como los de los vampiros?|colmillos;caninos|cosa|¿Cuáles son los dientes de atrás, los de masticar?
P|Naturales|¿Cómo se llama la marca que nos queda en la barriga del cordón?|ombligo|cosa|¿Cómo se llama lo que une la mano con el brazo?
P|Naturales|¿Qué parte del ojo es la negra del centro?|pupila|cosa|¿Qué parte del ojo es la de color?
P|Naturales|¿Cómo se llama la parte del ojo que puede ser azul, verde o marrón?|iris|cosa|¿Cómo se llama la parte negra del centro del ojo?
P|Naturales|¿En qué estación se les caen las hojas a los árboles?|otoño|palabra|¿En qué estación salen las flores?
P|Naturales|¿En qué mes empieza el verano en España?|junio|palabra|¿En qué mes empieza el invierno en España?
P|Naturales|¿Cuántos días tiene un año bisiesto?|366|num|¿Cuántos días tiene un año normal?
P|Naturales|¿Cada cuántos años hay un año bisiesto?|4|num|¿Cuántos días tiene febrero en un año bisiesto?
P|Naturales|¿Cuánto tarda la Tierra en dar una vuelta sobre sí misma? En horas.|24|num|¿Cuánto tarda la Tierra en dar la vuelta al Sol? En meses.
P|Naturales|¿Por dónde sale el Sol?|este;por el este|palabra|¿Por dónde se pone el Sol?
P|Naturales|¿En qué se convierte una uva al secarse?|pasa|cosa|¿Con qué fruta se hace el vino?
P|Naturales|¿De qué árbol salen las bellotas?|encina;alcornoque;roble|cosa|¿De qué árbol salen las aceitunas?
P|Naturales|¿De qué árbol salen los piñones?|pino|cosa|¿De qué árbol salen los dátiles?
P|Naturales|¿Qué sentido usamos con la lengua?|gusto|palabra|¿Qué sentido usamos con la nariz?
P|Naturales|¿Cuántos sentidos tenemos, según el cole?|5|num|¿Cuántos colores se cuentan en el arcoíris?
P|Naturales|¿Cuántos colores se dice que tiene el arcoíris?|7|num|¿Cuántas estaciones tiene el año?
P|Geografía|¿Cuántos océanos hay, según los libros de ahora?|5|num|¿Cuántos puntos cardinales hay?
P|Geografía|¿Cuál es el océano más grande?|Pacífico|sitio|¿Cuál es el océano más pequeño?
P|Geografía|¿Cuál es la capital de España?|Madrid|sitio|¿Cuál es la capital de Cataluña?
P|Geografía|¿Cuál es la capital de Inglaterra?|Londres|sitio|¿Cuál es la capital de Irlanda?
P|Geografía|¿Cuál es la capital de Andalucía?|Sevilla|sitio|¿Cuál es la capital de Galicia?
P|Geografía|¿Cuál es la capital de Galicia?|Santiago de Compostela;Santiago|sitio|¿Cuál es la capital de Aragón?
P|Geografía|¿Cuál es la capital de Aragón?|Zaragoza|sitio|¿Cuál es la capital de Asturias?
P|Geografía|¿Cuál es la capital de Asturias?|Oviedo|sitio|¿Cuál es la capital de Cantabria?
P|Geografía|¿Cuál es la capital del País Vasco?|Vitoria;Vitoria-Gasteiz;Gasteiz|sitio|¿Cuál es la capital de Navarra?
P|Geografía|¿Cuál es la capital de Castilla-La Mancha?|Toledo|sitio|¿Cuál es la capital de La Rioja?
P|Geografía|¿Cuántas son las islas Canarias, contando La Graciosa?|8|num|¿Cuántas provincias tiene Extremadura?
P|Geografía|¿Cuál es la isla más grande de las Baleares?|Mallorca|sitio|¿Cuál es la isla más grande de las Canarias?
P|Geografía|¿Qué mar baña Málaga?|Mediterráneo;mar mediterraneo|sitio|¿Qué océano baña Huelva?
P|Geografía|¿Qué río pasa por Toledo?|Tajo|sitio|¿Qué río pasa por Valladolid?
P|Geografía|¿Qué río llega al mar en Oporto?|Duero|sitio|¿Qué río pasa por Córdoba?
P|Geografía|¿En qué ciudad está la Mezquita con los arcos rojos y blancos?|Córdoba|sitio|¿En qué ciudad está la Alhambra?
P|Geografía|¿En qué ciudad está la Torre Eiffel?|París|sitio|¿En qué ciudad está el Coliseo?
P|Geografía|¿En qué ciudad está el Coliseo?|Roma|sitio|¿En qué ciudad está el Big Ben?
P|Geografía|¿En qué ciudad está la Estatua de la Libertad?|Nueva York;New York|sitio|¿En qué ciudad está el Cristo Redentor?
P|Geografía|¿En qué país está la torre de Pisa?|Italia|sitio|¿En qué país está la Torre Eiffel?
P|Geografía|¿De qué país son los canguros?|Australia|sitio|¿De qué país son los pandas?
P|Geografía|¿De qué país es la bandera con una hoja de arce?|Canadá|sitio|¿De qué país es la bandera blanca con un círculo rojo?
P|Geografía|¿En qué continente está España?|Europa|sitio|¿En qué continente está China?
P|Geografía|¿En qué continente está la India?|Asia|sitio|¿En qué continente está Brasil?
P|Geografía|¿Qué idioma se habla en Brasil?|portugués|palabra|¿Qué idioma se habla en Argentina?
P|Geografía|¿Qué moneda se usa en Estados Unidos?|dólar|cosa|¿Qué moneda se usa en Inglaterra?
P|Geografía|¿Cómo se llama un trozo de tierra rodeado de agua por todas partes?|isla|palabra|¿Cómo se llama un trozo de tierra rodeado de agua menos por un lado?
P|Geografía|¿Cómo se llama un conjunto de islas?|archipiélago|palabra|¿Cómo se llama un conjunto de montañas?
P|Geografía|¿Cómo se llama el sitio donde nace un río?|nacimiento;manantial;fuente|palabra|¿Cómo se llama el sitio donde un río llega al mar?
P|Lengua|¿Qué tipo de palabra es «correr»?|verbo|palabra|¿Qué tipo de palabra es «mesa»?
P|Lengua|¿Qué tipo de palabra es «mesa»?|sustantivo;nombre;nombre comun;sustantivo comun|palabra|¿Qué tipo de palabra es «saltar»?
P|Lengua|¿Cómo se llama una palabra que significa lo mismo que otra?|sinónimo|palabra|¿Cómo se llama una palabra que significa lo contrario que otra?
P|Lengua|¿Cuántas vocales hay en español?|5|num|¿Cuántas consonantes tiene la palabra «perro»?
P|Lengua|¿Cuántas sílabas tiene «paraguas»?|3|num|¿Cuántas sílabas tiene «paragüero»?
P|Lengua|¿Cuántas sílabas tiene «otorrinolaringólogo»?|8|num|¿Cuántas sílabas tiene «supermercado»?
P|Lengua|¿Cuál es el plural de «pez»?|peces|palabra|¿Cuál es el plural de «luz»?
P|Lengua|¿Cuál es el femenino de «toro»?|vaca|animal|¿Cuál es el femenino de «gallo»?
P|Lengua|¿Cuál es el femenino de «actor»?|actriz|palabra|¿Cuál es el femenino de «emperador»?
P|Lengua|¿Cuál es el femenino de «yerno»?|nuera|palabra|¿Cuál es el femenino de «suegro»?
P|Lengua|¿Cuál es el participio de «freír»? Vale cualquiera de los dos.|frito;freído|palabra|¿Cuál es el participio de «escribir»?
P|Lengua|¿Cuál es el participio de «poner»?|puesto|palabra|¿Cuál es el participio de «abrir»?
P|Lengua|¿Cómo se llama el signo «;»?|punto y coma|palabra|¿Cómo se llama el signo «…»?
P|Lengua|¿Cómo se llaman los puntitos que lleva la u de «pingüino»?|diéresis;crema|palabra|¿Cómo se llama el palito que lleva la a de «pájaro»?
P|Lengua|¿Cómo se llama un grupo de peces?|banco;cardumen;banco de peces|palabra|¿Cómo se llama un grupo de ovejas?
P|Lengua|¿Cómo se llama un grupo de ovejas?|rebaño|palabra|¿Cómo se llama un grupo de perros de caza?
P|Lengua|¿Cómo se llama un conjunto de barcos de guerra?|flota;armada;escuadra|palabra|¿Cómo se llama un conjunto de soldados?
P|Lengua|¿Cómo se llama el que hace zapatos?|zapatero|palabra|¿Cómo se llama el que hace pan?
P|Lengua|¿Cómo se llama el que corta la carne y la vende?|carnicero|palabra|¿Cómo se llama el que vende pescado?
P|Lengua|¿Cómo se llama el ruido que hace la oveja?|balido;bee;balar|palabra|¿Cómo se llama el ruido que hace el caballo?
P|Lengua|¿Cómo se llama la gente de Cádiz?|gaditanos;gaditano;gaditana|palabra|¿Cómo se llama la gente de Málaga?
P|Lengua|¿Cómo se llama la gente de Huelva?|onubenses;huelveños;choqueros;choquero|palabra|¿Cómo se llama la gente de Jaén?
P|Lengua|¿Cómo se llama la gente de Jaén?|jiennenses;jienenses;jaeneros;giennenses;jaeneses|palabra|¿Cómo se llama la gente de Huelva?
P|Lengua|¿Contra qué lucha don Quijote creyendo que son gigantes?|molinos;molinos de viento|cosa|¿Qué se pone don Quijote en la cabeza creyendo que es un yelmo?
P|Lengua|¿Cómo se llama el carpintero que hace a Pinocho?|Geppetto;Gepeto;Gepetto;Yepeto|persona|¿Cómo se llama el grillo de Pinocho?
P|Lengua|¿Qué perdió la Cenicienta en la escalera?|zapato;zapato de cristal;zapatito;zapatito de cristal|cosa|¿Qué se comió Blancanieves que estaba envenenado?
P|Lengua|¿Cuántos eran los enanitos de Blancanieves?|7|num|¿Cuántos eran los cerditos del cuento?
P|Lengua|¿Con qué construyó su casa el cerdito listo?|ladrillos;ladrillo;piedra;cemento|cosa|¿Con qué construyó su casa el primer cerdito?
P|Inglés|¿Cómo se dice «jueves» en inglés?|thursday|palabra|¿Cómo se dice «viernes» en inglés?
P|Inglés|¿Cómo se dice «domingo» en inglés?|sunday|palabra|¿Cómo se dice «sábado» en inglés?
P|Inglés|¿Cómo se dice «febrero» en inglés?|february|palabra|¿Cómo se dice «enero» en inglés?
P|Inglés|¿Cómo se escribe el número 8 en inglés?|eight|palabra|¿Cómo se escribe el número 3 en inglés?
P|Inglés|¿Cómo se escribe el número 15 en inglés?|fifteen|palabra|¿Cómo se escribe el número 50 en inglés?
P|Inglés|¿Qué color es «purple»?|morado;violeta;lila;purpura|palabra|¿Qué color es «pink»?
P|Inglés|¿Qué color es «grey»?|gris|palabra|¿Qué color es «brown»?
P|Inglés|¿Qué animal es un «duck»?|pato|animal|¿Qué animal es un «chicken»?
P|Inglés|¿Qué animal es un «rabbit»?|conejo|animal|¿Qué animal es un «mouse»?
P|Inglés|¿Qué animal es un «shark»?|tiburón|animal|¿Qué animal es una «whale»?
P|Inglés|¿Cuál es el plural de «mouse»?|mice|palabra|¿Cuál es el plural de «foot»?
P|Inglés|¿Cuál es el plural de «tooth»?|teeth|palabra|¿Cuál es el plural de «man»?
P|Inglés|¿Qué significa «knife»?|cuchillo|cosa|¿Qué significa «fork»?
P|Inglés|¿Qué significa «window»?|ventana|cosa|¿Qué significa «door»?
P|Inglés|¿Qué significa «strawberry»?|fresa|cosa|¿Qué significa «cherry»?
P|Inglés|¿Qué significa «cheese»?|queso|cosa|¿Qué significa «butter»?
P|Inglés|¿Qué significa «chair»?|silla|cosa|¿Qué significa «table»?
P|Inglés|¿Qué significa «snow»?|nieve|cosa|¿Qué significa «rain»?
P|Inglés|¿Qué significa «shoes»?|zapatos|cosa|¿Qué significa «socks»?
P|Inglés|¿Qué significa «brother»?|hermano|palabra|¿Qué significa «sister»?
P|Inglés|¿Qué significa «birthday»?|cumpleaños|palabra|¿Qué significa «Christmas»?
P|Inglés|¿Qué significa «angry»?|enfadado;enfadada;enojado;cabreado;cabreada|palabra|¿Qué significa «hungry»?
P|Historia|¿En qué vivían los hombres de la Prehistoria?|cuevas;en cuevas;cavernas|cosa|¿Con qué pintaban los hombres de la Prehistoria?
P|Historia|¿Cómo llamaban al rey del Antiguo Egipto?|faraón|palabra|¿Cómo llamaban a los que mandaban en Roma, como Augusto o Nerón?
P|Historia|¿Cómo se llamaban los que luchaban en el circo romano con espadas?|gladiadores|palabra|¿Cómo se llamaban los que escribían en el Antiguo Egipto?
P|Historia|¿Cuántas carabelas llevaba Colón, según nos contaron en el cole?|3|num|¿Cuántos viajes hizo Colón a América?
P|Historia|¿Cómo se llamaba la reina que pagó el viaje de Colón?|Isabel;Isabel la Catolica;Isabel I;la reina Isabel;Isabel de Castilla;Isabel I de Castilla|persona|¿Cómo se llamaba el marido de Isabel la Católica?
P|Historia|¿Cómo se llama la mujer del rey de España?|Letizia;Leticia;Letizia Ortiz|persona|¿Cómo se llama la madre del rey de España?
P|Historia|¿Cómo se llama la hija mayor de los reyes de España?|Leonor|persona|¿Cómo se llama la hija pequeña de los reyes de España?
P|Historia|¿Cuántos años tiene un siglo?|100|num|¿Cuántos años tiene un milenio?
P|Historia|¿En qué siglo estamos?|XXI;21;siglo 21;siglo XXI;el veintiuno;veintiuno|palabra|¿En qué siglo llegó Colón a América?
P|Historia|¿Qué día es la fiesta de Andalucía? Di el día y el mes.|28 de febrero;28f;28-f;28/2;28-2|palabra|¿Qué día es la Constitución? Di el día y el mes.
P|Historia|¿Qué día se celebra la fiesta nacional de España? Di el día y el mes.|12 de octubre;12/10;12-10;12 octubre|palabra|¿Qué día es la fiesta de Andalucía? Di el día y el mes.
P|Historia|¿En qué vivían los reyes y los señores de la Edad Media para defenderse?|castillos;castillo|cosa|¿Qué se ponían los caballeros de la Edad Media para pelear?
P|Historia|¿Qué se ponían los caballeros de la Edad Media para que no los hirieran?|armadura|cosa|¿Con qué peleaban los caballeros de la Edad Media?
P|Música|¿Cuántas son las notas musicales?|7|num|¿Cuántas cuerdas tiene un violín?
P|Música|¿Cuántas cuerdas tiene un violín?|4|num|¿Cuántas cuerdas tiene una guitarra española?
P|Música|¿Qué nota va antes de re?|do|palabra|¿Qué nota va antes de la?
P|Música|La trompeta, ¿es de viento, de cuerda o de percusión?|viento;de viento;viento metal|palabra|El tambor, ¿es de viento, de cuerda o de percusión?
P|Música|¿Qué instrumento tiene teclas blancas y negras?|piano;teclado;organo|cosa|¿Qué instrumento se toca con un arco y se apoya en el hombro?
P|Música|¿Qué palillos de madera tocan las bailaoras con los dedos?|castañuelas;castañuela;palillos|cosa|¿Qué caja de madera se toca sentado encima en el flamenco?
P|Música|¿Cómo se llama el dibujo que va al principio del pentagrama?|clave;clave de sol|palabra|¿Cómo se llaman las cinco líneas donde se escriben las notas?
P|Plástica|¿Qué color sale si mezclas azul y rojo?|morado;violeta;lila;purpura|palabra|¿Qué color sale si mezclas azul y amarillo?
P|Plástica|¿Qué color sale si mezclas blanco y negro?|gris|palabra|¿Qué color sale si mezclas blanco y rojo?
P|Plástica|¿Qué color sale si mezclas blanco y rojo?|rosa|palabra|¿Qué color sale si mezclas blanco y negro?
P|Plástica|¿Cuántos son los colores primarios?|3|num|¿Cuántos colores tiene la bandera de España?
P|Plástica|¿Con qué se dibuja un círculo perfecto?|compás|cosa|¿Con qué se dibuja una línea recta?
P|Plástica|¿Cómo se llama lo de doblar papel para hacer figuras?|papiroflexia;origami|palabra|¿Cómo se llama lo de pegar recortes en una cartulina?
P|Gimnasia|¿Cuántos jugadores de cada equipo hay en la pista en voleibol?|6|num|¿Cuántos jugadores de cada equipo hay en la pista en fútbol sala?
P|Gimnasia|¿Cuántos jugadores de cada equipo hay en balonmano, contando el portero?|7|num|¿Cuántos jugadores de cada equipo hay en waterpolo, contando el portero?
P|Gimnasia|¿Cuánto vale una canasta desde lejos, detrás de la línea?|3|num|¿Cuánto vale un tiro libre en baloncesto?
P|Gimnasia|¿De qué color es la tarjeta que te echa del partido de fútbol?|roja|palabra|¿De qué color es la tarjeta de aviso en el fútbol?
P|Gimnasia|¿Cuántos minutos dura un partido de fútbol, sin el añadido?|90|num|¿Cuántos minutos dura el descanso de un partido de fútbol?
P|Gimnasia|¿En qué deporte hay que dejar fuera de combate al otro a puñetazos?|boxeo|palabra|¿En qué deporte se lucha con cinturones de colores y kimono?
P|Gimnasia|¿Cada cuántos años son las Olimpiadas de verano?|4|num|¿Cuántos colores tienen los anillos olímpicos?
P|Religión|¿En qué pueblo nació Jesús?|Belén|sitio|¿En qué pueblo se crio Jesús?
P|Religión|¿Cómo se llamaba el primer hombre, según la Biblia?|Adán|persona|¿Cómo se llamaba la primera mujer, según la Biblia?
P|Religión|¿Cuántos son los Reyes Magos?|3|num|¿Cuántos son los mandamientos?
P|Religión|¿Qué Rey Mago se representa con la piel negra?|Baltasar|persona|¿Qué Rey Mago se representa con la barba blanca?
P|Religión|¿Cuántos son los mandamientos?|10|num|¿Cuántos días estuvo Jesús en el desierto?
P|Religión|¿Qué fruta dicen que se comieron Adán y Eva?|manzana|cosa|¿De qué se hace el vino de misa?
E|Mates|¿Cuánto es la raíz cuadrada de 144?|12|num|¿Cuánto es la raíz cuadrada de 196?
E|Mates|¿Cuánto es la raíz cuadrada de 81?|9|num|¿Cuánto es la raíz cuadrada de 64?
E|Mates|¿Cuánto es 2 elevado a 5?|32|num|¿Cuánto es 5 al cuadrado?
E|Mates|¿Cuánto es 3 elevado a 3?|27|num|¿Cuánto es 3 por 3?
E|Mates|¿Cuánto es menos 7 por menos 3?|21;+21;mas 21|num|¿Cuánto es menos 7 menos 3?
E|Mates|Si 3x + 6 = 21, ¿cuánto vale x?|5|num|Si 3x = 27, ¿cuánto vale x?
E|Mates|Si 2x − 4 = 10, ¿cuánto vale x?|7|num|Si 2x + 4 = 10, ¿cuánto vale x?
E|Mates|¿Cuánto es 5 elevado a 0?|1|num|¿Cuánto es 5 por 0?
E|Mates|¿Cuánto suman los ángulos de un triángulo?|180;180 grados|num|¿Cuánto suman los ángulos de un cuadrado?
E|Mates|¿Cómo se llama el lado más largo de un triángulo rectángulo?|hipotenusa;la hipotenusa|palabra|¿Cómo se llaman los lados cortos de un triángulo rectángulo?
E|Mates|En un triángulo rectángulo los catetos miden 3 y 4. ¿Cuánto mide la hipotenusa?|5|num|¿Cuánto es 3 más 4?
E|Mates|¿Cuál es el único número primo que es par?|2;el 2;dos|num|¿Cuál es el número primo más pequeño de dos cifras?
E|Mates|¿Cuánto es el 15 % de 200?|30|num|¿Cuánto es el 20 % de 200?
E|Mates|¿Cuáles son los dos primeros decimales de pi? Escríbelo como 3,…|3,14;3.14;14;314|num|¿Cuánto es 10 entre 4?
E|Mates|¿Cuál es el área de un triángulo de base 10 y altura 6?|30|num|¿Cuál es el área de un rectángulo de base 10 y altura 6?
E|Mates|¿Cuál es el mínimo común múltiplo de 4 y 6?|12|num|¿Cuál es el máximo común divisor de 12 y 18?
E|Mates|¿Cuánto es 1/2 más 1/4? En fracción.|3/4;tres cuartos;0,75;0.75|num|¿Cuánto es 1/2 por 1/3? En fracción.
E|Física y Química|¿Cuál es la fórmula del agua?|H2O|palabra|¿Cuál es la fórmula del dióxido de carbono?
E|Física y Química|¿Cuál es el símbolo químico del hierro?|Fe|palabra|¿Cuál es el símbolo químico del flúor?
E|Física y Química|¿Cuál es el símbolo químico del oro?|Au|palabra|¿Cuál es el símbolo químico de la plata?
E|Física y Química|¿Cuál es el símbolo químico del sodio?|Na|palabra|¿Cuál es el símbolo químico del potasio?
E|Física y Química|¿Qué elemento tiene como símbolo la K?|potasio;el potasio|cosa|¿Qué elemento tiene como símbolo la P?
E|Física y Química|¿Qué elemento tiene como símbolo Pb?|plomo;el plomo|cosa|¿Qué elemento tiene como símbolo Hg?
E|Física y Química|¿Qué es el NaCl que tienes en la cocina?|sal;la sal;sal comun;cloruro de sodio;cloruro sodico|cosa|¿Qué metal líquido llevaban los termómetros antiguos?
E|Física y Química|¿Cuál es el primer elemento de la tabla periódica?|hidrógeno;H;el hidrogeno|cosa|¿Qué gas llevan los globos que flotan?
E|Física y Química|¿En qué unidad se mide la fuerza?|newton;newtons;N|palabra|¿En qué unidad se mide la energía?
E|Física y Química|¿En qué unidad se mide la intensidad de la corriente?|amperio;amperios;A|palabra|¿En qué unidad se mide el voltaje?
E|Física y Química|¿Qué carga tiene un electrón?|negativa;menos;-1;negativo|palabra|¿Qué carga tiene un protón?
E|Física y Química|¿Qué partícula del átomo no tiene carga?|neutrón;neutrones;el neutron|cosa|¿Qué partícula del átomo tiene carga positiva?
E|Física y Química|¿Cómo se llama el paso de sólido a gas directamente?|sublimación;la sublimacion|palabra|¿Cómo se llama el paso de sólido a líquido?
E|Física y Química|¿Cómo se llama el paso de gas a líquido?|condensación;la condensacion|palabra|¿Cómo se llama el paso de líquido a sólido?
E|Física y Química|¿A quién dicen que le cayó una manzana y pensó en la gravedad?|Newton;isaac newton|persona|¿Quién inventó la teoría de la relatividad?
E|Física y Química|Un coche hace 240 km en 3 horas. ¿A cuántos km/h va de media?|80|num|Un coche va a 120 km/h. ¿Cuántos kilómetros hace en 2 horas?
E|Física y Química|¿Qué pH tiene algo neutro, como el agua pura?|7|num|¿Hasta qué número llega la escala de pH?
E|Biología|¿Cuál es el órgano más grande del cuerpo humano?|piel;la piel|cosa|¿Qué órgano filtra la sangre y fabrica la orina?
E|Biología|¿Cuántos cromosomas tiene una célula humana normal?|46|num|¿Cuántos pares de cromosomas tenemos?
E|Biología|¿Qué células de la sangre nos defienden de las infecciones?|glóbulos blancos;leucocitos;blancos;linfocitos|cosa|¿Qué células de la sangre llevan el oxígeno?
E|Biología|¿Qué orgánulo es la central de energía de la célula?|mitocondria;mitocondrias;la mitocondria|cosa|¿En qué orgánulo hacen la fotosíntesis las plantas?
E|Biología|¿Dónde está el ADN en una célula animal?|núcleo;en el nucleo;el nucleo|cosa|¿Cómo se llama lo que envuelve la célula por fuera?
E|Biología|¿Qué órgano fabrica la insulina?|páncreas;el pancreas|cosa|¿Qué órgano fabrica la bilis?
E|Biología|¿Qué vitamina nos da el sol?|D;la D;vitamina D;la vitamina D|palabra|¿Qué vitamina tienen sobre todo las naranjas?
E|Biología|¿Quién propuso la teoría de la evolución por selección natural?|Darwin;charles darwin|persona|¿Qué monje estudió la herencia con guisantes?
E|Biología|¿Qué grupo sanguíneo es el donante universal?|0 negativo;0-;o negativo;o-;cero negativo;0;o|palabra|¿Qué grupo sanguíneo es el receptor universal?
E|Biología|Una ballena, ¿es pez, mamífero o anfibio?|mamífero;mamiferos;un mamifero|palabra|Una rana, ¿es reptil, mamífero o anfibio?
E|Biología|¿Cuántas cavidades tiene el corazón humano?|4|num|¿Cuántos pulmones tenemos?
E|Biología|¿Cómo se llama el tubo que lleva la comida de la boca al estómago?|esófago;el esofago|cosa|¿Cómo se llama el tubo por el que pasa el aire a los pulmones?
E|Biología|¿Qué intestino es más largo?|delgado;el delgado;intestino delgado|palabra|¿Qué intestino es más corto?
E|Biología|¿Cómo se llama la capa de gas que nos protege de los rayos ultravioleta?|ozono;capa de ozono;la capa de ozono|cosa|¿Cuál es el gas más abundante del aire?
E|Biología|¿Cómo se llama la roca fundida cuando sale del volcán?|lava|cosa|¿Cómo se llama la roca fundida cuando todavía está dentro de la Tierra?
E|Geografía|¿Cuál es la capital de Australia?|Canberra|sitio|¿Cuál es la ciudad más grande de Australia?
E|Geografía|¿Cuál es la capital de Turquía?|Ankara|sitio|¿Cuál es la ciudad más grande de Turquía?
E|Geografía|¿Cuál es la capital de Suiza?|Berna|sitio|¿En qué ciudad suiza está la sede europea de la ONU?
E|Geografía|¿Cuál es la capital de Marruecos?|Rabat|sitio|¿Qué ciudad marroquí tiene la plaza de Yamaa el Fna?
E|Geografía|¿Cuál es la capital de Brasil?|Brasilia|sitio|¿En qué ciudad está el Cristo Redentor?
E|Geografía|¿Cuál es la capital de Canadá?|Ottawa;otawa|sitio|¿Cuál es la ciudad más grande de Canadá?
E|Geografía|¿Cuál es la capital de Estados Unidos?|Washington;washington dc;washington d.c.|sitio|¿En qué ciudad está la Estatua de la Libertad?
E|Geografía|¿Cuál es la capital de Polonia?|Varsovia|sitio|¿Cuál es la capital de Hungría?
E|Geografía|¿Cuál es la capital de Noruega?|Oslo|sitio|¿Cuál es la capital de Suecia?
E|Geografía|¿Cuál es la capital de Dinamarca?|Copenhague|sitio|¿Cuál es la capital de Finlandia?
E|Geografía|¿Cuál es la capital de Argentina?|Buenos Aires|sitio|¿Cuál es la capital de Uruguay?
E|Geografía|¿Cuál es la capital de Colombia?|Bogotá|sitio|¿De qué ciudad colombiana era Pablo Escobar?
E|Geografía|¿Cuál es la capital de Perú?|Lima|sitio|¿Cuál es la capital de Chile?
E|Geografía|¿Cuál es la capital de Japón?|Tokio;tokyo|sitio|¿Sobre qué ciudad cayó la primera bomba atómica?
E|Geografía|¿Cuál es la capital de China?|Pekín;beijing|sitio|¿Cuál es la ciudad más grande de China?
E|Geografía|¿Cuál es la capital de Grecia?|Atenas|sitio|¿Qué ciudad griega era famosa por sus guerreros?
E|Geografía|¿Cuál es la capital de Irlanda?|Dublín|sitio|¿Cuál es la capital de Irlanda del Norte?
E|Geografía|¿Cuál es la capital de Escocia?|Edimburgo|sitio|¿Cuál es la ciudad más grande de Escocia?
E|Geografía|¿En qué país está Praga?|República Checa;chequia|sitio|¿En qué país está Budapest?
E|Geografía|¿En qué país está Machu Picchu?|Perú|sitio|¿En qué país está Chichén Itzá?
E|Geografía|¿En qué cordillera está el Everest?|Himalaya;el himalaya|sitio|¿En qué cordillera está el Aconcagua?
E|Geografía|¿Qué cordillera separa España de Francia?|Pirineos;los pirineos|sitio|¿En qué cordillera está el Mont Blanc?
E|Geografía|¿Qué río pasa por París?|Sena;el sena|sitio|¿Qué río pasa por Londres?
E|Geografía|¿Qué río pasa por Viena y Budapest?|Danubio;el danubio|sitio|¿Qué río pasa por Roma?
E|Geografía|¿En qué provincia desemboca el Guadalquivir por Sanlúcar?|Cádiz|sitio|¿En qué provincia nace el Guadalquivir?
E|Geografía|¿En qué provincia andaluza está el Mulhacén?|Granada|sitio|¿En qué provincia andaluza está el desierto de Tabernas?
E|Geografía|¿Cuál es el desierto cálido más grande del mundo?|Sáhara;sahara;el sahara|sitio|¿Cuál es el desierto más seco del mundo, en Chile?
E|Geografía|¿Cuántos países hay en la Unión Europea?|27|num|¿Cuántas estrellas tiene la bandera de la Unión Europea?
E|Historia|¿En qué año empezó la Guerra Civil española?|1936;36|año|¿En qué año acabó la Guerra Civil española?
E|Historia|¿En qué año acabó la Segunda Guerra Mundial?|1945;45|año|¿En qué año empezó la Segunda Guerra Mundial?
E|Historia|¿En qué año empezó la Primera Guerra Mundial?|1914|año|¿En qué año acabó la Primera Guerra Mundial?
E|Historia|¿En qué año fue la Revolución francesa?|1789|año|¿En qué año se aprobó la Pepa, la Constitución de Cádiz?
E|Historia|¿De qué año es la Constitución española que tenemos ahora?|1978;78|año|¿En qué año murió Franco?
E|Historia|¿En qué año cayó el muro de Berlín?|1989;89|año|¿En qué año entró España en la Comunidad Europea?
E|Historia|¿En qué año pisó el hombre la Luna?|1969;69|año|¿En qué año mataron a Kennedy?
E|Historia|¿En qué año fueron las Olimpiadas de Barcelona?|1992;92|año|¿En qué año ganó España su primer Mundial de fútbol?
E|Historia|¿En qué ciudad se aprobó la Constitución de 1812?|Cádiz|sitio|¿En qué ciudad fue la Expo del 92?
E|Historia|¿Cómo llamaban a la Constitución de Cádiz?|la Pepa;pepa|palabra|¿Qué mote le pusieron a José Bonaparte por beber?
E|Historia|¿Quién fue el último rey musulmán de Granada?|Boabdil|persona|¿Quién fue el primer califa de Córdoba?
E|Historia|¿Qué reyes conquistaron Granada en 1492?|Reyes Católicos;los reyes catolicos;isabel y fernando;fernando e isabel|persona|¿Con quién se casó Isabel la Católica?
E|Historia|¿Qué emperador francés acabó desterrado en Santa Elena?|Napoleón;napoleon bonaparte;bonaparte|persona|¿A qué rey francés le cortaron la cabeza en 1793?
E|Historia|¿Quién era el dictador de Italia en la Segunda Guerra Mundial?|Mussolini;benito mussolini|persona|¿Quién mandaba en la URSS en la Segunda Guerra Mundial?
E|Historia|¿Qué romano cruzó el Rubicón y acabó apuñalado?|Julio César;cesar|persona|¿Quién fue el primer emperador de Roma?
E|Historia|¿Qué reina egipcia estuvo con Julio César y Marco Antonio?|Cleopatra|persona|¿Qué faraón niño es famoso por su máscara de oro?
E|Historia|¿Qué volcán destruyó Pompeya?|Vesubio;el vesubio|sitio|¿Qué volcán está en Sicilia?
E|Historia|¿Qué máquina se usó para cortar cabezas en la Revolución francesa?|guillotina;la guillotina|cosa|¿Qué máquina movió la Revolución Industrial?
E|Historia|¿Quién dio la primera vuelta al mundo después de morir Magallanes?|Elcano;juan sebastian elcano;sebastian elcano|persona|¿Quién conquistó México para España?
E|Historia|¿Quién conquistó el Imperio azteca?|Hernán Cortés;cortes|persona|¿Quién conquistó el Imperio inca?
E|Historia|¿Qué rey de España mandó construir El Escorial?|Felipe II;felipe 2;felipe segundo|persona|¿Quién era el padre de Felipe II?
E|Historia|¿Qué enfermedad mató a media Europa en la Edad Media?|peste;peste negra;la peste|cosa|¿Qué enfermedad tenían muchos marineros por no comer fruta?
E|Lengua|¿Quién escribió «Bodas de sangre»?|Lorca;federico garcia lorca;garcia lorca|persona|¿Quién escribió «Platero y yo»?
E|Lengua|¿Quién escribió «Platero y yo»?|Juan Ramón Jiménez;juan ramon|persona|¿Quién escribió «Campos de Castilla»?
E|Lengua|¿Qué animal es Platero?|burro;un burro;asno;borrico|animal|¿En qué bicho se convierte el de «La metamorfosis» de Kafka?
E|Lengua|¿Quién escribió «Romeo y Julieta»?|Shakespeare;william shakespeare|persona|¿Quién mató a Romeo en la obra?
E|Lengua|¿Quién escribió el «Lazarillo de Tormes»?|anónimo;no se sabe;nadie lo sabe;es anonimo|persona|¿Quién escribió «La Celestina»?
E|Lengua|¿Cuántas sílabas tiene un verso endecasílabo?|11|num|¿Cuántas sílabas tiene un verso octosílabo?
E|Lengua|¿Cuántos versos tiene un soneto?|14|num|¿Cuántas estrofas tiene un soneto?
E|Lengua|¿Qué figura es «tus dientes son como perlas»?|comparación;simil;comparacion o simil|palabra|¿Qué figura es «las perlas de tu boca»?
E|Lengua|¿Qué figura literaria es «érase un hombre a una nariz pegado»?|hipérbole;exageracion;una hiperbole|palabra|¿Qué figura literaria es «el viento susurraba mi nombre»?
E|Lengua|En «Marta come pipas», ¿qué función hace «pipas»?|complemento directo;cd;objeto directo;od|palabra|En «Marta come pipas», ¿qué función hace «Marta»?
E|Lengua|¿Cómo se llaman las palabras con la fuerza en la antepenúltima sílaba?|esdrújulas;esdrujula|palabra|¿Cómo se llaman las palabras con la fuerza en la última sílaba?
E|Lengua|¿Qué héroe medieval tenía un caballo que se llamaba Babieca?|el Cid;cid;cid campeador;rodrigo diaz de vivar|persona|¿Quién era la mujer del Cid?
E|Lengua|«Haber» o «a ver»: «___ si te callas».|a ver|palabra|«Haber» o «a ver»: «Tenías que ___ llamado».
E|Lengua|¿Cuál es el pasado de «andar» para «yo»?|anduve;yo anduve|palabra|¿Cuál es el pasado de «conducir» para «yo»?
E|Inglés|¿Cuál es el pasado de «go»?|went|palabra|¿Cuál es el participio de «go»?
E|Inglés|¿Cuál es el pasado de «buy»?|bought|palabra|¿Cuál es el pasado de «bring»?
E|Inglés|¿Cuál es el pasado de «eat»?|ate|palabra|¿Cuál es el participio de «eat»?
E|Inglés|¿Cuál es el pasado de «think»?|thought|palabra|¿Cuál es el pasado de «teach»?
E|Inglés|¿Qué significa «library»?|biblioteca;la biblioteca|cosa|¿Qué significa «bookshop»?
E|Inglés|¿Qué significa «carpet»?|alfombra;moqueta|cosa|¿Qué significa «folder»?
E|Inglés|¿Qué significa «constipated»?|estreñido;estreñida;estreñimiento|palabra|¿Qué significa «to have a cold»?
E|Inglés|¿Qué significa «embarrassed»?|avergonzado;avergonzada;con verguenza;vergüenza;abochornado|palabra|¿Qué significa «pregnant»?
E|Inglés|¿Qué significa «neighbour»?|vecino;vecina|persona|¿Qué significa «nephew»?
E|Inglés|¿Qué significa «actually»?|en realidad;realmente;de hecho|palabra|¿Qué significa «nowadays»?
E|Inglés|¿Qué significa «realize»?|darse cuenta;darse cuenta de|palabra|¿Qué significa «carry out»?
E|Plástica|¿Quién pintó Las meninas?|Velázquez;diego velazquez|persona|¿Quién pintó La maja desnuda?
E|Plástica|¿Quién pintó La Gioconda?|Leonardo da Vinci;da vinci;leonardo|persona|¿Quién pintó el techo de la Capilla Sixtina?
E|Plástica|¿Quién pintó los relojes derretidos?|Dalí;salvador dali|persona|¿Quién pintó el Guernica?
E|Plástica|¿Qué pintor se cortó una oreja?|Van Gogh;vincent van gogh|persona|¿Quién pintó El grito?
E|Plástica|¿Quién diseñó la Sagrada Familia?|Gaudí;antonio gaudi;antoni gaudi|persona|¿Quién esculpió el David?
E|Plástica|¿En qué museo está La Gioconda?|Louvre;el louvre|sitio|¿En qué museo están Las meninas?
E|Religión|¿Cuántos apóstoles tenía Jesús?|12|num|¿Cuántos mandamientos hay?
E|Religión|¿Quién traicionó a Jesús por treinta monedas?|Judas;judas iscariote|persona|¿Quién negó tres veces a Jesús?
E|Religión|¿Cuántos pecados capitales hay?|7|num|¿Cuántos evangelios hay en la Biblia?
E|Religión|¿Quién construyó el arca para salvar a los animales?|Noé|persona|¿Quién abrió las aguas del mar Rojo?
E|Música|¿Qué compositor se quedó sordo y siguió componiendo?|Beethoven;ludwig van beethoven|persona|¿Quién compuso «Las cuatro estaciones»?
E|Música|¿Quién compuso «Las cuatro estaciones»?|Vivaldi;antonio vivaldi|persona|¿Quién compuso «La flauta mágica»?
E|Música|¿Cuántas negras caben en una redonda?|4|num|¿Cuántas corcheas caben en una negra?
E|Gimnasia|¿Cuántos kilómetros tiene un maratón, sin contar los metros?|42|num|¿Cuántos kilómetros tiene media maratón, sin contar los metros?
E|Gimnasia|¿En qué deporte se usa un pájaro o volante?|bádminton;badminton|palabra|¿En qué deporte se juega en una pista con paredes de cristal?
E|Tecnología|¿Qué significa la W de «WWW»?|World Wide Web;world;wide;web;world wide web|palabra|¿Qué significa PC en un ordenador?
E|Tecnología|¿Cuántos megas tiene un giga, contando en binario?|1024;1000|num|¿Cuántos bits tiene un byte?
E|Mates|¿Cuánto es la raíz cuadrada de 169?|13|num|¿Cuánto es la raíz cuadrada de 121?
E|Mates|¿Cuánto es la raíz cúbica de 27?|3|num|¿Cuánto es la raíz cúbica de 8?
E|Mates|¿Cuánto es 2 elevado a 10?|1024|num|¿Cuánto es 2 elevado a 8?
E|Mates|¿Cuánto es 10 elevado a 4?|10000|num|¿Cuánto es 10 elevado a 3?
E|Mates|¿Cuánto es menos 5 menos 8?|-13;menos 13|num|¿Cuánto es menos 5 más 8?
E|Mates|¿Cuánto es menos 4 al cuadrado, con el menos dentro del paréntesis?|16|num|¿Cuánto es menos 2 al cubo?
E|Mates|Si x/4 = 9, ¿cuánto vale x?|36|num|Si x/3 = 9, ¿cuánto vale x?
E|Mates|Si 5x = 2x + 12, ¿cuánto vale x?|4|num|Si 6x = 2x + 12, ¿cuánto vale x?
E|Mates|¿Cuál es el máximo común divisor de 12 y 18?|6|num|¿Cuál es el mínimo común múltiplo de 3 y 5?
E|Mates|¿Cuánto es el 30 % de 90?|27|num|¿Cuánto es el 20 % de 90?
E|Mates|Algo cuesta 80 euros y sube un 10 %. ¿Cuánto cuesta ahora?|88|num|Algo cuesta 80 euros y baja un 10 %. ¿Cuánto cuesta ahora?
E|Mates|¿Cuánto suman los ángulos de un cuadrado?|360|num|¿Cuánto suman los ángulos de un pentágono?
E|Mates|¿Cuál es el área de un cuadrado de lado 9?|81|num|¿Cuál es el perímetro de un cuadrado de lado 9?
E|Mates|¿Cómo se llama el perímetro de un círculo?|circunferencia;longitud de la circunferencia|palabra|¿Cómo se llama la línea que cruza el círculo pasando por el centro?
E|Mates|¿Cuál es el número primo que va después del 7?|11|num|¿Cuál es el número primo que va después del 13?
E|Mates|¿Cuánto es 2/3 de 60?|40|num|¿Cuánto es 3/4 de 60?
E|Mates|¿Cuál es la media de 4, 6 y 11?|7|num|¿Cuál es la media de 3, 5 y 10?
E|Mates|¿Cómo se llama el valor que más se repite en un conjunto de datos?|moda|palabra|¿Cómo se llama el valor que queda en medio al ordenar los datos?
E|Mates|Tiras una moneda. ¿Qué probabilidad hay de cara, en porcentaje?|50;50%|num|Tiras dos monedas. ¿Qué probabilidad hay de que salgan dos caras, en porcentaje?
E|Mates|¿Cuántos litros caben en un metro cúbico?|1000;mil|num|¿Cuántos mililitros caben en un litro?
E|Mates|¿Cuántos metros cuadrados tiene una hectárea?|10000|num|¿Cuántos metros tiene un kilómetro y medio?
E|Mates|¿De quién es el teorema de los catetos y la hipotenusa?|Pitágoras;teorema de pitagoras|persona|¿Quién gritó «¡Eureka!» en la bañera?
E|Física y Química|¿Cuál es el símbolo químico de la plata?|Ag|palabra|¿Cuál es el símbolo químico del cobre?
E|Física y Química|¿Cuál es el símbolo químico del carbono?|C|palabra|¿Cuál es el símbolo químico del calcio?
E|Física y Química|¿Cuál es el símbolo químico del helio?|He|palabra|¿Cuál es el símbolo químico del neón?
E|Física y Química|¿Qué elemento tiene como símbolo Cu?|cobre|cosa|¿Qué elemento tiene como símbolo C?
E|Física y Química|¿Qué elemento tiene como símbolo Hg?|mercurio|cosa|¿Qué elemento tiene como símbolo H?
E|Física y Química|¿Qué elemento tiene como símbolo la N?|nitrógeno|cosa|¿Qué elemento tiene como símbolo Na?
E|Física y Química|¿Qué gas forma la mayor parte del aire?|nitrógeno|cosa|¿Qué gas hace flotar los globos?
E|Física y Química|¿Qué gas es el CO2?|dióxido de carbono;anhidrido carbonico;bioxido de carbono|cosa|¿Qué gas es el CO?
E|Física y Química|¿Qué metal es líquido a temperatura ambiente?|mercurio|cosa|¿Qué metal se oxida y se pone naranja?
E|Física y Química|¿Qué carga tiene un protón?|positiva;+;positivo|palabra|¿Qué carga tiene un neutrón?
E|Física y Química|¿Qué partícula gira alrededor del núcleo del átomo?|electrón|cosa|¿Qué partícula positiva hay en el núcleo del átomo?
E|Física y Química|¿En qué unidad se mide la energía en el Sistema Internacional?|julio;joule;julios|palabra|¿En qué unidad se mide la potencia?
E|Física y Química|¿En qué unidad se mide la potencia de una bombilla?|vatio;watt;watio;vatios;watios|palabra|¿En qué unidad se mide la resistencia eléctrica?
E|Física y Química|¿En qué unidad se mide el voltaje?|voltio;volt;voltios|palabra|¿En qué unidad se mide la intensidad de la corriente?
E|Física y Química|¿Con qué aparato se mide la temperatura?|termómetro|cosa|¿Con qué aparato se mide la presión del aire?
E|Física y Química|¿Qué va más rápido, la luz o el sonido?|luz|palabra|¿Por dónde va más rápido el sonido, por el agua o por el aire?
E|Física y Química|¿Cuánto tiempo tarda la luz del Sol en llegar a la Tierra, en minutos?|8|num|¿Cuántos kilómetros recorre en media hora un coche que va a 120?
E|Física y Química|La densidad es la masa dividida entre el…|volumen|palabra|La velocidad es el espacio dividido entre el…
E|Física y Química|El zumo de limón, ¿es ácido o básico?|ácido|palabra|La lejía, ¿es ácida o básica?
E|Física y Química|¿Qué fuerza nos mantiene pegados al suelo?|gravedad;la fuerza de la gravedad;gravitatoria|palabra|¿Qué fuerza frena una caja cuando la arrastras por el suelo?
E|Biología|¿Cuántas costillas tenemos en total?|24|num|¿Cuántas vértebras tiene el cuello?
E|Biología|¿Qué hueso está en la cabeza y es el único que se mueve?|mandíbula;maxilar inferior|cosa|¿Qué hueso protege el cerebro?
E|Biología|¿Cómo se llama la articulación que une el brazo con el antebrazo?|codo|cosa|¿Cómo se llama la articulación que une el muslo con la pierna?
E|Biología|¿Qué células llevan el oxígeno por la sangre?|glóbulos rojos;eritrocitos;hematies|palabra|¿Qué células defienden el cuerpo de las infecciones?
E|Biología|¿Qué hace que la sangre se corte y salga la costra?|plaquetas|palabra|¿Qué da el color rojo a la sangre?
E|Biología|¿Cómo se llaman los vasos que llevan la sangre de vuelta al corazón?|venas|cosa|¿Cómo se llaman los vasos que sacan la sangre del corazón?
E|Biología|¿Qué órgano limpia la sangre y fabrica la orina?|riñón;riñones|cosa|¿Qué órgano guarda la orina?
E|Biología|¿Qué órgano fabrica la bilis?|hígado|cosa|¿Qué órgano guarda la bilis?
E|Biología|¿Qué vitamina lleva sobre todo la naranja?|C;vitamina c|palabra|¿Qué vitamina dicen que lleva la zanahoria?
E|Biología|¿Cómo se llama el pigmento verde de las plantas?|clorofila|palabra|¿Cómo se llama el pigmento que nos pone morenos?
E|Biología|¿Cómo se llama el pigmento que da color a la piel?|melanina|palabra|¿Cómo se llama el pigmento verde de las plantas?
E|Biología|Las setas, ¿son plantas, animales u hongos?|hongos|palabra|El coral, ¿es planta o animal?
E|Biología|¿Qué cromosomas tiene un hombre?|XY;X Y;X e Y|palabra|¿Qué cromosomas tiene una mujer?
E|Biología|¿Cuántos pares de cromosomas tenemos?|23|num|¿Cuántos cromosomas lleva un espermatozoide?
E|Biología|¿Qué hormona nos pone a tope cuando nos dan un susto?|adrenalina|palabra|¿Qué hormona nos da sueño por la noche?
E|Biología|¿Cómo se llama una relación en la que los dos animales salen ganando?|mutualismo;simbiosis|palabra|¿Cómo se llama un bicho que vive a costa de otro?
E|Biología|¿Cómo se llama la capa más profunda de la Tierra?|núcleo;nucleo interno|palabra|¿Cómo se llama la capa de la Tierra donde vivimos?
E|Biología|¿Con qué escala se mide la fuerza de un terremoto?|Richter;escala de richter;rigter;ritcher|palabra|¿Cómo se llama el punto de la superficie justo encima de un terremoto?
E|Biología|¿Cómo se llama el estudio de los fósiles?|paleontología|palabra|¿Cómo se llama el estudio de los terremotos?
E|Biología|¿Qué tipo de animal es un dinosaurio: reptil, mamífero o anfibio?|reptil|palabra|¿Qué tipo de animal es un pingüino: pez, mamífero o ave?
E|Geografía|¿Cuál es la capital de Bélgica?|Bruselas|sitio|¿Cuál es la capital de Luxemburgo?
E|Geografía|¿Cuál es la capital de Austria?|Viena|sitio|¿Cuál es la capital de Hungría?
E|Geografía|¿Cuál es la capital de Hungría?|Budapest|sitio|¿Cuál es la capital de Rumanía?
E|Geografía|¿Cuál es la capital de Rumanía?|Bucarest|sitio|¿Cuál es la capital de Bulgaria?
E|Geografía|¿Cuál es la capital de Suecia?|Estocolmo|sitio|¿Cuál es la capital de Finlandia?
E|Geografía|¿Cuál es la capital de Finlandia?|Helsinki|sitio|¿Cuál es la capital de Noruega?
E|Geografía|¿Cuál es la capital de los Países Bajos?|Ámsterdam|sitio|¿Cuál es la capital de Bélgica?
E|Geografía|¿Cuál es la capital de Rusia?|Moscú|sitio|¿Cuál es la capital de Ucrania?
E|Geografía|¿Cuál es la capital de Egipto?|El Cairo;Cairo|sitio|¿Cuál es la capital de Túnez?
E|Geografía|¿Cuál es la capital de la India?|Nueva Delhi;Delhi|sitio|¿Cuál es la capital de Pakistán?
E|Geografía|¿Cuál es la capital de Corea del Sur?|Seúl|sitio|¿Cuál es la capital de Corea del Norte?
E|Geografía|¿Cuál es la capital de México?|Ciudad de México;México DF;México D.F.;DF;CDMX|sitio|¿Cuál es la capital de Guatemala?
E|Geografía|¿Cuál es la capital de Chile?|Santiago de Chile;Santiago|sitio|¿Cuál es la capital de Uruguay?
E|Geografía|¿Cuál es la capital de Venezuela?|Caracas|sitio|¿Cuál es la capital de Ecuador?
E|Geografía|¿Cuál es la capital de Ecuador?|Quito|sitio|¿Cuál es la capital de Venezuela?
E|Geografía|¿Cuál es la capital de Uruguay?|Montevideo|sitio|¿Cuál es la capital de Paraguay?
E|Geografía|¿Cuál es la capital de Islandia?|Reikiavik;Reykjavik;Reikjavik|sitio|¿Cuál es la capital de Irlanda?
E|Geografía|¿En qué comunidad autónoma está Ibiza?|Baleares;Islas Baleares|sitio|¿En qué comunidad autónoma está Benidorm?
E|Geografía|¿En qué país está el Taj Mahal?|India|sitio|¿En qué país está la Gran Muralla?
E|Geografía|¿En qué país está Casablanca?|Marruecos|sitio|¿En qué país está Estambul?
E|Geografía|¿En qué país están las pirámides de Guiza?|Egipto|sitio|¿En qué país está Chichén Itzá?
E|Geografía|¿En qué país está Múnich?|Alemania|sitio|¿En qué país está Salzburgo?
E|Geografía|¿En qué país está Milán?|Italia|sitio|¿En qué país está Oporto?
E|Geografía|¿En qué provincia está Ronda?|Málaga|sitio|¿En qué provincia está Úbeda?
E|Geografía|¿En qué provincia está Úbeda?|Jaén|sitio|¿En qué provincia está Ronda?
E|Geografía|¿En qué provincia está el desierto de Tabernas?|Almería|sitio|¿En qué provincia está Sierra Nevada, sobre todo?
E|Geografía|¿En qué comunidad está León?|Castilla y León|sitio|¿En qué comunidad está Albacete?
E|Geografía|¿En qué isla está el Teide?|Tenerife|sitio|¿En qué isla está Arrecife?
E|Geografía|¿Cómo se llama el parque de las marismas y los linces, entre Huelva y Sevilla?|Doñana;parque de doñana;coto de doñana|sitio|¿Cómo se llama la sierra de Granada donde se esquía?
E|Geografía|¿Qué río pasa por Londres?|Támesis|sitio|¿Qué río pasa por Roma?
E|Geografía|¿Qué río pasa por El Cairo?|Nilo|sitio|¿Qué río pasa por Londres?
E|Geografía|¿Cuál es el río más caudaloso del mundo?|Amazonas|sitio|¿Cuál es el río más famoso de Egipto?
E|Geografía|¿Cómo se llama la montaña más alta del mundo?|Everest;monte everest|sitio|¿Cómo se llama la montaña más alta de los Alpes?
E|Geografía|¿En qué cordillera está el Mont Blanc?|Alpes|sitio|¿En qué cordillera está el Aneto?
E|Geografía|¿Qué cordillera recorre América del Sur de arriba abajo?|Andes|sitio|¿Qué cordillera separa Europa de Asia?
E|Geografía|¿Cuál es el país con más habitantes del mundo?|India|sitio|¿Cuál es el segundo país más grande del mundo?
E|Geografía|¿Qué país de Europa tiene forma de bota?|Italia|sitio|¿Qué país de Europa tiene muchos fiordos?
E|Geografía|¿Qué línea imaginaria parte la Tierra en norte y sur?|ecuador|palabra|¿Cómo se llama el meridiano cero?
E|Historia|¿En qué año empezó la Segunda Guerra Mundial?|1939|año|¿En qué año acabó la Primera Guerra Mundial?
E|Historia|¿En qué año acabó la Guerra Civil española?|1939|año|¿En qué año empezó la Guerra Civil española?
E|Historia|¿En qué año murió Franco?|1975|año|¿En qué año se casaron los reyes Felipe y Letizia?
E|Historia|¿En qué año entró España en la Comunidad Económica Europea?|1986|año|¿En qué año entró España en la OTAN?
E|Historia|¿En qué año llegaron a España los musulmanes?|711|año|¿En qué año conquistaron Granada los Reyes Católicos?
E|Historia|¿En qué año fue la Expo de Sevilla?|1992|año|¿En qué año fue el Mundial de España?
E|Historia|¿En qué año empezamos a pagar con euros en la calle?|2002|año|¿En qué año fue la Eurocopa que ganó España con el gol de Torres?
E|Historia|¿En qué año tiraron las Torres Gemelas?|2001|año|¿En qué año fueron los atentados de Atocha?
E|Historia|¿Quién era el dictador de la Alemania nazi?|Hitler;Adolf Hitler|persona|¿Quién era el dictador de la Unión Soviética en la Segunda Guerra Mundial?
E|Historia|¿Quién mandaba en la Unión Soviética en la Segunda Guerra Mundial?|Stalin;Iosif Stalin;Josef Stalin|persona|¿Quién mandaba en el Reino Unido en la Segunda Guerra Mundial?
E|Historia|¿Qué primer ministro inglés fumaba puros en la Segunda Guerra Mundial?|Churchill;Winston Churchill|persona|¿Qué primera ministra inglesa era la Dama de Hierro?
E|Historia|¿A qué presidente de Estados Unidos mataron en Dallas en 1963?|Kennedy;John F. Kennedy;JFK;John Kennedy|persona|¿A qué presidente de Estados Unidos mataron en un teatro?
E|Historia|¿Quién fue el primer hombre que pisó la Luna?|Armstrong;Neil Armstrong|persona|¿Quién fue el segundo hombre que pisó la Luna?
E|Historia|¿Cómo se llamaba la reina a la que cortaron la cabeza en la Revolución francesa?|María Antonieta|persona|¿Cómo se llamaba el rey al que cortaron la cabeza en la Revolución francesa?
E|Historia|¿Quién conquistó el Imperio inca?|Pizarro;Francisco Pizarro|persona|¿Quién conquistó el Imperio azteca?
E|Historia|¿Qué general cruzó los Alpes con elefantes?|Aníbal;Anibal Barca|persona|¿Qué general romano cruzó el Rubicón?
E|Historia|¿Quién fue el primer emperador de Roma?|Augusto;Octavio;Octavio Augusto;Cesar Augusto|persona|¿De qué emperador dicen que tocaba mientras ardía Roma?
E|Historia|¿De qué emperador dicen que tocaba la lira mientras ardía Roma?|Nerón|persona|¿Quién fue el primer emperador de Roma?
E|Historia|¿Cómo llamaban los romanos a España?|Hispania|sitio|¿Cómo llamaban los romanos a Francia?
E|Historia|¿Cómo llamaban los musulmanes a la península?|Al-Ándalus;Al Andalus;Alandalus|sitio|¿Cómo llamaban los romanos a la península?
E|Historia|¿Cuál era la capital del Califato de Al-Ándalus?|Córdoba|sitio|¿Cuál fue el último reino musulmán de la península?
E|Historia|¿Qué barco se hundió en 1912 por un iceberg?|Titanic|cosa|¿Qué dirigible alemán ardió en 1937?
E|Historia|¿Quién inventó la imprenta?|Gutenberg;Johannes Gutenberg|persona|¿Quién inventó la bombilla, según dicen?
E|Historia|¿En qué país empezó la Revolución Industrial?|Inglaterra;Reino Unido;Gran Bretaña|sitio|¿En qué país empezó el Renacimiento?
E|Historia|¿Qué máquina fue la estrella de la Revolución Industrial?|máquina de vapor;vapor;la maquina de vapor|cosa|¿Qué medio de transporte apareció con la máquina de vapor?
E|Historia|¿En qué ciudad japonesa cayó la primera bomba atómica?|Hiroshima|sitio|¿En qué ciudad japonesa cayó la segunda bomba atómica?
E|Historia|¿Qué niña judía escribió un diario escondida de los nazis?|Ana Frank;Anne Frank|persona|¿Qué alemán salvó a más de mil judíos con una lista?
E|Lengua|¿Quién escribió «Don Juan Tenorio»?|Zorrilla;José Zorrilla|persona|¿Quién escribió «La vida es sueño»?
E|Lengua|¿Quién escribió «La vida es sueño»?|Calderón;Calderón de la Barca;Pedro Calderón de la Barca|persona|¿Quién escribió «Fuenteovejuna»?
E|Lengua|¿Quién escribió «Fuenteovejuna»?|Lope de Vega;Lope|persona|¿Quién escribió «La Celestina»?
E|Lengua|¿Quién escribió «El principito»?|Saint-Exupéry;Antoine de Saint-Exupéry;Saint Exupery;Exupery|persona|¿Quién escribió «Alicia en el país de las maravillas»?
E|Lengua|¿Quién escribió «Hamlet»?|Shakespeare;William Shakespeare|persona|¿Quién escribió «Frankenstein»?
E|Lengua|¿Quién escribió «Frankenstein»?|Mary Shelley;Shelley|persona|¿Quién escribió «Drácula»?
E|Lengua|¿Quién escribió «La vuelta al mundo en ochenta días»?|Julio Verne;Verne;Jules Verne|persona|¿Quién escribió «La isla del tesoro»?
E|Lengua|¿Quién escribió «Harry Potter»?|Rowling;J. K. Rowling;JK Rowling|persona|¿Quién escribió «El señor de los anillos»?
E|Lengua|¿Quién escribió la «Odisea»?|Homero|persona|¿Quién escribió la «Eneida»?
E|Lengua|¿De qué provincia era Lorca?|Granada|sitio|¿De qué provincia era Juan Ramón Jiménez?
E|Lengua|En «Me gusta el chorizo», ¿cuál es el sujeto?|el chorizo;chorizo|palabra|En «Ana come chorizo», ¿cuál es el sujeto?
E|Lengua|En «La casa es grande», ¿qué función hace «grande»?|atributo|palabra|En «Llegó ayer», ¿qué función hace «ayer»?
E|Lengua|¿Qué tipo de palabra es «pero»?|conjunción;nexo|palabra|¿Qué tipo de palabra es «desde»?
E|Lengua|¿Qué tipo de palabra es «desde»?|preposición|palabra|¿Qué tipo de palabra es «aunque»?
E|Lengua|¿Cómo se llama cuando dos vocales van juntas en la misma sílaba?|diptongo|palabra|¿Cómo se llama cuando dos vocales van juntas pero en sílabas distintas?
E|Lengua|¿Qué figura es «el viento susurraba mi nombre»?|personificación;prosopopeya|palabra|¿Qué figura es «tus dientes son perlas»?
E|Lengua|¿Cuántas sílabas tiene un verso octosílabo?|8|num|¿Cuántas sílabas tiene un verso alejandrino?
E|Lengua|¿Cuál es el pasado de «conducir» para «yo»?|conduje|palabra|¿Cuál es el pasado de «traer» para «yo»?
E|Lengua|¿Cuál es el gerundio de «leer»?|leyendo|palabra|¿Cuál es el gerundio de «decir»?
E|Lengua|¿«Ahí», «hay» o «ay»?: «___ que me caigo».|ay|palabra|¿«Ahí», «hay» o «ay»?: «No ___ pan».
E|Lengua|¿Qué lengua se habla en Galicia además del castellano?|gallego|palabra|¿Qué lengua se habla en Bilbao además del castellano?
E|Inglés|¿Cuál es el pasado de «see»?|saw|palabra|¿Cuál es el pasado de «say»?
E|Inglés|¿Cuál es el pasado de «take»?|took|palabra|¿Cuál es el pasado de «make»?
E|Inglés|¿Cuál es el pasado de «write»?|wrote|palabra|¿Cuál es el pasado de «read»?
E|Inglés|¿Cuál es el pasado de «teach»?|taught|palabra|¿Cuál es el pasado de «catch»?
E|Inglés|¿Cuál es el pasado de «come»?|came|palabra|¿Cuál es el pasado de «become»?
E|Inglés|¿Cuál es el pasado de «sleep»?|slept|palabra|¿Cuál es el pasado de «keep»?
E|Inglés|¿Cuál es el comparativo de «good»?|better|palabra|¿Cuál es el comparativo de «bad»?
E|Inglés|¿Cuál es el superlativo de «bad»?|worst;the worst|palabra|¿Cuál es el superlativo de «good»?
E|Inglés|¿Qué significa «parents»?|padres|palabra|¿Qué significa «relatives»?
E|Inglés|¿Qué significa «to remember»?|recordar;acordarse|palabra|¿Qué significa «to forget»?
E|Inglés|¿Qué significa «to borrow»?|pedir prestado;coger prestado;tomar prestado|palabra|¿Qué significa «to lend»?
E|Inglés|¿Qué significa «umbrella»?|paraguas;sombrilla|cosa|¿Qué significa «raincoat»?
E|Inglés|¿Qué significa «bookshop»?|librería|sitio|¿Qué significa «library»?
E|Inglés|¿Qué significa «exit»?|salida|palabra|¿Qué significa «success»?
E|Inglés|¿Qué significa «success»?|éxito|palabra|¿Qué significa «exit»?
E|Inglés|¿Qué significa «sensible»?|sensato;sensata|palabra|¿Qué significa «sensitive»?
E|Inglés|¿Qué significa «nephew»?|sobrino|palabra|¿Qué significa «cousin»?
E|Inglés|¿Qué significa «lawyer»?|abogado;abogada|palabra|¿Qué significa «nurse»?
E|Inglés|¿Qué significa «usually»?|normalmente;usualmente;habitualmente;generalmente|palabra|¿Qué significa «always»?
E|Inglés|¿Qué significa «I don't mind»?|no me importa;me da igual;me da lo mismo|palabra|¿Qué significa «I don't care»?
E|Inglés|¿Qué significa «it's raining cats and dogs»?|llueve mucho;esta lloviendo mucho;llueve a cantaros;llover a cantaros;esta lloviendo a cantaros;diluvia|palabra|¿Qué significa «a piece of cake» cuando algo es fácil?
E|Plástica|¿Quién pintó «La maja desnuda»?|Goya;Francisco de Goya|persona|¿Quién pintó «Las hilanderas»?
E|Plástica|¿Quién pintó «La noche estrellada»?|Van Gogh;Vincent van Gogh|persona|¿Quién pintó «Los nenúfares»?
E|Plástica|¿Quién pintó el techo de la Capilla Sixtina?|Miguel Ángel;Michelangelo|persona|¿Quién pintó «La última cena»?
E|Plástica|¿En qué ciudad nació Picasso?|Málaga|sitio|¿En qué ciudad nació Velázquez?
E|Plástica|¿En qué museo están Las meninas?|Prado;museo del prado;el prado|sitio|¿En qué museo está el Guernica?
E|Plástica|¿En qué ciudad está la Sagrada Familia?|Barcelona|sitio|¿En qué ciudad está el museo Guggenheim de España?
E|Plástica|¿Qué pintora mexicana se pintaba con las cejas juntas?|Frida Kahlo;Frida;Kahlo|persona|¿Qué pintor catalán tenía el bigote de punta?
E|Plástica|¿Cómo se llama un cuadro con frutas y cosas quietas?|bodegón;naturaleza muerta|palabra|¿Cómo se llama un cuadro en el que el pintor se pinta a sí mismo?
E|Música|¿Quién compuso «La flauta mágica»?|Mozart|persona|¿Quién compuso la Novena Sinfonía del «Himno de la alegría»?
E|Música|¿Cuántas corcheas caben en una negra?|2|num|¿Cuántas corcheas caben en una redonda?
E|Música|¿De qué ciudad eran los Beatles?|Liverpool|sitio|¿De qué país era el grupo ABBA?
E|Música|¿Cómo se llama la voz más aguda de mujer en un coro?|soprano|palabra|¿Cómo se llama la voz más grave de hombre en un coro?
E|Música|¿Qué cantaor de la Isla sacó «La leyenda del tiempo»?|Camarón;Camarón de la Isla|persona|¿Qué guitarrista de Algeciras tocaba «Entre dos aguas»?
E|Gimnasia|¿Cuántos metros mide una vuelta a una pista de atletismo?|400|num|¿Cuántos metros mide una piscina olímpica?
E|Gimnasia|¿Cuántos metros mide de largo una piscina olímpica?|50|num|¿Cuántos metros mide una vuelta a una pista de atletismo?
E|Gimnasia|En Roland Garros, ¿cuántos sets tiene que ganar un hombre para llevarse el partido?|3|num|¿Cuántos juegos hacen falta, como poco, para ganar un set de tenis?
E|Gimnasia|¿A cuántos metros de la portería está el punto de penalti?|11|num|¿A cuántos metros se pone la barrera en una falta de fútbol?
E|Gimnasia|¿Qué músculo está en la parte de atrás de la pierna, debajo de la rodilla?|gemelo;gemelos;soleo|palabra|¿Qué músculo está delante, en el muslo?
E|Gimnasia|¿En qué año ganó España el Mundial de fútbol masculino?|2010|año|¿En qué año ganó España el Mundial de fútbol femenino?
E|Religión|¿En qué monte le dieron las tablas a Moisés?|Sinaí;monte sinai;Horeb|sitio|¿En qué río bautizaron a Jesús?
E|Religión|¿Qué apóstol negó a Jesús tres veces?|Pedro;San Pedro|persona|¿Qué apóstol no se creyó que había resucitado hasta que lo tocó?
E|Religión|¿Cuántos días dura la Cuaresma, según dicen?|40|num|¿Cuántos días tardó Dios en crear el mundo, sin contar el descanso?
E|Religión|¿Qué gigante cayó de una pedrada de David?|Goliat|persona|¿A qué forzudo le cortaron el pelo y perdió la fuerza?
E|Religión|¿Cómo se llama el libro sagrado del islam?|Corán|cosa|¿Cómo se llama el libro sagrado de los judíos?
E|Religión|¿A qué ciudad peregrinan los musulmanes al menos una vez en la vida?|La Meca;Meca|sitio|¿A qué ciudad llegan los del Camino de Santiago?
E|Religión|¿Cuántos sacramentos hay?|7|num|¿Cuántos evangelios hay en la Biblia?
E|Religión|¿Cuántos evangelios hay en la Biblia?|4|num|¿Cuántos sacramentos hay?
E|Tecnología|¿Qué significa USB? Di solo la primera palabra, en español o en inglés.|universal|palabra|¿Qué significa PC? En español.
E|Tecnología|¿Cuántos bits tiene un byte?|8|num|¿Cuántos megas tiene medio giga, contando en binario?
E|Tecnología|¿Qué salta en el cuadro de la luz cuando hay un cortocircuito?|diferencial;magnetotérmico;automático;plomos;plomillos;limitador;fusible;fusibles|cosa|¿Con qué aparato se mide el voltaje?
E|Tecnología|¿Qué herramienta se usa para apretar un tornillo?|destornillador;atornillador|cosa|¿Qué herramienta se usa para clavar un clavo?
E|Tecnología|¿Cómo se llama la rueda con dientes que engancha con otra?|engranaje;piñon;rueda dentada|cosa|¿Cómo se llama la rueda con una cuerda para subir peso?
E|Tecnología|¿Quién fundó Apple y sacó el iPhone?|Steve Jobs;Jobs|persona|¿Quién fundó Microsoft?
G|Cine y tele|¿Cómo se llama el barco de la película de Leonardo DiCaprio y Kate Winslet?|Titanic|cosa|¿Cómo se llama el robot dorado de «La guerra de las galaxias»?
G|Cine y tele|¿Quién dirigió «Mujeres al borde de un ataque de nervios»?|Almodóvar;Pedro Almodóvar|persona|¿Quién dirigió «Los otros» y «Mar adentro»?
G|Cine y tele|¿Quién dirigió «Mar adentro» y «Los otros»?|Amenábar;Alejandro Amenábar|persona|¿Quién dirigió «Todo sobre mi madre»?
G|Cine y tele|¿Quién dirigió «E.T.» y «Tiburón»?|Spielberg;Steven Spielberg|persona|¿Quién dirigió «Psicosis» y «Los pájaros»?
G|Cine y tele|¿Quién dirigió «Psicosis»?|Hitchcock;Alfred Hitchcock|persona|¿Quién dirigió «E.T.»?
G|Cine y tele|¿Cómo se llama el arqueólogo del látigo y el sombrero?|Indiana Jones;Indiana;Indi|persona|¿Cómo se llama el boxeador de Sylvester Stallone?
G|Cine y tele|¿Cómo se llama el boxeador que hace Sylvester Stallone?|Rocky;Rocky Balboa;Balboa|persona|¿Cómo se llama el soldado que hace Sylvester Stallone?
G|Cine y tele|¿Quién es el padre de Luke Skywalker?|Darth Vader;Vader;Anakin;Anakin Skywalker|persona|¿Quién es el maestro verde y pequeñito de «La guerra de las galaxias»?
G|Cine y tele|¿Cómo se llama el agente 007?|James Bond;Bond|persona|¿Cómo se llama el agente torpe del zapatófono?
G|Cine y tele|¿Cómo se llama el mafioso al que da vida Marlon Brando en «El padrino»? Di el apellido.|Corleone;Vito Corleone;don Vito;don Corleone|persona|¿Cómo se llama el mafioso de Chicago al que pillaron por no pagar impuestos?
G|Cine y tele|¿Qué actriz española ganó el Óscar por «Vicky Cristina Barcelona»?|Penélope Cruz;Penélope|persona|¿Qué actriz española salía en «Ay, Carmela»?
G|Cine y tele|¿Qué actor español ganó el Óscar por «No es país para viejos»?|Javier Bardem;Bardem|persona|¿Qué actor malagueño hizo de El Zorro?
G|Cine y tele|¿Qué actor malagueño hizo de El Zorro?|Antonio Banderas;Banderas|persona|¿Qué actor español hizo de malo en «No es país para viejos»?
G|Cine y tele|¿En qué serie salían el Luisma, la Paz y Mauricio Colmenero?|Aída|palabra|¿En qué serie vivían Juan Cuesta y Emilio el portero?
G|Cine y tele|¿En qué serie vivían Juan Cuesta y Emilio el portero?|Aquí no hay quien viva;ANHQV|palabra|¿En qué serie vivían Amador y Antonio Recio?
G|Cine y tele|¿Qué vende Antonio Recio, el de «La que se avecina»?|pescado;marisco;mariscos;pescado y marisco|cosa|¿Qué fruta vende Fina en «La que se avecina»?
G|Cine y tele|¿En qué serie salía la familia Alcántara?|Cuéntame;Cuéntame cómo pasó|palabra|¿En qué serie salía el doctor Nacho Martín con sus hijos?
G|Cine y tele|¿En qué pueblo de Málaga se grabó «Verano azul»?|Nerja|sitio|¿En qué pueblo de Cádiz nació Rocío Jurado?
G|Cine y tele|¿Cómo se llamaba el marinero viejo de «Verano azul»?|Chanquete|persona|¿Cómo se llamaba el gordito de «Verano azul»?
G|Cine y tele|¿Cómo se llamaba la calabaza del «Un, dos, tres»?|Ruperta|persona|¿Cómo se llamaba la bota del «Un, dos, tres»?
G|Cine y tele|¿Qué concurso presentaba Mayra Gómez Kemp?|Un, dos, tres;un dos tres;1, 2, 3;123;1 2 3;un dos tres responda otra vez|palabra|¿Qué concurso presentaba Carlos Sobera haciendo llamadas a un amigo?
G|Cine y tele|¿Qué humorista decía «pecador de la pradera»?|Chiquito;Chiquito de la Calzada|persona|¿Qué humorista alto y con chistera hacía pareja con Coll?
G|Cine y tele|¿Qué payasos preguntaban «¿Cómo están ustedes?»? Di a uno.|Gaby;Fofó;Miliki;Fofito;Milikito|persona|¿Qué humorista alto y con chistera hacía pareja con Coll?
G|Cine y tele|¿Qué dúo hacía de empanadillas de Móstoles?|Martes y Trece;Martes y 13|persona|¿Qué dúo cómico formaban José Mota y Juan Muñoz?
G|Cine y tele|¿Qué dúo cómico formaban José Mota y Juan Muñoz?|Cruz y Raya|persona|¿Qué dúo cómico formaban Josema Yuste y Millán Salcedo?
G|Cine y tele|¿Quién presentaba «El hombre y la tierra»?|Félix Rodríguez de la Fuente;Rodríguez de la Fuente;Félix|persona|¿Quién presentaba «Al filo de lo imposible»?
G|Cine y tele|¿Quién presentaba «¿Quién sabe dónde?», el de buscar desaparecidos?|Paco Lobatón;Lobatón|persona|¿Quién presentaba «Sorpresa, sorpresa»?
G|Cine y tele|¿Cómo se llama el padre de Bart Simpson?|Homer;Homer Simpson;Homero|persona|¿Cómo se llama la madre de Bart Simpson?
G|Cine y tele|¿De qué color es el pelo de Marge Simpson?|azul|palabra|¿De qué color es el gorro de Papá Pitufo?
G|Cine y tele|¿Cómo se llama el vaquero de «Toy Story»?|Woody|persona|¿Cómo se llama el astronauta de «Toy Story»?
G|Cine y tele|¿Qué pez busca su padre en la película de Pixar?|Nemo|persona|¿Cómo se llama el pez azul que se le olvida todo?
G|Cine y tele|¿Cómo se llama el padre de Simba en «El rey león»?|Mufasa|persona|¿Cómo se llama el tío malo de Simba?
G|Cine y tele|¿Cómo se llama el tío malo de «El rey león»?|Scar|persona|¿Cómo se llama el jabalí de «El rey león»?
G|Cine y tele|¿Cuántos amigos salen de protagonistas en la serie «Friends»?|6|num|¿Cuántas temporadas tiene «Friends»?
G|Cine y tele|¿Cómo se llama la abeja de los dibujos animados?|Maya;la abeja maya;abeja maya|persona|¿Cómo se llamaba el niño que se iba de los Apeninos a los Andes?
G|Cine y tele|¿Cómo se llamaba el niño que se fue de los Apeninos a los Andes buscando a su madre?|Marco|persona|¿Cómo se llamaba la niña que vivía con su abuelito en los Alpes?
G|Cine y tele|¿Cómo se llamaba la niña que vivía con su abuelito en los Alpes?|Heidi|persona|¿Cómo se llamaba la amiga de Heidi que iba en silla de ruedas?
G|Cine y tele|¿Cómo se llama el perro de Heidi?|Niebla|animal|¿Cómo se llama el mono de Marco?
G|Cine y tele|¿Cómo se llama el mono de Marco?|Amedio|animal|¿Cómo se llama el perro de Mickey?
G|Cine y tele|¿Cómo se llama el coche fantástico?|KITT;Kit|persona|¿Cómo se llama el conductor del coche fantástico?
G|Cine y tele|¿Cómo se llama el fortachón del «Equipo A», el de las cadenas de oro?|M. A.;MA;M.A.;Mr. T;M. A. Barracus;M.A. Baracus;Barracus;Baracus;eme a;mister t|persona|¿Cómo se llama el jefe del «Equipo A», el del puro?
G|Cine y tele|¿Qué navaja llevaba siempre MacGyver?|suiza;navaja suiza;multiusos|palabra|¿Qué llevaba siempre Colombo puesto?
G|Cine y tele|¿Qué prenda llevaba siempre el teniente Colombo?|gabardina|cosa|¿Qué llevaba siempre en la mano el jefe del «Equipo A»?
G|Cine y tele|¿Qué película va de un parque lleno de dinosaurios?|Jurassic Park;Parque Jurásico|palabra|¿Qué película va de un tiburón en una playa?
G|Cine y tele|¿En qué película baila John Travolta «You're the one that I want»?|Grease;Gris|palabra|¿En qué película baila John Travolta en una discoteca con traje blanco?
G|Cine y tele|¿En qué película levanta Patrick Swayze a la chica al final del baile?|Dirty Dancing;Dirty Dancin|palabra|¿En qué película hace Patrick Swayze de fantasma?
G|Cine y tele|¿Cómo se llama el mago bueno de «El señor de los anillos»?|Gandalf|persona|¿Cómo se llama el que dice «mi tesoro» en «El señor de los anillos»?
G|Cine y tele|¿Cómo se llama el bicho que dice «mi tesoro»?|Gollum;Smeagol|persona|¿Cómo se llama el mago bueno de «El señor de los anillos»?
G|Cine y tele|¿Cómo se llama el niño de «Solo en casa»?|Kevin|persona|¿Cómo se llama el niño que ve fantasmas en «El sexto sentido»?
G|Cine y tele|¿Cómo se llama el que se juega el tipo por el actor en las películas?|especialista;doble;especialistas;dobles|palabra|¿Cómo se llama el que manda en un rodaje?
G|Cine y tele|¿Cómo se llama el director de «El bueno, el feo y el malo»?|Sergio Leone;Leone|persona|¿Quién hacía de «el bueno» en «El bueno, el feo y el malo»?
G|Cine y tele|¿Cómo se llaman los premios del cine español?|Goya|palabra|¿Cómo se llaman los premios del cine de Hollywood?
G|Cine y tele|¿En qué ciudad dan los Óscar?|Los Ángeles;Hollywood|sitio|¿En qué ciudad española hay un festival de cine con la Concha de Oro?
G|Cine y tele|¿En qué ciudad española dan la Concha de Oro?|San Sebastián;Donosti;Donostia|sitio|¿En qué ciudad española hay un festival de cine con la Biznaga de Oro?
G|Cine y tele|¿Qué programa de cocina tiene a Jordi Cruz, Pepe y Samantha?|MasterChef|palabra|¿Qué programa presentaba Karlos Arguiñano?
G|Cine y tele|¿Qué cocinero decía «Rico, rico y con fundamento»?|Arguiñano;Karlos Arguiñano|persona|¿Qué cocinero va a restaurantes a punto de cerrar a echar broncas en España?
G|Música|¿Qué grupo cantaba «Hijo de la luna»?|Mecano|palabra|¿Qué grupo cantaba «Devuélveme a mi chica»?
G|Música|¿Qué grupo cantaba «Devuélveme a mi chica», la de «sufre, mamón»?|Hombres G|palabra|¿Qué grupo cantaba «Hijo de la luna»?
G|Música|¿Quién cantaba «Mediterráneo»?|Serrat;Joan Manuel Serrat|persona|¿Quién cantaba «Libre»?
G|Música|¿Quién cantaba «Libre», con chaqueta y patillas?|Nino Bravo|persona|¿Quién cantaba «Mi gran noche»?
G|Música|¿Quién canta «Mi gran noche»?|Raphael;Rafael|persona|¿Quién cantaba «Como una ola»?
G|Música|¿Quién cantaba «Como una ola»?|Rocío Jurado;la Jurado;la mas grande|persona|¿Quién cantaba «La gata bajo la lluvia»?
G|Música|¿Quién cantaba «La gata bajo la lluvia»?|Rocío Dúrcal;Durcal|persona|¿Quién cantaba «Marinero de luces»?
G|Música|¿Quién cantaba «Marinero de luces»?|Isabel Pantoja;Pantoja;la Pantoja|persona|¿Quién cantaba «Se nos rompió el amor»?
G|Música|¿Quién canta «Soy un truhan, soy un señor»?|Julio Iglesias|persona|¿Quién canta «Y nos dieron las diez»?
G|Música|¿Quién canta «Y nos dieron las diez»?|Sabina;Joaquín Sabina|persona|¿Quién canta «Soy un truhan, soy un señor»?
G|Música|¿De qué provincia es Joaquín Sabina?|Jaén|sitio|¿De qué provincia era Camarón?
G|Música|¿Quién canta «Corazón partío»?|Alejandro Sanz|persona|¿Quién canta «Bulería»?
G|Música|¿Quién ganó por España el festival de Eurovisión con el «La, la, la»?|Massiel|persona|¿Quién cantó «Vivo cantando» en Eurovisión?
G|Música|¿Qué canción del verano cantaban Los del Río en los noventa?|Macarena;la macarena|palabra|¿Qué canción del verano cantaban Las Ketchup?
G|Música|¿De qué pueblo de Sevilla son Los del Río?|Dos Hermanas|sitio|¿De qué pueblo de Cádiz era Rocío Jurado?
G|Música|¿De qué pueblo de Cádiz era Rocío Jurado?|Chipiona|sitio|¿De qué pueblo de Cádiz era Camarón?
G|Música|¿De dónde era Camarón?|San Fernando;la Isla;Isla de León;Cádiz|sitio|¿De dónde era Lola Flores?
G|Música|¿De qué ciudad era Lola Flores?|Jerez;Jerez de la Frontera|sitio|¿De qué ciudad era Camarón?
G|Música|¿A quién llamaban «la Faraona»?|Lola Flores|persona|¿A quién llamaban «la más grande»?
G|Música|¿Quién era el guitarrista de Algeciras que tocaba «Entre dos aguas»?|Paco de Lucía|persona|¿Quién cantaba con Paco de Lucía y era de San Fernando?
G|Música|¿Quién era el rey del rock?|Elvis;Elvis Presley;Presley|persona|¿Quién era el rey del pop?
G|Música|¿Quién era el rey del pop?|Michael Jackson;Jackson|persona|¿Quién era el rey del rock?
G|Música|¿Quién cantaba «Like a Virgin»?|Madonna|persona|¿Quién cantaba «I Will Always Love You» en «El guardaespaldas»?
G|Música|¿Quién cantaba la canción de «El guardaespaldas»?|Whitney Houston|persona|¿Quién cantaba la canción de «Titanic»?
G|Música|¿Quién cantaba la canción de «Titanic»?|Céline Dion;Dion|persona|¿Quién cantaba la canción de «El guardaespaldas»?
G|Música|¿Cómo se llamaba el cantante de Queen?|Freddie Mercury;Mercury;Freddy|persona|¿Cómo se llamaba el cantante de Nirvana?
G|Música|¿Qué grupo canta «Bohemian Rhapsody»?|Queen;los queen|palabra|¿Qué grupo canta «Satisfaction»?
G|Música|¿Qué grupo inglés sacaba la lengua en el logotipo?|Rolling Stones;los Rolling;Rolling|palabra|¿Qué grupo inglés cruzaba un paso de cebra en la portada de un disco?
G|Música|¿Qué grupo cruzaba un paso de cebra en la portada de un disco?|Beatles;los beatles;los bitels|palabra|¿Qué grupo sacó «The Wall»?
G|Música|¿De qué país era el grupo ABBA?|Suecia|sitio|¿De qué país es el grupo U2?
G|Música|¿De qué país era Bob Marley?|Jamaica|sitio|¿De qué país es Shakira?
G|Música|¿De qué país es Shakira?|Colombia|sitio|¿De qué país es Julio Iglesias?
G|Música|¿De qué país es el tango?|Argentina;Uruguay|sitio|¿De qué país es la samba?
G|Música|¿De qué país es el fado?|Portugal|sitio|¿De qué país es la ranchera?
G|Música|¿De qué país son los mariachis?|México|sitio|¿De qué país es el fado?
G|Música|¿De qué país es la samba?|Brasil|sitio|¿De qué país es la salsa de la Habana?
G|Música|¿En qué ciudad es el concierto de Año Nuevo que echan por la tele?|Viena|sitio|¿En qué ciudad de Italia está el teatro de La Scala?
G|Música|¿Qué compositor gaditano hizo «El amor brujo»?|Falla;Manuel de Falla|persona|¿Qué compositor ciego hizo el «Concierto de Aranjuez»?
G|Música|¿Quién compuso el «Concierto de Aranjuez»?|Rodrigo;Joaquín Rodrigo;maestro rodrigo|persona|¿Quién compuso «El amor brujo»?
G|Música|¿Cómo se llama el baile típico de la Feria de Sevilla?|sevillanas|palabra|¿Cómo se llama el baile típico de Cataluña que se hace en corro?
G|Música|¿Cómo se llama el baile catalán en corro?|sardana|palabra|¿Cómo se llama el baile típico de Aragón?
G|Música|¿Cómo se llama el baile típico de Aragón?|jota|palabra|¿Cómo se llama el baile típico de Madrid, en una baldosa?
G|Música|¿Cómo se llama el baile típico de Madrid, el de la baldosa?|chotis|palabra|¿Cómo se llama el baile típico de Galicia?
G|Música|¿Cuál es el instrumento típico de Galicia?|gaita|cosa|¿Cuál es el instrumento típico del flamenco, con cuerdas?
G|Música|¿Con qué se toca una batería?|baquetas;palos;palillos|cosa|¿Con qué se toca un violín?
G|Música|¿Cómo se llama el que manda con la batuta en una orquesta?|director;director de orquesta|palabra|¿Cómo se llama el que toca el piano?
G|Deportes|¿Cuántas veces ha ganado Rafa Nadal Roland Garros?|14|num|¿Cuántos Tours ganó Miguel Induráin?
G|Deportes|¿Cuántos Tours ganó Miguel Induráin?|5|num|¿Cuántas veces ganó Rafa Nadal Roland Garros?
G|Deportes|¿De qué isla es Rafa Nadal?|Mallorca|sitio|¿De qué comunidad es Fernando Alonso?
G|Deportes|¿De qué comunidad es Fernando Alonso?|Asturias|sitio|¿De qué comunidad es Miguel Induráin?
G|Deportes|¿De qué comunidad es Miguel Induráin?|Navarra|sitio|¿De qué isla es Rafa Nadal?
G|Deportes|¿Qué ciclista español ganó cinco Tours seguidos?|Induráin;Miguel Induráin|persona|¿Qué ciclista español subía como un águila y era de Toledo?
G|Deportes|¿A qué ciclista llamaban «el Águila de Toledo»?|Bahamontes;Federico Martín Bahamontes|persona|¿Qué ciclista de Segovia ganó el Tour en 1988?
G|Deportes|¿Quién marcó el gol de la final del Mundial de Sudáfrica?|Iniesta;Andrés Iniesta|persona|¿Quién marcó el gol de la final de la Eurocopa de 2008?
G|Deportes|¿Quién marcó el gol de la final de la Eurocopa de 2008?|Torres;Fernando Torres;el niño torres|persona|¿Quién marcó el gol de la final del Mundial de Sudáfrica?
G|Deportes|¿Contra qué país ganó España la final del Mundial de 2010?|Holanda;Países Bajos|sitio|¿Contra qué país ganó España la Eurocopa de 2008?
G|Deportes|¿Qué seleccionador ganó el Mundial con España?|Del Bosque;Vicente del Bosque|persona|¿Qué seleccionador ganó la Eurocopa de 2008 con España?
G|Deportes|¿Qué seleccionador, al que llamaban el Sabio de Hortaleza, ganó la Eurocopa de 2008?|Luis Aragonés;Aragonés|persona|¿Qué seleccionador ganó el Mundial de 2010 con España?
G|Deportes|¿Contra qué país metió España doce goles en 1983?|Malta|sitio|¿En qué ciudad jugó España contra Malta en 1983?
G|Deportes|¿Cómo se llamaba la mascota del Mundial de España 82?|Naranjito|persona|¿Cómo se llamaba la mascota de los Juegos de Barcelona 92?
G|Deportes|¿Cómo se llamaba la mascota de las Olimpiadas de Barcelona 92?|Cobi|persona|¿Cómo se llamaba la mascota de la Expo de Sevilla?
G|Deportes|¿De qué país era Maradona?|Argentina|sitio|¿De qué país era Pelé?
G|Deportes|¿De qué país era Pelé?|Brasil|sitio|¿De qué país era Johan Cruyff?
G|Deportes|¿De qué país es Cristiano Ronaldo?|Portugal|sitio|¿De qué país es Zidane?
G|Deportes|¿De qué equipo es la afición del «manque pierda»?|Betis;Real Betis;Real Betis Balompié|palabra|¿De qué equipo es la afición que celebra en Cibeles?
G|Deportes|¿En qué fuente celebra los títulos el Real Madrid?|Cibeles|sitio|¿En qué fuente celebra los títulos el Atlético de Madrid?
G|Deportes|¿En qué fuente celebra los títulos el Atlético de Madrid?|Neptuno|sitio|¿En qué fuente celebra los títulos el Real Madrid?
G|Deportes|¿Cómo se llama el campo del Sevilla?|Sánchez-Pizjuán;Ramón Sánchez-Pizjuán;Pizjuan;Sanchez Pizjuan|sitio|¿Cómo se llama el campo del Betis?
G|Deportes|¿Cómo se llama el campo del Barcelona?|Camp Nou;Nou Camp;Spotify Camp Nou|sitio|¿Cómo se llama el campo del Real Madrid?
G|Deportes|¿Cómo se llama el campo del Real Madrid?|Santiago Bernabéu;Bernabéu|sitio|¿Cómo se llama el campo del Athletic de Bilbao?
G|Deportes|¿Cómo se llama el campo del Athletic de Bilbao?|San Mamés|sitio|¿Cómo se llama el campo del Barcelona?
G|Deportes|¿De qué ciudad es el Recreativo, el equipo más antiguo de España?|Huelva|sitio|¿De qué ciudad es el Xerez?
G|Deportes|¿Qué boxeador se llamaba antes Cassius Clay?|Muhammad Ali;Mohamed Ali;Ali|persona|¿Qué boxeador le arrancó un trozo de oreja a otro?
G|Deportes|¿Qué boxeador le arrancó de un mordisco un trozo de oreja a otro?|Mike Tyson;Tyson|persona|¿Qué boxeador se llamaba antes Cassius Clay?
G|Deportes|¿Quién es el hombre más rápido del mundo, el jamaicano?|Usain Bolt;Bolt|persona|¿Qué nadador americano tiene más oros olímpicos que nadie?
G|Deportes|¿Qué nadador americano es quien más oros olímpicos ha ganado?|Phelps;Michael Phelps|persona|¿Qué jamaicano es el hombre más rápido del mundo?
G|Deportes|¿Qué jugador de baloncesto llevaba el 23 en los Chicago Bulls?|Michael Jordan;Jordan|persona|¿Qué hermano de Marc también jugaba en la NBA y pasó por los Lakers?
G|Deportes|¿Qué español ganó dos anillos de la NBA con los Lakers?|Pau Gasol;Gasol|persona|¿Qué jugador de baloncesto llevaba el 23 en los Chicago Bulls?
G|Deportes|¿En qué deporte corre Marc Márquez?|motos;motociclismo;moto;MotoGP|palabra|¿En qué deporte corre Carlos Sainz hijo?
G|Deportes|¿A qué piloto de motos de Zamora le daba miedo el 13 y decía «12 + 1»?|Ángel Nieto;Nieto|persona|¿Qué piloto asturiano ganó dos Mundiales de Fórmula 1?
G|Deportes|¿En qué circuito de Cádiz corren las motos?|Jerez;circuito de jerez|sitio|¿En qué ciudad está el circuito de Montmeló?
G|Deportes|¿De qué deporte es el Masters de Augusta, donde te ponen una chaqueta verde?|golf|palabra|¿De qué deporte es Wimbledon?
G|Deportes|¿De qué deporte es Wimbledon?|tenis|palabra|¿De qué deporte es el Masters de Augusta?
G|Deportes|¿De qué deporte era Severiano Ballesteros?|golf|palabra|¿De qué deporte era Manolo Santana?
G|Deportes|¿De qué color es el maillot del líder del Tour de Francia?|amarillo|palabra|¿De qué color es el maillot del líder de la Vuelta a España?
G|Deportes|¿De qué color es ahora el maillot del líder de la Vuelta a España?|rojo|palabra|¿De qué color es el maillot del líder del Tour?
G|Deportes|¿De qué color es el maillot del líder del Giro de Italia?|rosa|palabra|¿De qué color es el maillot del líder del Tour?
G|Deportes|¿Cuántos agujeros tiene un campo de golf completo?|18|num|¿Cuántos jugadores juegan a la vez un partido de pádel?
G|Deportes|¿Cuántos jugadores hay en total en una pista de pádel?|4|num|¿Cuántos agujeros tiene un campo de golf?
G|Deportes|¿Cuántos bolos hay que tirar en la bolera para hacer un pleno?|10|num|¿Cuántas bolas de colores tiene el billar americano, sin la blanca?
G|Deportes|¿Qué pieza del ajedrez se mueve en forma de L?|caballo|palabra|¿Qué pieza del ajedrez se mueve solo en diagonal?
G|Deportes|¿Cuántas casillas tiene un tablero de ajedrez?|64|num|¿Cuántas piezas tiene cada jugador en el ajedrez?
G|Cocina|¿De qué está hecho el hummus?|garbanzos;garbanzo|cosa|¿De qué está hecho el guacamole?
G|Cocina|¿De qué fruta se hace el guacamole?|aguacate|cosa|¿De qué fruta se hace la sidra?
G|Cocina|¿De qué fruta se hace la sidra?|manzana|cosa|¿De qué fruta se hace el vino?
G|Cocina|¿De qué se hace el vino?|uva|cosa|¿De qué se hace la cerveza?
G|Cocina|¿De qué cereal se hace casi siempre la cerveza?|cebada;malta;malta de cebada|cosa|¿De qué cereal se hacen las palomitas?
G|Cocina|¿De qué se hacen las palomitas?|maíz|cosa|¿De qué se hace el sushi, además del pescado?
G|Cocina|¿Qué lleva siempre la tortilla española, además de huevo y aceite?|patata;papa;patatas;papas|cosa|¿Qué lleva el salmorejo de blanco y rosa por encima?
G|Cocina|¿De qué ciudad es el salmorejo?|Córdoba|sitio|¿De qué comunidad es la paella?
G|Cocina|¿De qué comunidad es la paella?|Valencia;Comunidad Valenciana|sitio|¿De qué comunidad es la fabada?
G|Cocina|¿De qué comunidad es la fabada?|Asturias|sitio|¿De qué comunidad es el pulpo a feira?
G|Cocina|¿De qué comunidad es el pulpo a feira?|Galicia|sitio|¿De qué comunidad es la ensaimada?
G|Cocina|¿De dónde es la ensaimada?|Mallorca;Baleares;Islas Baleares|sitio|¿De dónde es la crema catalana?
G|Cocina|¿De qué islas es el mojo picón?|Canarias|sitio|¿De qué islas es la sobrasada?
G|Cocina|¿De qué provincia es el jamón de Jabugo?|Huelva|sitio|¿De qué provincia es el jamón de Trevélez?
G|Cocina|¿De qué provincia es el jamón de Trevélez?|Granada|sitio|¿De qué provincia es el jamón de Jabugo?
G|Cocina|¿De qué provincia es el vino de Jerez?|Cádiz|sitio|¿De qué comunidad es el vino de Rioja?
G|Cocina|¿De qué pueblo de Sevilla son los mantecados más famosos?|Estepa|sitio|¿De qué pueblo de Sevilla son Los del Río?
G|Geografía|¿En qué pueblo de Málaga están los dólmenes y el Torcal?|Antequera|sitio|¿En qué pueblo de Málaga está la cueva más famosa?
G|Cocina|¿Qué dulce se come el día de Reyes?|roscón;roscon de reyes;rosco;rosca|cosa|¿Qué dulce se come en Semana Santa, hecho con pan?
G|Cocina|¿Qué dulce se hace en Semana Santa con pan, leche y huevo?|torrijas|cosa|¿Qué dulce duro de almendra se come en Navidad?
G|Cocina|¿De qué fruto seco es el turrón?|almendra|cosa|¿De qué fruto seco son las marrons glacés?
G|Cocina|¿De qué fruto seco es la Nutella?|avellana|cosa|¿De qué fruto seco es el turrón?
G|Cocina|¿Cuántas uvas se comen en Nochevieja?|12|num|¿Cuántos huevos hay en media docena?
G|Cocina|¿Qué lleva un café bombón, además de café?|leche condensada|cosa|¿Qué lleva un carajillo, además de café?
G|Cocina|¿Qué le falta a un café solo para ser un cortado?|leche;un poco de leche;gota de leche|cosa|¿Qué lleva un carajillo además de café?
G|Cocina|¿Con qué se hace el rebujito? Manzanilla o fino con…|Sprite;7up;seven up;seven;gaseosa;Casera;refresco de lima;lima limon;limonada|cosa|¿Con qué se hace el calimocho? Vino con…
G|Cocina|¿Con qué se hace el calimocho? Vino con…|cola;Coca-Cola;coca cola;cocacola;Pepsi|cosa|¿Con qué se hace el tinto de verano? Vino con…
G|Cocina|¿Qué llevan las croquetas por dentro, sea cual sea el sabor?|bechamel;besamel|cosa|¿Qué lleva la mayonesa, además de aceite?
G|Cocina|¿Qué lleva la mayonesa, además de aceite?|huevo;huevos|cosa|¿Qué lleva el alioli, además de aceite?
G|Cocina|¿Qué lleva el alioli, además de aceite?|ajo|cosa|¿Qué lleva la mayonesa, además de aceite?
G|Cocina|¿De qué animal son los callos?|ternera;vaca;cerdo|animal|¿De qué animal es el chorizo?
G|Cocina|¿De qué animal es el rabo de toro que te ponen en muchos bares?|toro;vaca;buey;ternera|animal|¿De qué animal es el chorizo?
G|Cocina|¿De qué pescado son las anchoas?|boquerón;boquerones;bocarte|animal|¿De qué pescado es la mojama?
G|Cocina|¿De qué pescado es la mojama?|atún|animal|¿De qué pescado son las anchoas?
G|Cocina|¿Qué pescado se pesca en las almadrabas de Cádiz?|atún;atun rojo|animal|¿Qué pescado se pone en espetos en Málaga?
G|Cocina|¿Qué pescado se pone en los espetos de Málaga?|sardina|animal|¿Qué pescado se pesca en las almadrabas de Cádiz?
G|Cocina|¿De qué pescado sale el caviar?|esturión|animal|¿De qué pescado son las huevas del sushi, las naranjas?
G|Cocina|¿Qué especia pone el arroz amarillo y vale un dineral?|azafrán|cosa|¿Qué especia se le pone al arroz con leche por encima?
G|Cocina|¿Qué especia se echa por encima del arroz con leche?|canela|cosa|¿Qué especia pone el arroz amarillo?
G|Cocina|¿Qué especia roja lleva el chorizo?|pimentón|cosa|¿Qué especia negra está en todas las mesas al lado de la sal?
G|Cocina|¿De qué país es la pizza?|Italia|sitio|¿De qué país es el sushi?
G|Cocina|¿De qué país es el sushi?|Japón|sitio|¿De qué país son los tacos?
G|Cocina|¿De qué país son los tacos?|México|sitio|¿De qué país es la musaca?
G|Cocina|¿De qué país es la musaca?|Grecia|sitio|¿De qué país es la pizza?
G|Cocina|¿De qué país es el cuscús?|Marruecos;Argelia;Túnez|sitio|¿De qué país es el curry?
G|Cocina|¿De qué país es el queso gouda?|Holanda;Países Bajos|sitio|¿De qué país es el queso feta?
G|Cocina|¿De qué país es el queso feta?|Grecia|sitio|¿De qué país es el queso gouda?
G|Cocina|¿De qué país es el queso gruyer?|Suiza|sitio|¿De qué país es el queso parmesano?
G|Cocina|¿Con leche de qué animal se hace el queso manchego?|oveja|animal|¿Con leche de qué animal se hace la mozzarella buena?
G|Cocina|¿Con leche de qué animal se hace la mozzarella de las buenas?|búfala;bufalo|animal|¿Con leche de qué animal se hace el queso manchego?
G|Cocina|¿De qué se hace el tofu?|soja|cosa|¿De qué se hace el hummus?
G|Cocina|¿De qué planta sale el tequila?|agave;ágave azul;pita;maguey|cosa|¿De qué planta sale el ron?
G|Cocina|¿De qué planta sale el ron?|caña de azúcar;caña|cosa|¿De qué planta sale el tequila?
G|Cocina|¿De qué país es el vodka más famoso?|Rusia;Polonia|sitio|¿De qué país es el whisky más famoso?
G|Cocina|¿Cómo se llama cocinar algo en agua muy caliente?|hervir;cocer;cocido;escalfar|palabra|¿Cómo se llama cocinar algo en mucho aceite muy caliente?
G|Cocina|¿Qué se le echa al cocido que son redondos y amarillos?|garbanzos|cosa|¿Qué se le echa a la fabada que son blancas y grandes?
G|Cocina|¿Qué fruta amarga se usa para la mermelada inglesa y crece en las calles de Sevilla?|naranja;naranja amarga|cosa|¿Qué fruta crece en la Costa Tropical de Granada y es verde y con pepitas negras?
G|Cocina|¿Qué fruta verde con pepitas negras se cultiva en Almuñécar?|chirimoya|cosa|¿Qué fruta amarga crece en las calles de Sevilla?
G|Cocina|¿Qué fruta da Huelva a montones y es roja?|fresa;fresón|cosa|¿Qué fruta se cultiva en Canarias y es amarilla?
G|Cocina|¿Qué fruta es famosa en Canarias?|plátano;platano de canarias|cosa|¿Qué fruta es famosa en Huelva?
G|Refranes|«A quien madruga, Dios le…»|ayuda|palabra|«Más vale tarde que…»
G|Refranes|«Más vale pájaro en mano que ciento…»|volando|palabra|«Ojos que no ven, corazón que no…»
G|Refranes|«Ojos que no ven, corazón que no…»|siente|palabra|«Más vale pájaro en mano que ciento…»
G|Refranes|«En boca cerrada no entran…»|moscas|animal|«Perro ladrador, poco…»
G|Refranes|«Perro ladrador, poco…»|mordedor|palabra|«A caballo regalado no le mires el…»
G|Refranes|«A caballo regalado no le mires el…»|diente;dentado;dientes|cosa|«En casa del herrero, cuchillo de…»
G|Refranes|«En casa del herrero, cuchillo de…»|palo;madera|cosa|«De tal palo, tal…»
G|Refranes|«De tal palo, tal…»|astilla|cosa|«En casa del herrero, cuchillo de…»
G|Refranes|«Cuando el río suena, agua…»|lleva|palabra|«Agua que no has de beber, déjala…»
G|Refranes|«Agua que no has de beber, déjala…»|correr|palabra|«Cuando el río suena, agua…»
G|Refranes|«Camarón que se duerme, se lo lleva la…»|corriente|palabra|«A palabras necias, oídos…»
G|Refranes|«A palabras necias, oídos…»|sordos|palabra|«A lo hecho…»
G|Refranes|«A lo hecho…»|pecho|palabra|«Al mal tiempo, buena…»
G|Refranes|«Al mal tiempo, buena…»|cara|palabra|«A lo hecho…»
G|Refranes|«Dime con quién andas y te diré quién…»|eres|palabra|«Quien mal anda, mal…»
G|Refranes|«Quien mal anda, mal…»|acaba|palabra|«Dime con quién andas y te diré quién…»
G|Refranes|«No por mucho madrugar amanece más…»|temprano|palabra|«A quien madruga, Dios le…»
G|Refranes|«Quien fue a Sevilla perdió su…»|silla|cosa|«Año de nieves, año de…»
G|Refranes|«Año de nieves, año de…»|bienes|palabra|«En abril, aguas…»
G|Refranes|«En abril, aguas…»|mil|palabra|«Año de nieves, año de…»
G|Refranes|«Hasta el 40 de mayo no te quites el…»|sayo|cosa|«Zapatero, a tus…»
G|Refranes|«Cría cuervos y te sacarán los…»|ojos|cosa|«Aunque la mona se vista de seda, mona se…»
G|Refranes|«Aunque la mona se vista de seda, mona se…»|queda|palabra|«Cría cuervos y te sacarán los…»
G|Refranes|«Gato escaldado del agua fría…»|huye;corre|palabra|«Cuando el gato no está, los ratones…»
G|Refranes|«Cuando el gato no está, los ratones…»|bailan;hacen fiesta|palabra|«Gato escaldado del agua fría…»
G|Refranes|«Más sabe el diablo por viejo que por…»|diablo|palabra|«Más vale maña que…»
G|Refranes|«Más vale maña que…»|fuerza|palabra|«Más sabe el diablo por viejo que por…»
G|Refranes|«Quien a buen árbol se arrima, buena sombra le…»|cobija|palabra|«A falta de pan, buenas son…»
G|Refranes|«A falta de pan, buenas son…»|tortas|cosa|«Quien a buen árbol se arrima, buena sombra le…»
G|Refranes|«Contigo, pan y…»|cebolla|cosa|«Las penas con pan son…»
G|Refranes|«Las penas con pan son…»|menos|palabra|«Contigo, pan y…»
G|Refranes|«No hay mal que por bien no…»|venga|palabra|«No hay mal que cien años…»
G|Refranes|«No hay mal que cien años…»|dure|palabra|«No hay mal que por bien no…»
G|Refranes|«Del dicho al hecho hay un…»|trecho;gran trecho;buen trecho|palabra|«Zapatero, a tus…»
G|Refranes|«Zapatero, a tus…»|zapatos|cosa|«Del dicho al hecho hay un…»
G|Refranes|«El que parte y reparte se lleva la mejor…»|parte|palabra|«La avaricia rompe el…»
G|Refranes|«La avaricia rompe el…»|saco|cosa|«El que parte y reparte se lleva la mejor…»
G|Refranes|«Dos no se pelean si uno no…»|quiere|palabra|«Cuatro ojos ven más que…»
G|Refranes|«Cuatro ojos ven más que…»|dos|num|«A la tercera va la…»
G|Refranes|«A la tercera va la…»|vencida|palabra|«Dos no se pelean si uno no…»
G|Refranes|«Cada oveja con su…»|pareja|palabra|«Cada loco con su…»
G|Refranes|«Cada loco con su…»|tema|palabra|«Cada oveja con su…»
G|Refranes|«El hábito no hace al…»|monje|palabra|«El muerto al hoyo y el vivo al…»
G|Refranes|«El muerto al hoyo y el vivo al…»|bollo|cosa|«El hábito no hace al…»
G|Refranes|«Mal de muchos, consuelo de…»|tontos|palabra|«Piensa mal y…»
G|Refranes|«Piensa mal y…»|acertarás|palabra|«Mal de muchos, consuelo de…»
G|Refranes|«A rey muerto, rey…»|puesto|palabra|«Entre col y col…»
G|Refranes|«Entre col y col…»|lechuga|cosa|«A rey muerto, rey…»
G|Refranes|«Por la boca muere el…»|pez|animal|«Una golondrina no hace…»
G|Refranes|«Una golondrina no hace…»|verano|palabra|«Por la boca muere el…»
G|Refranes|«Donde hay patrón no manda…»|marinero|palabra|«En tierra de ciegos, el tuerto es el…»
G|Refranes|«En tierra de ciegos, el tuerto es el…»|rey|palabra|«Donde hay patrón no manda…»
G|Refranes|«Tanto va el cántaro a la fuente que al final se…»|rompe;quiebra|palabra|«Quien siembra vientos recoge…»
G|Refranes|«Quien siembra vientos recoge…»|tempestades|palabra|«Tanto va el cántaro a la fuente que al final se…»
G|Refranes|«El que no llora no…»|mama|palabra|«El que calla…»
G|Refranes|«El que calla…»|otorga|palabra|«El que no llora no…»
G|Refranes|«La curiosidad mató al…»|gato|animal|«Muerto el perro se acabó la…»
G|Refranes|«Muerto el perro se acabó la…»|rabia|palabra|«La curiosidad mató al…»
G|Refranes|«Dar gato por…»|liebre|animal|«Buscarle tres pies al…»
G|Refranes|«Estar entre la espada y la…»|pared|cosa|«Tirar la casa por la…»
G|Refranes|«Tirar la casa por la…»|ventana|cosa|«Estar entre la espada y la…»
G|Refranes|«Se te ve el…», cuando se te nota la intención.|plumero;pluma|cosa|«Meter la…», cuando te equivocas.
G|Geografía|¿De qué ciudad es la Semana Santa de la Macarena y el Gran Poder?|Sevilla|sitio|¿De qué ciudad es la Feria de Agosto?
G|Geografía|¿En qué ciudad son las Fallas?|Valencia|sitio|¿En qué ciudad son los Sanfermines?
G|Geografía|¿En qué ciudad son los Sanfermines?|Pamplona|sitio|¿En qué ciudad son las Fallas?
G|Geografía|¿En qué ciudad andaluza son famosas las chirigotas?|Cádiz|sitio|¿En qué ciudad son famosos los patios con macetas?
G|Geografía|¿En qué ciudad hay un concurso de patios con macetas?|Córdoba|sitio|¿En qué ciudad son famosas las chirigotas?
G|Geografía|¿En qué pueblo se tiran tomates en agosto?|Buñol|sitio|¿En qué pueblo está la Virgen del Rocío?
G|Geografía|¿En qué provincia está la aldea del Rocío?|Huelva|sitio|¿En qué provincia está la Virgen de la Cabeza?
G|Geografía|¿En qué ciudad está el Acueducto más famoso de España?|Segovia|sitio|¿En qué ciudad está la Torre del Oro?
G|Geografía|¿En qué ciudad está la Puerta de Alcalá?|Madrid|sitio|¿En qué ciudad está el parque Güell?
G|Geografía|¿En qué ciudad está el parque Güell?|Barcelona|sitio|¿En qué ciudad está la Puerta de Alcalá?
G|Geografía|¿En qué ciudad está el museo Guggenheim de España?|Bilbao|sitio|¿En qué ciudad está la playa de la Concha?
G|Geografía|¿En qué ciudad está la playa de la Concha?|San Sebastián;Donosti;Donostia|sitio|¿En qué ciudad está el museo Guggenheim?
G|Geografía|¿En qué ciudad está la basílica del Pilar?|Zaragoza|sitio|¿En qué ciudad está la catedral donde acaba el Camino?
G|Geografía|¿En qué ciudad acaba el Camino de Santiago?|Santiago;Santiago de Compostela|sitio|¿En qué ciudad está la basílica del Pilar?
G|Geografía|¿En qué ciudad están las murallas medievales más famosas de España?|Ávila|sitio|¿En qué ciudad está el acueducto romano más famoso?
G|Geografía|¿En qué ciudad española hay un teatro romano que todavía se usa en un festival?|Mérida|sitio|¿En qué ciudad están las murallas medievales más famosas?
G|Geografía|¿En qué ciudad están las Casas Colgadas?|Cuenca|sitio|¿En qué ciudad de Málaga está el puente sobre un tajo?
G|Geografía|¿En qué pueblo de Málaga hay un puente altísimo sobre un tajo?|Ronda|sitio|¿En qué ciudad están las Casas Colgadas?
G|Geografía|¿En qué pueblo de Cádiz se juntan el Atlántico y el Mediterráneo y hace un viento de locos?|Tarifa|sitio|¿En qué pueblo de Cádiz se cogen los barcos para Ceuta?
G|Geografía|¿Desde qué ciudad de Cádiz salen los barcos para Ceuta?|Algeciras|sitio|¿En qué pueblo de Cádiz hace siempre mucho viento?
G|Geografía|¿Qué dos ciudades españolas están en África? Di una.|Ceuta;Melilla|sitio|¿Qué ciudad inglesa está pegada a Cádiz?
G|Geografía|¿Qué territorio inglés está pegado a La Línea?|Gibraltar|sitio|¿Qué ciudad española está al otro lado del Estrecho?
G|Geografía|¿Qué animales viven sueltos en el Peñón de Gibraltar?|monos;macacos|animal|¿Qué felino está protegido en Doñana?
G|Geografía|¿Qué ciudad tiene canales con góndolas?|Venecia|sitio|¿Qué ciudad tiene canales, bicicletas y un barrio rojo?
G|Geografía|¿En qué ciudad está la Fontana de Trevi?|Roma|sitio|¿En qué ciudad hay góndolas?
G|Geografía|¿En qué ciudad está el Big Ben?|Londres|sitio|¿En qué ciudad está la Puerta de Brandeburgo?
G|Geografía|¿En qué ciudad está la Puerta de Brandeburgo?|Berlín|sitio|¿En qué ciudad está el Big Ben?
G|Geografía|¿En qué ciudad está la Plaza Roja?|Moscú|sitio|¿En qué ciudad está la plaza de San Marcos?
G|Geografía|¿En qué ciudad está la Sirenita sentada en una roca?|Copenhague|sitio|¿En qué ciudad está el niño de bronce haciendo pis?
G|Geografía|¿En qué ciudad está la estatua del niño haciendo pis?|Bruselas|sitio|¿En qué ciudad está la Sirenita?
G|Geografía|¿En qué ciudad está el Cristo Redentor?|Río de Janeiro;Río|sitio|¿En qué ciudad está la Estatua de la Libertad?
G|Geografía|¿En qué ciudad está la Ópera que parece unas velas blancas?|Sídney;Sydney|sitio|¿En qué ciudad está el edificio más alto del mundo?
G|Geografía|¿En qué ciudad está el Burj Khalifa, el edificio altísimo?|Dubái|sitio|¿En qué ciudad está el Empire State?
G|Geografía|¿En qué ciudad está el puente Golden Gate?|San Francisco|sitio|¿En qué ciudad está el puente de Brooklyn?
G|Geografía|¿En qué ciudad están los casinos en medio del desierto de Nevada?|Las Vegas;Vegas|sitio|¿En qué ciudad está el cartel de Hollywood?
G|Geografía|¿En qué ciudad está el Muro de las Lamentaciones?|Jerusalén|sitio|¿En qué ciudad está la Kaaba?
G|Geografía|¿En qué ciudad está la mezquita de Santa Sofía y el Gran Bazar?|Estambul|sitio|¿En qué ciudad está la plaza de Yamaa el Fna?
G|Geografía|¿En qué ciudad de Marruecos está la plaza con encantadores de serpientes?|Marrakech;Marraquech;Marrakesh|sitio|¿En qué ciudad está el Gran Bazar?
G|Geografía|¿En qué país está la Gran Muralla?|China|sitio|¿En qué país está el monte Fuji?
G|Geografía|¿En qué país está el monte Fuji?|Japón|sitio|¿En qué país está la Gran Muralla?
G|Geografía|¿En qué país está Petra, la ciudad tallada en la roca?|Jordania|sitio|¿En qué país está Machu Picchu?
G|Geografía|¿En qué país están los fiordos más famosos?|Noruega|sitio|¿En qué país están los géiseres y el volcán que paró los aviones en 2010?
G|Geografía|¿De qué país es la isla de Madeira?|Portugal|sitio|¿De qué país es la isla de Creta?
G|Geografía|¿De qué país es la isla de Creta?|Grecia|sitio|¿De qué país es la isla de Madeira?
G|Geografía|¿De qué país es la isla de Cerdeña?|Italia|sitio|¿De qué país es la isla de Córcega?
G|Geografía|¿De qué país es la isla de Córcega?|Francia|sitio|¿De qué país es la isla de Cerdeña?
G|Geografía|¿En qué país de Europa se conduce por la izquierda? Di uno.|Inglaterra;Reino Unido;Irlanda;Malta;Chipre;Gran Bretaña|sitio|¿En qué país de Europa se paga en coronas? Di uno.
G|Geografía|¿Qué país tiene una bandera cuadrada, roja con una cruz blanca?|Suiza|sitio|¿Qué país tiene una bandera blanca con un círculo rojo?
G|Geografía|¿Qué país tiene la bandera azul, blanca y roja en vertical?|Francia|sitio|¿Qué país tiene la bandera verde, blanca y roja en vertical?
G|Geografía|¿Cuántas estrellas tiene la bandera de Estados Unidos?|50|num|¿Cuántas estrellas tiene la bandera de Europa?
G|Geografía|¿Cuántas estrellas tiene la bandera de la Unión Europea?|12|num|¿Cuántas estrellas tiene la bandera de Estados Unidos?
G|Geografía|¿De qué colores es la bandera de Andalucía?|verde y blanca;blanca y verde;verde y blanco;blanco y verde;verde blanca verde;verde blanco verde;verdiblanca|palabra|¿De qué colores es la bandera de Aragón?
G|Geografía|¿Cuántas horas menos son en Canarias?|1;una;una hora;1 hora|palabra|¿Cuántas horas menos son en Nueva York?
G|Geografía|¿Cuántas horas menos son en Nueva York que en Madrid, casi todo el año?|6|num|¿Cuántas horas menos son en Canarias?
G|Geografía|¿En qué isla canaria entró en erupción un volcán en 2021?|La Palma;Palma;isla de la palma|sitio|¿En qué isla canaria está el Teide?
G|Historia|¿En qué mes fue el golpe de Estado de Tejero?|febrero|palabra|¿En qué mes murió Franco?
G|Historia|¿Qué frase gritó Tejero al entrar en el Congreso? «Quieto todo el…»|mundo|palabra|¿Qué frase gritó Tejero después? «Se sienten,…»
G|Historia|¿Quién fue rey de España justo después de Franco?|Juan Carlos;Juan Carlos I;Juan Carlos primero|persona|¿Quién fue el primer presidente de la democracia?
G|Historia|¿De qué país es la reina Sofía?|Grecia|sitio|¿De qué país era Grace Kelly, la princesa de Mónaco?
G|Historia|¿Qué presidente del Gobierno sevillano mandó de 1982 a 1996?|González;Felipe González|persona|¿Qué presidente del Gobierno llevaba bigote y veraneaba en Oropesa?
G|Historia|¿Qué presidente del Gobierno llevaba bigote y era del PP?|Aznar;José María Aznar|persona|¿Qué presidente del Gobierno era gallego y con barba?
G|Historia|¿Qué presidente del Gobierno era gallego, con barba y dejaba frases rarísimas?|Rajoy;Mariano Rajoy|persona|¿Qué presidente del Gobierno era de León y tenía las cejas de pico?
G|Historia|¿Qué presidente del Gobierno puso la ley antitabaco y era de León?|Zapatero;José Luis Rodríguez Zapatero;Rodriguez Zapatero|persona|¿Qué presidente del Gobierno era gallego y con barba?
G|Historia|¿Qué moneda teníamos en España antes del euro?|peseta|cosa|¿Qué moneda tenían en Francia antes del euro?
G|Historia|¿Cuántas pesetas eran un duro?|5|num|¿Cuántas pesetas eran veinte duros?
G|Historia|¿Cuántas pesetas eran veinte duros?|100|num|¿Cuántas pesetas eran un duro?
G|Historia|¿Cuántas pesetas daban por un euro, redondeando?|166|num|¿Cuántas pesetas eran cinco duros?
G|Historia|¿De qué país era la moneda que se llamaba marco?|Alemania|sitio|¿De qué país era la moneda que se llamaba lira?
G|Historia|¿De qué país era la moneda que se llamaba lira?|Italia|sitio|¿De qué país era la moneda que se llamaba marco?
G|Historia|¿Cómo se llamaba la mascota de la Expo de Sevilla?|Curro|persona|¿Cómo se llamaba la mascota de Barcelona 92?
G|Historia|¿Qué tren rápido se estrenó en 1992 entre Madrid y Sevilla?|AVE;el ave|cosa|¿Qué feria mundial hubo en Sevilla en 1992?
G|Historia|¿Cómo se llamaba el coche pequeño y redondo de SEAT de los años sesenta?|600;seiscientos;seat 600;seilla|cosa|¿Cómo se llamaba el coche de Citroën al que llamaban «dos caballos»?
G|Historia|¿Cómo se llamaba la hija de Franco?|Carmen;Carmencita;Carmen Franco|persona|¿Cómo se llamaba el hermano aviador de Franco?
G|Historia|¿De qué ciudad gallega era Franco?|Ferrol;El Ferrol|sitio|¿De qué ciudad andaluza era Felipe González?
G|Historia|¿A qué presidente de Franco volaron con un coche bomba en 1973?|Carrero Blanco;Carrero;Luis Carrero Blanco|persona|¿Qué líder comunista volvió a España con una peluca?
G|Historia|¿Qué líder comunista volvió a España con una peluca?|Carrillo;Santiago Carrillo|persona|¿A qué presidente de Franco mató ETA en 1973?
G|Historia|¿Cómo se llamaba la cartilla con la que daban la comida en la posguerra?|racionamiento;cartilla de racionamiento|palabra|¿Cómo se llamaba el servicio que hacían los jóvenes un año en el cuartel?
G|Historia|¿Cómo se llamaba lo de irse un año al cuartel obligado?|la mili;mili;servicio militar|palabra|¿Cómo se llamaba la cartilla con la que te daban la comida en la posguerra?
G|Historia|¿A qué primera ministra inglesa llamaban la Dama de Hierro?|Thatcher;Margaret Thatcher|persona|¿Qué primer ministro inglés fumaba puros?
G|Historia|¿Qué princesa inglesa murió en un túnel de París?|Diana;Lady Di;Diana de Gales;Lady Diana|persona|¿Qué actriz se hizo princesa de Mónaco?
G|Historia|¿Qué actriz de Hollywood se hizo princesa de Mónaco?|Grace Kelly;Gracia;Grace;Gracia de Monaco|persona|¿Qué princesa inglesa murió en París?
G|Historia|¿Cuántos hijos tuvo la reina Isabel II de Inglaterra?|4|num|¿Cuántos hijos tienen Felipe y Letizia?
G|Historia|¿Cómo se llama el hijo mayor de la reina Isabel II de Inglaterra?|Carlos;Carlos III;Charles;Carlos tercero|persona|¿Cómo se llama el hijo mayor de Carlos de Inglaterra?
G|Historia|¿A qué líder cubano le gustaban los puros y dar discursos de horas?|Fidel Castro;Castro;Fidel|persona|¿Qué médico argentino estaba en la Revolución cubana con una boina?
G|Historia|¿Qué argentino con boina estuvo en la Revolución cubana?|Che Guevara;el Che;Che;Ernesto Guevara;Guevara|persona|¿Qué líder cubano daba discursos de horas?
G|Historia|¿Quién fue la mujer más famosa de la política argentina, la de «No llores por mí»?|Evita;Eva Perón;Evita Peron;Eva Duarte|persona|¿Qué reina de Egipto se suicidó con una serpiente?
G|Historia|¿Quién fue el primer presidente negro de Estados Unidos?|Obama;Barack Obama|persona|¿Quién era el presidente de Estados Unidos cuando las Torres Gemelas?
G|Historia|¿Quién dijo «Tengo un sueño»?|Martin Luther King;Luther King|persona|¿Quién dijo «Un pequeño paso para el hombre»?
G|Historia|¿Quién fue el primer hombre en viajar al espacio, un ruso?|Gagarin;Yuri Gagarin|persona|¿Quién fue el primer hombre en pisar la Luna?
G|Historia|¿Cómo se llamaba la perra que mandaron los rusos al espacio?|Laika|animal|¿Cómo se llamaba la oveja que clonaron?
G|Historia|¿Cómo se llamaba la oveja que clonaron?|Dolly|animal|¿Cómo se llamaba la perra que fue al espacio?
G|Cine y tele|¿Qué bandolero hacía Sancho Gracia en la tele?|Curro Jiménez|persona|¿Qué bandolero cordobés de verdad se llamaba José María?
G|Historia|¿Qué mote tenía José María, el bandolero de Jauja?|Tempranillo;Jose Maria el Tempranillo|persona|¿Qué bandolero hacía Sancho Gracia en la tele?
G|Historia|¿Cómo se llamaba el marido de la reina Isabel II de Inglaterra?|Felipe;Felipe de Edimburgo;duque de edimburgo;Philip|persona|¿Cómo se llamaba la hermana de la reina Isabel II?
G|Ciencia y salud|¿Qué vitamina tiene mucho la naranja y dicen que va bien para el resfriado?|C;vitamina c|palabra|¿Qué vitamina nos da tomar el sol?
G|Ciencia y salud|¿Cuál es la temperatura normal del cuerpo, redondeando?|36;36,5;37;36.5|num|¿A cuántos grados se congela el agua?
G|Ciencia y salud|¿A qué órgano le afecta la hepatitis?|hígado|cosa|¿A qué órgano le afecta la neumonía?
G|Ciencia y salud|¿A qué órgano le afecta la neumonía?|pulmón;pulmones|cosa|¿A qué órgano le afecta la hepatitis?
G|Ciencia y salud|¿Qué médico mira los ojos?|oculista;oftalmólogo|palabra|¿Qué médico mira la piel?
G|Ciencia y salud|¿Qué médico mira la piel?|dermatólogo|palabra|¿Qué médico mira el corazón?
G|Ciencia y salud|¿Qué médico mira el corazón?|cardiólogo|palabra|¿Qué médico mira a los niños?
G|Ciencia y salud|¿Qué médico mira a los niños?|pediatra|palabra|¿Qué médico mira los ojos?
G|Ciencia y salud|¿Qué médico mira la garganta, la nariz y los oídos?|otorrino;otorrinolaringólogo|palabra|¿Qué médico mira los huesos?
G|Ciencia y salud|¿Qué les falta o no les funciona a los diabéticos?|insulina|palabra|¿Qué hormona sale cuando te dan un susto?
G|Ciencia y salud|¿Qué no pueden comer los celíacos?|gluten|palabra|¿Qué no pueden tomar los intolerantes a la leche?
G|Ciencia y salud|¿Qué azúcar les sienta mal a los intolerantes a la leche?|lactosa|palabra|¿Qué no pueden comer los celíacos?
G|Ciencia y salud|¿De qué árbol sale la aspirina, de la corteza?|sauce|cosa|¿De qué árbol sale el corcho?
G|Ciencia y salud|¿De qué árbol sale el corcho?|alcornoque|cosa|¿De qué árbol salen las bellotas?
G|Ciencia y salud|¿Qué enfermedad hace olvidar a los mayores y lleva nombre de médico alemán?|Alzheimer|palabra|¿Qué enfermedad hace temblar las manos y lleva nombre de médico inglés?
G|Ciencia y salud|¿Qué enfermedad hace temblar las manos y lleva nombre de médico inglés?|Parkinson|palabra|¿Qué enfermedad hace olvidar a los mayores?
G|Ciencia y salud|¿Qué grupo de sangre puede recibir de todos?|AB+;AB positivo;AB|palabra|¿Qué grupo de sangre puede donar a todos?
G|Ciencia y salud|¿Cómo se llama el miedo a los sitios cerrados?|claustrofobia|palabra|¿Cómo se llama el miedo a las alturas?
G|Ciencia y salud|¿Cómo se llama el miedo a las arañas?|aracnofobia|palabra|¿Cómo se llama el miedo a los sitios cerrados?
G|Ciencia y salud|¿Cómo se llama el que no come carne ni pescado ni huevos ni leche?|vegano;vegana|palabra|¿Cómo se llama el que no come carne pero sí huevos?
G|Ciencia y salud|¿Cuántos meses dura el embarazo de una mujer?|9|num|¿Cuántos meses tienen 31 días?
G|Ciencia y salud|¿Cuántos meses tienen 31 días?|7|num|¿Cuántos meses tienen 28 días como mínimo?
G|Ciencia y salud|¿Cada cuántos años, más o menos, pasa el cometa Halley?|76;75|num|¿Cuántos años tiene un siglo?
G|Ciencia y salud|¿Cómo se llama la estrella que marca el norte?|Polar;estrella polar|cosa|¿Cómo se llama el conjunto de estrellas con forma de carro?
G|Ciencia y salud|¿Qué Osa del cielo tiene forma de carro grande?|Mayor;osa mayor|palabra|¿Qué Osa del cielo tiene la estrella Polar?
G|Ciencia y salud|¿Qué luna hay cuando se ve entera?|llena;luna llena|palabra|¿Qué luna hay cuando no se ve nada?
G|Ciencia y salud|¿Cómo se llama cuando la Luna tapa al Sol?|eclipse;eclipse solar;eclipse de sol|palabra|¿Cómo se llama una estrella con cola que pasa cada muchos años?
G|Ciencia y salud|¿De qué metal son las latas de refresco?|aluminio|cosa|¿De qué metal son los cables de la luz por dentro?
G|Ciencia y salud|¿De qué metal son los cables de la luz por dentro?|cobre|cosa|¿De qué metal son las latas de refresco?
G|Ciencia y salud|¿De qué metal son las medallas del segundo?|plata|cosa|¿De qué metal son las medallas del tercero?
G|Ciencia y salud|¿Cuántos quilates tiene el oro puro?|24|num|¿Cuántos quilates tiene el oro normal de las joyas en España?
G|Ciencia y salud|¿Qué piedra preciosa es verde?|esmeralda|cosa|¿Qué piedra preciosa es roja?
G|Ciencia y salud|¿Qué piedra preciosa es roja?|rubí|cosa|¿Qué piedra preciosa es azul?
G|Ciencia y salud|¿Qué piedra preciosa es azul?|zafiro|cosa|¿Qué piedra preciosa es verde?
G|Ciencia y salud|¿Qué animal hace las perlas?|ostra;ostras|animal|¿Qué animal hace la seda?
G|Ciencia y salud|¿Qué animal hace la seda?|gusano;gusano de seda;oruga|animal|¿Qué animal hace las perlas?
G|Animales|¿Cuántas vidas dicen que tiene un gato en España?|7|num|¿Cuántos años de perro dicen que es un año de persona?
G|Animales|¿Cómo se llama el hijo de un burro y una yegua?|mulo;mula|animal|¿Cómo se llama el padre de un mulo?
G|Animales|¿Cómo se llama el macho de la cabra?|cabrón;macho cabrío;chivo;cabro|animal|¿Cómo se llama el macho de la oveja?
G|Animales|¿Cómo se llama el macho de la oveja?|carnero;morueco|animal|¿Cómo se llama el macho de la cabra?
G|Animales|¿Cómo se llama el macho de la abeja, que no trabaja?|zángano|animal|¿Cómo se llama la abeja que manda?
G|Animales|¿Qué animal duerme de pie y relincha?|caballo|animal|¿Qué animal duerme boca abajo?
G|Animales|¿Qué animal es el rey de la selva?|león|animal|¿Qué animal es el mejor amigo del hombre?
G|Animales|¿Qué animal es el mejor amigo del hombre?|perro|animal|¿Qué animal es el rey de la selva?
G|Animales|¿Qué felino en peligro vive en Doñana y Sierra Morena?|lince;lince iberico|animal|¿Qué ave rosa vive en la laguna de Fuente de Piedra?
G|Animales|¿Qué ave rosa vive en la laguna de Fuente de Piedra?|flamenco|animal|¿Qué ave trae a los niños de París?
G|Animales|¿Qué ave trae a los niños de París?|cigüeña|animal|¿Qué ave repite lo que dices?
G|Animales|¿Qué ave repite lo que dices?|loro;papagayo;cotorra;periquito|animal|¿Qué ave canta de noche y gira la cabeza del todo?
G|Animales|¿Qué ave de noche gira la cabeza casi del todo?|búho;lechuza;mochuelo|animal|¿Qué ave mete la cabeza en la tierra, según dicen?
G|Animales|¿Qué ave dicen que mete la cabeza en la tierra?|avestruz|animal|¿Qué ave gira la cabeza casi del todo?
G|Animales|¿Qué ave pone los huevos en el nido de otra?|cuco|animal|¿Qué ave abre la cola en abanico?
G|Animales|¿Qué ave abre la cola en abanico de colores?|pavo real|animal|¿Qué ave pone los huevos en el nido de otra?
G|Animales|¿Qué bicho de las ratas transmitía la peste?|pulga|animal|¿Qué bicho transmite la malaria?
G|Animales|¿Qué pez del Amazonas muerde en grupo?|piraña|animal|¿Qué pez se infla como un globo?
G|Animales|¿Qué insecto hembra se come al macho, y parece que reza?|mantis;mantis religiosa;santateresa|animal|¿Qué insecto hace bolas de caca?
G|Animales|¿Qué insecto hace bolas de caca?|escarabajo;escarabajo pelotero;pelotero|animal|¿Qué insecto parece que reza?
G|Animales|¿De qué raza es el perro que salva gente en la nieve con un barril?|San Bernardo|animal|¿De qué raza era el perro policía de la tele, Rex?
G|Animales|¿De qué raza era Rex, el perro policía de la tele?|pastor alemán|animal|¿De qué raza era Lassie?
G|Marcas|¿De qué país es IKEA?|Suecia|sitio|¿De qué país es LEGO?
G|Marcas|¿De qué país es LEGO?|Dinamarca|sitio|¿De qué país es IKEA?
G|Marcas|¿De qué país es Zara?|España|sitio|¿De qué país es H&M?
G|Marcas|¿Quién fundó Zara?|Amancio Ortega;Ortega;Amancio|persona|¿Quién fundó Microsoft?
G|Marcas|¿Quién fundó Microsoft?|Bill Gates;Gates|persona|¿Quién fundó Facebook?
G|Marcas|¿Quién fundó Facebook?|Zuckerberg;Mark Zuckerberg;Zuckerber|persona|¿Quién fundó Zara?
G|Marcas|¿De qué país es la marca Ferrari?|Italia|sitio|¿De qué país es la marca BMW?
G|Marcas|¿De qué país es la marca BMW?|Alemania|sitio|¿De qué país es la marca Renault?
G|Marcas|¿De qué país es la marca Renault?|Francia|sitio|¿De qué país es la marca Volvo?
G|Marcas|¿De qué país es la marca Volvo, de siempre?|Suecia|sitio|¿De qué país es la marca Toyota?
G|Marcas|¿De qué país es la marca Toyota?|Japón|sitio|¿De qué país es la marca Samsung?
G|Marcas|¿De qué país es la marca Samsung?|Corea del Sur;Corea|sitio|¿De qué país es la marca Toyota?
G|Marcas|¿Qué animal sale en el logotipo de Ferrari?|caballo;caballo rampante|animal|¿Qué animal sale en el logotipo de Lamborghini?
G|Marcas|¿Qué animal sale en el logotipo de Lamborghini?|toro|animal|¿Qué animal sale en el logotipo de Peugeot?
G|Marcas|¿Qué animal sale en el logotipo de Peugeot?|león|animal|¿Qué animal sale en el logotipo de Ferrari?
G|Marcas|¿Qué animal sale en el logotipo de Lacoste?|cocodrilo|animal|¿Qué animal sale en el logotipo de Playboy?
G|Marcas|¿Cuántos aros tiene el logotipo de Audi?|4|num|¿Cuántas rayas lleva una zapatilla Adidas?
G|Marcas|¿Cuántas rayas lleva una zapatilla Adidas?|3|num|¿Cuántos aros tiene el logotipo de Audi?
G|Marcas|¿Qué marca de brandy tiene el toro negro de las carreteras?|Osborne|palabra|¿Qué marca de vino tiene una botella con chaquetilla roja y sombrero?
G|Marcas|¿Qué marca de vino tiene una botella con chaqueta roja, sombrero y guitarra?|Tío Pepe;González Byass|palabra|¿Qué marca tiene el toro negro de las carreteras?
G|Marcas|¿Qué dulce con palo es un invento español?|Chupa Chups;chupachups;chupachús;piruleta;caramelo con palo|cosa|¿Qué cosa de limpiar con palo es un invento español?
G|Marcas|¿Qué cosa para limpiar el suelo es un invento español?|fregona|cosa|¿Qué dulce con palo es un invento español?
G|Marcas|¿Qué pintor diseñó el logotipo de Chupa Chups?|Dalí;Salvador Dalí|persona|¿Qué pintor hizo la paloma de la paz?
G|Marcas|¿Quién inventó el teléfono, según hemos oído siempre?|Bell;Graham Bell;Alexander Graham Bell;Meucci|persona|¿Quién inventó la bombilla, según hemos oído siempre?
G|Marcas|¿Quién inventó la bombilla, según hemos oído siempre?|Edison;Thomas Edison;Thomas Alva Edison|persona|¿Quién inventó el teléfono, según hemos oído siempre?
G|Marcas|¿Qué español de Cartagena hizo un submarino?|Isaac Peral;Peral|persona|¿Qué español inventó el autogiro?
G|Marcas|¿Quiénes hicieron volar el primer avión? Di el apellido de los hermanos.|Wright;hermanos wright|persona|¿Qué hermanos inventaron el cine? Di el apellido.
G|Marcas|¿Qué hermanos inventaron el cine? Di el apellido.|Lumière;hermanos lumiere|persona|¿Qué hermanos hicieron volar el primer avión? Di el apellido.
G|Marcas|¿De qué color es la lata de la crema Nivea?|azul|palabra|¿De qué color es la lata de Coca-Cola normal?
G|Arte y libros|¿Quién escribió «El código Da Vinci»?|Dan Brown;Brown|persona|¿Quién escribió «Los pilares de la Tierra»?
G|Arte y libros|¿Quién escribió «Los pilares de la Tierra»?|Ken Follett;Follett;Follet|persona|¿Quién escribió «El código Da Vinci»?
G|Arte y libros|¿Quién escribió «La sombra del viento»?|Ruiz Zafón;Carlos Ruiz Zafón;Zafón|persona|¿Quién escribió «El capitán Alatriste»?
G|Arte y libros|¿Quién escribió «El capitán Alatriste»?|Pérez-Reverte;Arturo Pérez-Reverte;Reverte;Perez Reverte|persona|¿Quién escribió «La sombra del viento»?
G|Arte y libros|¿Quién escribe las novelas de miedo de «It» y «El resplandor»?|Stephen King;King|persona|¿Quién escribió las novelas de Poirot?
G|Arte y libros|¿Quién escribió las novelas del detective Poirot?|Agatha Christie;Christie;Agata Cristi|persona|¿Quién escribió las novelas de Sherlock Holmes?
G|Arte y libros|¿Quién es el ayudante de Sherlock Holmes?|Watson;doctor Watson;el doctor watson|persona|¿Quién es el ayudante de Batman?
G|Arte y libros|¿Quién es el ayudante de Batman?|Robin|persona|¿Quién es el ayudante de Sherlock Holmes?
G|Arte y libros|¿Cómo se llama el amigo gordo de Astérix?|Obélix|persona|¿Cómo se llama el perro de Tintín?
G|Arte y libros|¿Cómo se llama el perro de Tintín?|Milú|animal|¿Cómo se llama el perro de Obélix?
G|Arte y libros|¿Quién es el compañero de Filemón?|Mortadelo|persona|¿Quién es el hermano de Zipi?
G|Arte y libros|¿Quién es el hermano de Zipi?|Zape|persona|¿Quién es el compañero de Filemón?
G|Arte y libros|¿Quién dibujaba a Mortadelo y Filemón?|Ibáñez;Francisco Ibáñez|persona|¿Quién dibujaba a Mafalda?
G|Arte y libros|¿Quién dibujaba a Mafalda?|Quino|persona|¿Quién dibujaba a Mortadelo y Filemón?
G|Arte y libros|¿Qué comida odia Mafalda?|sopa|cosa|¿Qué comida le da fuerza a Popeye?
G|Arte y libros|¿Qué comida le da fuerza a Popeye?|espinacas;espinaca|cosa|¿Qué comida odia Mafalda?
G|Arte y libros|¿Cómo se llama la novia de Popeye?|Olivia;Rosario;Oliva;Olivia Olivo|persona|¿Cómo se llama la novia de Mickey?
G|Arte y libros|¿De qué planeta es Superman?|Krypton;Kripton|sitio|¿De qué ciudad es Batman?
G|Arte y libros|¿Qué mineral verde deja sin fuerza a Superman?|kriptonita;criptonita|cosa|¿De qué planeta es Superman?
G|Arte y libros|¿Qué le crece a Pinocho cuando miente?|nariz|cosa|¿Qué se pone Caperucita en la cabeza?
G|Arte y libros|¿Cuántos ladrones iban con Alí Babá?|40|num|¿Cuántas noches contó cuentos Sherezade, además de mil?
G|Arte y libros|¿En qué se convertía la carroza de Cenicienta a las doce?|calabaza|cosa|¿Con qué se pincha la Bella Durmiente?
G|Arte y libros|¿Con qué se pincha la Bella Durmiente?|huso;rueca;aguja;aguja de la rueca|cosa|¿En qué se convertía la carroza de Cenicienta?
G|Tradiciones|¿Cuántos signos tiene el zodiaco?|12|num|¿Cuántos días tiene una semana?
G|Tradiciones|¿Qué signo del zodiaco es el del que nace el 15 de agosto?|Leo|palabra|¿Qué signo del zodiaco es el del que nace el 1 de enero?
G|Tradiciones|¿Qué signo del zodiaco es el del que nace el 1 de enero?|Capricornio|palabra|¿Qué signo del zodiaco es el del que nace el 15 de agosto?
G|Tradiciones|¿Qué signo del zodiaco es una balanza?|Libra|palabra|¿Qué signo del zodiaco son dos peces?
G|Tradiciones|¿Qué signo del zodiaco son dos peces?|Piscis|palabra|¿Qué signo del zodiaco es una balanza?
G|Tradiciones|¿Qué día es el de los Santos Inocentes? Di el día y el mes.|28 de diciembre;28/12;28-12|palabra|¿Qué día es el de los Enamorados? Di el día y el mes.
G|Tradiciones|¿Qué día es el de los Enamorados? Di el día y el mes.|14 de febrero;14/2;14-2|palabra|¿Qué día es el de los Santos Inocentes? Di el día y el mes.
G|Tradiciones|¿En qué mes es el Día de la Madre en España?|mayo|palabra|¿En qué mes es el Día del Padre en España?
G|Tradiciones|¿En qué mes es el Día del Padre en España?|marzo|palabra|¿En qué mes es el Día de la Madre en España?
G|Tradiciones|¿Qué santo es el Día del Padre?|San José;Jose|persona|¿Qué santo es el patrón de Madrid?
G|Tradiciones|¿Qué santo es el patrón de Madrid?|San Isidro;Isidro|persona|¿Qué santo es el patrón de España?
G|Tradiciones|¿Qué santo es el patrón de España?|Santiago;apostol santiago|persona|¿Qué santo es el patrón de Madrid?
G|Tradiciones|¿Qué se entierra el Miércoles de Ceniza?|sardina|animal|¿Qué ave trae a los niños de París?
G|Tradiciones|¿Cómo se llaman las figuras que se queman en Valencia?|fallas;ninots;ninot|palabra|¿Cómo se llama el que va debajo del paso en Semana Santa?
G|Tradiciones|¿Cómo se llama el que lleva el paso por debajo en Semana Santa?|costalero|palabra|¿Cómo se llama el que va con capirote en Semana Santa?
G|Tradiciones|¿Cómo se llama el que va con capirote en Semana Santa?|nazareno;penitente|palabra|¿Cómo se llama el que lleva el paso por debajo?
G|Tradiciones|¿Cómo se llama lo que le cantan al paso desde un balcón?|saeta|palabra|¿Cómo se llama lo que se canta en Navidad?
G|Tradiciones|¿Cómo se llama el grupo que canta en el carnaval de Cádiz haciendo gracia?|chirigota;comparsa;coro;cuarteto|palabra|¿Cómo se llama lo que se canta en Navidad?
G|Tradiciones|¿Cuántos palos tiene la baraja española?|4|num|¿Cuántas cartas tiene una baraja española sin ochos ni nueves?
G|Tradiciones|¿Cuántas cartas tiene una baraja española sin ochos ni nueves?|40|num|¿Cuántas cartas tiene una baraja de póquer, sin comodines?
G|Tradiciones|¿Cuántas cartas tiene una baraja de póquer, sin comodines?|52|num|¿Cuántas cartas tiene una baraja española sin ochos ni nueves?
G|Tradiciones|¿Cuántas fichas tiene un dominó?|28|num|¿Cuántas casillas tiene el juego de la oca?
G|Tradiciones|¿Cuántas casillas tiene el juego de la oca?|63|num|¿Cuántas fichas tiene un dominó?
G|Tradiciones|¿Qué número hay que sacar en el parchís para sacar ficha?|5|num|¿Cuántas casillas cuentas en el parchís cuando te comes a uno?
G|Tradiciones|¿Cuántas casillas cuentas en el parchís cuando te comes una ficha?|20|num|¿Qué número hay que sacar en el parchís para sacar ficha?
G|Tradiciones|¿Hasta qué número llega el bingo?|90|num|¿Hasta qué número llega la ruleta del casino?
G|Tradiciones|¿Hasta qué número llega la ruleta del casino?|36|num|¿Hasta qué número llega el bingo?
G|Tradiciones|¿Cómo se llama el premio más grande de la Lotería de Navidad?|el Gordo;Gordo|palabra|¿Cómo se llama la lotería del 6 de enero?
G|Tradiciones|¿En qué día de diciembre es la Lotería de Navidad?|22|num|¿En qué día de diciembre es la Nochebuena?
G|Tradiciones|¿Qué dice la gente cuando estornudas?|Jesús;salud|palabra|¿Qué dice la gente al brindar?
G|Tradiciones|¿Cuántos años de matrimonio son las bodas de plata?|25|num|¿Cuántos años de matrimonio son las bodas de oro?
G|Tradiciones|¿Cuántos años de matrimonio son las bodas de oro?|50|num|¿Cuántos años de matrimonio son las bodas de plata?
G|Tradiciones|¿Qué animal da mala suerte si es negro y se te cruza?|gato|animal|¿Qué objeto da siete años de mala suerte si lo rompes?
G|Tradiciones|¿Qué objeto da siete años de mala suerte si lo rompes?|espejo|cosa|¿Qué se te cae y da mala suerte, y hay que tirar un poco por encima del hombro?
G|Tradiciones|¿Qué día de la semana da mala suerte si cae en 13, aquí en España?|martes|palabra|¿Qué día de la semana da mala suerte en Estados Unidos si cae en 13?
G|Tradiciones|¿Cuántas hojas tiene el trébol de la suerte?|4|num|¿Cuántos años de mala suerte da romper un espejo?
B|Mates|¿Cuál es la derivada de x²?|2x|palabra|¿Cuál es la derivada de 3x?
B|Mates|¿Cuál es la derivada de una constante, por ejemplo de 7?|0;cero|num|¿Cuál es la derivada de x?
B|Mates|¿Cuál es la derivada del seno de x?|cos x;coseno;cosx;cos;coseno de x;cos(x)|palabra|¿Cuál es la derivada del coseno de x?
B|Mates|¿Cuánto vale el logaritmo decimal de 1.000?|3|num|¿Cuánto vale el logaritmo decimal de 100?
B|Mates|¿Cuánto vale el logaritmo de 1?|0;cero|num|¿Cuánto vale e elevado a 0?
B|Mates|¿Cuánto vale el seno de 90 grados?|1|num|¿Cuánto vale el coseno de 90 grados?
B|Mates|¿Cuánto vale el coseno de 60 grados?|0,5;1/2;0.5;un medio|num|¿Cuánto vale el coseno de 0 grados?
B|Mates|¿Cuánto es 5 factorial (5!)?|120|num|¿Cuánto es 4 factorial (4!)?
B|Mates|¿Cuánto vale i al cuadrado, con i la unidad imaginaria?|-1;menos 1;menos uno|num|¿Cuánto vale la raíz de 1?
B|Mates|Tiras dos dados. ¿Cuál es la suma más probable?|7|num|Tiras dos dados. ¿Cuál es la suma más pequeña?
B|Mates|¿Cuántos grados son pi radianes?|180;180 grados|num|¿Cuántos grados son dos pi radianes?
B|Mates|¿Cómo se llama la función contraria de la derivada?|integral;la integral;primitiva|palabra|¿Cómo se llama la función contraria de la exponencial?
B|Física|¿Cuál es la velocidad de la luz en km/s, redondeando?|300000;300.000|num|¿Cuál es la velocidad del sonido en m/s, más o menos?
B|Física|¿Cuánto vale la gravedad en la Tierra, en m/s²?|9,8;9.8;9,81;9.81;10|num|¿Cuánto vale la gravedad en la Luna, en m/s²?
B|Física|¿En qué unidad se mide la frecuencia?|hercio;hercios;hertz;Hz|palabra|¿En qué unidad se mide la potencia?
B|Física|¿A cuántos grados centígrados equivale el cero absoluto, redondeando?|-273;menos 273;273 bajo cero|num|¿A cuántos grados kelvin equivalen 0 grados centígrados?
B|Física|En la fórmula E = mc², ¿qué es la c?|velocidad de la luz;la velocidad de la luz;luz|cosa|En la fórmula F = m·a, ¿qué es la a?
B|Física|¿Qué ley dice que a toda acción le corresponde una reacción igual y contraria? Di el número.|3;tercera;la tercera;la 3;tercera ley de newton|num|¿Cuántas leyes de Newton se estudian?
B|Física|¿Qué ley relaciona voltaje, intensidad y resistencia?|Ohm;ley de ohm;la ley de ohm|palabra|¿Cómo se llama el principio por el que flotan los barcos?
B|Química|¿Cuál es el número de Avogadro, redondeado? 6,022 por 10 elevado a…|23;10 elevado a 23|num|¿Cuántos elementos tiene la tabla periódica?
B|Química|¿Qué ácido es el H2SO4?|sulfúrico;acido sulfurico;el sulfurico|cosa|¿Qué ácido es el HCl?
B|Química|¿Qué gas es el NH3?|amoniaco;amoníaco|cosa|¿Qué gas es el CH4?
B|Química|¿Cómo se llama el enlace en el que los átomos comparten electrones?|covalente;enlace covalente|palabra|¿Cómo se llama el enlace en el que un átomo le da electrones a otro?
B|Química|¿Cuál es el número atómico del carbono?|6|num|¿Cuántos electrones necesita el oxígeno en la última capa para estar completo?
B|Química|¿A qué familia de la tabla pertenecen el helio y el neón?|gases nobles;los gases nobles;nobles|palabra|¿A qué familia de la tabla pertenecen el cloro y el flúor?
B|Química|Cuando un átomo pierde electrones, ¿se oxida o se reduce?|se oxida;oxida;oxidacion|palabra|Cuando un átomo gana electrones, ¿se oxida o se reduce?
B|Biología|En el ADN, ¿con qué base se une la adenina?|timina;con la timina;T|cosa|En el ADN, ¿con qué base se une la guanina?
B|Biología|¿Qué base tiene el ARN en lugar de la timina?|uracilo;U;el uracilo|cosa|¿Cómo se llama el azúcar del ADN?
B|Biología|¿Cuántas células salen de una meiosis?|4|num|¿Cuántas células salen de una mitosis?
B|Biología|¿En qué orgánulo se fabrican las proteínas?|ribosoma;ribosomas;los ribosomas|cosa|¿En qué orgánulo se respira dentro de la célula?
B|Biología|¿Cuántos aminoácidos se usan para fabricar proteínas?|20;21|num|¿Cuántas letras tiene el código del ADN?
B|Biología|¿Quién descubrió la penicilina?|Fleming;alexander fleming|persona|¿Quién inventó la vacuna de la viruela?
B|Biología|¿Qué español ganó el Nobel por sus estudios de las neuronas?|Ramón y Cajal;santiago ramon y cajal;cajal|persona|¿Qué poeta sevillano de la Generación del 27 ganó el Nobel?
B|Filosofía|¿Quién dijo «Pienso, luego existo»?|Descartes;rene descartes|persona|¿Quién dijo «Yo soy yo y mi circunstancia»?
B|Filosofía|¿Quién dijo «Solo sé que no sé nada»?|Sócrates|persona|¿Quién fue el maestro de Aristóteles?
B|Filosofía|¿De quién es el mito de la caverna?|Platón|persona|¿Quién fue el maestro de Platón?
B|Filosofía|¿Quién dijo «Dios ha muerto»?|Nietzsche;friedrich nietzsche;nietzche;nietsche;niche|persona|¿Quién dijo que la religión es el opio del pueblo?
B|Filosofía|¿Quién dijo «Yo soy yo y mi circunstancia»?|Ortega y Gasset;ortega;jose ortega y gasset|persona|¿Quién dijo «Pienso, luego existo»?
B|Filosofía|¿Quién escribió «El capital»?|Marx;karl marx;carlos marx|persona|¿Quién escribió «El príncipe»?
B|Filosofía|¿Quién fue el maestro de Alejandro Magno?|Aristóteles|persona|¿Quién se bebió la cicuta?
B|Filosofía|¿A qué filósofo le va lo del «imperativo categórico»?|Kant;immanuel kant|persona|¿Qué filósofo dijo que el hombre es un lobo para el hombre?
B|Lengua|¿Quién escribió «La casa de Bernarda Alba»?|Lorca;federico garcia lorca;garcia lorca|persona|¿Quién escribió «Luces de bohemia»?
B|Lengua|¿Quién escribió «Luces de bohemia»?|Valle-Inclán;valle inclan;ramon maria del valle inclan|persona|¿Quién escribió «Niebla»?
B|Lengua|¿Quién escribió «Cien años de soledad»?|García Márquez;gabriel garcia marquez;gabo|persona|¿Quién escribió «La ciudad y los perros»?
B|Lengua|¿De qué ciudad era Antonio Machado?|Sevilla|sitio|¿En qué ciudad dio clase y se casó Antonio Machado?
B|Lengua|¿Quién escribió las «Rimas y leyendas»?|Bécquer;gustavo adolfo becquer|persona|¿Quién escribió la «Canción del pirata»?
B|Lengua|¿Quién escribió «La Regenta»?|Clarín;leopoldo alas clarin;leopoldo alas|persona|¿Quién escribió «Fortunata y Jacinta»?
B|Lengua|¿Quién escribió «San Manuel Bueno, mártir»?|Unamuno;miguel de unamuno|persona|¿Quién escribió «El árbol de la ciencia»?
B|Lengua|¿Quién era el gran enemigo literario de Góngora?|Quevedo;francisco de quevedo|persona|¿Quién escribió «Fuenteovejuna»?
B|Lengua|¿Cómo se llama una palabra nueva en un idioma?|neologismo;un neologismo|palabra|¿Cómo se llama una palabra que ya no se usa?
B|Lengua|¿Qué generación era la de Lorca y Alberti? Di el número.|27;la del 27;generacion del 27|num|¿Qué generación era la de Unamuno y Baroja? Di el número.
B|Historia|¿En qué año se perdieron Cuba y Filipinas?|1898;98|año|¿En qué año fue el golpe de Primo de Rivera?
B|Historia|¿En qué año se proclamó la Segunda República?|1931;31|año|¿En qué año votaron las mujeres en España por primera vez en unas generales?
B|Historia|¿En qué año fue el golpe de Tejero, el 23-F?|1981;81|año|¿En qué año ganó Felipe González sus primeras elecciones?
B|Historia|¿En qué año fue la Revolución rusa?|1917|año|¿En qué año murió Lenin?
B|Historia|¿En qué año fue el Dos de Mayo de Madrid?|1808|año|¿En qué año fue la batalla de Waterloo?
B|Historia|¿Quién fue el primer presidente del Gobierno de la democracia elegido en las urnas en 1977?|Suárez;adolfo suarez|persona|¿Quién fue el primer presidente socialista de la democracia?
B|Historia|¿Qué diputada defendió el voto de las mujeres en 1931?|Clara Campoamor;campoamor|persona|¿Qué diputada estaba en contra del voto de las mujeres en 1931?
B|Historia|¿Quién fue el último rey de España antes de la Segunda República?|Alfonso XIII;alfonso 13|persona|¿Quién fue el rey de España después de Franco?
B|Historia|¿Qué rey francés decía «El Estado soy yo»?|Luis XIV;luis 14;el rey sol|persona|¿A qué rey francés guillotinaron?
B|Historia|¿Qué batalla fue la derrota final de Napoleón?|Waterloo;la de waterloo|sitio|¿En qué isla estuvo desterrado Napoleón la primera vez?
B|Historia|¿En qué batalla naval murió Nelson, frente a Cádiz?|Trafalgar;la de trafalgar|sitio|¿En qué batalla naval se quedó manco Cervantes?
B|Historia|¿En qué batalla perdió Cervantes el uso de una mano?|Lepanto;la de lepanto|sitio|¿En qué ciudad nació Cervantes?
B|Historia|¿En qué ciudad mataron al archiduque Francisco Fernando en 1914?|Sarajevo|sitio|¿Cuál era la capital del Imperio austrohúngaro?
B|Historia|¿En qué playa francesa fue el desembarco del Día D? Di la región.|Normandía|sitio|¿Dónde se escondió Ana Frank? Di la ciudad.
B|Arte|¿Quién esculpió el David?|Miguel Ángel;michelangelo;miguel angel buonarroti|persona|¿Quién pintó El nacimiento de Venus?
B|Arte|¿Quién pintó «Los fusilamientos del 3 de mayo»?|Goya;francisco de goya|persona|¿Quién pintó «Las hilanderas»?
B|Arte|¿Quién pintó «El beso», el de los dorados?|Klimt;gustav klimt|persona|¿Quién pintó «El grito»?
B|Arte|¿Quién pintó «El grito»?|Munch;edvard munch|persona|¿Quién pintó «La noche estrellada»?
B|Arte|¿Qué pintor andaluz es famoso por sus Inmaculadas?|Murillo;bartolome esteban murillo|persona|¿Qué pintor andaluz es famoso por sus mujeres morenas y nació en Córdoba?
B|Arte|¿De qué estilo es la catedral de Burgos?|gótico;gotica|palabra|¿De qué estilo es la fachada de la catedral de Santiago?
B|Arte|¿Qué ciudad italiana fue la cuna del Renacimiento?|Florencia|sitio|¿En qué ciudad italiana está La última cena de Leonardo?
B|Geografía|¿Cuál es la capital de Nueva Zelanda?|Wellington|sitio|¿Cuál es la ciudad más grande de Nueva Zelanda?
B|Geografía|¿Cuál es la capital de Croacia?|Zagreb|sitio|¿En qué ciudad croata se rodó mucho de «Juego de tronos»?
B|Geografía|¿Cuál es la capital de Ucrania?|Kiev;kyiv|sitio|¿Cuál es la capital de Bielorrusia?
B|Geografía|¿Cuál es la capital de Vietnam?|Hanói|sitio|¿Cuál es la capital de Tailandia?
B|Geografía|¿Cuál es la capital de Kenia?|Nairobi|sitio|¿Cuál es la capital de Senegal?
B|Geografía|¿Cuál es la capital de Irán?|Teherán|sitio|¿Cuál es la capital de Irak?
B|Geografía|¿Cuál es la capital de Cuba?|La Habana;habana|sitio|¿Cuál es la capital de República Dominicana?
B|Geografía|¿Cuál es el lago más profundo del mundo?|Baikal;el baikal;lago baikal|sitio|¿Cuál es el lago más grande de África?
B|Economía|¿Cómo se llama la subida general de los precios?|inflación;la inflacion|palabra|¿Cómo se llama la bajada general de los precios?
B|Economía|¿Qué significan las siglas PIB?|producto interior bruto;producto interno bruto|palabra|¿Qué significan las siglas IVA?
B|Economía|¿Cuál es el IVA general en España, en porcentaje?|21;21%;21 %|num|¿Cuál es el IVA de los bares, en porcentaje?
B|Latín|¿Qué significa «carpe diem»?|aprovecha el momento;aprovecha el dia;vive el momento;disfruta el momento;aprovechar el momento;disfruta del momento|palabra|¿Qué significa «tempus fugit»?
B|Latín|¿Qué dijo Julio César con «veni, vidi, vici»? Traduce la última.|vencí;venci;gane|palabra|¿Qué dijo Julio César con «veni, vidi, vici»? Traduce la primera.
B|Latín|¿Cómo se llamaba el Zeus de los romanos?|Júpiter|persona|¿Cómo se llamaba el Ares de los romanos?
B|Latín|¿Quién era la diosa griega del amor?|Afrodita|persona|¿Quién era la diosa romana del amor?
B|Latín|¿Qué dios griego mandaba en el mar?|Poseidón|persona|¿Qué dios romano mandaba en el mar?
B|Inglés|¿Cuál es el participio de «drink»?|drunk|palabra|¿Cuál es el pasado de «drink»?
B|Inglés|¿Cuál es el participio de «choose»?|chosen|palabra|¿Cuál es el pasado de «choose»?
B|Inglés|¿Qué significa «although»?|aunque|palabra|¿Qué significa «therefore»?
B|Inglés|¿Qué significa «to give up»?|rendirse;abandonar;dejarlo|palabra|¿Qué significa «to get up»?
B|Inglés|¿Qué significa «to look forward to»?|tener ganas de;estar deseando;tener ganas;esperar con ilusion;esperar con ganas|palabra|¿Qué significa «to look after»?
B|Mates|¿Cuál es la derivada de x³?|3x²;3x^2;3x2;3 x al cuadrado;3x al cuadrado|palabra|¿Cuál es la derivada de x⁴?
B|Mates|¿Cuál es la derivada de 5x?|5|num|¿Cuál es la derivada de 8x?
B|Mates|¿Qué función es su propia derivada?|e elevado a x;e^x;ex;exponencial;la exponencial;e a la x|palabra|¿Cuál es la derivada del coseno de x?
B|Mates|¿Cuánto vale el coseno de 0?|1;uno|num|¿Cuánto vale el seno de 0?
B|Mates|¿Cuánto vale el seno de 30 grados?|0,5;1/2;0.5;un medio|num|¿Cuánto vale la tangente de 45 grados?
B|Mates|¿Cuánto vale la tangente de 45 grados?|1;uno|num|¿Cuánto vale el seno de 30 grados?
B|Mates|¿Cuánto vale el logaritmo en base 2 de 8?|3|num|¿Cuánto vale el logaritmo en base 2 de 32?
B|Mates|¿Cuánto es 4 factorial (4!)?|24|num|¿Cuánto es 3 factorial (3!)?
B|Mates|¿Cuánto vale seno al cuadrado más coseno al cuadrado del mismo ángulo?|1;uno|num|¿Cuánto vale e elevado a 0?
B|Mates|¿A qué número se acerca 1/x cuando x se va a infinito?|0;cero|num|¿A qué número se acerca (2x + 1)/x cuando x se va a infinito?
B|Mates|¿De cuántas maneras se pueden sentar 3 amigos en 3 sillas?|6|num|¿De cuántas maneras se pueden sentar 4 amigos en 4 sillas?
B|Mates|¿Cuánto vale el determinante de la matriz identidad?|1;uno|num|¿Cuánto vale el determinante de una matriz con dos filas iguales?
B|Mates|Sacas una carta de una baraja española de 40. ¿Cuántas de las 40 son oros?|10|num|¿Cuántas figuras hay en una baraja española de 40?
B|Mates|¿Cuál es la pendiente de la recta y = 3x + 2?|3|num|¿Dónde corta al eje y la recta y = 3x + 2?
B|Mates|¿Cuántas soluciones reales tiene x² = −4?|ninguna;0;cero;no tiene|palabra|¿Cuántas soluciones reales tiene x² = 9?
B|Mates|¿Cómo se llama la curva que dibuja y = x²?|parábola|palabra|¿Cómo se llama la curva que dibuja y = 1/x?
B|Mates|¿Cuántos grados son pi medios radianes?|90|num|¿Cuántos grados son dos pi radianes?
B|Física|¿A qué velocidad va el sonido en el aire, en m/s, más o menos?|340;343|num|¿Cuántos metros por segundo son 72 km/h?
B|Física|¿Cuántos m/s son 36 km/h?|10|num|¿Cuántos m/s son 72 km/h?
B|Física|¿Cómo se llama la primera ley de Newton?|inercia;ley de la inercia;de la inercia|palabra|¿Cómo se llama la segunda ley de Newton?
B|Física|Fuerza es igual a masa por…|aceleración|palabra|El trabajo es igual a la fuerza por…
B|Física|¿Cómo se llama la energía de algo que se mueve?|cinética;energia cinetica|palabra|¿Cómo se llama la energía de algo que está en alto?
B|Física|¿Cómo se llama la energía de algo que está en alto?|potencial;energia potencial;potencial gravitatoria|palabra|¿Cómo se llama la energía de algo que se mueve?
B|Física|¿Quién es el padre de la teoría de la relatividad?|Einstein;Albert Einstein|persona|¿Quién puso a un gato a la vez vivo y muerto?
B|Física|¿Qué físico puso un gato a la vez vivo y muerto?|Schrödinger;Erwin Schrodinger;Esrodinguer;Schroedinger;Schrodiger|persona|¿De qué físico es el principio de incertidumbre?
B|Física|¿Qué principio explica que los barcos floten? Di el nombre del griego.|Arquímedes;principio de arquimedes|persona|¿De quién es el principio que usan las prensas hidráulicas?
B|Física|¿Cómo se llama cuando la luz se desvía al pasar del aire al agua?|refracción|palabra|¿Cómo se llama cuando la luz rebota en un espejo?
B|Física|¿Cómo se llama la partícula de la luz?|fotón|palabra|¿Cómo se llaman las partículas que forman los protones y los neutrones?
B|Física|¿De qué están hechos los protones y los neutrones?|quarks;quark;cuarks|palabra|¿De qué está hecha la luz?
B|Física|¿Cómo se llama el efecto de la sirena que cambia de tono al pasar?|Doppler;efecto doppler|palabra|¿Cómo se llama el efecto que calienta el planeta por culpa del CO2?
B|Física|¿En qué unidad se mide la presión en el Sistema Internacional?|pascal;pascales|palabra|¿En qué unidad se mide la carga eléctrica?
B|Física|¿En qué unidad se mide la carga eléctrica?|culombio;coulomb;culombios|palabra|¿En qué unidad se mide la temperatura en el Sistema Internacional?
B|Física|¿En qué unidad se mide la temperatura en el Sistema Internacional?|kelvin;K|palabra|¿En qué unidad se mide la presión en el Sistema Internacional?
B|Física|¿Cómo se llama el agujero del espacio del que no sale ni la luz?|agujero negro|palabra|¿Cómo se llama la explosión con la que empezó el universo?
B|Química|¿Qué ácido es el HCl?|clorhídrico;acido clorhidrico;salfuman;cloruro de hidrogeno|palabra|¿Qué ácido es el HNO3?
B|Química|¿Qué ácido es el HNO3?|nítrico;acido nitrico|palabra|¿Qué ácido es el HCl?
B|Química|¿Cuál es la fórmula del metano?|CH4|palabra|¿Cuál es la fórmula del agua oxigenada?
B|Química|¿Cuál es la fórmula del agua oxigenada?|H2O2|palabra|¿Cuál es la fórmula del ozono?
B|Química|¿Cómo se llama el enlace de la sal, entre un metal y un no metal?|iónico;enlace ionico|palabra|¿Cómo se llama el enlace que hay dentro de un trozo de hierro?
B|Química|¿Quién ordenó la tabla periódica?|Mendeléyev;Mendeleiev;Mendeleyev;Mendeleev;Mendelejev|persona|¿Quién descubrió el radio y el polonio?
B|Química|¿Qué científica ganó dos Nobel, uno de Física y otro de Química?|Marie Curie;Curie;Madame Curie|persona|¿Qué científico explicó la relatividad?
B|Química|¿Cuál es el número atómico del oxígeno?|8|num|¿Cuál es el número atómico del helio?
B|Química|¿Cuántos enlaces forma normalmente el carbono?|4|num|¿Cuántos enlaces forma normalmente el oxígeno?
B|Química|¿Qué es el CH3-CH2-OH que llevan los cubatas?|etanol;alcohol;alcohol etilico|palabra|¿Qué es el ácido acético que llevan las ensaladas?
B|Química|Si el pH es 2, ¿es ácido o básico?|ácido|palabra|Si el pH es 12, ¿es ácido o básico?
B|Química|¿Cómo se llama lo que acelera una reacción sin gastarse?|catalizador|palabra|¿Cómo se llama lo que hay al principio de una reacción y se gasta?
B|Química|¿Qué elemento tiene como símbolo la W?|wolframio;tungsteno;volframio|cosa|¿Qué elemento tiene como símbolo Sn?
B|Química|¿Qué elemento tiene como símbolo Sn?|estaño|cosa|¿Qué elemento tiene como símbolo la W?
B|Química|El bronce lleva cobre y otro metal. ¿Cuál?|estaño|cosa|El latón lleva cobre y otro metal. ¿Cuál?
B|Biología|¿Cuántas células salen de una mitosis?|2|num|¿Cuántas células salen de una meiosis?
B|Biología|En el ADN, ¿con qué base se une la citosina?|guanina;G|palabra|En el ADN, ¿con qué base se une la timina?
B|Biología|¿Qué forma tiene el ADN?|doble hélice;helice;espiral;doble espiral|palabra|¿De qué proteína están hechas las uñas y el pelo?
B|Biología|¿Qué fraile descubrió las leyes de la herencia con guisantes?|Mendel;Gregor Mendel|persona|¿Quién viajó en el Beagle e ideó la evolución?
B|Biología|¿Qué francés inventó la vacuna contra la rabia?|Pasteur;Louis Pasteur|persona|¿Qué inglés inventó la vacuna contra la viruela?
B|Biología|¿Cómo se llama la célula nerviosa?|neurona|palabra|¿Cómo se llama el hueco entre dos neuronas?
B|Biología|¿Cómo se llama el contacto entre dos neuronas?|sinapsis|palabra|¿Cómo se llama la célula nerviosa?
B|Biología|¿Cómo se llaman las células sin núcleo, como las bacterias?|procariotas;procariota;procarioticas|palabra|¿Cómo se llaman las células con núcleo, como las nuestras?
B|Biología|El gen de los ojos azules, ¿es dominante o recesivo?|recesivo|palabra|El grupo sanguíneo A, ¿es dominante o recesivo frente al 0?
B|Biología|¿Qué enfermedad hace que la sangre no se corte bien?|hemofilia|palabra|¿Qué enfermedad sale cuando falta hierro?
B|Biología|¿Qué enfermedad daba a los marineros por no comer fruta?|escorbuto|palabra|¿Qué enfermedad transmite el mosquito en África?
B|Biología|¿Qué enfermedad transmite el mosquito Anopheles?|malaria;paludismo|palabra|¿Qué enfermedad daba a los marineros por no comer fruta?
B|Biología|¿Cuántos huesos tiene el cráneo, sin contar la cara?|8|num|¿Cuántas vértebras tiene el cuello?
B|Biología|¿Cuántas vértebras tiene el cuello humano, las mismas que el de una jirafa?|7|num|¿Cuántas costillas tenemos en total?
B|Filosofía|¿De quién era la república gobernada por filósofos?|Platón|persona|¿Quién fue el maestro de Platón?
B|Filosofía|¿Quién fue el maestro de Platón?|Sócrates|persona|¿Quién fue el alumno más famoso de Platón?
B|Filosofía|¿Quién decía que el hombre es un lobo para el hombre?|Hobbes;Thomas Hobbes;Plauto|persona|¿Quién dijo que el hombre es bueno por naturaleza?
B|Filosofía|¿Quién decía que el hombre es bueno por naturaleza?|Rousseau;Jean-Jacques Rousseau|persona|¿Quién decía que el hombre es un lobo para el hombre?
B|Filosofía|¿Quién escribió «El príncipe», eso de que el fin justifica los medios?|Maquiavelo;Nicolas Maquiavelo|persona|¿Quién escribió «Utopía»?
B|Filosofía|¿Quién decía «Todo fluye» y que nadie se baña dos veces en el mismo río?|Heráclito|persona|¿Quién decía que todo está hecho de agua?
B|Filosofía|¿Qué filósofo decía que todo venía del agua?|Tales;Tales de Mileto|persona|¿Qué filósofo decía que todo fluye?
B|Filosofía|¿De qué filósofo es el superhombre?|Nietzsche;Friedrich Nietzsche|persona|¿De qué filósofo es «El ser y la nada»?
B|Filosofía|¿Qué francesa escribió «El segundo sexo»?|Simone de Beauvoir;Beauvoir|persona|¿Qué filósofa escribió sobre la banalidad del mal?
B|Filosofía|¿Quién es el padre del psicoanálisis?|Freud;Sigmund Freud|persona|¿Quién hacía babear a los perros con una campana?
B|Filosofía|¿Quién hacía babear a los perros con una campana?|Pávlov;Ivan Pavlov;Paulov|persona|¿Quién es el padre del psicoanálisis?
B|Filosofía|¿Cómo se llama la filosofía de buscar el placer?|hedonismo;epicureismo|palabra|¿Cómo se llama la filosofía de aguantarlo todo sin alterarse?
B|Filosofía|¿Cómo se llama el que no cree en ningún dios?|ateo;atea|palabra|¿Cómo se llama el que dice que no se puede saber si hay dios?
B|Filosofía|¿Qué veneno le dieron a Sócrates?|cicuta|cosa|¿Con qué animal se mató Cleopatra, según dicen?
B|Lengua|¿Quién escribió «La Celestina»?|Fernando de Rojas;Rojas|persona|¿Quién escribió «El libro de buen amor»?
B|Lengua|¿Quién escribió «El árbol de la ciencia»?|Baroja;Pío Baroja|persona|¿Quién escribió «Niebla»?
B|Lengua|¿Quién escribió «Campos de Castilla»?|Machado;Antonio Machado|persona|¿Quién escribió «Veinte poemas de amor y una canción desesperada»?
B|Lengua|¿Quién escribió «Veinte poemas de amor y una canción desesperada»?|Neruda;Pablo Neruda|persona|¿Quién escribió «Campos de Castilla»?
B|Lengua|¿Quién escribió «Marinero en tierra»?|Alberti;Rafael Alberti|persona|¿Quién escribió «Romancero gitano»?
B|Lengua|¿Quién escribió «La familia de Pascual Duarte»?|Cela;Camilo José Cela|persona|¿Quién escribió «Los santos inocentes»?
B|Lengua|¿Quién escribió «Los santos inocentes»?|Delibes;Miguel Delibes|persona|¿Quién escribió «La colmena»?
B|Lengua|¿Quién escribió «Fortunata y Jacinta»?|Galdós;Benito Pérez Galdós;Pérez Galdós|persona|¿Quién escribió «Los pazos de Ulloa»?
B|Lengua|¿Quién escribió «Los pazos de Ulloa»?|Pardo Bazán;Emilia Pardo Bazán|persona|¿Quién escribió «Fortunata y Jacinta»?
B|Lengua|¿Quién escribió «La metamorfosis», lo de despertarse hecho un bicho?|Kafka;Franz Kafka|persona|¿Quién escribió «Crimen y castigo»?
B|Lengua|¿Quién escribió «1984», lo del Gran Hermano?|Orwell;George Orwell|persona|¿Quién escribió «Un mundo feliz»?
B|Lengua|¿Quién escribió la «Divina comedia»?|Dante;Dante Alighieri|persona|¿Quién escribió el «Decamerón»?
B|Lengua|¿Cómo se llama el pueblo de «Cien años de soledad»?|Macondo|sitio|¿En qué ciudad pasa «La Regenta», con nombre inventado?
B|Lengua|¿Cómo se llama el mozo de «La Celestina» que se enamora de Melibea?|Calisto|persona|¿Cómo se llama la moza de la que se enamora Calisto?
B|Lengua|¿Qué figura es repetir la misma palabra al empezar cada verso?|anáfora|palabra|¿Qué figura es juntar dos palabras contrarias, como «nieve que quema»?
B|Lengua|¿Qué figura es «hielo abrasador»?|oxímoron|palabra|¿Qué figura es repetir la misma palabra al empezar cada verso?
B|Lengua|¿De qué lengua viene casi todo el español?|latín|palabra|¿De qué lengua vienen «almohada» y «aceituna»?
B|Lengua|¿De qué lengua vienen «almohada», «aceite» y «alcalde»?|árabe|palabra|¿De qué lengua viene casi todo el español?
B|Lengua|¿Cómo se llama un verso sin rima pero con medida?|blanco;suelto;verso blanco;verso suelto|palabra|¿Cómo se llama un verso sin rima ni medida?
B|Historia|¿En qué año declaró su independencia Estados Unidos?|1776|año|¿En qué año fue la toma de la Bastilla?
B|Historia|¿En qué año se aprobó «la Pepa»?|1812|año|¿En qué año fue el Dos de Mayo de Madrid?
B|Historia|¿En qué año cayó el Imperio romano de Occidente?|476|año|¿En qué año tomaron Constantinopla los turcos?
B|Historia|¿En qué año cayó Constantinopla en manos de los turcos?|1453|año|¿En qué año cayó el Imperio romano de Occidente?
B|Historia|¿En qué año dio el golpe Primo de Rivera?|1923|año|¿En qué año se fue Alfonso XIII de España?
B|Historia|¿En qué año votaron las mujeres por primera vez en unas elecciones generales en España?|1933|año|¿En qué año se aprobó la Constitución de la Segunda República?
B|Historia|¿En qué año fue el desembarco de Normandía?|1944|año|¿En qué año atacaron Pearl Harbor?
B|Historia|¿En qué año fue el crac de la Bolsa de Nueva York?|1929|año|¿En qué año acabó la Primera Guerra Mundial?
B|Historia|¿En qué año cayó la Unión Soviética?|1991|año|¿En qué año fue lo de Chernóbil?
B|Historia|¿En qué año fue el accidente de Chernóbil?|1986|año|¿En qué año cayó la Unión Soviética?
B|Historia|¿En qué año expulsaron a los judíos de España?|1492|año|¿En qué año empezaron a expulsar a los moriscos?
B|Historia|¿Quién lideró la Revolución rusa?|Lenin;Vladimir Lenin|persona|¿Quién era el zar cuando la Revolución rusa?
B|Historia|¿Quién era el último zar de Rusia?|Nicolás II;Nicolas 2;Nicolas;Nicolas segundo|persona|¿Quién lideró la Revolución rusa?
B|Historia|¿Quién era presidente del Gobierno cuando entramos en la Comunidad Europea?|Felipe González;González|persona|¿Quién era presidente del Gobierno cuando lo de las Torres Gemelas?
B|Historia|¿Quién era el presidente de la República cuando empezó la Guerra Civil?|Azaña;Manuel Azaña|persona|¿Quién era el jefe del Gobierno en la Guerra Civil que dijo «Resistir es vencer»?
B|Historia|¿Qué hija de los Reyes Católicos acabó encerrada en Tordesillas?|Juana la Loca;Juana;Juana I;Juana I de Castilla|persona|¿Qué hija de los Reyes Católicos se casó con Enrique VIII?
B|Historia|¿Qué rey inglés tuvo seis mujeres?|Enrique VIII;Enrique 8;Enrique octavo|persona|¿Qué rey inglés perdió la cabeza en 1649?
B|Historia|¿Cómo llamaban al hermano de Napoleón que pusieron de rey en España?|Pepe Botella;José Bonaparte;Jose I;Jose I Bonaparte;Jose Napoleon|persona|¿Qué rey volvió a España al irse José Bonaparte?
B|Historia|¿Qué rey volvió a España y se cargó la Constitución de Cádiz?|Fernando VII;Fernando 7;Fernando septimo|persona|¿Qué hija de Fernando VII fue reina?
B|Historia|¿Cuál era la dinastía de los reyes de España antes de los Borbones?|Austrias;Habsburgo;los austrias;casa de austria;Austria|palabra|¿Cuál es la dinastía de Felipe VI?
B|Historia|¿Cómo se llama la dinastía del rey de España?|Borbón;Borbones;los borbones|palabra|¿Cómo se llamaba la dinastía de Felipe II?
B|Historia|¿Cómo se llamó la flota de Felipe II que fracasó contra Inglaterra?|Armada Invencible;la invencible;invencible;grande y felicisima armada|palabra|¿Cómo se llamó la batalla naval de 1571 contra los turcos?
B|Historia|¿En qué palacio vivía Luis XIV?|Versalles|sitio|¿En qué palacio vive el rey de Inglaterra en Londres?
B|Historia|¿Qué ciudad partieron con un muro en 1961?|Berlín|sitio|¿En qué ciudad se juzgó a los nazis?
B|Historia|¿En qué ciudad juzgaron a los nazis?|Núremberg|sitio|¿En qué ciudad se firmó la paz de la Primera Guerra Mundial?
B|Historia|¿Cómo se llamaba la policía secreta nazi?|Gestapo|palabra|¿Cómo se llamaba el espionaje soviético?
B|Historia|¿Quién lideró la independencia de la India sin violencia?|Gandhi;Mahatma Gandhi;Ghandi|persona|¿Quién pasó 27 años en la cárcel por luchar contra el apartheid?
B|Historia|¿Quién pasó 27 años preso y luego fue presidente de Sudáfrica?|Mandela;Nelson Mandela|persona|¿Quién lideró la independencia de la India sin violencia?
B|Arte|¿Quién pintó «El jardín de las delicias»?|El Bosco;Bosco;Hieronymus Bosch;Bosch|persona|¿Quién pintó «La rendición de Breda»?
B|Arte|¿Quién pintó «El entierro del conde de Orgaz»?|El Greco;Greco|persona|¿Quién pintó «El jardín de las delicias»?
B|Arte|¿Quién pintó «Las señoritas de Avignon»?|Picasso;Pablo Picasso|persona|¿Quién pintó «La persistencia de la memoria»?
B|Arte|¿Quién pintó «El nacimiento de Venus»?|Botticelli;Boticelli;Sandro Botticelli|persona|¿Quién pintó «La escuela de Atenas»?
B|Arte|¿Quién pintó «La escuela de Atenas»?|Rafael;Rafael Sanzio|persona|¿Quién pintó «El nacimiento de Venus»?
B|Arte|¿Quién pintó «La joven de la perla»?|Vermeer;Johannes Vermeer|persona|¿Quién pintó «La ronda de noche»?
B|Arte|¿Quién pintó «La ronda de noche»?|Rembrandt|persona|¿Quién pintó «La joven de la perla»?
B|Arte|¿Quién esculpió «El pensador»?|Rodin;Auguste Rodin|persona|¿Quién esculpió «La piedad» del Vaticano?
B|Arte|¿Quién pintaba latas de sopa y a Marilyn de colores?|Warhol;Andy Warhol|persona|¿Quién pintaba los relojes derretidos?
B|Arte|¿De qué estilo es «Impresión, sol naciente», de Monet?|impresionismo;impresionista|palabra|¿De qué estilo son los cuadros de Dalí?
B|Arte|¿De qué estilo eran los cuadros de Dalí?|surrealismo;surrealista|palabra|¿De qué estilo es «Las señoritas de Avignon»?
B|Arte|¿En qué ciudad está el Partenón?|Atenas|sitio|¿En qué ciudad está el Panteón de Agripa?
B|Arte|¿Qué arquitecto hizo la Casa Milà, «la Pedrera»?|Gaudí;Antoni Gaudi;Antonio Gaudi|persona|¿Qué arquitecto hizo la Ciudad de las Artes de Valencia?
B|Arte|¿Qué pintor valenciano es famoso por sus playas llenas de luz?|Sorolla;Joaquin Sorolla|persona|¿Qué pintor malagueño pintó el Guernica?
B|Geografía|¿Cuál es la capital de Arabia Saudí?|Riad|sitio|¿Cuál es la capital de Catar?
B|Geografía|¿Cuál es la capital de Filipinas?|Manila|sitio|¿Cuál es la capital de Indonesia?
B|Geografía|¿Cuál es la capital de Serbia?|Belgrado|sitio|¿Cuál es la capital de Bosnia?
B|Geografía|¿Cuál es la capital de Bosnia?|Sarajevo|sitio|¿Cuál es la capital de Serbia?
B|Geografía|¿Cuál es la capital de Eslovaquia?|Bratislava|sitio|¿Cuál es la capital de Eslovenia?
B|Geografía|¿Cuál es la capital de Bulgaria?|Sofía|sitio|¿Cuál es la capital de Rumanía?
B|Geografía|¿Cuál es la capital de Bolivia según su Constitución, aunque el Gobierno esté en La Paz?|Sucre|sitio|¿Cuál es la capital de Paraguay?
B|Geografía|¿Cuál es la capital de Paraguay?|Asunción|sitio|¿Cuál es la capital de Honduras?
B|Geografía|¿Cuál es la capital de Costa Rica?|San José|sitio|¿Cuál es la capital de Nicaragua?
B|Geografía|¿Cuál es la capital de Jamaica?|Kingston|sitio|¿Cuál es la capital de la República Dominicana?
B|Geografía|¿Cuál es la capital de la República Dominicana?|Santo Domingo|sitio|¿Cuál es la capital de Puerto Rico?
B|Geografía|¿Cuál es la capital de Argelia?|Argel|sitio|¿Cuál es la capital de Libia?
B|Geografía|¿Cuál es la capital de Senegal?|Dakar|sitio|¿Cuál es la capital de Nigeria?
B|Geografía|¿Cuál es la capital de Irak?|Bagdad|sitio|¿Cuál es la capital de Siria?
B|Geografía|¿Cuál es la capital de Afganistán?|Kabul|sitio|¿Cuál es la capital de Pakistán?
B|Geografía|¿Cuál es la capital de Malta?|La Valeta;Valeta|sitio|¿Cuál es la capital de Chipre?
B|Geografía|¿Cuál es la capital de Tailandia?|Bangkok|sitio|¿Cuál es la capital de Camboya?
B|Geografía|¿Qué canal une el Atlántico y el Pacífico?|Panamá;canal de panama|sitio|¿Qué canal une el Mediterráneo y el mar Rojo?
B|Geografía|¿Qué canal une el Mediterráneo y el mar Rojo?|Suez;canal de suez|sitio|¿Qué canal une el Atlántico y el Pacífico?
B|Geografía|¿Cuál es el país más largo y estrecho de América del Sur?|Chile|sitio|¿Cuál es el país más grande de América del Sur?
B|Geografía|¿Cuál es la isla más grande del mundo, sin contar Australia?|Groenlandia|sitio|¿Cuál es la isla más grande del Mediterráneo?
B|Geografía|¿Cuál es la isla más grande del Mediterráneo?|Sicilia|sitio|¿Cuál es la isla más grande del mundo, sin contar Australia?
B|Geografía|¿De qué país es Groenlandia?|Dinamarca|sitio|¿De qué país es la isla de Córcega?
B|Geografía|¿Cuál es el punto más hondo de los océanos? Di la fosa.|Marianas;fosa de las marianas;las marianas|sitio|¿Cuál es la montaña más alta de África?
B|Geografía|¿Cuál es la montaña más alta de África?|Kilimanjaro;monte kilimanjaro|sitio|¿Cuál es la montaña más alta de América?
B|Economía|¿Cómo se llama cuando solo una empresa vende algo?|monopolio|palabra|¿Cómo se llama cuando venden algo solo unas pocas empresas?
B|Economía|¿Qué significan las siglas IRPF? Di solo la primera palabra.|impuesto|palabra|¿Qué significan las siglas TAE? Di solo la primera palabra.
B|Economía|¿Cómo se llama el impuesto que pagas por heredar?|sucesiones;impuesto de sucesiones;impuesto sobre sucesiones|palabra|¿Cómo se llama el impuesto que pagas al comprar casi cualquier cosa?
B|Economía|¿Cómo se llama el banco que manda en el euro? Di las siglas.|BCE;banco central europeo|palabra|¿Cómo se llama el fondo que presta dinero a los países? Di las siglas.
B|Economía|Si hay mucha demanda y poca oferta, ¿el precio sube o baja?|sube|palabra|Si hay mucha oferta y poca demanda, ¿el precio sube o baja?
B|Economía|¿Quién escribió «La riqueza de las naciones», lo de la mano invisible?|Adam Smith;Smith|persona|¿Quién escribió «El capital»?
B|Economía|¿Cómo se llama el préstamo para comprar una casa?|hipoteca|palabra|¿Cómo se llama el dinero de más que cobra el banco por prestarte?
B|Economía|¿Cómo se llama el dinero de más que te cobra el banco por prestarte?|intereses;interes|palabra|¿Cómo se llama el préstamo para comprar una casa?
B|Latín|¿Qué ciudad sale si lees «amor» al revés?|Roma|sitio|¿Qué ciudad fundaron Rómulo y Remo?
B|Latín|¿A qué hermano mató Rómulo antes de fundar Roma?|Remo|persona|¿A qué hermano mató Caín?
B|Latín|¿Qué animal crio a Rómulo y Remo?|loba;una loba|animal|¿Qué animal de tres cabezas guardaba el infierno griego?
B|Latín|¿Cómo se llamaba el Marte de los griegos, el dios de la guerra?|Ares|persona|¿Cómo se llamaba el Hermes de los romanos?
B|Latín|¿Cómo se llamaba el Hermes de los romanos, el mensajero con alas en los pies?|Mercurio|persona|¿Cómo se llamaba el Poseidón de los romanos?
B|Latín|¿Cómo se llamaba la diosa griega de la sabiduría?|Atenea;Atena|persona|¿Cómo se llamaba la diosa griega de la caza?
B|Latín|¿Qué dios griego mandaba en el infierno?|Hades|persona|¿Qué dios griego mandaba en el Olimpo?
B|Latín|¿A qué héroe griego solo se le podía hacer daño en el talón?|Aquiles|persona|¿Qué héroe griego hizo doce trabajos?
B|Latín|¿Qué héroe hizo doce trabajos?|Hércules;Heracles|persona|¿Qué héroe mató al Minotauro?
B|Latín|¿Qué monstruo tenía serpientes en el pelo y te volvía de piedra?|Medusa;gorgona|persona|¿Qué gigante de un solo ojo dejó ciego Ulises?
B|Latín|¿Qué regalo de madera les metieron los griegos a los troyanos?|caballo;caballo de troya;un caballo|cosa|¿Qué tejía y destejía Penélope?
B|Latín|¿Qué significa «alea iacta est»? La ___ está echada.|suerte|palabra|¿Qué significa «errare humanum est»? ___ es humano.
B|Latín|¿Qué significa «mens sana in corpore sano»? Mente sana en…|cuerpo sano;un cuerpo sano|palabra|¿Qué significa «cogito ergo sum»? Pienso, luego…
B|Latín|¿Qué significa «a. m.» en la hora? En latín o en español.|ante meridiem;antes del mediodia;antes de mediodia;por la mañana;de la mañana|palabra|¿Qué significa «p. m.» en la hora? En latín o en español.
B|Inglés|¿Cuál es el participio de «break»?|broken|palabra|¿Cuál es el participio de «speak»?
B|Inglés|¿Cuál es el participio de «write»?|written|palabra|¿Cuál es el participio de «ride»?
B|Inglés|¿Cuál es el participio de «fly»?|flown|palabra|¿Cuál es el participio de «grow»?
B|Inglés|¿Cuál es el participio de «steal»?|stolen|palabra|¿Cuál es el participio de «freeze»?
B|Inglés|¿Cuál es el participio de «begin»?|begun|palabra|¿Cuál es el participio de «swim»?
B|Inglés|¿Qué significa «however»?|sin embargo;no obstante|palabra|¿Qué significa «moreover»?
B|Inglés|¿Qué significa «unless»?|a menos que;a no ser que;salvo que|palabra|¿Qué significa «until»?
B|Inglés|¿Qué significa «to put off»?|posponer;aplazar;retrasar|palabra|¿Qué significa «to put on»?
B|Inglés|¿Qué significa «to turn down»? Por ejemplo, un trabajo.|rechazar;decir que no|palabra|¿Qué significa «to turn on»? Por ejemplo, la tele.
B|Inglés|¿Qué significa «to run out of»?|quedarse sin;quedarse sin algo;acabarse|palabra|¿Qué significa «to run away»?
B|Inglés|¿Qué significa «to get along with»?|llevarse bien;llevarse bien con|palabra|¿Qué significa «to get over»?
B|Inglés|¿Qué significa «eventually»?|finalmente;al final;con el tiempo;tarde o temprano|palabra|¿Qué significa «currently»?
B|Inglés|¿Qué significa «to attend»? No es atender.|asistir;ir a;acudir|palabra|¿Qué significa «to assist»? No es asistir a un sitio.
B|Inglés|¿Qué significa «stubborn»?|cabezota;terco;testarudo;cabezon;terca|palabra|¿Qué significa «selfish»?
B|Inglés|¿Qué significa «selfish»?|egoísta|palabra|¿Qué significa «stubborn»?
B|Inglés|¿Qué significa «mortgage»?|hipoteca|palabra|¿Qué significa «rent»?
`;

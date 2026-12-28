/* Versión Cole. Una pregunta por línea:
   nivel|asignatura|pregunta|respuesta;otras formas de decirla|tipo|pregunta parecida para el chopped (se puede dejar vacía)
   Nivel: P primaria, E ESO, B bachiller. Tipo: num, año, sitio, persona, animal, cosa, palabra.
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
`;
